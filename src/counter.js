/**
 * In-memory tally counter module.
 * Holds the current count state and provides methods to manipulate it.
 */

/** @type {number} Current counter value stored in memory */
let count = 0;

/**
 * Returns the current counter value.
 * @returns {number} Current count
 */
const read = () => count;

/**
 * Increases the counter by one.
 * @returns {number} New count after increase
 */
const increase = () => {
  count += 1;
  return count;
};

/**
 * Resets the counter to zero.
 * @returns {number} Always returns 0
 */
const reset = () => {
  count = 0;
  return count;
};

module.exports = { read, increase, reset };