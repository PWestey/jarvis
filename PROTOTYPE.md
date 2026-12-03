# JARVIS prototype

Based on livekit-examples/agent-starter-react. Upstream MIT LICENSE is retained.

## Run

Node 24: `npm ci`, then `npm run dev`. A verified npm lockfile is included.

The root dashboard runs without API keys. All briefing, project, and household content is explicitly sample content. The console routes a small set of keywords to scripted responses; it is not an LLM. Browser speech synthesis is opt-in, supports available English voices, and never requests microphone access. Notes are stored only in this browser's localStorage. No account connections, billing, deployment, or habit completion writes are enabled.

The original LiveKit components are retained for subsequent integration. The starter's public demo-agent fallback has been removed from the root page. The static Pages build exposes no `/api/token` endpoint. Authenticated live voice requires a separate backend. Do not treat this as a production voice deployment.

Next: voice-provider audition; authenticated token endpoint and agent; persistent private data; read-only Everstead bridge; approved account connections. Use America/Phoenix for calendar boundaries. Keep completion and rewards in Everstead.
