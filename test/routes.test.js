const chai = require('chai');
const expect = chai.expect;
const request = require('supertest');
const server = require('../src/main');
const counter = require('../src/counter');


/**
 * Integration tests for the counter REST API endpoints.
 * Uses supertest to make HTTP requests without starting a real server.
 */
describe('Counter API integration tests', () => {
  /**
   * Reset counter before each test to ensure clean state.
   */
  beforeEach(() => {
    counter.reset();
  });

  /**
   * Close server after all tests complete.
   */
  after(() => {
    server.close();
  });

  describe('GET /counter-read', () => {
    /**
     * Verifies endpoint returns 200 and count 0 initially.
     */
    it('should return current count of 0', async () => {
      const res = await request(server).get('/counter-read');
      expect(res.status).to.equal(200);
      expect(res.body.count).to.equal(0);
    });
  });

  describe('GET /counter-increase', () => {
    /**
     * Verifies endpoint increases counter and returns new value.
     */
    it('should increase counter by 1', async () => {
      const res = await request(server).get('/counter-increase');
      expect(res.status).to.equal(200);
      expect(res.body.count).to.equal(1);
    });

    /**
     * Verifies multiple increases work correctly.
     */
    it('should increase counter multiple times', async () => {
      await request(server).get('/counter-increase');
      await request(server).get('/counter-increase');
      const res = await request(server).get('/counter-increase');
      expect(res.body.count).to.equal(3);
    });
  });

  describe('GET /counter-reset', () => {
    /**
     * Verifies endpoint resets counter to 0.
     */
    it('should reset counter to 0', async () => {
      await request(server).get('/counter-increase');
      await request(server).get('/counter-increase');
      const res = await request(server).get('/counter-reset');
      expect(res.status).to.equal(200);
      expect(res.body.count).to.equal(0);
    });
  });

  describe('Combined operations', () => {
    /**
     * Verifies full workflow: increase, read, reset, read.
     */
    it('should work correctly in sequence', async () => {
      await request(server).get('/counter-increase');
      await request(server).get('/counter-increase');
      const read = await request(server).get('/counter-read');
      expect(read.body.count).to.equal(2);
      await request(server).get('/counter-reset');
      const afterReset = await request(server).get('/counter-read');
      expect(afterReset.body.count).to.equal(0);
    });
  });
});