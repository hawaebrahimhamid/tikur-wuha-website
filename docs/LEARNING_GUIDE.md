# TWWD 2026/2027 — Engineering & AI Learning Guide

This living guide documents the architecture, implementation decisions, commands, errors and solutions, and learning checkpoints for the **Tikur Wuha Well Drilling and Related Work PLC (TWWD)** full-stack AI platform.

---

## System Architecture Overview

```text
[Visitor Browser]
   │
   ├─ Chat Drawer (AIAssistant.tsx)
   │     └─ POST /api/chat (Next.js Server Route)
   │           ├─ Proxies to FastAPI POST /api/v1/chat (timeout + provenance)
   │           └─ If FastAPI unreachable -> clearly labeled verified fallback
   │
   └─ Contact Page (contact/page.tsx)
         ├─ Submit Inquiry -> FastAPI POST /api/v1/contact -> Neon PostgreSQL
         │     └─ Returns unique reference code (e.g. TWWD-2026-0001)
         └─ Optional separate button -> WhatsApp (+251 912 221 993)

[Standalone FastAPI Backend (Render, 512 MB RAM budget)]
   ├─ Public Endpoints: GET /health, GET /ready, POST /api/v1/chat, POST /api/v1/contact
   ├─ Admin Endpoints (X-Admin-Key): POST /api/v1/admin/ingest, GET /api/v1/admin/inquiries
   └─ Remote AI Calls (google-genai SDK — zero local PyTorch/Sentence-Transformers)
         ├─ Embeddings: gemini-embedding-001 (output_dimensionality=768)
         └─ Generation: Gemini Flash model (successful generation verification pending)

[Database (Neon PostgreSQL + pgvector)]
   ├─ documents (source metadata + SHA-256 content hash)
   ├─ document_chunks (text + metadata JSONB + VECTOR(768))
   └─ contact_inquiries (validated client quote requests + reference_code)
```

---

## Phase 0 — Inspection, Company-Facts Audit & Gemini Verification

### 1. Why Phase 0 Exists
Before writing backend code or building a vector database, an AI engineer must solve two foundational problems:
1. **Data Integrity (Garbage In = Garbage Out):** A Retrieval-Augmented Generation (RAG) assistant is only as trustworthy as the documents you put into it. If the repo contains conflicting phone numbers or unverified rig specifications, the AI will confidently repeat wrong facts.
2. **External API & Model Readiness:** Cloud AI models evolve and older models get deprecated/retired. Checking the exact SDK version, credentials setup, and live model availability *first* prevents building on dead model names or mismatched embedding dimensions.

### 2. Files Created in Phase 0
- `docs/COMPANY_FACTS_CHECKLIST.md` — Audits all company claims found in the existing frontend (`src/lib/twwd-data.ts`, `src/app/**/page.tsx`, `src/app/api/chat/route.ts`, `README.md`) and separates them into **Confirmed**, **Disputed**, **Unverified**, and **Requires Official Documentation** so disputed facts stay out of the RAG knowledge base.
- `docs/LEARNING_GUIDE.md` — This living engineering & mentorship log.

*No existing frontend files, backend files, database migrations, or Git history were modified in Phase 0.*

### 3. Key Technical Concepts (Beginner-Friendly)

- **Single Source of Truth (SSOT):** Keeping one authoritative place for business facts (e.g., an approved Markdown knowledge base) instead of scattering conflicting numbers across `README.md`, UI pages, and chat code.
- **Embeddings & Dimensions:** An embedding converts text into a list of numbers (a vector) representing its meaning. Both stored documents and user questions **must** use the exact same model (`gemini-embedding-001`) and vector length (`768` dimensions); otherwise similarity math breaks.
- **Task Types (`RETRIEVAL_DOCUMENT` vs. `RETRIEVAL_QUERY`):** Document paragraphs and short user questions have different shapes. Passing `task_type="RETRIEVAL_DOCUMENT"` during ingestion and `task_type="RETRIEVAL_QUERY"` during search tells Gemini's embedding model to optimize the vectors specifically for matching questions to passages.
- **Environment Variables vs. Hardcoded Secrets:** API keys (`GEMINI_API_KEY`) must live in `.env` files (gitignored) or hosting dashboards (Render/Vercel), never in source code or `NEXT_PUBLIC_*` frontend variables where any visitor can inspect them.

### 4. Phase 0 Environment Check & Findings

#### Checks Executed
1. **Python Runtime Check:**
   - Command: `py -0p` and `pip list`
   - Result: Python `3.11.9` is installed (`C:\Users\admin\AppData\Local\Programs\Python\Python311\python.exe`), with only `pip 24.0` and `setuptools 65.5.0`. `google-genai` is **not installed yet**.
2. **Credential Presence Check (Names Only — Zero Secret Values Printed):**
   - Command: PowerShell check for `GEMINI_API_KEY` and `GOOGLE_API_KEY` across `Process`, `User`, and `Machine` environment scopes, plus `Get-ChildItem -Filter ".env*"`.
   - Result: Neither `GEMINI_API_KEY` nor `GOOGLE_API_KEY` is currently set in Windows environment variables, and no `.env` / `.env.local` file exists in the repository root.
3. **Official Documentation Check (`ai.google.dev`):**
   - `gemini-embedding-001` supports `google-genai` `client.models.embed_content(...)` with `types.EmbedContentConfig(task_type="RETRIEVAL_DOCUMENT" | "RETRIEVAL_QUERY", output_dimensionality=768)`.
   - `gemini-2.5-flash` is deprecated/retired. Furthermore, earlier Gemini 3 Flash iterations (including `gemini-3.5-flash`) may also be deprecated or rerouted in favor of newer stable Flash model IDs—making live verification via `client.models.list()` against your API key essential before Phase 3/4.

#### Gap Blocking Live Gemini Verification
Because `GEMINI_API_KEY` is not yet set in your environment and `google-genai` is not installed yet, live API calls could **not** be executed automatically in this turn.

### 5. Exact Commands to Complete Live Gemini Verification (Safe — No Secrets Exposed)

Once you are ready to run the live model verification in PowerShell (either right now before Phase 1, or at the start of Phase 1):

1. **Create a Python virtual environment for the backend (keeps global Python clean):**
   ```powershell
   python -m venv backend\.venv
   ```
   *What it does:* Creates an isolated Python environment inside `backend\.venv` so project packages don't conflict with anything else on your computer.

2. **Activate the virtual environment and install ONLY `google-genai`:**
   ```powershell
   .\backend\.venv\Scripts\Activate.ps1
   pip install google-genai
   ```
   *What it does:* Switches `python` and `pip` to your isolated environment and installs Google's official lightweight GenAI SDK (without PyTorch or heavy ML libraries).

3. **Set your API key temporarily in the current PowerShell session (never saved to Git):**
   ```powershell
   $env:GEMINI_API_KEY = Read-Host "Enter GEMINI_API_KEY" -AsSecureString | ForEach-Object { [Runtime.InteropServices.Marshal]::PtrToStringAuto([Runtime.InteropServices.Marshal]::SecureStringToBSTR($_)) }
   ```
   *What it does:* Prompts you privately without echoing your key on screen and stores it only in memory for this terminal session.

4. **Verify SDK version, list available Flash models, test `gemini-3.5-flash`, and test 768-dim `gemini-embedding-001`:**
   ```powershell
   python -c "import importlib.metadata as m; from google import genai; from google.genai import types; print('SDK:', m.version('google-genai')); c = genai.Client(); models = [x.name for x in c.models.list() if 'flash' in x.name.lower() or 'embedding' in x.name.lower()]; print('Models:', models); d = c.models.embed_content(model='gemini-embedding-001', contents='TWWD drilling capacity', config=types.EmbedContentConfig(task_type='RETRIEVAL_DOCUMENT', output_dimensionality=768)); q = c.models.embed_content(model='gemini-embedding-001', contents='How deep can you drill?', config=types.EmbedContentConfig(task_type='RETRIEVAL_QUERY', output_dimensionality=768)); print('Doc dim:', len(d.embeddings[0].values), 'Query dim:', len(q.embeddings[0].values))"
   ```
   *What it does:* Prints the installed `google-genai` version, lists Flash and Embedding models accessible to your API key, and verifies that both `RETRIEVAL_DOCUMENT` and `RETRIEVAL_QUERY` return `768` dimensions without printing your API key.

5. **Test whether `gemini-3.5-flash` accepts a generation request (or identify the exact active Flash model ID from step 4):**
   ```powershell
   python -c "from google import genai; c = genai.Client(); r = c.models.generate_content(model='gemini-3.5-flash', contents='Reply with OK'); print(r.text)"
   ```
   *What it does:* Confirms whether `gemini-3.5-flash` succeeds or returns a deprecation/404 error so we lock the exact active model ID in `backend/app/core/config.py`.

