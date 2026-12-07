# Tikur Wuha Well Drilling & Related Work PLC

A bilingual company website and AI-assisted information platform for **Tikur Wuha Well Drilling & Related Work PLC**, a Grade One Water Well Drilling & Rehabilitation General Contractor based in Addis Ababa, Ethiopia.

The project combines a Next.js frontend with a FastAPI backend, Neon PostgreSQL, and pgvector to support the company's digital presence and the planned retrieval-augmented generation (RAG) knowledge assistant.

## Project Overview

The website presents the company's services, equipment, projects, and contact information in English and Amharic.

The backend provides the foundation for contact inquiry management and the AI knowledge-base pipeline.

### Company Information

- **Company:** Tikur Wuha Well Drilling & Related Work PLC
- **Location:** Bole Sub-City, Woreda 06, Addis Ababa, Ethiopia
- **Established:** July 2024
- **Contractor classification:** Grade One Water Well Drilling & Rehabilitation General Contractor
- **Certificate number:** WWDC/1/260
- **Paid-up capital:** ETB 6,000,000

The company's drilling rig has a **rated drilling capacity of 750 m**. Its deepest completed borehole documented in the project data is **500 m**. These are different measurements and should not be confused.

Company information displayed on the website is maintained in `src/lib/twwd-data.ts`, the approved source of truth for the site's company data.

## Technology Stack

### Frontend

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Lucide React

### Backend

- Python
- FastAPI
- SQLAlchemy
- Alembic
- Pydantic Settings
- PostgreSQL
- Neon
- pgvector
- Google Gen AI SDK

### AI Knowledge Base

- Gemini Embeddings (`gemini-embedding-001`)
- 768-dimensional embedding vectors
- Document ingestion and chunking
- PostgreSQL persistence with pgvector

### Deployment Targets

- Frontend: Vercel
- Backend: Render
- Database: Neon PostgreSQL

These are the project's intended deployment platforms; deployment and production readiness are separate project milestones.

## Website Pages and Routes

| Route | Description |
|---|---|
| `/` | Homepage |
| `/about` | Company information |
| `/equipment` | Drilling equipment and technical capabilities |
| `/projects` | Project portfolio |
| `/contact` | Contact and inquiry form |
| `/api/chat` | Frontend AI chat route |

The website also supports English and Amharic interfaces.

## Repository Structure

```text
tikur-wuha-website/
├── backend/
│   ├── alembic/
│   │   └── versions/
│   ├── app/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── schemas/
│   │   └── services/
│   ├── knowledge_base/
│   ├── tests/
│   ├── .env.example
│   ├── alembic.ini
│   ├── requirements.txt
│   └── requirements-dev.txt
├── docs/
│   └── LEARNING_GUIDE.md
├── public/
├── src/
│   ├── app/
│   ├── components/
│   └── lib/
│       └── twwd-data.ts
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

Install the following before running the project:

- Node.js 20.9 or later
- npm
- Python 3.11 or later
- Git
- A Neon PostgreSQL database for database-backed backend features
- A Google Gemini API key for embedding generation

### 1. Clone the Repository

```bash
git clone https://github.com/hawaebrahimhamid/tikur-wuha-website.git
cd tikur-wuha-website
```

### 2. Run the Frontend

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

Other frontend commands:

```bash
npm run build
npm run start
npm run lint
```

## Backend Setup

### 1. Create a Python Virtual Environment

From the repository root:

```powershell
cd backend

python -m venv .venv

