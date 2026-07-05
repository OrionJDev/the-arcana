/* The Arcana — app logic
   Deck data comes from deck.js (global DECK array).
   Card images live in cards/<id>.jpg */

// --- Starfield ---
const sf = document.getElementById('stars');
for (let i = 0; i < 50; i++) {
  const s = document.createElement('i');
  const sz = Math.random() * 2 + 1;
  s.style.width = sz + 'px';
  s.style.height = sz + 'px';
  s.style.left = Math.random() * 100 + '%';
  s.style.top = Math.random() * 100 + '%';
  s.style.animationDelay = Math.random() * 3 + 's';
  sf.appendChild(s);
}

// --- State ---
let allowRev = false;
let mode = 'single';
let flipped = false;
let current = null;
let drawnCount = Number(localStorage.getItem('arcana_count') || 0);

const SPREAD_POS = [
  { k: "Past",    d: "what led here" },
  { k: "Present", d: "where you stand" },
  { k: "Future",  d: "where it leads" }
];

// Image path helper — relative, works on any static host
function imgSrc(id) { return 'cards/' + id + '.jpg'; }

// --- Helpers ---
function pick() { return DECK[Math.floor(Math.random() * DECK.length)]; }
function isRev() { return allowRev && Math.random() < 0.5; }
function updateCounter() {
  localStorage.setItem('arcana_count', drawnCount);
  document.getElementById('counter').textContent = 'Cards drawn: ' + drawnCount;
}

// --- Mode switch ---
function setMode(m) {
  mode = m;
  document.getElementById('mSingle').classList.toggle('active', m === 'single');
  document.getElementById('mSpread').classList.toggle('active', m === 'spread');
  document.getElementById('singleView').style.display = m === 'single' ? 'flex' : 'none';
  document.getElementById('spreadView').classList.toggle('active', m === 'spread');
  document.getElementById('drawBtn').textContent = m === 'single' ? 'Draw' : 'Draw Spread';
  document.getElementById('drawBtn').classList.add('pulse');
  document.getElementById('hint').textContent =
    m === 'single' ? 'the deck awaits' : 'draw three — past, present, future';
}

// --- Reversals toggle ---
function toggleRev() {
  allowRev = !allowRev;
  document.getElementById('revToggle').classList.toggle('on', allowRev);
}

// --- Draw dispatcher ---
function draw() {
  document.getElementById('drawBtn').classList.remove('pulse');
  if (mode === 'single') drawSingle();
  else drawSpread();
}

// --- Single card ---
function drawSingle() {
  const card = document.getElementById('card');
  const info = document.getElementById('info');
  if (flipped) {
    flipped = false;
    card.classList.remove('flipped');
    info.classList.remove('show');
    setTimeout(revealSingle, 650);
  } else {
    revealSingle();
  }
}

function revealSingle() {
  const c = pick();
  const rev = isRev();
  current = { c, rev };
  const img = document.getElementById('cardImg');
  img.src = imgSrc(c.id);
  img.className = rev ? 'rev' : '';
  document.getElementById('revTag').style.display = rev ? 'block' : 'none';
  setTimeout(() => {
    flipped = true;
    document.getElementById('card').classList.add('flipped');
    document.getElementById('cName').textContent = c.name;
    document.getElementById('cArcana').innerHTML =
      (c.arcana === 'Major' ? 'Major Arcana &middot; ' + c.num : c.arcana + ' &middot; Minor Arcana');
    document.getElementById('cKw').textContent = c.kw;
    document.getElementById('cPos').textContent = rev ? 'Reversed' : 'Upright';
    document.getElementById('cMeaning').textContent = rev ? c.rev : c.up;
    setTimeout(() => document.getElementById('info').classList.add('show'), 450);
    drawnCount++;
    updateCounter();
    document.getElementById('hint').textContent = 'tap the card to flip · Draw for another';
    document.getElementById('drawBtn').textContent = 'Draw Again';
  }, 120);
}

function tapSingle() {
  if (!current) return;
  flipped = !flipped;
  document.getElementById('card').classList.toggle('flipped', flipped);
  document.getElementById('info').classList.toggle('show', flipped);
}

// --- Three-card spread ---
function drawSpread() {
  const row = document.getElementById('spreadRow');
  const readings = document.getElementById('readings');
  row.innerHTML = '';
  readings.innerHTML = '';

  // Draw 3 UNIQUE cards (no repeats within one reading)
  const chosen = [];
  while (chosen.length < 3) {
    const c = pick();
    if (!chosen.find(x => x.c.id === c.id)) chosen.push({ c, rev: isRev() });
  }

  chosen.forEach((sel, i) => {
    const slot = document.createElement('div');
    slot.className = 'slot';
    slot.innerHTML =
      '<div class="pos-lbl">' + SPREAD_POS[i].k + '</div>' +
      '<div class="mini-stage"><div class="mini-card" id="mc' + i + '">' +
        '<div class="mini-face mini-back"><span class="s">&#10022;</span></div>' +
        '<div class="mini-face mini-front">' +
          (sel.rev ? '<span class="mini-rev">Rev</span>' : '') +
          '<img src="' + imgSrc(sel.c.id) + '" class="' + (sel.rev ? 'rev' : '') + '">' +
        '</div>' +
      '</div></div>' +
      '<div class="mini-name">' + sel.c.name + '</div>';
    row.appendChild(slot);

    const rd = document.createElement('div');
    rd.className = 'reading';
    rd.id = 'rd' + i;
    rd.innerHTML =
      '<div class="r-pos">' + SPREAD_POS[i].k + ' — ' + SPREAD_POS[i].d + '</div>' +
      '<div class="r-name">' + sel.c.name +
        '<span class="tiny">' + (sel.rev ? 'Reversed' : 'Upright') + '</span></div>' +
      '<div class="r-mean">' + (sel.rev ? sel.c.rev : sel.c.up) + '</div>';
    readings.appendChild(rd);

    // Staggered flip-up
    setTimeout(() => {
      document.getElementById('mc' + i).classList.add('flipped');
      setTimeout(() => document.getElementById('rd' + i).classList.add('show'), 400);
    }, 250 + i * 450);
  });

  drawnCount += 3;
  updateCounter();
  document.getElementById('hint').textContent = 'tap any card to flip it back';
  document.getElementById('drawBtn').textContent = 'New Spread';

  // Tap-to-flip on each mini card
  chosen.forEach((sel, i) => {
    document.getElementById('mc' + i).addEventListener('click', function () {
      this.classList.toggle('flipped');
    });
  });
}

// --- Event wiring (no inline handlers — CSP-safe) ---
document.getElementById('mSingle').addEventListener('click', () => setMode('single'));
document.getElementById('mSpread').addEventListener('click', () => setMode('spread'));
document.getElementById('drawBtn').addEventListener('click', draw);
document.getElementById('revToggle').addEventListener('click', toggleRev);
document.getElementById('card').addEventListener('click', tapSingle);

// Restore counter on load
updateCounter();
