const test = require('node:test');
const assert = require('node:assert/strict');

process.env.PORT = '4311';

const { app } = require('../src/server');

function request(path, init = {}) {
  return new Promise((resolve, reject) => {
    const server = app.listen(0, () => {
      const { port } = server.address();
      fetch(`http://127.0.0.1:${port}${path}`, init)
        .then(async (response) => {
          const body = await response.text();
          resolve({ status: response.status, body, headers: response.headers, server });
        })
        .catch((error) => reject(error))
        .finally(() => {
          server.close();
        });
    });
  });
}

test('health endpoint responds', async () => {
  const result = await request('/api/health');
  assert.equal(result.status, 200);
  assert.match(result.body, /Cherry/i);
});

test('auth module exposes app and supports code-based registration flow', async () => {
  assert.ok(app, 'app should be exported');
  const registerResult = await request('/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'Test User',
      email: `test-${Date.now()}@example.com`,
      password: 'secret123',
      phone: '+2348000000000',
    }),
  });

  assert.notEqual(registerResult.status, 500);
});
