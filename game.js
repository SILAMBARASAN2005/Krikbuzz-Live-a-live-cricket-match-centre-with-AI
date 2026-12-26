// Pure rules: simulator and scoring
const BAT = ['A. Rao','V. Iyer','S. Khan','R. Pillai','M. Singh','K. Das','H. Patel','J. Nair','T. Roy','P. Sen','D. Joshi'];
const BOWL = ['L. Fernando','N. Menon','Z. Ali','B. Kumar','C. George'];
export const bucketOf = r => r <= 5 ? 0 : r <= 10 ? 1 : 2;
export const points = (pick, runs) => [10, 3, 0][Math.abs(pick - bucketOf(runs))];
export function nextBall(p, rnd = Math.random) {
  const newGame = !p || (p.end && p.innings === 2);
  const newInn = newGame || p.end;
  const s = newInn
    ? { game: newGame ? (p?.game ?? 0) + 1 : p.game, innings: newGame ? 1 : 2, total: 0, wkts: 0, legal: 0,
        striker: 0, other: 1, target: newGame ? null : p.total + 1 }
    : { game: p.game, innings: p.innings, total: p.total, wkts: p.wkts, legal: p.legal,
        striker: p.nextStriker, other: p.nextOther, target: p.target };
  const x = rnd();
  const extra = x < .03 ? 'wide' : x < .04 ? 'noball' : null;
  const wicket = !extra && rnd() < .045;
  const bat = wicket || extra === 'wide' ? 0 : [0,0,0,1,1,1,1,2,2,3,4,4,6][Math.floor(rnd() * 13)];
  const runs = bat + (extra ? 1 : 0);
  const over = Math.floor(s.legal / 6) + 1, ball = s.legal % 6 + 1;
  const legal = s.legal + (extra ? 0 : 1), total = s.total + runs, wkts = s.wkts + (wicket ? 1 : 0);
  let a = s.striker, b = s.other;
  if (wicket) a = wkts + 1;
  if (bat % 2) [a, b] = [b, a];
  if (!extra && legal % 6 === 0) [a, b] = [b, a];
  return { type: 'ball', game: s.game, innings: s.innings, over, ball, batter: BAT[s.striker],
    bowler: BOWL[(over - 1) % 5], bat, runs, extra, wicket, total, wkts, legal, target: s.target,
    overs: `${Math.floor(legal / 6)}.${legal % 6}`, runRate: legal ? +(total * 6 / legal).toFixed(2) : 0,
    nextStriker: a, nextOther: b,
    end: wkts === 10 || legal === 120 || (s.target !== null && total >= s.target) };
}
export const describe = b => `${b.bowler} to ${b.batter}: ` + (b.wicket ? 'OUT!' :
  b.extra ? `${b.extra}, ${b.runs} run(s)` : b.bat === 6 ? 'SIX!' : b.bat === 4 ? 'FOUR!' : `${b.bat} run(s)`);
