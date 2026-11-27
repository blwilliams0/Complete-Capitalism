# Complete Capitalism

A dark, satirical corporate strategy game. Grow a mid-sized company into a $1T megacorp in a city with no regulators: buy its assets, own its police, bribe its press, and keep it from burning down just long enough to profit.

- **Play:** open `index.html` in a browser (or `npm run serve`, then http://localhost:8080). Published build: https://claude.ai/artifact/BmZumdkt7h9TjwuTs4wvdi
- **Rules:** `docs/RULES.md`
- **What's next:** `docs/ROADMAP.md`
- **Working with Claude Code:** `CLAUDE.md`

```
npm test       # smoke test: every screen renders, full games finish
npm run sim    # balance simulator (all-AI games)
```

No dependencies. Needs Node 18+ for the tools.

Make a QR code for a link: `python3 tools/qr.py "<url>"`. It writes `qr.svg` and `qr.png` in the current folder, needs Pillow, and fits URLs up to ~60 characters.
