'use strict';

const chalk = require('chalk');

const LOGO_LINES = [
  '',
  '  ✵             ▀▀▀▀▀▀   ▀▀▀    ▀▀▀  ▀▀▀    ▀▀  ▀▀▀▀▀▀           ✵    ',
  '  ✵ ✵          ▀▀    ▀▀  ▀▀▀▀  ▀▀▀▀  ▀▀▀▀   ▀▀    ▀▀           ✵ ✵    ',
  '  ✵ ✵ ✵        ▀▀    ▀▀  ▀▀ ▀▀▀▀ ▀▀  ▀▀ ▀▀  ▀▀    ▀▀         ✵ ✵ ✵    ',
  '  ✵ ✵          ▀▀    ▀▀  ▀▀  ▀▀  ▀▀  ▀▀  ▀▀ ▀▀    ▀▀           ✵ ✵    ',
  '  ✵             ▀▀▀▀▀▀   ▀▀      ▀▀  ▀▀   ▀▀▀▀  ▀▀▀▀▀▀           ✵    ',
  '',
  '                          THE EVERYTHING CLI',
  ''
];

const cosmicPurple = [138, 43, 226];
const cosmicCyan = [0, 255, 255];
const brandCyan = chalk.rgb(85, 220, 255);
const softWhite = chalk.rgb(232, 232, 232);
const muted = chalk.rgb(148, 154, 165);
const warmYellow = chalk.rgb(255, 204, 0);
const healthyGreen = chalk.rgb(91, 235, 91);
const dangerRed = chalk.rgb(255, 92, 92);

const COMMANDS = ['/help', '/clear', '/dashboard', '/version', '/about', '/gamba', '/exit', '/quit'];

const DASHBOARD_DATA = {
  spend: {
    current: '$184.20',
    target: '$220',
    percentage: '84%',
    trend: '▁▂▃▄▅▆',
    badge: 'watch',
  },
  revenue: {
    today: '$1,248',
    week: '$7,964',
    delta: '+12.4%',
    trend: '▁▁▂▂▃▃▅▇',
  },
  orders: {
    total: '18',
    aov: '$69.3',
    conversion: '3.8%',
    health: 'healthy',
  },
  notes: [
    'Meta CPC up 11% since noon - watch spend pacing',
    'Best seller today: AI book bundle',
    'Need fresh creatives for parent audience set',
    'Supplier follow-up pending by 15:00',
    'Landing page hero test launched this morning',
  ],
  tasks: [
    ['P1', 'Refresh winning ad creative', 'doing', '30m'],
    ['P1', 'Reply to supplier about stock', 'due', '15:00'],
    ['P2', 'Review Shopify checkout drop-offs', 'queue', '45m'],
    ['P2', 'Update product page social proof', 'queue', '25m'],
    ['P3', 'Reconcile ad spend vs revenue', 'later', '20m'],
  ],
};

function interpolateColor(color1, color2, factor) {
  const result = color1.slice();
  for (let i = 0; i < 3; i += 1) {
    result[i] = Math.round(result[i] + factor * (color2[i] - color1[i]));
  }
  return result;
}

function colorizeLogo() {
  return LOGO_LINES.map((line, index) => {
    const factor = LOGO_LINES.length > 1 ? index / (LOGO_LINES.length - 1) : 0;
    const [r, g, b] = interpolateColor(cosmicPurple, cosmicCyan, factor);
    return chalk.rgb(r, g, b).bold(line);
  }).join('\n');
}

function pad(value, width) {
  return String(value).padEnd(width, ' ');
}

function buildProgressBar(progress, width = 36) {
  const safeProgress = Math.max(0, Math.min(progress, 1));
  const filled = Math.round(width * safeProgress);
  const empty = width - filled;
  const bar = `${chalk.cyan('█'.repeat(filled))}${chalk.gray('░'.repeat(empty))}`;
  const percent = `${Math.round(safeProgress * 100)}%`;
  return `${chalk.gray('  [')}${bar}${chalk.gray(']')} ${chalk.white(percent)}`;
}