### 6. Troubleshooting Notes (Phase 0)

| Error / Symptom | Likely Cause | Solution |
|---|---|---|
| `GEMINI_API_KEY is NOT set` / `Missing key inputs argument` | No key in PowerShell session or `.env` | Set `$env:GEMINI_API_KEY` in the active terminal or in gitignored `backend/.env` before running Python scripts. |
| `404 NOT_FOUND` or deprecation error on `gemini-3.5-flash` | Model ID retired or not enabled for your project/region | Inspect the output of `c.models.list()` and pick the active stable Flash model ID returned for your key. |
| `Dimension mismatch` (`3072` instead of `768`) | `output_dimensionality=768` omitted on `EmbedContentConfig` | Always pass `output_dimensionality=768` explicitly in both ingestion and query calls. |
| PowerShell `Activate.ps1` execution policy blocked | Windows default script policy | Run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` once, or call `.\backend\.venv\Scripts\python.exe` directly. |

---

## Phase 1 — FastAPI Backend Foundation

### 1. What Is FastAPI?
**FastAPI** is a modern Python web framework used to build REST APIs. For TWWD, it powers our standalone backend service separately from the Next.js frontend. We chose FastAPI because:
- It uses very little memory (critical for Render's 512 MB Free plan).
- It validates incoming and outgoing JSON automatically using Python type hints and **Pydantic**.
- It automatically generates interactive API documentation at `/docs` (Swagger UI).

### 2. Why We Use a Python Virtual Environment (`backend/.venv`)
A **virtual environment** is an isolated Python folder created inside `backend/.venv`. Instead of installing packages into your global Windows Python installation (where different projects can fight over different versions of the same library), every dependency in `backend/requirements.txt` stays cleanly inside `backend/.venv`. Because `.venv/` is listed in `backend/.gitignore`, it is never uploaded to GitHub.

### 3. What Each Phase 1 File Does
- `backend/app/__init__.py` — Tells Python that `app` is an importable package.
- `backend/app/core/__init__.py` — Tells Python that `app/core` is a subpackage of `app`.
- `backend/app/core/config.py` — Defines a `Settings` class using `pydantic-settings` to safely load configuration (`APP_NAME`, `ENVIRONMENT`, `LOG_LEVEL`, `ALLOWED_ORIGINS`) from environment variables or a local `.env` file.
- `backend/app/main.py` — Creates the FastAPI `app`, sets API metadata (`title`, `description`, `version`), configures CORS middleware, and defines `GET /health` and `GET /ready`.
- `backend/requirements.txt` — Lists only the minimal Phase 1 packages (`fastapi`, `uvicorn[standard]`, `pydantic-settings`) so anyone (or Render) can reproduce the exact environment.
- `backend/.env.example` — Safe template showing which environment variables exist and what local values look like (never contains real secrets).
- `backend/.gitignore` — Prevents `.venv/`, `__pycache__/`, and real `.env` files from being tracked by Git.
- `backend/README.md` — Quick-start instructions for setting up and running the backend service.

### 4. What Is CORS (Cross-Origin Resource Sharing)?
Browsers enforce a security rule called the **Same-Origin Policy**. By default, a web page running on `http://localhost:3000` (Next.js) is blocked from reading responses from a backend running on `http://127.0.0.1:8000` (FastAPI) because the port differs—they are different **origins**.
**CORS** (`CORSMiddleware` in `backend/app/main.py`) tells the browser: *"Requests coming from the origins listed in `ALLOWED_ORIGINS` (such as `http://localhost:3000`) are allowed."* In production, we set `ALLOWED_ORIGINS` to the deployed Next.js website URL so random third-party sites cannot call our backend directly from a visitor's browser.

### 5. Beginner-Friendly Commands (Setup, Start, Stop, Test)

1. **Create and activate the virtual environment (run inside `backend/`):**
   ```powershell
   cd backend
   python -m venv .venv
   .\.venv\Scripts\Activate.ps1
   ```
   *What it does:* Creates `backend/.venv` and switches your terminal's `python`/`pip` to use that isolated environment.

2. **Install Phase 1 dependencies:**
   ```powershell
   pip install -r requirements.txt
   ```
   *What it does:* Installs `fastapi`, `uvicorn[standard]`, and `pydantic-settings` into `.venv`.

3. **Start the local FastAPI server:**
   ```powershell
   uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
   ```
   *What it does:* Runs the ASGI web server (`uvicorn`), loads the `app` object from `backend/app/main.py`, listens locally on port `8000`, and automatically restarts whenever you edit a Python file (`--reload`).

4. **Stop the local server:**
   - Press `Ctrl + C` in the terminal running Uvicorn.

5. **Test `/health` and `/ready` from another terminal:**
   ```powershell
   curl.exe -i http://127.0.0.1:8000/health
   curl.exe -i http://127.0.0.1:8000/ready
   ```
   *What it does:* `curl.exe -i` sends an HTTP `GET` request and prints both the HTTP status headers (`200 OK` vs `503 Service Unavailable`) and the JSON response body.
   - `GET /health` returns `200 OK` confirming the FastAPI process is alive.
   - `GET /ready` returns `503 Service Unavailable` with `"database": {"configured": false, "status": "not_configured"}` because Neon PostgreSQL is scheduled for Phase 2.

### 6. Troubleshooting Steps (Phase 1)

| Error / Symptom | Likely Cause | Solution |
|---|---|---|
| `ModuleNotFoundError: No module named 'app'` | `uvicorn` was started from the repo root instead of inside `backend/` | Run `cd backend` first (or pass `--app-dir backend`). |
| `Activate.ps1 cannot be loaded because running scripts is disabled` | Windows PowerShell execution policy | Run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` once, or run `.\backend\.venv\Scripts\python.exe -m uvicorn ...`. |
| `Invoke-RestMethod` throws an error on `/ready` | PowerShell `Invoke-RestMethod` treats HTTP `503` as an exception | Use `curl.exe -i http://127.0.0.1:8000/ready` to inspect non-200 status codes cleanly. |
| Browser shows CORS error from `localhost:3000` | `ALLOWED_ORIGINS` missing exact origin (scheme + host + port) | Verify `http://localhost:3000` is in `ALLOWED_ORIGINS` without a trailing slash. |

---

## Phase 2 — Neon PostgreSQL Database Integration & Contact Persistence

### 1. Core Database Concepts (Beginner-Friendly)

- **What Is PostgreSQL?**
  **PostgreSQL** is a reliable, open-source relational database that stores structured data in tables (rows and columns) with strict rules (`NOT NULL`, `UNIQUE`, `CHECK` constraints) and supports extensions like `pgvector` (already installed at `0.8.7` on Neon).
- **What Is an ORM (Object-Relational Mapping)?**
  An **ORM** lets you work with database tables as regular Python classes and objects instead of hand-writing raw SQL strings everywhere. For example, creating a `ContactInquiry(...)` Python object and calling `db.add(inquiry)` + `db.commit()` inserts a row into the `contact_inquiries` table automatically.
- **What Does SQLAlchemy Do?**
  **SQLAlchemy** is Python's industry-standard database toolkit and ORM. It manages the connection pool (`Engine`), translates Python models (`ContactInquiry`) into safe parameterized SQL (preventing SQL injection), and gives each HTTP request an isolated database session. We chose **synchronous SQLAlchemy** with `psycopg` (v3) because it is simpler to debug, works seamlessly with Alembic, and avoids async event-loop complexity while FastAPI runs sync endpoints safely in a threadpool.
- **What Is a Database Session?**
  A **database session** (`Session` yielded by `get_db()`) is like a single workspace/shopping-cart for one HTTP request: you stage changes (`db.add(...)`), save them together (`db.commit()`), or undo them if something fails (`db.rollback()`), and always close the session (`db.close()`) when the request finishes.
- **Why Do Pooled (`DATABASE_URL`) and Direct (`DATABASE_MIGRATION_URL`) Connections Differ?**
  - **Pooled (`DATABASE_URL`, hostname contains `-pooler`):** Uses Neon's PgBouncer connection pooler to share a small pool of PostgreSQL connections across many fast API requests (`POST /api/v1/contact`, `GET /ready`). This prevents running out of connection slots under traffic.
  - **Direct (`DATABASE_MIGRATION_URL`, no `-pooler`):** Connects directly to PostgreSQL without a transaction pooler in between. Schema migrations (`ALTER TABLE`, `CREATE TABLE`, transactional DDL locks) require a direct session so Alembic locks and migration state stay 100% consistent.
