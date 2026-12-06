"""Focused unit tests for the Markdown-aware RAG document chunking service."""

from collections import Counter
from pathlib import Path

import pytest

from app.db.models import Document, DocumentChunk
from app.services.chunking import (
    ChunkingConfig,
    chunk_markdown_document,
    chunk_markdown_file,
    estimate_tokens,
    parse_markdown_sections,
    split_sentences,
)

KNOWLEDGE_BASE_DIR = Path(__file__).resolve().parents[1] / "knowledge_base"
EXPECTED_KNOWLEDGE_FILES = (
    "company_profile.md",
    "contact.md",
    "equipment.md",
    "leadership.md",
    "projects.md",
    "services.md",
    "testimonials.md",
)


def test_chunk_empty_and_whitespace_documents_safely() -> None:
    assert chunk_markdown_document("", source_path="empty.md") == []
    assert chunk_markdown_document("   \n\n\t  ", source_path="blank.md") == []
    assert (
        chunk_markdown_document("# Title Only\n\n## Empty Section\n", source_path="headings.md")
        == []
    )


def test_chunking_config_validation() -> None:
    with pytest.raises(ValueError):
        ChunkingConfig(target_tokens=0)
    with pytest.raises(ValueError):
        ChunkingConfig(target_tokens=350, max_tokens=300)
    with pytest.raises(ValueError):
        ChunkingConfig(target_tokens=300, max_tokens=350, overlap_tokens=350)
    with pytest.raises(ValueError):
        ChunkingConfig(target_tokens=300, max_tokens=350, overlap_tokens=-1)
    with pytest.raises(ValueError):
        ChunkingConfig(target_tokens=300, max_tokens=350, min_merge_tokens=-1)


def test_skipped_heading_level_h1_to_h3_does_not_duplicate_heading() -> None:
    markdown = """# TWWD Technical Notes

### Drilling Fluid Standards

Bentonite and polymer mud circulation stabilizes borehole walls in loose alluvium.
"""
    sections = parse_markdown_sections(markdown)
    assert len(sections) == 1
    assert sections[0].heading == "Drilling Fluid Standards"
    assert sections[0].heading_level == 3
    assert sections[0].parent_h2 is None

    chunks = chunk_markdown_document(markdown, source_path="knowledge_base/skipped.md")
    assert len(chunks) == 1
    content = chunks[0].content
    heading_lines = [line for line in content.splitlines() if line.startswith("#")]
    assert heading_lines == ["### Drilling Fluid Standards"]
    assert chunks[0].heading_path == ("TWWD Technical Notes", "Drilling Fluid Standards")


def test_fenced_code_blocks_ignore_heading_lines_and_preserve_fences_on_split() -> None:
    markdown_with_fence = """# Backend Setup

## Sample Shell Script

```bash
# This comment must not become an H1 heading
## This comment must not become an H2 heading
echo "TWWD drilling API ready"
```

After the script, verify `/health`.
"""
    sections = parse_markdown_sections(markdown_with_fence)
    assert [s.heading for s in sections] == ["Sample Shell Script"]
    chunks = chunk_markdown_document(
        markdown_with_fence,
        source_path="knowledge_base/code_sample.md",
    )
    assert len(chunks) == 1
    assert "# This comment must not become an H1 heading" in chunks[0].content
    assert "## This comment must not become an H2 heading" in chunks[0].content

    # Oversized fenced code block must split safely while keeping opening/closing fences.
    code_lines = "\n".join(
        f"print('Borehole log line {i}: depth={100 + i}m, yield=12L/s')"
        for i in range(1, 55)
    )
    oversized_code_md = f"# Rig Telemetry\n\n## Log Export\n\n```python\n{code_lines}\n```"
    cfg = ChunkingConfig(target_tokens=200, max_tokens=240, overlap_tokens=30)
    code_chunks = chunk_markdown_document(
        oversized_code_md,
        source_path="knowledge_base/oversized_code.md",
        config=cfg,
    )
    assert len(code_chunks) >= 2
    for chunk in code_chunks:
        assert chunk.token_count <= cfg.max_tokens
        assert "```python" in chunk.content
        assert chunk.content.count("```") >= 2
        assert chunk.content.rstrip().endswith("```")


