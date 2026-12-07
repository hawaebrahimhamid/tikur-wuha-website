# TWWD Standalone FastAPI Backend

Standalone Python FastAPI backend for **Tikur Wuha Well Drilling and Related Work PLC (TWWD)**.

## Current Scope (Phase 1 — Foundation Only)

- Minimal FastAPI application (`app/main.py`) with API metadata
- Environment-based configuration (`app/core/config.py`)
- CORS middleware configured via `ALLOWED_ORIGINS` (default includes local Next.js `http://localhost:3000`)
- `GET /health` — liveness check (`200 OK`)
- `GET /ready` — truthful readiness check (`503 Service Unavailable` until Neon PostgreSQL is wired in Phase 2)

## Local Setup (Windows PowerShell)

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

## Run Locally

```powershell
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Interactive OpenAPI documentation is available at `http://127.0.0.1:8000/docs`.

## Test Endpoints

```powershell
curl.exe -i http://127.0.0.1:8000/health
curl.exe -i http://127.0.0.1:8000/ready
```

## Knowledge-Base Ingestion CLI (Dry-Run & Persistence)

Validate and chunk the seven approved files under `backend/knowledge_base/` locally without calling Gemini or writing to PostgreSQL:

```powershell
cd backend
.\.venv\Scripts\python.exe -m app.services.ingestion --dry-run
```

Run idempotent ingestion into PostgreSQL (requires `DATABASE_URL` and `GEMINI_API_KEY` configured in `backend/.env`):

```powershell
.\.venv\Scripts\python.exe -m app.services.ingestion
```

Pass `--force` to re-embed and update all documents even when their SHA-256 `content_hash` is unchanged.