function renderSplashFrame(progress = 0) {
  const safeProgress = Math.max(0, Math.min(progress, 1));

  return [
    colorizeLogo(),
    chalk.gray('  Operate your life through the command line.\n'),
    chalk.gray('  Initializing workspace, syncing modules, and loading the ops dashboard.\n'),
    buildProgressBar(safeProgress),
    '',
    chalk.gray('  Loading dashboard...'),
    '',
  ].join('\n');
}

function getDashboardHeader() {
  const now = new Date();
  const weekday = new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(now);
  const time = new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(now);

  return `● ● ●  ops-dashboard  v1.3${' '.repeat(28)}${weekday} ${time}   sync: OK   workspace: live`;
}

function renderDashboardScreen(data = DASHBOARD_DATA) {
  const full = (content = '') => `│ ${pad(content, 108)} │`;
  const triple = (a, b, c) => `│ ${pad(a, 35)} │ ${pad(b, 35)} │ ${pad(c, 32)} │`;
  const double = (a, b) => `│ ${pad(a, 53)} │ ${pad(b, 52)} │`;

  let output = [
    '',
    chalk.cyan.bold('  CLI Daily Ops Dashboard'),
    chalk.gray('  A terminal-first dashboard for spend, revenue, orders, notes, and priorities.'),
    '',
    `╭${'─'.repeat(110)}╮`,
    full(getDashboardHeader()),
    `├${'─'.repeat(37)}┬${'─'.repeat(37)}┬${'─'.repeat(34)}┤`,
    triple('DAILY AD SPEND', 'REVENUE TODAY / THIS WEEK', 'ORDERS MADE ON MY SITE TODAY'),
    triple(
      `${data.spend.current}  /  ${data.spend.target}   ${data.spend.percentage}`,
      `Today  ${data.revenue.today}      ↑ ${data.revenue.delta}`,
      data.orders.total
    ),
    triple(
      `trend  ${data.spend.trend}   ${data.spend.badge}`,
      `Week   ${data.revenue.week}    ${data.revenue.trend}`,
      `AOV ${data.orders.aov}   Conv ${data.orders.conversion}   ${data.orders.health}`
    ),
    `├${'─'.repeat(55)}┬${'─'.repeat(54)}┤`,
    double('NOTES', 'TASKS / PRIORITIES'),
    double(`• ${data.notes[0]}`, 'Pri  Task                             Status   ETA'),
    double(`• ${data.notes[1]}`, '────────────────────────────────────   ──────   ─────'),
    double(
      `• ${data.notes[2]}`,
      `${data.tasks[0][0]}   ${pad(data.tasks[0][1], 30)} ${pad(data.tasks[0][2], 8)} ${data.tasks[0][3]}`
    ),
    double(
      `• ${data.notes[3]}`,
      `${data.tasks[1][0]}   ${pad(data.tasks[1][1], 30)} ${pad(data.tasks[1][2], 8)} ${data.tasks[1][3]}`
    ),
    double(
      `• ${data.notes[4]}`,
      `${data.tasks[2][0]}   ${pad(data.tasks[2][1], 30)} ${pad(data.tasks[2][2], 8)} ${data.tasks[2][3]}`
    ),
    double('', `${data.tasks[3][0]}   ${pad(data.tasks[3][1], 30)} ${pad(data.tasks[3][2], 8)} ${data.tasks[3][3]}`),
    double('', `${data.tasks[4][0]}   ${pad(data.tasks[4][1], 30)} ${pad(data.tasks[4][2], 8)} ${data.tasks[4][3]}`),
    `├${'─'.repeat(110)}┤`,
    full('[r] refresh   [n] new note   [t] task view   [/] search   [1-3] time range   [q] quit'),
    `╰${'─'.repeat(110)}╯`,
    '',
  ].join('\n');

  output = output
    .replace('● ● ●', `${chalk.red('●')} ${chalk.yellow('●')} ${chalk.green('●')}`)
    .replace('ops-dashboard', brandCyan.bold('ops-dashboard'))
    .replace('sync: OK', healthyGreen('sync: OK'))
    .replace('workspace: live', brandCyan('workspace: live'))
    .replace('DAILY AD SPEND', brandCyan('DAILY AD SPEND'))
    .replace('REVENUE TODAY / THIS WEEK', brandCyan('REVENUE TODAY / THIS WEEK'))
    .replace('ORDERS MADE ON MY SITE TODAY', brandCyan('ORDERS MADE ON MY SITE TODAY'))
    .replace('NOTES', brandCyan('NOTES'))
    .replace('TASKS / PRIORITIES', brandCyan('TASKS / PRIORITIES'))
    .replace(data.spend.current, dangerRed.bold(data.spend.current))
    .replace(data.spend.percentage, warmYellow.bold(data.spend.percentage))
    .replace(data.revenue.today, healthyGreen.bold(data.revenue.today))
    .replace(data.revenue.week, healthyGreen.bold(data.revenue.week))
    .replace(`↑ ${data.revenue.delta}`, healthyGreen.bold(`↑ ${data.revenue.delta}`))
    .replace(data.orders.total, healthyGreen.bold(data.orders.total))
    .replace(data.orders.health, chalk.bgGreen.black(` ${data.orders.health} `))
    .replace(data.spend.badge, chalk.bgYellow.black(` ${data.spend.badge} `))
    .replace(data.spend.trend, softWhite(data.spend.trend))
    .replace(data.revenue.trend, healthyGreen(data.revenue.trend))
    .replace(/\[r\]/g, brandCyan('[r]'))
    .replace(/\[n\]/g, brandCyan('[n]'))
    .replace(/\[t\]/g, brandCyan('[t]'))
    .replace(/\[\/\]/g, brandCyan('[/]'))
    .replace(/\[1-3\]/g, brandCyan('[1-3]'))
    .replace(/\[q\]/g, brandCyan('[q]'))
    .replace(/P1/g, dangerRed('P1'))
    .replace(/P2/g, softWhite('P2'))
    .replace(/P3/g, softWhite('P3'))
    .replace(/\bdoing\b/g, healthyGreen('doing'))
    .replace(/\bdue\b/g, warmYellow('due'))
    .replace(/\bqueue\b/g, brandCyan('queue'))
    .replace(/\blater\b/g, muted('later'))
    .replace(/•/g, brandCyan('•'));

  return output;
}

