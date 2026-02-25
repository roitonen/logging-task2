const express = require('express');
const router = express.Router();
const counter = require('./counter');
const logger = require('./logger');

/**
 * GET /counter-read
 * Returns the current counter value.
 */
router.get('/counter-read', (req, res) => {
  logger.info("[ENDPOINT] GET '/counter-read'");
  const value = counter.read();
  logger.info(`[COUNTER] read ${value}`);
  res.json({ count: value });
});

/**
 * GET /counter-increase
 * Increases the counter by one and returns new value.
 */
router.get('/counter-increase', (req, res) => {
  logger.info("[ENDPOINT] GET '/counter-increase'");
  const value = counter.increase();
  logger.info(`[COUNTER] increase ${value}`);
  res.json({ count: value });
});

/**
 * GET /counter-reset
 * Resets the counter to zero and returns 0.
 */
router.get('/counter-reset', (req, res) => {
  logger.info("[ENDPOINT] GET '/counter-reset'");
  const value = counter.reset();
  logger.info(`[COUNTER] zeroed ${value}`);
  res.json({ count: value });
});

module.exports = router;