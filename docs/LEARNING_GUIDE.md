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

## Phase Log (Updated After Each Phase)

- **Phase 0:** Documentation & company-facts verification checklist created; Python/credential pre-check completed; live Gemini SDK check pending user API key configuration.
- **Phase 1:** Standalone `backend/` FastAPI foundation, typed settings (`config.py`), CORS configuration, `/health`, and truthful `/ready` implemented and tested locally in `backend/.venv`.
- **Phase 2 (Completed — Verified on Neon):** SQLAlchemy + `psycopg[binary]` + Alembic setup, `ContactInquiry` model, and `POST /api/v1/contact` implemented. Neon migration `0001_contact_inquiries` successfully applied and verified. Database schema and indexes confirmed, pgvector 0.8.7 preserved, `/health` and `/ready` returned HTTP 200, and contact API returned HTTP 201 with successful Neon persistence verification and test-record cleanup. Automated tests: 13 passed.
- **Phase 3 (In Progress):** Live Gemini verification: API key detection successful; model listing successful; gemini-embedding-001 verified at 768 dimensions for both retrieval task types. Flash generation remains unverified because of capacity/quota interruptions.
- Phase 4–7: Pending.
