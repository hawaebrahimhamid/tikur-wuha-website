"""Tests verifying Alembic migration script integrity without touching Neon."""

import io
from pathlib import Path

from alembic.config import Config
from alembic.migration import MigrationContext
from alembic.operations import Operations
from alembic.script import ScriptDirectory


def _get_script_directory() -> ScriptDirectory:
    backend_dir = Path(__file__).resolve().parents[1]
    alembic_cfg = Config(str(backend_dir / "alembic.ini"))
    alembic_cfg.set_main_option("script_location", str(backend_dir / "alembic"))
    return ScriptDirectory.from_config(alembic_cfg)


def test_alembic_has_single_head_migration() -> None:
    script = _get_script_directory()
    heads = script.get_heads()
    assert heads == ["0002_documents_and_chunks"]


def test_alembic_revision_chain_from_0001_to_0002() -> None:
    script = _get_script_directory()
    revisions = list(script.walk_revisions(base="base", head="heads"))
    assert [rev.revision for rev in revisions] == [
        "0002_documents_and_chunks",
        "0001_contact_inquiries",
    ]
    rev_0002 = script.get_revision("0002_documents_and_chunks")
    rev_0001 = script.get_revision("0001_contact_inquiries")
    assert rev_0002 is not None and rev_0002.down_revision == "0001_contact_inquiries"
    assert rev_0001 is not None and rev_0001.down_revision is None


def test_migration_0002_upgrade_and_downgrade_postgresql_ddl() -> None:
    script = _get_script_directory()
    rev_0002 = script.get_revision("0002_documents_and_chunks")
    assert rev_0002 is not None
    module = rev_0002.module

    upgrade_buf = io.StringIO()
    upgrade_ctx = MigrationContext.configure(
        dialect_name="postgresql",
        opts={"as_sql": True, "output_buffer": upgrade_buf},
    )
    downgrade_buf = io.StringIO()
    downgrade_ctx = MigrationContext.configure(
        dialect_name="postgresql",
        opts={"as_sql": True, "output_buffer": downgrade_buf},
    )

    orig_op = module.op
    try:
        module.op = Operations(upgrade_ctx)
        module.upgrade()
        module.op = Operations(downgrade_ctx)
        module.downgrade()
    finally:
        module.op = orig_op

    upgrade_sql = upgrade_buf.getvalue()
    downgrade_sql = downgrade_buf.getvalue()

    assert "CREATE TABLE documents" in upgrade_sql
    assert "CREATE TABLE document_chunks" in upgrade_sql
    assert "metadata JSONB" in upgrade_sql
    assert "embedding VECTOR(768) NOT NULL" in upgrade_sql
    assert "ON DELETE CASCADE" in upgrade_sql
    assert "uq_documents_source_path" in upgrade_sql
    assert "uq_document_chunks_document_id_chunk_index" in upgrade_sql
    assert "HNSW" not in upgrade_sql.upper()
    assert "EXTENSION" not in upgrade_sql.upper()

    assert "DROP TABLE document_chunks;" in downgrade_sql
    assert "DROP TABLE documents;" in downgrade_sql
    assert downgrade_sql.index("DROP TABLE document_chunks;") < downgrade_sql.index(
        "DROP TABLE documents;"
    )
    assert "EXTENSION" not in downgrade_sql.upper()
