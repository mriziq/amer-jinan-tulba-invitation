import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../worker/index.js';

const token = '0123456789abcdef0123456789abcdef';
function database() {
  const row = { guests: JSON.stringify(['Sample Guest', 'Second Guest']), plus_one: 1, response: null };
  return { row, prepare(query) { return { bind(...values) { return { async first() { return values[0] === '3eb1bd439947eb762998e566ccc2e099c791118b2f40579cc4f7da2b5061b7f9' ? row : null; }, async run() { if (query.startsWith('UPDATE')) row.response = values[0]; } }; } }; } };
}
function request(path, body, origin = 'https://mriziq.github.io') {
  return new Request(`https://example.test/${path}`, { method: 'POST', headers: { Origin: origin, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
}

test('household lookup, validation, saving and updating', async () => {
  const db = database();
  let res = await worker.fetch(request('invitation', { token }), { DB: db });
  assert.equal(res.status, 200);
  assert.deepEqual((await res.json()).guests, ['Sample Guest', 'Second Guest']);
  res = await worker.fetch(request('response', { token, attendance: ['yes'], email: 'a@example.com', plusOneName: '' }), { DB: db });
  assert.equal(res.status, 400);
  res = await worker.fetch(request('response', { token, attendance: ['yes', 'no'], email: 'a@example.com', plusOneName: 'A guest' }), { DB: db });
  assert.equal(res.status, 200);
  res = await worker.fetch(request('invitation', { token }), { DB: db });
  assert.deepEqual((await res.json()).response.attendance, ['yes', 'no']);
  res = await worker.fetch(request('response', { token, attendance: ['no', 'no'], email: 'a@example.com', plusOneName: '' }), { DB: db });
  assert.equal(res.status, 200);
  assert.deepEqual(JSON.parse(db.row.response).attendance, ['no', 'no']);
  assert.equal((await worker.fetch(request('invitation', { token: 'bad' }), { DB: db })).status, 404);
  assert.equal((await worker.fetch(request('invitation', { token }, 'https://elsewhere.example'), { DB: db })).status, 403);
  db.row.plus_one = 0;
  assert.equal((await worker.fetch(request('response', { token, attendance: ['yes', 'no'], email: 'a@example.com', plusOneName: 'Uninvited' }), { DB: db })).status, 400);
});
