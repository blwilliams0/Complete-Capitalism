// Loads the game's inline <script> from index.html into Node with a stubbed DOM,
// and returns the debug handle the page exposes as window.__cc.
// Usage: const cc = require('./harness')();  cc.start(); cc.act('collect', {}); ...
const fs = require('fs');
const path = require('path');

module.exports = function loadGame(file) {
  const html = fs.readFileSync(file || path.join(__dirname, '..', 'index.html'), 'utf8');
  const m = html.match(/<script>\n([\s\S]*)<\/script>/);
  if (!m) throw new Error('Could not find the inline game <script> in index.html');
  const store = {};
  global.localStorage = {
    getItem: k => (k in store ? store[k] : null),
    setItem: (k, v) => { store[k] = String(v); },
    removeItem: k => { delete store[k]; },
  };
  global.window = {};
  global.app = { innerHTML: '' };
  global.document = { querySelector: () => global.app, addEventListener() {} };
  // eslint-disable-next-line no-eval
  (0, eval)(m[1]);
  const cc = global.window.__cc;
  cc.html = () => global.app.innerHTML;
  cc.storage = store;
  return cc;
};

// Drives one full game where every seat (including seat 0) is played by the AI.
// opts.onRound(G) is called at each round report. Returns the final G.
module.exports.autoplay = function autoplay(cc, opts = {}) {
  let guard = 0;
  while (cc.G.phase !== 'over' && guard++ < 20000) {
    const G = cc.G;
    if (G.phase === 'human') { cc.aiTurn(G.firms[0]); G.inbox = []; cc.endTurn(); }
    else if (G.phase === 'inbox') cc.act('offer', { id: G.inbox[0].id, v: opts.acceptOffers ? '1' : '0' });
    else if (G.phase === 'city') {
      const ask = G.ask;
      cc.act('ev', { v: 'split' });
      if (cc.G.phase === 'city' && cc.G.ask === ask) cc.act('ev', { v: 'stand' });
    }
    else if (G.phase === 'report') { if (opts.onRound) opts.onRound(G); cc.act('nextround', {}); }
    else throw new Error('Unknown phase ' + G.phase);
  }
  if (cc.G.phase !== 'over') throw new Error('Game did not finish (stuck in ' + cc.G.phase + ')');
  return cc.G;
};
