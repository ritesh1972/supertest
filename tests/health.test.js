const request = require('supertest');
const app = require('../app');

describe('Health check', () => {
  it('should return API running message', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe('API is running');
  });
});