- **What Are Alembic Migrations?**
  **Alembic** is version control for your database schema. Instead of editing tables manually in a dashboard, each schema change is stored as a numbered Python file under `backend/alembic/versions/` (such as `0001_create_contact_inquiries.py`) with `upgrade()` and `downgrade()` steps. Note that our initial migration creates **only** `contact_inquiries` and intentionally leaves the pre-installed `vector` (`pgvector`) extension untouched.

### 2. How a Contact Inquiry Moves From Request to Database Row

```text
POST /api/v1/contact (JSON body)
  │
  ▼ 1. Pydantic Validation (app/schemas/contact.py: ContactInquiryCreate)
  │    - Trims whitespace, validates email format, enforces min/max lengths
  │    - Rejects automated bot submissions if hidden `website` honeypot is filled
  │
  ▼ 2. Dependency Injection (app/db/session.py: get_db)
  │    - Opens one SQLAlchemy Session from the pooled Neon Engine (SSL required)
  │
  ▼ 3. Service Layer (app/services/contact.py: create_contact_inquiry)
  │    - Generates a unique reference code (e.g. TWWD-2026-A1B2C3D4)
  │    - Creates ContactInquiry ORM object -> db.add() -> db.commit() -> db.refresh()
  │
  ▼ 4. HTTP 201 Created Response (ContactInquiryResponse)
       - Returns id, reference_code, status ("new"), created_at, and confirmation message
```

*(Note: No public `GET /api/v1/contact` listing route exists—visitor inquiries stay private until admin authentication is added.)*

### 3. New & Updated Files in Phase 2
- `backend/requirements.txt` — Adds `sqlalchemy`, `psycopg[binary]`, `alembic`, and `email-validator`.
- `backend/requirements-dev.txt` — Adds test-only tools (`pytest`, `httpx`).
- `backend/.env.example` — Documents `DATABASE_URL` (pooled) and `DATABASE_MIGRATION_URL` (direct) placeholders.
- `backend/app/core/config.py` — Loads optional DB URLs and connection-pool limits safely.
- `backend/app/db/base.py` — Shared SQLAlchemy `Base` class for models and Alembic.
- `backend/app/db/models.py` — `ContactInquiry` ORM model (`contact_inquiries` table) and `generate_reference_code()`.
- `backend/app/db/session.py` — `normalize_postgres_url()` (enforces `postgresql+psycopg://` + `sslmode=require`), pooled engine, `get_db()`, and `check_database_health()`.
- `backend/app/schemas/contact.py` — Pydantic request/response schemas and honeypot spam validation.
- `backend/app/services/contact.py` — Persistence service with reference-code retry protection.
- `backend/app/api/routes/health.py` & `contact.py` — Real `/ready` DB check (`SELECT 1` + `pgvector` version) and `POST /api/v1/contact`.
- `backend/alembic.ini`, `backend/alembic/env.py`, `backend/alembic/versions/0001_create_contact_inquiries.py` — Alembic migration setup using `DATABASE_MIGRATION_URL`.
- `backend/tests/` — Automated tests using isolated in-memory SQLite + mocked `/ready` checks (live Neon tests run only after `backend/.env` is configured).

### 4. Exact Steps to Configure `backend/.env` and Run Migrations

1. **Create `backend/.env` from the template (never commit `.env`):**
   ```powershell
   Copy-Item backend\.env.example backend\.env
   ```
   *What it does:* Copies the safe template to `backend/.env` (which is ignored by `backend/.gitignore`).

2. **Edit `backend/.env` locally in VS Code / Notepad** and paste:
   - `DATABASE_URL` = your **pooled** Neon connection string (the one with `-pooler` in the host).
   - `DATABASE_MIGRATION_URL` = your **direct** Neon connection string (the one without `-pooler` in the host).
   - Keep `?sslmode=require` at the end of both URLs.

3. **Preview the SQL Alembic will run (safe read-only offline check):**
   ```powershell
   cd backend
   .\.venv\Scripts\python.exe -m alembic upgrade head --sql
   ```
   *What it does:* Prints the exact `CREATE TABLE contact_inquiries` SQL without modifying Neon yet.

4. **Apply the migration to Neon PostgreSQL (only after `.env` is configured and approved):**
   ```powershell
   .\.venv\Scripts\python.exe -m alembic upgrade head
   ```
   *What it does:* Connects via `DATABASE_MIGRATION_URL`, creates `contact_inquiries` + `alembic_version` in Neon, and leaves the pre-installed `vector` extension untouched.

5. **Run automated tests:**
   ```powershell
   .\.venv\Scripts\python.exe -m pytest backend\tests -v
   ```
   *What it does:* Runs all validation, URL-SSL normalization, Alembic script, and isolated SQLite contact persistence tests.

### 5. Troubleshooting Guidance (Phase 2)

| Error / Symptom | Likely Cause | Solution |
|---|---|---|
| `DATABASE_MIGRATION_URL is not set` | `backend/.env` was not created or variable name has a typo | Copy `backend/.env.example` to `backend/.env` and verify exact key names. |
| `SSL connection is required` | Connection string lacks SSL or disables it | Ensure `?sslmode=require` is present (`normalize_postgres_url` also enforces `sslmode=require`). |
| `password authentication failed` or `could not translate host name` | Wrong password or stale branch host in `.env` | Re-copy the pooled and direct URIs from Neon branch `production` (`neondb`). |
| `alembic` fails with `No module named 'app'` | Run outside `backend/` without path | Run `cd backend` first; `alembic/env.py` also adds `backend/` to `sys.path`. |
| Neon connection times out after idle period | Neon auto-suspends idle compute for a few seconds | `pool_pre_ping=True` and `connect_timeout=10` automatically wake and reconnect. |

---


---

## Phase 3 — RAG Knowledge Base & Gemini Integration

### Step 2.1 — Install Gemini SDK and pgvector Python Package

**Status: Partially Completed — December 6, 2026**

### 1. What Did We Install?

We installed two Python packages inside the existing `backend/.venv` virtual environment:

| Package | Installed version | Purpose |
|---|---:|---|
| `google-genai` | 3.7.0 | Google's official Python SDK for communicating with Gemini models and generating text embeddings |
| `pgvector` | 0.5.1 | Allows SQLAlchemy and Python to work with PostgreSQL vector data |

### 2. What Is the Google GenAI SDK?

An SDK (Software Development Kit) is a collection of tools that makes it easier for developers to communicate with an external service.

The `google-genai` package lets our Python backend communicate with Google's Gemini API.

For TWWD, we will use it for two AI tasks:

1. **Text embeddings:** Convert approved company knowledge into numerical vectors for semantic search.
2. **Text generation:** Allow the AI assistant to generate answers using retrieved TWWD information.

Example of the SDK import:

```python
from google import genai
from google.genai import types
```

Creating a client:

```python
client = genai.Client()
```

The client will use the Gemini API key configured securely in the backend environment. We have not made any live API calls in this installation step.

### 3. What Is pgvector?

A normal PostgreSQL database stores information such as names, emails, phone numbers, and messages.

A vector database also stores numerical representations of text called **embeddings**.

For example:

```text
Question:
"How deep can TWWD drill?"

Embedding:
[0.12, -0.45, 0.78, ...]
```

The vector represents semantic information rather than ordinary readable text.

The Neon database already has the PostgreSQL `vector` extension installed. The Python `pgvector` package allows our SQLAlchemy models to define and work with vector columns.

Our planned embedding configuration is:

```text
Model: gemini-embedding-001
Dimensions: 768
Database type: VECTOR(768)
```

**Important distinction:**
- PostgreSQL `vector` extension: installed on the Neon database.
- Python `pgvector` package: installed in `backend/.venv`.
- They work together, but they are not the same installation.

### 4. Why Did We Choose These Packages?

We selected these packages because the backend will run with a limited memory budget (Render Free plan: 512 MB).

Gemini performs embedding and generation remotely through Google's API. This avoids running large local machine-learning models.

We deliberately did not install:
- PyTorch
- SentenceTransformers
- Local embedding models

This keeps the backend dependency footprint smaller.

### 5. How Did We Install Them?

From the repository's `backend/` directory, we used the existing virtual environment:

```powershell
.\.venv\Scripts\python.exe -m pip install google-genai pgvector
```

We checked dependency compatibility before installation using pip's dry-run mode.

The dry run reported no dependency conflicts.

### 6. Why Pin Exact Package Versions?

In `backend/requirements.txt`, we added:

