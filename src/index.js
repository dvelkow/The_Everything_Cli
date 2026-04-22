#!/usr/bin/env node

const { startApp } = require('./app');

startApp().catch((error) => {
  console.error(error);
  process.exit(1);
});
