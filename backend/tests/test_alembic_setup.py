"""Tests verifying Alembic migration script integrity without touching Neon."""

from pathlib import Path
from alembic.config import Config
from alembic.script import ScriptDirectory


def test_alembic_has_single_head_migration() -> None:
    backend_dir = Path(__file__).resolve().parents[1]
    alembic_cfg = Config(str(backend_dir / "alembic.ini"))
    alembic_cfg.set_main_option("script_location", str(backend_dir / "alembic"))

    script = ScriptDirectory.from_config(alembic_cfg)
    heads = script.get_heads()
    assert heads == ["0001_contact_inquiries"]