def test_sentence_splitter_preserves_abbreviations_decimals_and_amharic() -> None:
    english = (
        "Mr. Mohammed Jemal holds a B.Sc. in Applied Geology. "
        "The rig is rated up to 750.5 m depth by TWWD PLC. "
        "It supports 24/7 operations!"
    )
    en_sentences = split_sentences(english)
    assert len(en_sentences) == 3
    assert en_sentences[0].startswith("Mr. Mohammed Jemal holds a B.Sc.")
    assert "750.5 m" in en_sentences[1]

    amharic = (
        "ጥቁር ውሃ የውሃ ጉድጓድ ቁፋሮ በጋራ በሰራናቸው ስራዎች ጥራት አሳይቷል።"
        "ሰራተኞቻቸው በከፍተኛ ጥንቃቄ ሰርተው አስረክበውናል።"
    )
    am_sentences = split_sentences(amharic)
    assert len(am_sentences) == 2
    assert am_sentences[0].endswith("።")
    assert am_sentences[1].endswith("።")


def test_normal_markdown_chunking_preserves_headings_lists_numbers_and_metadata() -> None:
    markdown = """# TWWD Drilling Overview

## Operational Standards

- **Rated Capacity:** up to 750 m
- **Deepest Completed Borehole:** 500 m (Birhan Goah Real Estate)
- **Specifications:**
  - Borehole diameter: 6-24 inches
  - Continuous operations: 24/7 two-shift schedule

## Service Guarantee

TWWD delivers hydrogeological surveys, deep borehole drilling, and pumping tests across Ethiopia.
"""
    chunks = chunk_markdown_document(
        markdown,
        source_path="knowledge_base/sample.md",
    )
    assert len(chunks) == 1
    chunk = chunks[0]
    assert chunk.chunk_index == 0
    assert chunk.source_path == "knowledge_base/sample.md"
    assert chunk.document_title == "TWWD Drilling Overview"
    assert chunk.section_heading == "Operational Standards"
    assert chunk.heading_path == ("TWWD Drilling Overview", "Operational Standards")
    assert "750 m" in chunk.content
    assert "500 m" in chunk.content
    assert "6-24 inches" in chunk.content
    assert chunk.metadata["token_count"] == chunk.token_count
    assert chunk.metadata["char_count"] == len(chunk.content)
    assert chunk.metadata["chunk_index"] == 0
    assert chunk.metadata["has_overlap"] is False
    assert chunk.metadata["overlap_tokens"] == 0
    assert chunk.metadata["languages"] == ["en"]


def test_long_english_section_splits_within_bounds_with_overlap() -> None:
    sentences = [
        f"Sentence {idx}: TWWD completed deep borehole project #{idx} at {200 + idx} meters with certified yield testing."
        for idx in range(1, 40)
    ]
    markdown = "# Long Technical Report\n\n## Hydrogeological Field Notes\n\n" + " ".join(
        sentences
    )

    config = ChunkingConfig(target_tokens=325, max_tokens=350, overlap_tokens=45)
    chunks = chunk_markdown_document(
        markdown,
        source_path="knowledge_base/long_report.md",
        config=config,
    )

    assert len(chunks) >= 3
    for idx, chunk in enumerate(chunks):
        assert chunk.chunk_index == idx
        assert chunk.token_count <= config.max_tokens
        assert "## Hydrogeological Field Notes" in chunk.content
        assert chunk.source_path == "knowledge_base/long_report.md"
        if idx > 0:
            assert chunk.metadata["has_overlap"] is True
            assert 20 <= chunk.metadata["overlap_tokens"] <= 55

    # Verify consecutive chunks share trailing/leading sentence overlap.
    for prev, curr in zip(chunks, chunks[1:]):
        prev_tail_sentences = split_sentences(prev.content)[-2:]
        assert any(sent in curr.content for sent in prev_tail_sentences)


