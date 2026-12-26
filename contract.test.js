import test from 'node:test';
import assert from 'node:assert';
import { spawn } from 'node:child_process';
test('contract', async t => {
  const srv = spawn('node', ['server.js'], { env: { ...process.env, PORT: '3999', DB_FILE: ':memory:', TICK_MS: '100', LLM_KEY: '' } });
  t.after(() => srv.kill());
  await new Promise(r => srv.stdout.once('data', r));
  const call = (p, body, token) => fetch('http://localhost:3999/api/' + p, { method: body ? 'POST' : 'GET',
    headers: token ? { authorization: 'Bearer ' + token } : {}, body: body && JSON.stringify(body) });
  assert.deepEqual(await (await call('health')).json(), { status: 'ok' });
  const { token } = await (await call('auth/signup', { email: 'a@b.co', password: 'secret1', name: 'A' })).json();
  assert.equal((await call('matches/demo/simulate', {}, token)).status, 403);
  const codes = [];
  for (let i = 0; i < 6; i++) codes.push((await call('matches/demo/chat', { text: 'hi' }, token)).status);
  assert.deepEqual(codes, [200, 200, 200, 200, 200, 429]);
  const seqs = await new Promise(res => {
    const ws = new WebSocket('ws://localhost:3999/ws?matchId=demo&since=0'), got = [];
    ws.onmessage = e => { const m = JSON.parse(e.data); if (m.type === 'ball' && got.push(m.seq) === 5) { ws.close(); res(got); } };
  });
  assert.deepEqual(seqs, [1, 2, 3, 4, 5]);
});
