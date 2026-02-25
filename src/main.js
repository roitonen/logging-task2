const express = require('express');
const logger = require('./logger');
const routes = require('./routes');

const PORT = 3000;
const app = express();

/**
 * Register all routes from routes.js
 */
app.use('/', routes);

/**
 * Start the Express server and listen on the defined port.
 */
const server = app.listen(PORT, () => {
  logger.info('[MAIN] Starting');
});

/**
 * Handle graceful shutdown on SIGTERM signal.
 */
process.on('SIGTERM', () => {
  logger.info('[MAIN] Stopping');
  server.close();
});

module.exports = server;