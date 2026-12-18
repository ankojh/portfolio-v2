# portfolio-v2

Portfolio app scaffold with a React/Vite frontend, FastAPI backend, Postgres, and pgvector.

## Stack

- Frontend: React, Vite, TypeScript, Tailwind CSS, shadcn-style UI components, TanStack Query
- Backend: FastAPI, async SQLAlchemy, asyncpg
- Database: Postgres 16 with pgvector

## Local Development

Start Postgres:

```bash
docker compose up -d postgres
```

Run the backend:

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -e ".[dev]"
uvicorn app.main:app --reload
```

Run the frontend:

```bash
cd frontend
npm install
npm run dev
```

Then open http://localhost:5173.

The frontend calls `GET /api/health`, which is proxied to the FastAPI backend. The backend confirms database connectivity and returns the `app_version` value from the singleton `app_versions` Postgres table.

## Docker Compose

To run the full stack:

```bash
docker compose up --build
```

Services:

- Frontend: http://localhost:5173
- Backend: http://localhost:8000
- Health: http://localhost:8000/health

## Deployment

The repo stays as a monorepo, but each host builds only its own app.

### Vercel Frontend

Use `frontend/` as the Vercel project root directory. Vercel should run from inside `frontend/`, so the commands are:

```bash
npm install
npm run build
```

The output directory is:

```bash
dist
```

Set this Vercel environment variable:

```bash
VITE_API_BASE_URL=https://<your-backend-domain>
```

Do not set `VITE_DEV_PROXY_TARGET` in Vercel. That variable is only for local Vite/Compose proxying.

Recommended Vercel domains:

```text
Primary:  <your-frontend-domain>
Redirect: www.<your-frontend-domain> -> <your-frontend-domain>
```

### Render Backend + Neon Postgres

[render.yaml](/Users/ankojh/b12/portfolio-v2/render.yaml) defines a Python web service rooted at `backend/`. The database is hosted separately in Neon and provided to Render through the `DATABASE_URL` secret environment variable.

Use Neon's direct Postgres connection string for `DATABASE_URL`, including SSL:

```bash
DATABASE_URL=postgresql://<user>:<password>@<endpoint>.neon.tech/<database>?sslmode=require
```

The backend accepts plain `postgresql://...` or `postgres://...` connection strings and converts them to SQLAlchemy's asyncpg driver internally. Neon-style SSL query params such as `sslmode=require` are normalized for asyncpg.

Render environment variables:

```bash
APP_VERSION=0.1.0
DATABASE_URL=<Neon Postgres connection string with sslmode=require>
CORS_ORIGINS=https://<your-frontend-domain>,https://www.<your-frontend-domain>
OPENAI_API_KEY=<your OpenAI API key>
OPENAI_ANSWER_MODEL=gpt-5-mini
OPENAI_EMBEDDING_MODEL=text-embedding-3-small
OPENAI_EMBEDDING_DIMENSIONS=1536
KNOWLEDGE_DIR=knowledge
RAG_TOP_K=4
ADMIN_API_TOKEN=<long random secret>
ASK_RATE_LIMIT_COUNT=10
ASK_RATE_LIMIT_WINDOW_MINUTES=30
```

Create the Neon database before deploying the Render backend. The initial Alembic migration runs `CREATE EXTENSION IF NOT EXISTS vector`, so the database needs a Neon Postgres branch/database where the `vector` extension is available.

Schema is managed with Alembic migrations in `backend/migrations`. The backend start command runs:

```bash
alembic upgrade head
uvicorn app.main:app --host 0.0.0.0 --port "$PORT"
```

The first migration creates and seeds this table when it is missing:

```sql
CREATE TABLE app_versions (
    id boolean PRIMARY KEY DEFAULT true,
    version text NOT NULL,
    updated_at timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT app_versions_singleton CHECK (id)
);
```

`APP_VERSION` is only used as the initial migration seed value. After the row exists, `/health` reads the version from Postgres and does not overwrite it on startup.

For local Docker, `infra/postgres/init/001-vector.sql` only enables the `vector` extension on a fresh Postgres volume. Application tables are still created by Alembic when the backend starts.

## RAG API

The backend includes placeholder portfolio knowledge in `backend/knowledge/*.md`.

Index or reindex the markdown files into Postgres/pgvector:

```bash
curl -X POST https://<backend-host>/knowledge/reindex \
  -H "X-Admin-Token: <ADMIN_API_TOKEN>"
```

Ask a question:

```bash
curl -X POST https://<backend-host>/ask \
  -H "Content-Type: application/json" \
  -d '{"question":"What is this portfolio built with?"}'
```

The ask flow embeds the question with `text-embedding-3-small`, retrieves the nearest `knowledge_chunks` rows from pgvector, and sends that context to `gpt-5-mini` through the OpenAI Responses API.

The `/ask` endpoint is intentionally scoped to portfolio questions about Ankit Ojha's work, projects, skills, background, and contact details. Unrelated questions are rejected before embeddings or answer-model calls run. The backend also enforces a default app-level rate limit of 10 accepted or unrelated-question attempts per IP address every 30 minutes.

## Next-word prediction: `/predict`

