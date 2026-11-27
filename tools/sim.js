// Balance simulator: plays N all-AI games per speed and prints the numbers the ROADMAP targets.
// Usage: node tools/sim.js [gamesPerSpeed=30] [speeds=fast,standard,slow] [mode=single]
const load = require('./harness');
const { autoplay } = require('./harness');

const N = +(process.argv[2] || 30);
const speeds = (process.argv[3] || 'fast,standard,slow').split(',');
const mode = process.argv[4] || 'single';
const cc = load();
const median = a => { const s = a.slice().sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; };

for (const sp of speeds) {
  const rounds = [], peakInc = [], wins = {}, reasons = {}, firmsByStr = {};
  let leaderAt4Won = 0, charter = 0;
  for (let g = 0; g < N; g++) {
    Object.assign(cc.SETUP, { mode, speed: sp, strength: ['marketing', 'military', 'commercial'][g % 3] });
    cc.start();
    let leader4 = null;
    const G = autoplay(cc, {
      onRound: H => {
        if (H.round === 4) {
          const caps = H.firms.map(f => ({ id: f.id, cap: f.cash + f.assets.reduce((s, a) => s + a.cost, 0) }));
          leader4 = caps.sort((a, b) => b.cap - a.cap)[0].id;
        }
      },
    });
    rounds.push(G.round);
    peakInc.push(G.maxInc || 0);
    G.firms.forEach(f => { firmsByStr[f.str] = (firmsByStr[f.str] || 0) + 1; });
    (G.result.winners || []).forEach(i => { const s = G.firms[i].str; wins[s] = (wins[s] || 0) + 1; });
    if (leader4 != null && G.result.winners.includes(leader4)) leaderAt4Won++;
    if (/bought the city/.test(G.result.reason)) charter++;
    const r = G.result.reason.slice(0, 26); reasons[r] = (reasons[r] || 0) + 1;
  }
  const winRate = Object.keys(firmsByStr).map(s => `${s} ${Math.round(100 * (wins[s] || 0) / N)}%`).join(', ');
  console.log(`\n== ${sp} (${N} games, mode ${mode})`);
  console.log(`rounds: median ${median(rounds)}, range ${Math.min(...rounds)}-${Math.max(...rounds)}`);
  console.log(`peak income/round: median $${(median(peakInc) / 1000).toFixed(1)}B, max $${(Math.max(...peakInc) / 1000).toFixed(1)}B`);
  console.log(`winner strategy share: ${winRate}`);
  console.log(`leader at round 4 went on to win: ${Math.round(100 * leaderAt4Won / N)}%`);
  console.log(`City Charter wins: ${Math.round(100 * charter / N)}%`);
  console.log('end reasons:', JSON.stringify(reasons));
}