def test_amharic_and_bilingual_long_text_chunking() -> None:
    amharic_sentences = [
        f"ዓረፍተ ነገር {idx}፦ ጥቁር ውሃ የውሃ ጉድጓድ ቁፋሮ በኢትዮጵያ ውስጥ እስከ 750 ሜትር ጥልቀት የመቆፈር አቅም አለው።"
        for idx in range(1, 30)
    ]
    markdown = "# የጥቁር ውሃ አገልግሎቶች\n\n## ጥልቅ የውሃ ጉድጓድ ቁፋሮ\n\n" + " ".join(
        amharic_sentences
    )

    config = ChunkingConfig(target_tokens=325, max_tokens=350, overlap_tokens=45)
    chunks = chunk_markdown_document(
        markdown,
        source_path="knowledge_base/amharic_sample.md",
        config=config,
    )

    assert len(chunks) >= 2
    for idx, chunk in enumerate(chunks):
        assert chunk.chunk_index == idx
        assert chunk.token_count <= config.max_tokens
        assert "am" in chunk.metadata["languages"]
        assert "## ጥልቅ የውሃ ጉድጓድ ቁፋሮ" in chunk.content
        if idx > 0:
            assert chunk.metadata["has_overlap"] is True
            assert 20 <= chunk.metadata["overlap_tokens"] <= 55

    # Verify consecutive Amharic chunks share trailing/leading Amharic sentence overlap.
    for prev, curr in zip(chunks, chunks[1:]):
        prev_amharic_sents = [
            s for s in split_sentences(prev.content) if "ጥቁር ውሃ" in s and s.endswith("።")
        ]
        assert prev_amharic_sents
        assert any(sent in curr.content for sent in prev_amharic_sents[-2:])


def test_long_headings_grouped_subsections_and_overlap_respect_max_tokens() -> None:
    long_h2 = "Comprehensive Hydrogeological Borehole Drilling Operations " * 5
    long_h3 = "Detailed Field Engineering Specifications And Construction Standards " * 4
    first_sub = "### Baseline Well Records\n\n" + " ".join(
        f"Record {i}: TWWD completed a {200 + i}m deep water borehole with 100% acceptance."
        for i in range(1, 22)
    )
    grouped_bullets = "\n".join(
        f"- **Technical Specification {i}:** Verified pumping discharge and sanitary seal at {100 + i * 15} meters."
        for i in range(1, 11)
    )
    markdown = (
        f"# TWWD Field Manual\n\n"
        f"## {long_h2.strip()}\n\n"
        f"{first_sub}\n\n"
        f"### {long_h3.strip()}\n\n"
        f"{grouped_bullets}"
    )

    for cfg in (
        ChunkingConfig(target_tokens=325, max_tokens=350, overlap_tokens=45),
        ChunkingConfig(target_tokens=160, max_tokens=190, overlap_tokens=40, min_merge_tokens=60),
    ):
        chunks = chunk_markdown_document(
            markdown,
            source_path="knowledge_base/long_headings.md",
            config=cfg,
        )
        assert len(chunks) >= 2
        for chunk in chunks:
            assert chunk.token_count <= cfg.max_tokens
            assert chunk.metadata["token_count"] == chunk.token_count


def test_oversized_table_and_unpunctuated_long_text_are_handled_safely() -> None:
    table_rows = "\n".join(
        f"| Project {i:02d} | {150 + i * 10} m | Addis Ababa Zone {i} | 100% |"
        for i in range(1, 35)
    )
    table_md = (
        "# Borehole Table\n\n## Summary Matrix\n\n"
        "| Project | Depth | Location | Status |\n"
        "| --- | --- | --- | --- |\n"
        f"{table_rows}"
    )
    config = ChunkingConfig(target_tokens=325, max_tokens=350, overlap_tokens=45)
    table_chunks = chunk_markdown_document(
        table_md,
        source_path="knowledge_base/table.md",
        config=config,
    )
    assert len(table_chunks) >= 2
    for chunk in table_chunks:
        assert chunk.token_count <= config.max_tokens
        assert "| Project | Depth | Location | Status |" in chunk.content
        assert "| --- | --- | --- | --- |" in chunk.content

    # Single unpunctuated run of 600 words should still split safely below max_tokens.
    unpunctuated = "# Unstructured\n\n" + " ".join(["groundwater"] * 600)
    word_chunks = chunk_markdown_document(
        unpunctuated,
        source_path="knowledge_base/unpunctuated.md",
        config=config,
    )
    assert len(word_chunks) >= 2
    assert all(c.token_count <= config.max_tokens for c in word_chunks)


