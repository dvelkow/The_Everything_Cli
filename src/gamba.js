'use strict';

const chalk = require('chalk');
const { execFile } = require('child_process');
const { printDashboard } = require('./screen');

// ─── Sound effects (macOS system sounds, silent on other OS) ─

function sfx(name) {
  execFile('afplay', [`/System/Library/Sounds/${name}.aiff`], () => {});
}

// ─── Symbols ────────────────────────────────────────────────

const SYMBOLS = [
  { name: 'GEM',    icon: '💎', display: ' 💎  ', w: 1, color: chalk.cyan.bold },
  { name: 'CHERRY', icon: '🍒', display: ' 🍒  ', w: 2, color: chalk.red.bold },
  { name: 'GRAPE',  icon: '🍇', display: ' 🍇  ', w: 3, color: chalk.magenta },
  { name: 'ORANGE', icon: '🍊', display: ' 🍊  ', w: 4, color: chalk.yellow },
  { name: 'LEMON',  icon: '🍋', display: ' 🍋  ', w: 5, color: chalk.yellowBright },
  { name: 'MELON',  icon: '🍉', display: ' 🍉  ', w: 6, color: chalk.green },
];

const POOL = [];
SYMBOLS.forEach((s, i) => { for (let n = 0; n < s.w; n++) POOL.push(i); });

// ─── Payouts (tuned for exactly 100% RTP via full enumeration) ──

// From-left consecutive on middle line: [3-match, 4-match, 5-match]
const LINE = [
  [160,  800, 16000],  // 💎
  [ 64,  240,  3200],  // 🍒
  [ 24,   96,   800],  // 🍇
  [ 10,   40,   320],  // 🍊
  [  5,   16,   120],  // 🍋
  [2.5,    8,    48],  // 🍉
];

// 2-from-left (rare symbols only)
const LINE2 = [3, 1.5, 0, 0, 0, 0];

// Scatter: 3+ of same symbol anywhere on middle line [3-scatter, 4-scatter]
const SCAT = [
  [   8,    80],  // 💎
  [   3,    32],  // 🍒
  [ 1.5,    13],  // 🍇
  [ 0.8,     5],  // 🍊
  [ 0.3,   2.5],  // 🍋
  [0.1563, 0.8],  // 🍉  ← balanced to hit exactly 100% RTP
];

// ─── State ──────────────────────────────────────────────────

let credits = 1000;

// ─── Helpers ────────────────────────────────────────────────

const BRAND = chalk.rgb(138, 43, 226);
const pick  = () => POOL[Math.floor(Math.random() * POOL.length)];
const wait  = ms => new Promise(r => setTimeout(r, ms));
const mkGrid = () => Array.from({ length: 3 }, () => Array.from({ length: 5 }, pick));

function checkWin(g) {
  const row = g[1];

  // 1) From-left consecutive
  let n = 1;
  for (let i = 1; i < 5; i++) { if (row[i] === row[0]) n++; else break; }
  if (n >= 3) {
    const cells = new Set(Array.from({ length: n }, (_, i) => i));
    return { n, sym: row[0], mult: LINE[row[0]][n - 3], type: 'LINE', cells };
  }

  // 2) Scatter: 3+ of same anywhere on middle row
  const cnt = [0, 0, 0, 0, 0, 0];
  for (const s of row) cnt[s]++;
  for (let s = 0; s < 6; s++) {
    if (cnt[s] >= 3) {
      const cells = new Set();
      row.forEach((v, i) => { if (v === s) cells.add(i); });
      return { n: cnt[s], sym: s, mult: SCAT[s][cnt[s] - 3], type: 'SCATTER', cells };
    }
  }

  // 3) 2-from-left (rare symbols)
  if (n === 2 && LINE2[row[0]] > 0) {
    return { n: 2, sym: row[0], mult: LINE2[row[0]], type: 'LINE', cells: new Set([0, 1]) };
  }

  return null;
}

// ─── Rendering ──────────────────────────────────────────────

const HEADER = [
  BRAND.bold('    +================================================+'),
  BRAND.bold('    |') + chalk.yellow.bold('          *  O M N I    S L O T S  *          ') + BRAND.bold('|'),
  BRAND.bold('    +================================================+'),
].join('\n');

const SEP = chalk.gray('    ------------------------------------------------');

