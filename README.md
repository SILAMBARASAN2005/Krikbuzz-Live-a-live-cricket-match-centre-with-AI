# Krikbuzz Live
    npm install && npm test
    JWT_SECRET=... ADMIN_EMAIL=... ADMIN_PASSWORD=... LLM_KEY=... LLM_MODEL=... npm start
`LLM_URL` defaults to Groq (any OpenAI-compatible endpoint works); set `LLM_MODEL` to a model your provider currently offers. Without a key: template commentary, keyword Q&A, wordlist-only moderation.

**Deploy:** use the Dockerfile on a host that allows WebSockets and does not sleep; mount a persistent volume at `/data`. Run one instance.

## Decisions
- Overs are numbered from 1. Only the next unstarted over accepts predictions. "3 for the next one" means an adjacent bucket.
- Moderation fails open (after the wordlist) if the LLM is down.
- Commentary falls back to a template on timeout or provider rate limits.

## Walkthrough
**Missed balls:** the client keeps its last `seq` and reconnects with `since`. The server replays from the database and subscribes the socket in one synchronous block, so no ball can fall in the gap. The client ignores duplicates.

**Invented stats:** for Q&A the model only chooses an intent; code computes every number and writes the answer. Commentary sees one ball only, and lines with an unexpected number are dropped (this does not catch numbers written as words).

**100,000 fans:** first the single Node process: fan-out CPU, memory and file descriptors. Also replay storms after a network blip, synchronous SQLite blocking the event loop, and leaderboard/Ask scanning the tables. Next steps: stateless WebSocket nodes with Redis pub/sub, a separate simulator, Postgres, a cached recent-ball buffer, precomputed scores, backpressure limits and reconnect jitter.

**Not built:** Redis scale-out (G1), innings summary (G2), bonuses. Login has no rate limit, and chat history is not reloaded on refresh.
