'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const {
  renderSplashFrame,
  renderDashboardScreen,
  getCommands,
} = require('../src/screen');

const ANSI_PATTERN = /\x1b\[[0-9;]*m/g;
const stripAnsi = (value) => value.replace(ANSI_PATTERN, '');

test('renderSplashFrame shows a filling loading bar and dashboard messaging', () => {
  const output = stripAnsi(renderSplashFrame(0.5));

  assert.match(output, /Loading dashboard/i);
  assert.match(output, /\[/);
  assert.match(output, /\]/);
  assert.match(output, /50%/);
});

test('renderDashboardScreen includes the main dashboard sections from the mockup', () => {
  const output = stripAnsi(renderDashboardScreen());

  assert.match(output, /ops-dashboard/i);
  assert.match(output, /DAILY AD SPEND/);
  assert.match(output, /REVENUE TODAY \/ THIS WEEK/);
  assert.match(output, /ORDERS MADE ON MY SITE TODAY/);
  assert.match(output, /NOTES/);
  assert.match(output, /TASKS \/ PRIORITIES/);
  assert.match(output, /\[r\] refresh/);
  assert.match(output, /\[1-3\] time range/);
});

test('getCommands exposes dashboard as a top-level command', () => {
  assert.ok(getCommands().includes('/dashboard'));
});