```text
# Phase 3 Gemini SDK & pgvector Dependencies
google-genai==3.7.0
pgvector==0.5.1
```

Pinning versions means another developer or deployment environment can install the same versions rather than unexpectedly receiving newer releases.

This improves reproducibility and makes debugging easier.

### 7. How Did We Verify Installation?

We verified the installed package versions and imported the required classes:

```python
import importlib.metadata as metadata
from google import genai
from google.genai import types
from pgvector.sqlalchemy import Vector

print(metadata.version("google-genai"))
print(metadata.version("pgvector"))
```

Expected versions:

```text
3.7.0
0.5.1
```

The imports succeeded.

We also ran the existing backend tests:

```powershell
.\.venv\Scripts\python.exe -m pytest tests -v
```

Result:

```text
13 passed
```

### 8. What Did We Not Do Yet?

This step only installed dependencies.

We did not:
- Configure or expose a Gemini API key.
- Make live Gemini API calls.
- Create database migrations.
- Create document or embedding tables.
- Implement the document ingestion pipeline.
- Modify frontend files.
- Commit or push these changes.

These tasks belong to subsequent Phase 3 steps.

### 9. Learning Checkpoint

Make sure you understand these concepts before continuing:

- **SDK:** A developer toolkit for communicating with an external service.
- **Embedding:** A numerical representation of text meaning.
- **Vector:** A list of numerical values.
- **Dimensions:** The number of values in an embedding (768 in our planned configuration).
- **pgvector:** PostgreSQL extension and associated Python tooling for storing and searching vectors.
- **Dependency pinning:** Fixing a package to a specific version.
- **Virtual environment:** An isolated Python environment for project dependencies.

---

### Step 2.2 — Gemini API Configuration & Live Model Verification

**Status: Completed — December 6, 2026**

#### 1. Configuration & `.env` Loading Inspection
- `backend/app/core/config.py` uses `pydantic-settings` (`SettingsConfigDict(env_file=".env", extra="ignore")`). Because `extra="ignore"` ignores keys not yet declared on `Settings`, `GEMINI_API_KEY` is safely present in `backend/.env` (`53` characters detected via `python-dotenv`, never printed or logged) and will be added as an explicit typed field on `Settings` in the next Phase 3 step alongside `backend/.env.example`.

#### 2. Beginner-Friendly Concepts
- **API Key (`GEMINI_API_KEY`):** A private credential string that authenticates your backend with Google's Gemini servers and tracks usage/billing. It must stay strictly in gitignored `backend/.env` or hosting environment variables—never in frontend code, Git commits, logs, or chat output.
- **Model IDs:** Specific version names identifying which AI model handles your request (e.g., `gemini-embedding-001` for converting text to vectors vs. `gemini-3.8-flash` for fast text generation). Model catalogs evolve over time, so we verify live availability with `client.models.list()` instead of guessing.
- **Embedding Task Types (`RETRIEVAL_DOCUMENT` vs. `RETRIEVAL_QUERY`):**
  - `RETRIEVAL_DOCUMENT` optimizes embeddings for stored knowledge-base passages (company profile, projects, equipment).
  - `RETRIEVAL_QUERY` optimizes embeddings for short visitor questions so they match relevant stored passages accurately.
- **Vector Dimensions (`768`):** The exact length of the floating-point array returned for each text chunk or question. Explicitly setting `output_dimensionality=768` guarantees both stored `document_chunks` (`VECTOR(768)`) and runtime query embeddings match.
- **Thinking Tokens (`thoughts_token_count`):** Modern reasoning Flash models (such as `gemini-3.8-flash`) use internal thinking tokens before producing visible answer text. If `max_output_tokens` is set too low (for example `16` or `128`), the model can hit `FinishReason.MAX_TOKENS` before completing its visible reply—so production RAG generation should allocate an adequate `max_output_tokens` budget (e.g., `1024+`).

#### 3. Live Verification Results (`google-genai==3.7.0`)
- **Credential check:** `backend/.env` exists; `GEMINI_API_KEY` detected (`True`, `53` chars, value not exposed).
- **Available Embedding Models Discovered:** `models/gemini-embedding-001`, `models/gemini-embedding-2`.
- **Available Flash Generation Models Discovered:** `models/gemini-2.5-flash`, `models/gemini-2.5-flash-lite`, `models/gemini-2.5-flash-image`, `models/gemini-3.1-flash-lite`, `models/gemini-3.1-flash-image`, `models/gemini-3.1-flash-lite-image`, `models/gemini-3.5-flash`, `models/gemini-3.5-flash-lite`, `models/gemini-omni-flash-preview`, `models/gemini-3.6-flash`, `models/gemini-3.7-flash`, `models/gemini-3.8-flash`.
- **Embedding Verification (`gemini-embedding-001`, `output_dimensionality=768`):**
  - `RETRIEVAL_DOCUMENT` → `768` `float` dimensions (Verified).
  - `RETRIEVAL_QUERY` → `768` `float` dimensions (Verified).
- **Generation Verification (`gemini-3.8-flash`):**
  Model discovery: gemini-3.8-flash appeared in the model listing.

Initial generation probes with max_output_tokens=16 and 128 did not produce a complete visible response; one returned FinishReason.MAX_TOKENS.

A subsequent generation attempt with max_output_tokens=512 was interrupted by an Antigravity individual quota limit. An earlier request also encountered a server capacity error (503).

Result: Flash text generation is NOT yet verified successfully. Model listing confirms discovery, not successful generation.

Retry generation verification when the available tool quota and model capacity permit it. Do not mark this test complete until a request returns a complete response.

---

### Milestone 1 — RAG Database Models & Alembic Migration 0002

**Status: Implemented Locally (Migration Not Applied to Neon Yet) — December 6, 2026**

In this milestone, we added the SQLAlchemy ORM models (`Document` and `DocumentChunk` in `backend/app/db/models.py`) and Alembic migration `0002_create_documents_and_chunks.py` to prepare PostgreSQL for TWWD's future RAG knowledge base—while leaving `contact_inquiries`, Neon data, and ingestion/embedding logic untouched.

#### 1. `documents` vs. `document_chunks` (Why Two Tables?)
Instead of stuffing an entire Markdown file into one giant vector row, a RAG knowledge base splits storage into a **parent table** (`documents`) and a **child table** (`document_chunks`):

- **`documents` (one row per source file):** Tracks file-level identity and change detection: `source_path` (unique path like `knowledge_base/company_profile.md`), `title`, `content_hash` (64-character SHA-256 fingerprint), `version` (starts at `1` and increments when updated), `metadata` (`JSONB`), and `created_at` / `updated_at` timestamps. If an approved document has not changed, comparing `content_hash` lets future ingestion skip re-embedding it.
- **`document_chunks` (many rows per document):** Stores the smaller searchable passages cut from a document: `chunk_index` (`0, 1, 2, ...`), `content` (passage text), `metadata` (`JSONB`, e.g., section heading), `embedding` (`VECTOR(768)`), and `created_at`. Breaking long documents into focused chunks lets vector search retrieve *just the relevant paragraph* for a visitor's question instead of sending the whole file to Gemini.

#### 2. UUID Primary Keys & Foreign Keys (`ON DELETE CASCADE`)
- **UUID (`Uuid(as_uuid=True)`):** Unlike auto-incrementing integers (`1, 2, 3`), a **UUID** (e.g., `550e8400-e29b-41d4-a716-446655440000`) is a globally unique 128-bit identifier generated safely in Python (`uuid.uuid4`) before insertion. It avoids ID collisions across environments and does not leak row counts.
- **Foreign Key (`document_id -> documents.id`):** Links every `document_chunks` row back to its parent `documents` row so PostgreSQL guarantees a chunk cannot point to a non-existent document.
- **`ON DELETE CASCADE`:** When a parent `Document` is deleted (or replaced during re-ingestion), PostgreSQL automatically deletes all of its child `DocumentChunk` rows so orphaned chunks are never left behind.

#### 3. `JSONB` Metadata (and `doc_metadata` / `chunk_metadata` in Python)
- **`JSONB` (Binary JSON in PostgreSQL):** Stores flexible key-value metadata (for example `{"category": "services", "section": "Borehole Drilling"}`) in a fast, parsed binary format inside PostgreSQL without requiring a new migration for every optional tag.
- **Why Python uses `doc_metadata` / `chunk_metadata`:** In SQLAlchemy, `Base.metadata` is a reserved attribute holding table definitions. Naming the Python attributes `doc_metadata` and `chunk_metadata` while mapping both to the database column `"metadata"` keeps the SQL schema clean without colliding with SQLAlchemy's `DeclarativeBase`.
- **SQLite Test Compatibility:** In `models.py`, `JSONB().with_variant(JSON(), "sqlite")` compiles to real `JSONB` on PostgreSQL/Neon while falling back to standard `JSON` when unit tests run against in-memory SQLite.