function renderRow(g, r, locked, winCells) {
  let line = '    ';
  for (let c = 0; c < 5; c++) {
    const idx = locked.has(c) ? g[r][c] : pick();
    const s = SYMBOLS[idx];
    const cell = `[${s.display}]`;

    if (!locked.has(c)) {
      line += chalk.gray(cell);
    } else if (r === 1 && winCells && winCells.has(c)) {
      line += chalk.bgRgb(0, 70, 0)(s.color(cell));       // bright green bg → winning cells
    } else if (r === 1) {
      line += chalk.bgRgb(0, 40, 0)(s.color(cell));       // green bg → payline
    } else {
      line += s.color(cell);
    }
    if (c < 4) line += ' ';
  }
  if (r === 1) line += chalk.yellow.bold('  <');
  return line;
}

function drawSlots(g, bet, locked, result, status, dispAmt) {
  const winCells = result ? result.cells : null;
  const rows = [0, 1, 2].map(r => renderRow(g, r, locked, winCells)).join('\n');

  let out = '\x1B[2J\x1B[H\n' + HEADER + '\n\n' + SEP + '\n' +
    rows + '\n' + SEP + '\n\n' +
    chalk.white('    Credits: ') + chalk.cyan.bold(credits) +
    chalk.gray('  |  ') + chalk.white('Bet: ') + chalk.yellow.bold(bet) + '\n';

  if (result && dispAmt !== undefined) {
    const icon = SYMBOLS[result.sym].icon;
    out += '\n';
    if (result.mult >= 20)
      out += chalk.greenBright.bold(`    ** BIG WIN!  ${result.n}x ${icon}  ${result.type}  x${result.mult}  ->  +${dispAmt} **\n`);
    else if (result.mult >= 1)
      out += chalk.green.bold(`    * WIN!  ${result.n}x ${icon}  ${result.type}  x${result.mult}  ->  +${dispAmt}\n`);
    else
      out += chalk.yellow(`    * ${result.n}x ${icon}  ${result.type}  x${result.mult}  ->  +${dispAmt}\n`);
  } else if (status === 'lose') {
    out += '\n' + chalk.red('    x  No win\n');
  } else if (status === 'spin') {
    out += '\n' + chalk.gray('    Spinning...\n');
  }

  process.stdout.write(out);
}

function fmtMult(v) {
  if (v >= 10) return 'x' + Math.round(v);
  if (v >= 1)  return 'x' + v.toFixed(1);
  return 'x' + v.toFixed(2);
}

function drawWelcome() {
  let out = '\x1B[2J\x1B[H\n' + HEADER + '\n\n' +
    chalk.white('    Credits: ') + chalk.cyan.bold(credits) + '\n\n' +
    chalk.gray('    -- Pay Table --------------------------------\n\n') +
    chalk.gray('    FROM LEFT (consecutive on middle line)\n') +
    chalk.gray('    Symbol       3x       4x         5x\n');

  for (let i = 0; i < SYMBOLS.length; i++) {
    const s = SYMBOLS[i];
    const label = (s.icon + '  ' + s.name).padEnd(12);
    out += `    ${s.color(label)} ${chalk.white(fmtMult(LINE[i][0]).padStart(6))}   ${chalk.white(fmtMult(LINE[i][1]).padStart(6))}    ${chalk.white(fmtMult(LINE[i][2]).padStart(7))}\n`;
  }

  out += '\n' + chalk.gray('    SCATTER (3+ of same anywhere on middle line)\n') +
    chalk.gray('    Symbol       3x       4x\n');

  for (let i = 0; i < SYMBOLS.length; i++) {
    const s = SYMBOLS[i];
    const label = (s.icon + '  ' + s.name).padEnd(12);
    out += `    ${s.color(label)} ${chalk.white(fmtMult(SCAT[i][0]).padStart(6))}   ${chalk.white(fmtMult(SCAT[i][1]).padStart(6))}\n`;
  }

  const twos = SYMBOLS
    .map((s, i) => LINE2[i] > 0 ? `${s.icon}  ${chalk.gray(fmtMult(LINE2[i]))}` : null)
    .filter(Boolean);
  if (twos.length) {
    out += '\n' + chalk.gray('    2x from left:  ') + twos.join(chalk.gray('  |  ')) + '\n';
  }

  out += '\n' + chalk.gray('    RTP: 100%  |  House edge: 0%') + '\n';
  out += '\n' + chalk.gray('    Enter bet amount (or ') + chalk.white('x') + chalk.gray(' to exit):\n\n');
  process.stdout.write(out);
}

