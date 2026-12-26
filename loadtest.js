// usage: npm run load -- https://your-app.example.com
const base = process.argv[2] || 'http://localhost:3000';
const N = 50;
const { matches } = await (await fetch(base + '/api/matches')).json();
const url = `${base.replace(/^http/, 'ws')}/ws?matchId=demo&since=${matches[0].lastSeq}`;
const seen = new Map();
const clients = Array.from({ length: N }, () => {
  const ws = new WebSocket(url);
  ws.onmessage = e => {
    const m = JSON.parse(e.data);
    if (m.type === 'ball') seen.set(m.seq, [...(seen.get(m.seq) || []), Date.now()]);
  };
  return ws;
});
setTimeout(() => {
  clients.forEach(c => c.close());
  const balls = [...seen.values()].slice(0, -1); // last one may be in flight
  const full = balls.filter(t => t.length === N);
  const spread = Math.max(0, ...full.map(t => Math.max(...t) - Math.min(...t)));
  const ok = balls.length > 0 && full.length === balls.length && spread < 1000;
  console.log(`${full.length}/${balls.length} balls reached all ${N} clients, worst spread ${spread} ms: ${ok ? 'PASS' : 'FAIL'}`);
  process.exit(ok ? 0 : 1);
}, 20000);