function clearAndWrite(content) {
  process.stdout.write('\x1Bc');
  process.stdout.write(content);
}

function printSplashFrame(progress = 0) {
  clearAndWrite(renderSplashFrame(progress));
}

function printWelcome() {
  printSplashFrame(0);
}

function printDashboard() {
  clearAndWrite(renderDashboardScreen());
}

function printHelp() {
  console.log('');
  console.log(chalk.cyan.bold('  Available commands:'));
  console.log('');
  console.log(chalk.white('  /help      ') + chalk.gray('- Show this help menu'));
  console.log(chalk.white('  /clear     ') + chalk.gray('- Clear the screen and redraw the dashboard'));
  console.log(chalk.white('  /dashboard ') + chalk.gray('- Show the daily ops dashboard'));
  console.log(chalk.white('  /version   ') + chalk.gray('- Show current version'));
  console.log(chalk.white('  /about     ') + chalk.gray('- What is OMNI?'));
  console.log(chalk.white('  /gamba     ') + chalk.gray('- Slot machine (start with 1000 credits)'));
  console.log(chalk.white('  /exit      ') + chalk.gray('- Quit the CLI'));
  console.log('');
}

function printAbout() {
  console.log('');
  console.log(chalk.cyan.bold('  The EVERYTHING CLI'));
  console.log(chalk.gray('  One terminal to run your entire life.'));
  console.log(chalk.gray('  The default shell view is now a placeholder daily ops dashboard.'));
  console.log(chalk.gray('  Tasks, notes, finances, habits - all from right here.\n'));
}

function printVersion() {
  const { version } = require('../package.json');
  console.log(chalk.gray(`\n  omni v${version}\n`));
}

function printUnknown(cmd) {
  console.log(chalk.red(`\n  Unknown command: "${cmd}"`));
  console.log(chalk.gray('  Type ') + chalk.white('/help') + chalk.gray(' to see available commands.\n'));
}

function printGoodbye() {
  console.log(chalk.cyan('\n  See you later.\n'));
}

function getCommands() {
  return COMMANDS.slice();
}

module.exports = {
  getCommands,
  printAbout,
  printDashboard,
  printGoodbye,
  printHelp,
  printSplashFrame,
  printUnknown,
  printVersion,
  printWelcome,
  renderDashboardScreen,
  renderSplashFrame,
};