The homepage uses the original daylight photograph in `frontend/public/portrait.jpg`. In `goldenGate.css`, a mask softens the sky and sides, and a shared fade takes the bottom of the photo and bay into the page background. The bridge in `GoldenGate.tsx` continues underneath those margins. The photo spans (992, 176) to (1382, 566) in the SVG coordinate system. The distant sky fades from sunset to night over 16 seconds as the San Francisco skyline lights up. Reduced motion shows the final scene immediately. When replacing the photo, match the sky colors, cables, road and shoreline to the new photo at its edges. No prediction requests run until a visitor submits a word. The network is illustrative. The scores in `frontend/src/data/predictions.json` come from GPT-4.1 mini generations based on public project and résumé facts. Each sentence starts with a prompt word. Each remaining word has a row containing its first token's probability followed by up to two alternative token and probability pairs. A missing score displays as a dash.

Click or tap the bridge tower at road level, or focus the “Try a word” button and press Enter, to open a horizontal one-word input. Candidate scores appear after submission. Submitting sends one word to `POST /predict` (`{"word": "product"}`). A labeled sample starts immediately from a shuffled set of 61 reviewed portfolio sentences, preferring a matching example. The live result replaces it when ready. An unavailable or rate-limited service leaves the sample labeled. Reduced motion displays complete sentences without animation.

The backend retrieves the closest notes from the same pgvector index as `/ask`. The OpenAI key needs access to embeddings and the Responses API. The prediction model (`OPENAI_PREDICT_MODEL`, default `gpt-4.1-mini`) supplies token log probabilities. The response groups tokens into whole words and preserves the first token's alternatives.

```json
{"prompt": "product", "words": [{"word": "decisions", "candidates": [{"word": "decisions", "p": 0.46}, {"word": "management", "p": 0.31}]}]}
```

The prediction model must return token log-probabilities, so use a non-reasoning model. If a model returns none, the words come back without probabilities. Requests are limited to one word (up to 32 characters starting with an ASCII letter, with digits, hyphens and apostrophes allowed thereafter) and to `PREDICT_RATE_LIMIT_COUNT` per IP every `PREDICT_RATE_LIMIT_WINDOW_MINUTES` (defaults 20 per 10 minutes, kept in memory). The visitor's word is not stored.

## Portfolio checks and motion

From `frontend/`, run `npm test`, `npm run lint`, and `npm run build`. Regression tests cover the SSE protocol, transport failure/timeout behavior, completed-turn chat history, retry/concurrent submissions, project-to-case-study coverage, and illustration visibility, motion preferences and interaction state. From `backend/`, run `python -m pytest tests -q` (install the `dev` extra first); those tests mock upstream calls and cover project scope and safe embedding failures.

Every visible project illustration animates at once and loops for as long as it is on screen: 4.8-second sequences set to `infinite alternate`, so each pass plays back to its own starting state instead of cutting. There is no playback chrome, and the pointer never pauses a scene. Keyboard focus inside a scene settles it, which is the stop mechanism a pause button used to provide. Under each story runs an ambient layer (floating paper, turn-taking highlights, pulses) on one shared page clock, so no scene is ever still between beats, and it keeps moving after a visitor makes a choice in an interactive scene. The AO logo carries a slow light around its band. Offscreen and hidden-tab scenes stop, and the system follows changes to `prefers-reduced-motion`. A scene reused for a different visual kind starts fresh, so project filters behave. Each work project has a distinct product illustration: a valuation report, reversible license record, offer letter, investor edition, care-team roster, reconciliation ledger or provider portal. Heads Down shows a labelled before/after: the lecture remains clear while unrelated recommendations blur. New projects belong in `frontend/src/content/site.ts`, with complete notes in `caseStudies.ts` and a visual key handled by `ProductVisuals.tsx`.

Five illustrative product scenes also respond to direct input: Heads Down hiding levels, reversible license status, Dor story selection, Transformer token selection and TFF command approval. Choosing an option stops that scene for good, so the visitor’s choice is never animated over; the controls work the same with reduced motion enabled. Every state is a complete still, and each scene speaks its current state through one `aria-live` note. These are labelled demonstrations with no live news, inference or command execution.

Ask Ankit allows up to 90 seconds for connection or the next answer text, renewing the deadline as text arrives. A failure keeps the question visible with a retry button; failed partial answers are removed and excluded from follow-up history. A completed answer requires a valid event stream ending in `done`, rather than treating a dropped connection as success. Navigation cancels the active request. Health checks allow 75 seconds for a slow service startup; a reachable backend/database does not guarantee answer readiness.

During November 23 checks, the first production health request timed out after 25 seconds; a subsequent `/ask` returned a complete streamed answer. Treat service startup as a possible source of delay, not as a confirmed diagnosis of every historical failure. The client now explains the wait after eight seconds and offers recoverable errors instead of waiting indefinitely.

For local UI checks against an already deployed backend, use the Vite proxy (keeps browser requests same-origin):

```bash
VITE_DEV_PROXY_TARGET=https://api.ankojh.com npm run dev -- --port 5192
```

Leave `VITE_API_BASE_URL` blank for that command. In production, set `VITE_API_BASE_URL` to the backend origin as described above. Frontend and backend changes require their usual separate deployments. New knowledge files are indexed by the existing backend startup sync; adding the files to the frontend deployment alone does not update live answers.