#### 4. `Vector(768)` Embedding Column
- `embedding` uses `pgvector.sqlalchemy.Vector(768)` (compiled to `VECTOR(768)` in PostgreSQL).
- Each row stores the 768 floating-point numbers produced by `gemini-embedding-001` (`output_dimensionality=768`). Locking the column to `768` dimensions makes PostgreSQL reject mismatched vector lengths at write time.

#### 5. Indexes & Constraints (And Why No HNSW Index Yet)
- **Constraints enforce data rules at the database level:**
  - `uq_documents_source_path`: Prevents duplicate rows for the same `source_path`.
  - `uq_document_chunks_document_id_chunk_index`: Prevents two chunks in the same document from sharing the same `chunk_index`.
  - `ck_documents_version_positive` (`version >= 1`), `ck_documents_content_hash_length` (`length(content_hash) = 64`), and `ck_document_chunks_chunk_index_non_negative` (`chunk_index >= 0`): Catch invalid values even outside Python.
- **Indexes speed up lookups:**
  - `ix_documents_content_hash` and `ix_documents_updated_at` on `documents`.
  - `ix_document_chunks_document_id` and `ix_document_chunks_created_at` on `document_chunks` (in addition to the unique B-tree index backing `uq_documents_source_path`).
- **Why no HNSW index yet:** An HNSW approximate nearest-neighbor vector index is only needed once we implement vector retrieval and tune distance operators (such as cosine distance) in a later milestone. Deferring it keeps Milestone 1 focused strictly on core table structure.

#### 6. What Migration `0002` Changes
- File: `backend/alembic/versions/0002_create_documents_and_chunks.py`
- Revision: `0002_documents_and_chunks` (revises `0001_contact_inquiries`)
- **`upgrade()`:** Creates `documents`, `document_chunks`, their primary keys, unique constraints, check constraints, `ON DELETE CASCADE` foreign key, and B-tree indexes—while leaving `contact_inquiries` and the pre-installed Neon `vector` extension untouched.
- **`downgrade()`:** Drops `document_chunks` indexes and table first, then `documents` indexes and table (reverse dependency order), cleanly returning the schema to `0001_contact_inquiries`.

---

### Milestone 2 — Markdown Document Chunking Service

**Status: Implemented & Tested — December 6, 2026**

In Milestone 2, we built a reusable, Markdown-aware chunking service in `backend/app/services/chunking.py` that divides TWWD's seven approved knowledge-base files (`backend/knowledge_base/*.md`) into structured, retrieval-ready chunks without modifying the source documents, database schema, or Gemini API integration yet.