.\.venv\Scripts\Activate.ps1
```

If PowerShell blocks environment activation, you can invoke the environment's Python executable directly using:

```powershell
.\.venv\Scripts\python.exe
```

### 2. Install Dependencies

Install application dependencies:

```powershell
pip install -r requirements.txt
```

Install development and test dependencies:

```powershell
pip install -r requirements-dev.txt
```

### 3. Configure Environment Variables

Create your local environment file:

```powershell
Copy-Item .env.example .env
```

Edit `backend/.env` and provide the required credentials for the features you intend to run.

Important environment variables:

| Variable | Purpose |
|---|---|
| `APP_NAME` | Backend application name |
| `APP_VERSION` | Backend version |
| `ENVIRONMENT` | Runtime environment |
| `LOG_LEVEL` | Application logging level |
| `ALLOWED_ORIGINS` | Permitted frontend origins |
| `DATABASE_URL` | Runtime database connection |
| `DATABASE_MIGRATION_URL` | Direct database connection for Alembic |
| `GEMINI_API_KEY` | Google Gemini API key |
| `GEMINI_EMBEDDING_MODEL` | Embedding model |
| `GEMINI_EMBEDDING_DIMENSIONS` | Embedding vector dimensions |

**Database connection guidance**

- `DATABASE_URL` is intended for application runtime access and uses the pooled Neon connection.
- `DATABASE_MIGRATION_URL` is intended for Alembic migrations and uses the direct Neon connection.
- Both database URLs must contain valid credentials and point to the intended database.
- Do not commit `.env` or expose database credentials or API keys.
- The `.env.example` file contains placeholders only.

### 4. Run Database Migrations

From the `backend` directory, configure `DATABASE_MIGRATION_URL` in `.env`, then run:

```powershell
alembic upgrade head
```

The current migration history is:

| Revision | Purpose |
|---|---|
| `0001_contact_inquiries` | Creates the contact inquiry table and indexes |
| `0002_documents_and_chunks` | Creates document and document chunk tables, including 768-dimensional embeddings |

Useful migration commands:

```powershell
alembic current
alembic history
```

The migration environment uses the direct migration connection and enables SSL for non-SQLite database connections.

The existing pgvector extension is preserved by the migrations rather than recreated.

### 5. Start the Backend

From the `backend` directory:

```powershell
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

The backend runs locally at:

```text
http://127.0.0.1:8000
```

Interactive API documentation (Swagger UI):

```text
http://127.0.0.1:8000/docs
```

Health-check endpoints:

| Endpoint | Purpose |
|---|---|
| `GET /health` | Application liveness check |
| `GET /ready` | Application readiness check |

Test the endpoints from PowerShell:

```powershell
curl.exe -i http://127.0.0.1:8000/health
curl.exe -i http://127.0.0.1:8000/ready
```

## Knowledge Base Ingestion

The backend includes a document ingestion CLI for processing the approved knowledge-base documents stored in `backend/knowledge_base/`.

The ingestion workflow supports:

- Reading and validating source documents
- Splitting documents into chunks
- Generating Gemini embeddings
- Persisting documents and chunks in PostgreSQL
- Using SHA-256 content hashes to identify unchanged documents
- Avoiding unnecessary re-embedding of unchanged content

Run a dry-run first to validate the documents and chunking process without generating embeddings or writing to the database:

```powershell
python -m app.services.ingestion --dry-run
```

Run ingestion with database persistence and embedding generation:

```powershell
python -m app.services.ingestion
```

To force re-embedding, including documents whose content hash has not changed:

```powershell
python -m app.services.ingestion --force
```

The normal ingestion workflow requires valid `DATABASE_URL` and `GEMINI_API_KEY` configuration.

## Testing

Run the backend test suite from the `backend` directory:

```powershell
python -m pytest
```

The test dependencies are installed through:

```powershell
pip install -r requirements-dev.txt
```

## Development Progress

The project is being developed in milestones.

| Milestone | Scope | Status |
|---|---|---|
| 1 | Backend foundation and configuration | Completed |
| 2 | Database models and migrations | Completed |
| 3 | Knowledge-base chunking and Gemini embeddings | Completed |
| 4 | Secure knowledge-base ingestion | Completed |
| 5 | RAG retrieval and backend chat API | Upcoming |
| 6 | Frontend and backend AI integration | Upcoming |
| 7 | Deployment preparation and production verification | Upcoming |

The backend currently includes database migrations, document ingestion, and embedding persistence. The complete RAG retrieval and chat API are not yet represented as completed milestones.

## Documentation

Additional project learning and implementation notes are maintained in:

```text
docs/LEARNING_GUIDE.md
```

## Security Notes

- Keep API keys, database credentials, and other secrets in local environment variables.
- Never commit `.env` files.
- Use the pooled database connection for application runtime and the direct connection for migrations.
- Validate and review knowledge-base documents before ingestion.
- Do not expose internal database credentials or sensitive configuration in frontend code or public documentation.

## License

This repository is maintained for the Tikur Wuha Well Drilling & Related Work PLC website and its associated development work.