function drawResultPrompt(g, bet, result) {
  const locked = new Set([0, 1, 2, 3, 4]);
  const amt = result ? Math.round(result.mult * bet) : 0;
  drawSlots(g, bet, locked, result, result ? null : 'lose', amt);
  process.stdout.write('\n' + chalk.gray('    Enter bet to spin again (or ') + chalk.white('x') + chalk.gray(' to exit):\n\n'));
}

// ─── Win animation ──────────────────────────────────────────

function easeOut(t) { return 1 - Math.pow(1 - t, 3); }

async function animateWin(g, bet, w, locked) {
  const amt = Math.round(w.mult * bet);
  if (amt <= 0) return;

  const base = credits;
  const steps = Math.min(40, Math.max(10, Math.ceil(Math.sqrt(amt) * 2)));

  // Win sound at start
  if (w.mult >= 20) sfx('Hero');
  else sfx('Glass');

  for (let step = 0; step <= steps; step++) {
    const current = Math.round(easeOut(step / steps) * amt);
    credits = base + current;
    drawSlots(g, bet, locked, w, null, current);
    if (step > 0 && step < steps && step % 4 === 0) sfx('Tink');
    await wait(50);
  }

  credits = base + amt;
  await wait(400);
}

// ─── Raw-mode input ─────────────────────────────────────────

let _rl;

let _origTtyWrite;

function teardown() {
  if (_rl && _origTtyWrite) _rl._ttyWrite = _origTtyWrite;
  if (process.stdin.isTTY) process.stdin.setRawMode(false);
  if (_rl) _rl.resume();
}

function rawLine(prompt) {
  return new Promise(resolve => {
    let buf = '';
    if (prompt) process.stdout.write(prompt);
    const onData = d => {
      const ch = d.toString();
      if (ch === '\x03') {
        process.stdin.removeListener('data', onData);
        teardown();
        process.exit(0);
      }
      if (ch === '\r' || ch === '\n') {
        process.stdout.write('\n');
        process.stdin.removeListener('data', onData);
        return resolve(buf);
      }
      if (ch === '\x7f' || ch === '\b') {
        if (buf.length) { buf = buf.slice(0, -1); process.stdout.write('\b \b'); }
        return;
      }
      if (ch >= ' ' && ch.length === 1) { buf += ch; process.stdout.write(ch); }
    };
    process.stdin.on('data', onData);
  });
}

// ─── Game loop ──────────────────────────────────────────────

async function startGamba(rl) {
  _rl = rl;
  rl.pause();

  // Disable readline's internal keypress echo to prevent double-typing
  _origTtyWrite = rl._ttyWrite;
  rl._ttyWrite = () => {};

  if (process.stdin.isTTY) process.stdin.setRawMode(true);
  process.stdin.resume();

  let view = 'welcome';
  let prevGrid, prevBet, prevWin;

  while (true) {
    // Bust
    if (credits <= 0) {
      sfx('Sosumi');
      credits = 1000;
      process.stdout.write('\x1B[2J\x1B[H\n' + HEADER + '\n\n' +
        chalk.red.bold('    Busted! Credits reset to 1000.\n\n') +
        chalk.gray('    Press Enter to continue...\n'));
      await rawLine('');
      view = 'welcome';
    }

    // Draw
    if (view === 'welcome') drawWelcome();
    else drawResultPrompt(prevGrid, prevBet, prevWin);

    // Input
    const input = await rawLine(BRAND('    bet > '));
    if (input.toLowerCase() === 'x') break;

    const bet = parseInt(input);
    if (isNaN(bet) || bet <= 0 || bet > credits) continue;

    // Deduct & spin
    credits -= bet;
    const g = mkGrid();
    const locked = new Set();

    sfx('Pop');

    // Fast spin
    for (let f = 0; f < 10; f++) {
      drawSlots(g, bet, locked, null, 'spin');
      await wait(50);
    }

    // Lock reels in random order
    const order = [0, 1, 2, 3, 4];
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    for (let step = 0; step < 5; step++) {
      locked.add(order[step]);
      sfx('Tink');
      for (let f = 0; f < 4; f++) {
        drawSlots(g, bet, locked, null, 'spin');
        await wait(65 + step * 20);
      }
    }

    // Result
    const w = checkWin(g);
    if (w) {
      await animateWin(g, bet, w, locked);
    } else {
      sfx('Funk');
    }

    prevGrid = g;
    prevBet  = bet;
    prevWin  = w;
    view     = 'result';
  }

  // Restore readline's keypress handler before returning
  rl._ttyWrite = _origTtyWrite;
  printDashboard();
  teardown();
}

module.exports = { startGamba };
