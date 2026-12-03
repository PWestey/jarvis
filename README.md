# JARVIS

A personal command center supporting faith, projects, and household reviews alongside Everstead. Everstead owns habit completion and rewards; JARVIS prepares useful next steps.

**Dashboard:** https://pwestey.github.io/jarvis/

## Current prototype

- Animated JARVIS dashboard with Today, Faith, Projects, and Home & Money sections.
- Sample briefings and keyword-based demo replies, not live AI.
- Optional browser speech playback; no microphone recording.
- Notes saved only in the current browser. Treat notes on this public prototype as non-sensitive.
- No connected financial accounts, Everstead history, API keys, or paid services.

## Development

Use Node.js 24 and run `npm ci`, then `npm run dev`.

Run `npm run build` for a static export. For GitHub Pages, run `GITHUB_PAGES=true npm run build`; output is in `out/` and uses the `/jarvis` base path. GitHub Actions builds and deploys main automatically. This static version has no token API; live voice requires an authenticated backend in a later phase.

## Origin and archive

Built from the MIT-licensed [LiveKit React agent starter](https://github.com/livekit-examples/agent-starter-react), upstream commit `a9b1d2a6e47a3c1caf179b27da40bbffc4ef83bb`. The upstream LICENSE is retained. Original LiveKit components remain available for future integration.

This repository was formerly `PWestey/jedicodex`. Its original app and history are preserved on `archive/jedicodex-before-jarvis`.

## Next phase

Add authenticated voice conversation, private data storage, a read-only Everstead bridge, and explicitly approved account connections. Use America/Phoenix for day boundaries. Personal data requires private, authenticated hosting; this Pages deployment is a public sample.