def test_all_seven_approved_knowledge_base_documents_chunk_cleanly() -> None:
    backend_dir = KNOWLEDGE_BASE_DIR.parent
    md_files = sorted(p.name for p in KNOWLEDGE_BASE_DIR.glob("*.md"))
    assert tuple(md_files) == EXPECTED_KNOWLEDGE_FILES

    for filename in EXPECTED_KNOWLEDGE_FILES:
        file_path = KNOWLEDGE_BASE_DIR / filename
        chunks = chunk_markdown_file(file_path, base_dir=backend_dir)

        assert len(chunks) >= 2
        expected_source = f"knowledge_base/{filename}"

        for expected_idx, chunk in enumerate(chunks):
            assert chunk.chunk_index == expected_idx
            assert chunk.source_path == expected_source
            assert chunk.metadata["source_path"] == expected_source
            assert chunk.document_title
            assert chunk.section_heading
            assert len(chunk.heading_path) >= 1
            assert chunk.token_count == estimate_tokens(chunk.content)
            assert 1 <= chunk.token_count <= 350
            assert chunk.content.strip() != ""

        if filename in ("company_profile.md", "contact.md", "services.md", "testimonials.md"):
            all_langs = {lang for chunk in chunks for lang in chunk.metadata["languages"]}
            assert {"en", "am"}.issubset(all_langs)

        # Full content preservation & no unexpected duplication:
        # stripping each chunk's intentional overlap prefix should reconstruct the exact
        # multiset of non-heading source lines.
        raw_source_lines = [
            line.strip()
            for line in file_path.read_text(encoding="utf-8").splitlines()
            if line.strip() and not line.strip().startswith("#") and line.strip() != "---"
        ]
        combined_chunk_text = "\n".join(chunk.content for chunk in chunks)
        missing_lines = [line for line in raw_source_lines if line not in combined_chunk_text]
        assert missing_lines == [], f"Missing source lines in {filename}: {missing_lines}"

        non_overlap_lines: list[str] = []
        for idx, chunk in enumerate(chunks):
            chunk_body_lines = [
                ln.strip()
                for ln in chunk.content.splitlines()
                if ln.strip() and not ln.strip().startswith("#")
            ]
            if idx == 0 or not chunk.metadata["has_overlap"]:
                non_overlap_lines.extend(chunk_body_lines)
                continue

            overlap_budget = chunk.metadata["overlap_tokens"]
            consumed = 0
            start_pos = 0
            prev_text = chunks[idx - 1].content
            while start_pos < len(chunk_body_lines) and consumed < overlap_budget:
                line = chunk_body_lines[start_pos]
                if line in prev_text:
                    consumed += estimate_tokens(line)
                    start_pos += 1
                else:
                    break
            non_overlap_lines.extend(chunk_body_lines[start_pos:])

        assert Counter(non_overlap_lines) == Counter(raw_source_lines), (
            f"Unexpected line mismatch in {filename}"
        )

    # Spot-check key facts remain intact across chunking.
    profile_text = "\n".join(
        c.content
        for c in chunk_markdown_file(
            KNOWLEDGE_BASE_DIR / "company_profile.md", base_dir=backend_dir
        )
    )
    assert "WWDC/1/260" in profile_text
    assert "750m" in profile_text
    assert "500m" in profile_text

    contact_text = "\n".join(
        c.content
        for c in chunk_markdown_file(
            KNOWLEDGE_BASE_DIR / "contact.md", base_dir=backend_dir
        )
    )
    assert "+251 98 283 8353" in contact_text
    assert "+251 912 221 993" in contact_text


def test_chunk_output_persists_cleanly_in_document_and_chunk_orm_models(sqlite_db) -> None:
    backend_dir = KNOWLEDGE_BASE_DIR.parent
    file_path = KNOWLEDGE_BASE_DIR / "company_profile.md"
    chunks = chunk_markdown_file(file_path, base_dir=backend_dir)

    doc = Document(
        source_path=chunks[0].source_path,
        title=chunks[0].document_title,
        content_hash="a" * 64,
    )
    for chunk in chunks:
        doc.chunks.append(
            DocumentChunk(
                chunk_index=chunk.chunk_index,
                content=chunk.content,
                chunk_metadata=chunk.metadata,
                embedding=[0.0] * 768,
            )
        )

    sqlite_db.add(doc)
    sqlite_db.commit()
    sqlite_db.refresh(doc)

    assert len(doc.chunks) == len(chunks)
    assert [c.chunk_index for c in doc.chunks] == list(range(len(chunks)))
    assert doc.chunks[1].chunk_metadata["source_path"] == "knowledge_base/company_profile.md"
    assert doc.chunks[1].chunk_metadata["char_count"] == len(chunks[1].content)
