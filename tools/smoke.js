// Fast regression test: every screen renders, key actions work, a full game finishes.
// Usage: node tools/smoke.js   (exits non-zero on failure)
const load = require('./harness');
const { autoplay } = require('./harness');
const assert = (c, msg) => { if (!c) { console.error('FAIL:', msg); process.exit(1); } else console.log('ok -', msg); };

const cc = load();
cc.start();
const G = cc.G;
for (const step of ['income', 'acq', 'neg', 'exec']) {
  G.turn.step = step; cc.render();
  assert(cc.html().length > 1000, `renders ${step} phase`);
}
cc.act('rules', {}); cc.render(); assert(/How it plays/.test(cc.html()), 'rules modal opens'); cc.act('close', {});
cc.act('fbopen', {}); cc.render(); assert(/Quick feedback/.test(cc.html()), 'mid-game feedback opens'); cc.act('close', {});
G.turn.step = 'acq'; cc.act('buysvc', { cid: 'assassin' }); cc.render();
assert(/What it does/.test(cc.html()), 'hand-card purchase explains the card'); cc.act('close', {});

for (const mode of ['multi', 'single', 'last']) {
  for (const strength of ['marketing', 'military', 'commercial']) {
    Object.assign(cc.SETUP, { mode, strength, speed: 'standard' });
    cc.start();
    const end = autoplay(cc, { acceptOffers: true });
    assert(end.phase === 'over' && end.result, `full game finishes (${mode}/${strength}) in ${end.round} rounds`);
  }
}
cc.render(); assert(/Help shape the game/.test(cc.html()), 'end-of-game survey shows');
console.log('\nAll smoke checks passed.');
