const assert = require('chai').assert;
const counter = require('../src/counter');

/**
 * Unit tests for the counter module.
 * Tests all counter operations in isolation.
 */
describe('Counter unit tests', () => {
  /**
   * Reset counter before each test to ensure clean state.
   */
  beforeEach(() => {
    counter.reset();
  });

  /**
   * Verifies counter starts at 0 after reset.
   */
  it('should start at 0', () => {
    assert.equal(counter.read(), 0);
  });

  /**
   * Verifies counter increases by 1.
   */
  it('should increase by 1', () => {
    counter.increase();
    assert.equal(counter.read(), 1);
  });

  /**
   * Verifies counter increases correctly multiple times.
   */
  it('should increase multiple times', () => {
    counter.increase();
    counter.increase();
    counter.increase();
    assert.equal(counter.read(), 3);
  });

  /**
   * Verifies increase returns the new value.
   */
  it('should return new value after increase', () => {
    const value = counter.increase();
    assert.equal(value, 1);
  });

  /**
   * Verifies reset returns 0.
   */
  it('should return 0 after reset', () => {
    counter.increase();
    counter.increase();
    const value = counter.reset();
    assert.equal(value, 0);
  });

  /**
   * Verifies read returns current value without modifying it.
   */
  it('should read without modifying count', () => {
    counter.increase();
    counter.read();
    assert.equal(counter.read(), 1);
  });
});