#### 1. What Is Document Chunking?
**Document chunking** is the process of breaking a long document (such as TWWD's 229-line `projects.md` or 139-line `equipment.md`) into smaller, self-contained passages called **chunks**. Each chunk keeps enough surrounding context—such as its Markdown headings (`##`, `###`) and source metadata—to make sense on its own when retrieved later.

#### 2. Why RAG Systems Need Chunking
A Retrieval-Augmented Generation (RAG) chatbot cannot search or send entire multi-page catalogs accurately for every question:
- **Focused Retrieval:** An embedding vector represents the average meaning of a piece of text. If an entire 26-project file is compressed into one vector, a question like *"Did TWWD drill a 450m geothermal well in Filwuha?"* gets diluted by 25 unrelated projects. Smaller chunks (~300–350 tokens) let vector search match the exact relevant project passage.
- **Prompt & Memory Efficiency:** Sending only the top retrieved chunks to Gemini keeps API latency low, stays within token budgets, and avoids feeding irrelevant facts into the answer.
- **Fact Integrity:** Keeping each equipment entry, service, or project record intact inside a chunk preserves numbers, units (`750 m`, `500 Meters`, `240 kW`), and bilingual English/Amharic titles accurately.

#### 3. How Our Chunking Algorithm Works
Instead of slicing raw characters blindly every *N* characters (which cuts mid-word or mid-table), `chunk_markdown_document()` uses a multi-stage Markdown pipeline:

1. **Title & Section Parsing (`parse_markdown_sections`):**
   - Extracts the document title from the `# H1` heading (`extract_document_title`).
   - Walks line by line while ignoring `#` characters inside fenced code blocks (` ``` `) and tracks the active heading hierarchy (`heading_path`, e.g., `("TWWD Drilling Equipment & Construction Materials", "Drilling Equipment & Operations (`drilling-air`)", "1. PRD Truck-Mounted Drilling Rig (`prd-drilling-rig`)")`).
2. **Atomic Block Extraction (`_split_into_atomic_blocks`):**
   - Breaks each section body into structural blocks so formatting is preserved:
     - **Fenced code blocks**
     - **Markdown tables** (kept whole, or split by row with the table header repeated via `_split_oversized_table`)
     - **List items + nested sub-bullets** (e.g., `- **Specifications:**` stays attached to its indented bullet lines)
     - **Paragraphs / blockquotes**
3. **Bilingual Token Estimation & Safe Long-Section Splitting (`estimate_tokens`, `split_sentences`, `_expand_oversized_blocks`):**
   - Estimates tokens locally with zero external tokenizer downloads: Latin/numeric runs count at ~1 token per 5 characters, Ethiopic/Amharic character runs (`\u1200–\u137F`, etc.) count at ~1 token per 2 characters (reflecting subword tokenization of Ge'ez script), and punctuation clusters count conservatively.
   - If a single paragraph exceeds the chunk budget, `split_sentences()` splits at English (`.`, `!`, `?`) and Amharic (`።`, `፧`, `፨`) sentence boundaries while protecting decimals (`750.5`), numbered headings (`01.`), and title abbreviations (`Mr.`, `B.Sc.`). Unpunctuated mega-strings fall back to word/character slicing (`_split_by_words`).
4. **Cohesive Subsection Grouping & Chunk Packing (`_group_section_blocks`):**
   - Small-to-medium subsections (like a single project in `projects.md` or one equipment item in `equipment.md`) are grouped as whole units so a single entity is not split mid-list across chunks.
   - Units are packed toward `target_tokens=325` and bounded by `max_tokens=350`, breaking cleanly at major `##` section transitions once `min_merge_tokens=120` is reached.
5. **Boundary Overlap (`_extract_overlap_blocks`):**
   - Between consecutive chunks, the trailing complete units or sentences totaling ~40–50 tokens (`overlap_tokens=45`) are carried forward into the start of the next chunk, preserving continuity across boundaries without cutting sentences in half.

#### 4. How Chunk Size and Overlap Affect Retrieval
- **Chunk Size (`target_tokens=325`, `max_tokens=350`):**
  - *Too small (e.g., 50 tokens):* Chunks lose context—a bullet like `- **Depth:** 500 Meters` gets separated from which client or project it belongs to.
  - *Too large (e.g., 1,000+ tokens):* Too many unrelated topics share one embedding vector, reducing search precision.
  - *Our 300–350 token target:* Fits 1–2 complete project/equipment cards or a full technical section with clear headings and units.
- **Overlap (`overlap_tokens=45`, roughly 40–50 tokens):**
  - Acts like a sliding bookmark between consecutive chunks so facts near a split boundary appear in both chunks and are not missed during similarity search.

#### 5. How Headings and Metadata Are Preserved
Every chunk is returned as a `DocumentChunkData` object containing both rendered Markdown (`content`, including its parent `##` and `###` headings) and a `metadata` dictionary designed to map directly into `DocumentChunk.chunk_metadata` (`JSONB`) in Milestone 3:

```json
{
  "source_path": "knowledge_base/company_profile.md",
  "document_title": "TWWD Company Profile & Operational Metrics",
  "section_heading": "Maximum Drilling Rig Capacity (`750m` — Rated Equipment Capacity)",
  "heading_path": [
    "TWWD Company Profile & Operational Metrics",
    "Key Operational Metrics",
    "Maximum Drilling Rig Capacity (`750m` — Rated Equipment Capacity)"
  ],
  "sections": [
    "Company Identity & Licensing",
    "Maximum Drilling Rig Capacity (`750m` — Rated Equipment Capacity)",
    "Deepest Completed Borehole (`500m` — Actual Completed Well)",
    "Completed Projects Count"
  ],
  "chunk_index": 1,
  "token_count": 334,
  "char_count": 1220,
  "has_overlap": true,
  "overlap_tokens": 45,
  "languages": ["en", "am"]
}
```

*(Note: `languages` automatically records `"en"` for Latin script and `"am"` for Ethiopic/Amharic script—for example `["en", "am"]` on `company_profile.md`, `contact.md`, `services.md`, and `testimonials.md`. `overlap_tokens` measures the carried-over body text tokens from the previous chunk and excludes repeated Markdown structural headings, while `token_count` counts the full rendered chunk including all headings so `max_tokens` is always respected.)*

#### 6. How the Chunking Service Fits Into the Backend Architecture
```text
backend/knowledge_base/*.md  (7 approved source files — never modified)
        │
        ▼
app/services/chunking.py     (Milestone 2: pure text -> DocumentChunkData[])
        │
        ▼  [Future Milestone 3+]
Gemini Embedding Service     (gemini-embedding-001 -> 768-dim float vectors)
        │
        ▼
app/db/models.py             (Document + DocumentChunk -> Neon PostgreSQL)
```
Keeping chunking as a stateless service in `backend/app/services/chunking.py` (with zero database or Gemini API dependencies) makes it fast to test offline and easy to reuse from future ingestion scripts or admin endpoints.

#### 7. Files Created or Modified in Milestone 2
- **Created:** `backend/app/services/chunking.py` — Markdown-aware chunking service, configuration/output dataclasses, bilingual token estimator, and file helper.
- **Created:** `backend/tests/test_chunking.py` — Automated unit tests covering edge cases and all seven approved knowledge-base files.
- **Modified:** `docs/LEARNING_GUIDE.md` — Added this Milestone 2 engineering guide and updated the Phase Log.

*(No source knowledge-base files, database models, Alembic migrations, or dependency files were modified.)*

#### 8. Important Functions & Classes in `backend/app/services/chunking.py`
| Symbol | Responsibility |
|---|---|
| `ChunkingConfig` | Validated configuration dataclass (`target_tokens=325`, `max_tokens=350`, `overlap_tokens=45`, `min_merge_tokens=120`). |
| `DocumentChunkData` | Immutable output dataclass holding `chunk_index`, `content`, `token_count`, `source_path`, `document_title`, `section_heading`, `heading_path`, and `metadata`. |
| `estimate_tokens(text)` | Deterministic English + Amharic token estimator requiring no external BPE package. |
| `detect_languages(text)` | Detects `"en"` and `"am"` scripts present in a chunk. |
| `split_sentences(text)` | Splits English (`.`, `!`, `?`) and Amharic (`።`, `፧`, `፨`) prose while protecting decimals and abbreviations. |
| `parse_markdown_sections(text)` | Parses `#`–`######` headings into `MarkdownSection` items with `heading_path` hierarchy. |
| `chunk_markdown_document(content, ...)` | Core reusable chunker producing ordered `DocumentChunkData` items with metadata and boundary overlap. |
| `chunk_markdown_file(file_path, ...)` | Reads a UTF-8 `.md` file from disk, computes a clean POSIX `source_path`, and runs `chunk_markdown_document`. |

#### 9. How to Run and Understand the Tests
Run all backend tests (or just the chunking suite) from the repository root:

```powershell
# Run the full backend test suite (33 tests)
.\backend\.venv\Scripts\python.exe -m pytest backend\tests -v

# Run only Milestone 2 chunking tests (12 tests)
.\backend\.venv\Scripts\python.exe -m pytest backend\tests\test_chunking.py -v
```

What `backend/tests/test_chunking.py` verifies:
- **Empty & heading-only inputs:** Returns `[]` safely without crashing.
- **Invalid config validation:** Rejects `target_tokens <= 0`, `max_tokens < target_tokens`, or invalid/negative `overlap_tokens` and `min_merge_tokens`.
- **Skipped headings & fenced code blocks:** Confirms `# H1` → `### H3` never emits a fake duplicate `##` heading, `#` lines inside code fences are ignored as headings, and oversized code blocks preserve opening/closing fences across splits.
- **Bilingual sentence splitting & overlap:** Confirms `Mr.`, `B.Sc.`, `750.5 m` stay intact, Amharic `።` boundaries split cleanly, and consecutive English and Amharic chunks carry boundary overlap.
- **Heading, list, and metadata preservation:** Confirms nested specs, numbers, `overlap_tokens`, and `metadata` fields persist cleanly in SQLAlchemy `Document` / `DocumentChunk` models.
- **Long English & Amharic sections, long headings & tables:** Confirms long prose, grouped subsections with long headings + overlap, 34-row Markdown tables (repeating table headers), and unpunctuated runs stay within `max_tokens`.
- **All 7 approved TWWD documents (exact line preservation):** Verifies every file in `backend/knowledge_base/` chunks into ordered `0..N-1` chunks (`<= 350` tokens each) with zero missing lines and zero unexpected duplicate lines outside the intentional overlap prefix.

#### 10. What We Learned, Post-Review Corrections & Remaining Limitations
- **What we learned:** Real-world technical Markdown mixes English headings, Amharic translations, nested spec lists, and abbreviations (`B.Sc.`, `750.5 m`). Grouping small subsections intact prevents project/equipment cards from splitting awkwardly across chunks, and counting Ethiopic characters carefully prevents Amharic sections from exceeding token limits.
- **Post-review corrections applied:**
  - Tracked `parent_h2` explicitly on `MarkdownSection` so `# H1` followed by `### H3` never emits a duplicate `##` heading.
  - Corrected `estimate_tokens()`'s docstring to match its exact `ceil(len / 5)`, `ceil(len / 2)`, and `ceil(len / 3)` implementation.
  - Enforced `max_tokens` strictly using full rendered header + overlap + body accounting (`fit_overlap_for_blocks()` and `start_new_chunk_with_unit()`), and recomputed `overlap_tokens` from the actual retained overlap blocks.
  - Corrected the `company_profile.md` sample metadata JSON above (`char_count: 1220`, 4 `sections` entries).
- **Remaining limitations (acceptable for Milestone 2):**
  - `estimate_tokens()` is a deterministic heuristic rather than Gemini's exact SentencePiece tokenizer, so actual API token counts may differ slightly.
  - `detect_languages()` detects `"en"` from any `[A-Za-z]` character, meaning a purely Amharic document containing an English URL or Markdown code fence language tag (e.g., ````python`) will report `["en", "am"]`.
- **What comes next (Milestone 3+):** Connect `chunk_markdown_file()` to the Gemini embedding service (`gemini-embedding-001`, `output_dimensionality=768`, `task_type="RETRIEVAL_DOCUMENT"`) and persist `Document` + `DocumentChunk` rows into Neon PostgreSQL via SQLAlchemy.

---

### Milestone 3 — Gemini Embedding Service

**Status: Implemented & Tested (Mocked Unit Tests; No Neon Writes Yet) — December 6, 2026**

In Milestone 3, we implemented the synchronous Gemini embedding service in `backend/app/services/embeddings.py` and declared explicit Gemini settings in `backend/app/core/config.py` and `backend/.env.example`. This service converts English and Amharic text chunks or user questions into validated 768-dimensional vectors using `gemini-embedding-001`.

#### 1. What Is an Embedding?
An **embedding** is a fixed-length list of floating-point numbers (for example `[0.018, -0.042, 0.091, ...]`) that represents the *semantic meaning* of text. Unlike keyword matching (which fails when a visitor asks about `"water well capacity"` instead of `"borehole depth"`), embeddings place texts with similar meanings close together in vector space.

#### 2. How Text Becomes a Numerical Vector
1. Our backend validates that the input text is non-empty (English, Amharic, or mixed).
2. The `google-genai` SDK sends the text over HTTPS to Google's Gemini Embeddings API (`gemini-embedding-001`).
3. The model encodes the text's meaning into a 768-number `float` array.
4. Our service validates that the returned array has length `768` and only finite numbers (`math.isfinite`) before returning an `EmbeddingResult` or `ChunkEmbeddingResult`.

#### 3. Why We Chose `gemini-embedding-001`
- **Verified availability:** Live Phase 3 pre-checks confirmed `models/gemini-embedding-001` is active for our API key and supports `output_dimensionality=768`.
- **Multilingual support:** Handles both English and Amharic queries/passages in the same embedding space.
- **Zero local RAM overhead:** Runs remotely via Google's API instead of loading PyTorch or local embedding models inside Render's 512 MB memory limit.

#### 4. What 768 Dimensions Mean
Each vector returned by our service contains **768 floating-point coordinates**. Using `768` dimensions (via `output_dimensionality=768`) instead of larger defaults saves storage and vector-index memory in PostgreSQL while matching the `Vector(768)` column defined in `backend/app/db/models.py` (`DocumentChunk.embedding`). Both `EmbeddingConfig` and `_validate_embedding_vectors()` strictly enforce `768` dimensions so a mismatched vector can never reach the database.

#### 5. Document Embeddings vs. Query Embeddings
Even though both produce 768-dimensional vectors, knowledge-base passages and user search questions serve opposite roles:
- **Document embeddings (`embed_document`, `embed_documents`, `embed_chunks`):** Represent multi-sentence reference passages from `backend/knowledge_base/*.md` (and may carry the document's `title`).
- **Query embeddings (`embed_query`):** Represent short, often conversational visitor questions (e.g., *"How deep can TWWD drill?"* or *"ጥቁር ውሃ እስከ ስንት ሜትር ይቆፍራል?"*).

#### 6. Retrieval Task Types (`RETRIEVAL_DOCUMENT` vs. `RETRIEVAL_QUERY`)
Gemini's `EmbedContentConfig` accepts a `task_type` hint (`EmbeddingTaskType` enum in `embeddings.py`):
- **`RETRIEVAL_DOCUMENT`:** Optimizes embeddings for stored knowledge-base chunks during ingestion (supports `title` metadata).
- **`RETRIEVAL_QUERY`:** Optimizes embeddings for runtime search queries so they align closely with the stored document vectors (never sends `title`).

#### 7. How the Google Gen AI SDK Works (`google-genai==3.7.0`)
In `embeddings.py`, `create_genai_client()` creates a `genai.Client(api_key=..., http_options=types.HttpOptions(timeout=timeout_ms))` (note that `HttpOptions.timeout` is in **milliseconds**). Requests call:

```python
client.models.embed_content(
    model="gemini-embedding-001",
    contents=payload,  # single str or list[str] for batched chunks
    config=genai_types.EmbedContentConfig(
        task_type=task_type.value,
        output_dimensionality=768,
        title=title if task_type == EmbeddingTaskType.RETRIEVAL_DOCUMENT else None,
    ),
)
```

Batching consecutive chunks (`batch_size=32`) reduces HTTP round-trips when preparing multiple chunks from the same document.

#### 8. How API Keys Are Configured Securely
- `backend/app/core/config.py` declares `GEMINI_API_KEY: str | None = None`, `GEMINI_EMBEDDING_MODEL: str = "gemini-embedding-001"`, and `GEMINI_EMBEDDING_DIMENSIONS: int = 768` on `Settings`, loaded from environment variables or gitignored `backend/.env`.
- `backend/.env.example` documents safe placeholder values without real secrets.
- `get_gemini_api_key()` raises `EmbeddingConfigurationError` if the key is missing or blank, and **never logs or includes the key string in logs or exception messages**.

#### 9. How the Service Handles Errors
`backend/app/services/embeddings.py` uses explicit exception types and retry classification:
- **`EmbeddingConfigurationError`:** Missing/blank `GEMINI_API_KEY`, invalid model name, or dimensions != `768`.
- **`EmbeddingValidationError`:** Empty/whitespace input text, empty chunk list, wrong vector count, wrong dimension count, or non-finite (`NaN`/`Inf`) values (never retried).
- **Transient retries (`_classify_api_exception` + `_embed_batch_with_retry`):** Automatically retries `genai_errors.ServerError` (5xx), `genai_errors.ClientError` with status `408` or `429` (rate limits), and `httpx.TimeoutException` / `httpx.TransportError` / `TimeoutError` / `ConnectionError` with exponential backoff (`retry_backoff_seconds * (2 ** attempt)`).
- **Non-retryable `EmbeddingAPIError`:** Client errors such as `400`, `401`, `403`, or `404` fail fast on attempt 1 without wasted retries or secret leakage.

#### 10. Functions & Classes in `backend/app/services/embeddings.py`
| Symbol | Responsibility |
|---|---|
| `EmbeddingTaskType` | Enum separating `RETRIEVAL_DOCUMENT` and `RETRIEVAL_QUERY`. |
| `EmbeddingConfig` | Validated config dataclass (`gemini-embedding-001`, `768` dims, timeout, retries, batch size) with `from_settings()`. |
| `EmbeddingResult` / `ChunkEmbeddingResult` | Typed output dataclasses holding validated 768-dim `float` vectors (and linked `DocumentChunkData`). |
| `get_gemini_api_key()` / `create_genai_client()` | Securely reads `GEMINI_API_KEY` from `Settings` and builds a timeout-configured `genai.Client`. |
| `_validate_embedding_vectors()` | Verifies vector count, exact `768` length, numeric type, and `math.isfinite`. |
| `_classify_api_exception()` | Separates transient 5xx/429/network failures from non-retryable 4xx errors without leaking secrets. |
| `GeminiEmbeddingService` | Synchronous service providing `embed_text()`, `embed_document()`, `embed_documents()`, `embed_query()`, and `embed_chunks()`. |
| `embed_document()`, `embed_query()`, `embed_chunks()` | Module-level convenience helpers matching `contact.py` and `chunking.py`. |

#### 11. How to Run and Understand the Tests
All automated embedding tests use `MagicMock` / `monkeypatch`—no real Gemini API calls are made:

```powershell
# Run the full backend test suite (45 tests)
.\backend\.venv\Scripts\python.exe -m pytest backend\tests -v

# Run only Milestone 3 embedding tests (12 tests)
.\backend\.venv\Scripts\python.exe -m pytest backend\tests\test_embeddings.py -v
```

`backend/tests/test_embeddings.py` verifies:
- Config validation (`768` dimensions required, positive timeout/batch size, non-negative retries).
- Missing `GEMINI_API_KEY` raises `EmbeddingConfigurationError`.
- `create_genai_client()` converts timeout seconds to milliseconds (`HttpOptions.timeout`).
- `embed_document()` and `embed_query()` send `RETRIEVAL_DOCUMENT` (with `title`) and `RETRIEVAL_QUERY` (without `title`) at `768` dimensions.
- English and Amharic strings pass through cleanly.
- Empty/whitespace inputs raise `EmbeddingValidationError` with zero API calls.
- Invalid dimensions (`3072`), empty responses, and `NaN` values raise `EmbeddingValidationError`.
- Transient `503 ServerError`, `ReadTimeout`, and `429` errors retry with exponential backoff; `403` fails fast on attempt 1 without leaking the API key in logs or exceptions.
- `embed_chunks()` batches Milestone 2 `DocumentChunkData` objects by `batch_size` and `document_title`.

#### 12. How This Service Connects to Milestone 2
Milestone 2 (`app/services/chunking.py`) turns Markdown files into `DocumentChunkData` objects. Milestone 3 (`embed_chunks()`) accepts those exact `DocumentChunkData` objects, groups consecutive chunks by `document_title`, calls `gemini-embedding-001` with `task_type="RETRIEVAL_DOCUMENT"` and `output_dimensionality=768`, and outputs `ChunkEmbeddingResult` pairs ready for storage.

#### 13. Why Database Ingestion Belongs to Milestone 4
Keeping embedding generation separate from PostgreSQL writes keeps each layer clean and independently testable:
- Milestone 3 can be tested purely with mocked SDK calls (no database transactions needed).
- Milestone 4 will combine Milestone 1 (`Document`, `DocumentChunk`), Milestone 2 (`chunk_markdown_file`), and Milestone 3 (`embed_chunks`) inside an idempotent ingestion pipeline that checks `content_hash`, replaces stale chunks atomically, and writes real 768-dim vectors into Neon.

---

### Milestone 4 — Secure Document Ingestion Pipeline

**Status: Implemented & Tested Locally (Mocked Gemini + SQLite Tests; No Production Neon Writes Yet) — December 6, 2026**

In Milestone 4, we connected Milestone 2 (`chunking.py`), Milestone 3 (`embeddings.py`), and Milestone 1 (`Document` and `DocumentChunk` ORM models) inside a secure, idempotent ingestion service at `backend/app/services/ingestion.py`.

#### 1. Ingestion Workflow (End-to-End Flow)
```text
backend/knowledge_base/*.md (7 approved files, read-only)
   │
   ▼ 1. Safe Discovery & Path Validation (discover_approved_knowledge_files, resolve_safe_source_path, validate_source_path)
   │    - Confirms .md files resolve strictly inside knowledge_base/ (rejects escaping symlinks)
   │    - Validates normalized relative .md source_path before DB or embedding calls
   │    - Normalizes line endings (\r\n -> \n) and computes 64-char SHA-256 hash
   │
   ▼ 2. Idempotency Check (documents.source_path + content_hash)
   │    - If unchanged and chunks exist (and force=False) -> status="skipped" (0 API calls)
   │
   ▼ 3. Chunking & Remote Embedding BEFORE DB Mutation
   │    - chunk_markdown_document() -> 38 chunks across all 7 files
   │    - GeminiEmbeddingService.embed_chunks() -> 768-dim RETRIEVAL_DOCUMENT vectors
   │    - _validate_embedded_chunks() enforces exact count, 768 dims, finite floats
   │
   ▼ 4. Atomic SQLAlchemy Transaction (Document + DocumentChunk)
        - New doc: insert Document (version=1) -> flush -> insert chunks -> commit
        - Updated doc: increment version, delete old chunks -> flush -> insert new chunks -> commit
        - Any SQLAlchemyError -> db.rollback() + IngestionDatabaseError
```

#### 2. How Duplicate & Repeated Ingestion Is Prevented
- **Batch-level uniqueness:** `ingest_files()` resolves every file path relative to `base_dir` and rejects duplicate `source_path` entries within the same batch (`IngestionValidationError`).
- **Content-hash idempotency:** `compute_content_hash()` calculates a 64-character SHA-256 digest over LF-normalized UTF-8 text. If a `Document` row already exists for `source_path` with the same `content_hash` and stored chunks (`> 0`), `ingest_document()` returns `status="skipped"` without calling Gemini or writing to PostgreSQL.
- **Safe updates (`version` increment):** When content changes (or `force=True`), `Document.version` increments (`existing.version + 1`), existing `DocumentChunk` rows are deleted and flushed (preventing collisions on `uq_document_chunks_document_id_chunk_index`), and the new chunks are inserted with matching `content_hash` and `document_version` in `chunk_metadata`.

#### 3. Transaction Handling & Failure Safety
- **Embed before mutating the DB:** Chunking and Gemini embedding calls run *before* any database inserts, updates, or chunk deletions. If Gemini returns an error (`IngestionEmbeddingError`) or invalid vector dimensions (`IngestionValidationError`), existing database rows remain completely untouched.
- **Atomic commit & rollback:** Document and chunk persistence is grouped into a SQLAlchemy transaction. SQLAlchemy errors handled within the persistence transaction trigger `db.rollback()` and are raised as `IngestionDatabaseError`. This protects the existing document and chunks against partial updates during the handled transaction failures.
- **Per-document transactions in multi-file runs:** `ingest_knowledge_base()` commits each approved document atomically in deterministic filename order, so an error on a later document never loses earlier committed documents and re-running skips already-committed files.

#### 4. Security Controls
- **Path traversal, symlink-escape & file-type enforcement:** `discover_approved_knowledge_files()` verifies each approved file resolves inside the actual `knowledge_base` directory (rejecting symlinks resolving outside `knowledge_base/`, even if still inside `backend/`), `resolve_safe_source_path()` verifies `.md` files reside inside `base_dir`, and `validate_source_path()` enforces a normalized POSIX-relative `.md` `source_path` in `ingest_document()` (rejecting absolute paths, Windows drive paths, `..` traversal, backslashes, and invalid formats) before any DB or Gemini calls.
- **Strict vector validation:** `_validate_embedded_chunks()` rejects mismatched vector counts, dimensions != `768`, or non-finite floats before any database write.
- **Secret-safe logging:** Logs only `source_path`, status, version, chunk counts, and exception class names (`twwd.ingestion`)—never `GEMINI_API_KEY`, `DATABASE_URL`, or credentials.
- **Factual integrity:** Reads the seven approved Markdown files under `backend/knowledge_base/` read-only without introducing unverified facts or conflating the rig's `750m` rated capacity with `500m` completed depth.

#### 5. Important Functions & Classes in `backend/app/services/ingestion.py`
| Symbol | Responsibility |
|---|---|
| `compute_content_hash(content)` | Computes LF-normalized 64-char SHA-256 hex digest. |
| `validate_source_path(source_path)` | Enforces a normalized POSIX-relative `.md` `source_path` before DB or API calls. |
| `resolve_safe_source_path(file_path, base_dir)` | Blocks path traversal and validates `.md` file existence. |
| `discover_approved_knowledge_files(...)` | Verifies approved `.md` files exist and resolve inside `knowledge_base_dir`. |
| `ingest_document(db, ...)` | Idempotent single-document chunking, embedding, validation, and atomic DB persistence. |
| `ingest_file(...)` / `ingest_files(...)` | File-reading and deduplicated multi-file batch orchestration. |
| `ingest_knowledge_base(db, ...)` | Orchestrates ingestion of all 7 approved TWWD documents. |
| `_run_cli()` | CLI entrypoint (`python -m app.services.ingestion [--dry-run] [--force]`). |

#### 6. How to Run and Verify
```powershell
# Safe local dry-run (validates and chunks all 7 files; zero Gemini or DB calls)
cd backend
.\.venv\Scripts\python.exe -m app.services.ingestion --dry-run

# Run focused Milestone 4 ingestion tests (mocked Gemini + in-memory SQLite)
cd ..
.\backend\.venv\Scripts\python.exe -m pytest backend\tests\test_ingestion.py -v
```

*(Production Neon ingestion requires explicit approval and configured `DATABASE_URL` + `GEMINI_API_KEY` in `backend/.env`.)*

#### 7. Bug-Fix Note: Initializing Chunk Metadata Copies (`_build_chunk_metadata()`)
- **Why uninitialized `metadata` raises an error:** Python requires `metadata` to be bound before using subscript assignment such as `metadata["content_hash"] = ...`. If the name is undefined, Python raises `NameError`; if it is a local variable accessed before assignment, Python raises `UnboundLocalError`.
- **Why `dict(chunk.metadata)` creates a separate dictionary:** Calling `dict(chunk.metadata)` constructs a new shallow-copy `dict` at a different memory reference rather than aliasing `metadata = chunk.metadata`.
- **Preserving chunker output while adding ingestion fields:** Copying `chunk.metadata` keeps Milestone 2's original chunk metadata intact while allowing Milestone 4 to attach `content_hash`, `document_version`, `embedding_model`, and `embedding_dimensions` to the returned dictionary stored in `DocumentChunk.chunk_metadata`.
- **Why test non-mutation of the original dictionary:** Testing that `chunk.metadata` stays unchanged catches aliasing bugs (`metadata = chunk.metadata`) where mutating the returned dict would silently corrupt caller-owned `DocumentChunkData` objects across retries or shared chunk lists.

---
## Phase Log (Updated After Each Phase)

- **Phase 0:** Documentation and company-facts verification checklist created; Python and credential pre-check completed. Gemini embedding model `gemini-embedding-001` verified at 768 dimensions for both retrieval task types. Flash generation remains unverified due to capacity and quota interruptions.

- **Phase 1:** Standalone `backend/` FastAPI foundation, typed settings (`config.py`), CORS configuration, `/health`, and truthful `/ready` implemented and tested locally in `backend/.venv`.

- **Phase 2 (Completed — Verified on Neon):** SQLAlchemy, `psycopg[binary]`, and Alembic setup; `ContactInquiry` model and `POST /api/v1/contact` implemented. Neon migration `0001_contact_inquiries` successfully applied and verified. Database schema and indexes confirmed, pgvector 0.8.7 preserved, health and readiness endpoints returned HTTP 200, and contact API returned HTTP 201 with successful Neon persistence verification and test-record cleanup. Automated tests: 13 passed.

- **Phase 3 — Knowledge Base and RAG Milestones:**
  - *Milestone 1 (Completed — Applied to Neon):* Added `Document` and `DocumentChunk` ORM models plus Alembic migration `0002_documents_and_chunks` (21 tests passing, committed at `917634c`).
  - *Milestone 2 (Completed & Committed — `6c3916c`):* Implemented reusable Markdown-aware chunking service (`backend/app/services/chunking.py`) supporting English and Amharic, heading and metadata preservation, and all seven approved knowledge-base documents (33 tests passing).
  - *Milestone 3 (Completed & Committed):* Added typed Gemini settings and synchronous embedding service (`backend/app/services/embeddings.py`) using `google-genai==3.7.0`, `gemini-embedding-001`, 768-dimensional validation, retrieval task types, retry handling, and mocked unit tests (45 tests passing).
  - *Milestone 4 (Implementation and local verification completed; Git checkpoint pending):* Implemented secure, idempotent knowledge-base ingestion service and CLI (`backend/app/services/ingestion.py`) with SHA-256 change detection, transaction handling, source-path validation, and knowledge-base directory symlink containment checks. Full backend test suite: 80 passed.

- **Phase 4:** Pending.