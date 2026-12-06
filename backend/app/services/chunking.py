"""Reusable Markdown-aware document chunking service for the TWWD knowledge base."""

from __future__ import annotations

from dataclasses import dataclass
import math
from pathlib import Path
import re
from typing import Any

# Unicode ranges covering Ethiopic / Amharic script and punctuation.
_ETHIOPIC_CHAR_RE = re.compile(r"[\u1200-\u137F\u1380-\u139F\u2D80-\u2DDF\uAB00-\uAB2F]")
_TOKEN_SEGMENT_RE = re.compile(
    r"[\u1200-\u137F\u1380-\u139F\u2D80-\u2DDF\uAB00-\uAB2F]+"
    r"|[A-Za-z0-9_]+"
    r"|[^\sA-Za-z0-9_\u1200-\u137F\u1380-\u139F\u2D80-\u2DDF\uAB00-\uAB2F]+"
)
_HEADING_RE = re.compile(r"^(#{1,6})\s+(.+?)\s*$")
_FENCE_RE = re.compile(r"^(\s*)(`{3,}|~{3,})(.*)$")
_LIST_ITEM_RE = re.compile(r"^(\s*)(?:[-*+]|\d+[.)])\s+")
_TABLE_ROW_RE = re.compile(r"^\s*\|.*\|\s*$")
_TABLE_SEPARATOR_RE = re.compile(r"^\s*\|(?:\s*:?-{2,}:?\s*\|)+\s*$")
_HORIZONTAL_RULE_RE = re.compile(r"^\s*(?:[-*_]\s*){3,}$")

# Title/inline abbreviations that should not trigger English sentence splits.
_NON_BREAKING_ABBREV_RE = re.compile(
    r"(?:\b(?:Mr|Mrs|Ms|Dr|Prof|Eng|No|Vol|Fig|Eq|St|vs|e\.g|i\.e|B\.Sc|M\.Sc|Ph\.D))\.$",
    re.IGNORECASE,
)


@dataclass(frozen=True, slots=True)
class ChunkingConfig:
    """Configuration controlling target chunk size and boundary overlap in tokens."""

    target_tokens: int = 325
    max_tokens: int = 350
    overlap_tokens: int = 45
    min_merge_tokens: int = 120

    def __post_init__(self) -> None:
        if self.target_tokens <= 0:
            raise ValueError("target_tokens must be positive.")
        if self.max_tokens < self.target_tokens:
            raise ValueError("max_tokens must be >= target_tokens.")
        if self.overlap_tokens < 0 or self.overlap_tokens >= self.max_tokens:
            raise ValueError("overlap_tokens must be in [0, max_tokens).")
        if self.min_merge_tokens < 0:
            raise ValueError("min_merge_tokens must be non-negative.")


@dataclass(frozen=True, slots=True)
class MarkdownSection:
    """Logical Markdown section parsed from headings and body lines."""

    heading: str
    heading_level: int
    heading_path: tuple[str, ...]
    body: str
    parent_h2: str | None = None


@dataclass(frozen=True, slots=True)
class DocumentChunkData:
    """A single chunk produced by the chunking service with metadata."""

    chunk_index: int
    content: str
    token_count: int
    source_path: str
    document_title: str
    section_heading: str
    heading_path: tuple[str, ...]
    metadata: dict[str, Any]


@dataclass(frozen=True, slots=True)
class _SectionBlock:
    """Internal representation of an atomic Markdown block within a section."""

    section: MarkdownSection
    heading_line: str | None
    text: str
    is_table: bool = False
    is_code: bool = False
    is_list: bool = False


def estimate_tokens(text: str) -> int:
    """
    Estimate LLM token count for English, Amharic (Ethiopic), and mixed technical text.

    Uses a lightweight, deterministic heuristic without external tokenizer downloads:
    - Ethiopic (Amharic) character runs: `math.ceil(len(segment) / 2)` tokens per run
      (minimum 1), reflecting subword tokenization of Ge'ez script in models like Gemini.
    - Latin/numeric word runs (`[A-Za-z0-9_]+`): `math.ceil(len(segment) / 5)` tokens
      per run (minimum 1).
    - Non-whitespace punctuation/symbol runs: `math.ceil(len(segment) / 3)` tokens
      per contiguous symbol cluster (minimum 1).
    """
    if not text or not text.strip():
        return 0

    total = 0
    for segment in _TOKEN_SEGMENT_RE.findall(text):
        if _ETHIOPIC_CHAR_RE.match(segment[0]):
            total += max(1, math.ceil(len(segment) / 2))
        elif segment[0].isalnum() or segment[0] == "_":
            total += max(1, math.ceil(len(segment) / 5))
        else:
            total += max(1, math.ceil(len(segment) / 3))
    return total


def detect_languages(text: str) -> list[str]:
    """Detect presence of English/Latin and Amharic/Ethiopic scripts in text."""
    languages: list[str] = []
    if re.search(r"[A-Za-z]", text):
        languages.append("en")
    if _ETHIOPIC_CHAR_RE.search(text):
        languages.append("am")
    return languages


def extract_document_title(markdown_text: str, fallback_title: str | None = None) -> str:
    """Return the first H1 heading from Markdown text, or a clean fallback title."""
    in_fence = False
    fence_marker = ""
    for raw_line in markdown_text.splitlines():
        fence_match = _FENCE_RE.match(raw_line)
        if fence_match:
            marker = fence_match.group(2)[0]
            if not in_fence:
                in_fence = True
                fence_marker = marker
            elif marker == fence_marker:
                in_fence = False
            continue
        if in_fence:
            continue
        heading_match = _HEADING_RE.match(raw_line)
        if heading_match and len(heading_match.group(1)) == 1:
            return heading_match.group(2).strip()

    if fallback_title and fallback_title.strip():
        return fallback_title.strip()
    return "Untitled Document"


def split_sentences(text: str) -> list[str]:
    """
    Split prose into sentences for both English (`.`, `!`, `?`) and Amharic (`።`, `፧`, `፨`).

    Preserves decimals (`750.5`), common abbreviations (`Mr.`, `B.Sc.`, `PLC.`),
    and numbered prefixes (`1.`, `01.`) without unnecessary splits.
    """
    cleaned = text.strip()
    if not cleaned:
        return []

    sentences: list[str] = []
    start = 0
    length = len(cleaned)
    i = 0

    while i < length:
        ch = cleaned[i]
        is_ethiopic_end = ch in ("።", "፧", "፨")
        is_latin_end = ch in (".", "!", "?")

        if is_ethiopic_end:
            end = i + 1
            while end < length and cleaned[end] in ('"', "'", "”", "’", ")", "]"):
                end += 1
            sentence = cleaned[start:end].strip()
            if sentence:
                sentences.append(sentence)
            while end < length and cleaned[end].isspace():
                end += 1
            start = end
            i = end
            continue

        if is_latin_end:
            prev_ch = cleaned[i - 1] if i > 0 else ""
            next_ch = cleaned[i + 1] if i + 1 < length else ""

            # Skip decimals or version strings like 750.5 or 3.7.0
            if ch == "." and prev_ch.isdigit() and next_ch.isdigit():
                i += 1
                continue

            # Skip dotted acronyms like B.Sc. or e.g.
            if ch == "." and next_ch.isalpha():
                i += 1
                continue

            end = i + 1
            while end < length and cleaned[end] in ('"', "'", "”", "’", ")", "]"):
                end += 1

            # Require whitespace or end-of-text after Latin sentence terminator.
            if end < length and not cleaned[end].isspace():
                i += 1
                continue

            candidate = cleaned[start:end].strip()
            # Avoid splitting after common abbreviations or numbered item prefixes like "01."
            if ch == "." and (
                _NON_BREAKING_ABBREV_RE.search(candidate)
                or re.search(r"(?:^|\s)\d{1,3}\.$", candidate)
            ):
                i += 1
                continue

            if candidate:
                sentences.append(candidate)
            while end < length and cleaned[end].isspace():
                end += 1
            start = end
            i = end
            continue

        i += 1

    remainder = cleaned[start:].strip()
    if remainder:
        sentences.append(remainder)
    return sentences


def parse_markdown_sections(
    markdown_text: str,
    document_title: str | None = None,
) -> list[MarkdownSection]:
    """
    Parse Markdown text into ordered sections while preserving heading hierarchy
    and ignoring `#` lines inside fenced code blocks.
    """
    if not markdown_text or not markdown_text.strip():
        return []

    resolved_title = extract_document_title(markdown_text, fallback_title=document_title)
    heading_stack: dict[int, str] = {1: resolved_title}
    sections: list[MarkdownSection] = []

    current_heading = resolved_title
    current_level = 1
    current_path: tuple[str, ...] = (resolved_title,)
    current_parent_h2: str | None = None
    current_lines: list[str] = []

    in_fence = False
    fence_marker = ""

    def flush_current() -> None:
        body_text = "\n".join(current_lines).strip()
        if body_text:
            sections.append(
                MarkdownSection(
                    heading=current_heading,
                    heading_level=current_level,
                    heading_path=current_path,
                    body=body_text,
                    parent_h2=current_parent_h2,
                )
            )

    for raw_line in markdown_text.splitlines():
        line = raw_line.rstrip()

        fence_match = _FENCE_RE.match(line)
        if fence_match:
            marker = fence_match.group(2)[0]
            if not in_fence:
                in_fence = True
                fence_marker = marker
            elif marker == fence_marker:
                in_fence = False
            current_lines.append(line)
            continue

        if not in_fence:
            heading_match = _HEADING_RE.match(line)
            if heading_match:
                flush_current()
                current_lines = []

                level = len(heading_match.group(1))
                heading_text = heading_match.group(2).strip()

                for key in list(heading_stack.keys()):
                    if key >= level:
                        del heading_stack[key]
                heading_stack[level] = heading_text

                current_heading = heading_text
                current_level = level
                current_path = tuple(
                    heading_stack[k] for k in sorted(heading_stack.keys())
                )
                current_parent_h2 = heading_stack.get(2) if level > 2 else None
                continue

            if _HORIZONTAL_RULE_RE.match(line):
                current_lines.append("")
                continue

        current_lines.append(line)

    flush_current()
    return sections


def _split_into_atomic_blocks(section: MarkdownSection) -> list[_SectionBlock]:
    """
    Break a MarkdownSection body into atomic structural units:
    fenced code blocks, Markdown tables, list-item groups, and paragraphs.
    """
    lines = section.body.splitlines()
    raw_units: list[tuple[str, bool, bool, bool]] = []  # (text, is_table, is_code, is_list)

    i = 0
    n = len(lines)

    while i < n:
        line = lines[i]
        if not line.strip():
            i += 1
            continue

        # 1. Fenced code block
        fence_match = _FENCE_RE.match(line)
        if fence_match:
            marker = fence_match.group(2)[0]
            block_lines = [line]
            i += 1
            while i < n:
                block_lines.append(lines[i])
                close_match = _FENCE_RE.match(lines[i])
                if close_match and close_match.group(2)[0] == marker:
                    i += 1
                    break
                i += 1
            raw_units.append(("\n".join(block_lines).strip(), False, True, False))
            continue

        # 2. Markdown table (header + separator + data rows)
        if (
            _TABLE_ROW_RE.match(line)
            and i + 1 < n
            and _TABLE_SEPARATOR_RE.match(lines[i + 1])
        ):
            table_lines = [line, lines[i + 1]]
            i += 2
            while i < n and _TABLE_ROW_RE.match(lines[i]):
                table_lines.append(lines[i])
                i += 1
            raw_units.append(("\n".join(table_lines).strip(), True, False, False))
            continue

        # 3. List item + indented continuation/sub-bullets
        list_match = _LIST_ITEM_RE.match(line)
        if list_match:
            base_indent = len(list_match.group(1))
            item_lines = [line]
            i += 1
            while i < n:
                next_line = lines[i]
                if not next_line.strip():
                    if i + 1 < n and lines[i + 1].strip():
                        next_indent = len(lines[i + 1]) - len(lines[i + 1].lstrip(" "))
                        if next_indent > base_indent:
                            item_lines.append(next_line)
                            i += 1
                            continue
                    break
                if _FENCE_RE.match(next_line) or _TABLE_ROW_RE.match(next_line):
                    break
                next_list_match = _LIST_ITEM_RE.match(next_line)
                next_indent = len(next_line) - len(next_line.lstrip(" "))
                if next_list_match and next_indent <= base_indent:
                    break
                item_lines.append(next_line)
                i += 1
            raw_units.append(("\n".join(item_lines).strip(), False, False, True))
            continue

        # 4. Standard paragraph / blockquote lines
        para_lines = [line]
        i += 1
        while i < n:
            next_line = lines[i]
            if not next_line.strip():
                break
            if (
                _FENCE_RE.match(next_line)
                or _LIST_ITEM_RE.match(next_line)
                or (
                    _TABLE_ROW_RE.match(next_line)
                    and i + 1 < n
                    and _TABLE_SEPARATOR_RE.match(lines[i + 1])
                )
            ):
                break
            para_lines.append(next_line)
            i += 1
        raw_units.append(("\n".join(para_lines).strip(), False, False, False))

    heading_prefix = (
        f"{'#' * section.heading_level} {section.heading}"
        if section.heading
        else None
    )

    return [
        _SectionBlock(
            section=section,
            heading_line=heading_prefix,
            text=unit_text,
            is_table=is_table,
            is_code=is_code,
            is_list=is_list,
        )
        for unit_text, is_table, is_code, is_list in raw_units
        if unit_text
    ]


def _split_oversized_text(text: str, max_tokens: int) -> list[str]:
    """
    Split an oversized paragraph or block cleanly along sentence boundaries,
    falling back to word/character boundaries only for single ultra-long sentences.
    """
    if estimate_tokens(text) <= max_tokens:
        return [text]

    sentences = split_sentences(text)
    if len(sentences) <= 1:
        return _split_by_words(text, max_tokens)

    parts: list[str] = []
    current_sentences: list[str] = []

    for sentence in sentences:
        if estimate_tokens(sentence) > max_tokens:
            if current_sentences:
                parts.append(" ".join(current_sentences))
                current_sentences = []
            parts.extend(_split_by_words(sentence, max_tokens))
            continue

        candidate = " ".join([*current_sentences, sentence])
        if current_sentences and estimate_tokens(candidate) > max_tokens:
            parts.append(" ".join(current_sentences))
            current_sentences = [sentence]
        else:
            current_sentences.append(sentence)

    if current_sentences:
        parts.append(" ".join(current_sentences))

    return parts


def _split_by_words(text: str, max_tokens: int) -> list[str]:
    """Split a single long sentence by whitespace (or characters if unspaced)."""
    words = text.split()
    if len(words) <= 1:
        step = max(16, max_tokens * 2)
        return [text[i : i + step] for i in range(0, len(text), step)]

    parts: list[str] = []
    current: list[str] = []

    for word in words:
        if estimate_tokens(word) > max_tokens:
            if current:
                parts.append(" ".join(current))
                current = []
            step = max(16, max_tokens * 2)
            parts.extend(word[i : i + step] for i in range(0, len(word), step))
            continue

        candidate = " ".join([*current, word])
        if current and estimate_tokens(candidate) > max_tokens:
            parts.append(" ".join(current))
            current = [word]
        else:
            current.append(word)

    if current:
        parts.append(" ".join(current))

    return parts


def _split_oversized_table(table_text: str, max_tokens: int) -> list[str]:
    """Split a large Markdown table by rows while repeating its header on every part."""
    rows = table_text.splitlines()
    if len(rows) <= 3 or estimate_tokens(table_text) <= max_tokens:
        return [table_text]

    header = "\n".join(rows[:2])
    data_rows = rows[2:]
    parts: list[str] = []
    current_rows = [header]

    for row in data_rows:
        candidate = "\n".join([*current_rows, row])
        if len(current_rows) > 1 and estimate_tokens(candidate) > max_tokens:
            parts.append("\n".join(current_rows))
            current_rows = [header, row]
        else:
            current_rows.append(row)

    if len(current_rows) > 1:
        parts.append("\n".join(current_rows))

    return parts


def _expand_oversized_blocks(
    blocks: list[_SectionBlock],
    max_body_tokens: int,
) -> list[_SectionBlock]:
    """Ensure every _SectionBlock fits safely inside max_body_tokens."""
    expanded: list[_SectionBlock] = []
    budget = max(16, max_body_tokens)

    for block in blocks:
        if estimate_tokens(block.text) <= budget:
            expanded.append(block)
            continue

        if block.is_table:
            sub_texts = _split_oversized_table(block.text, budget)
        elif block.is_code:
            lines = block.text.splitlines()
            if len(lines) >= 3 and _FENCE_RE.match(lines[0]) and _FENCE_RE.match(lines[-1]):
                open_fence = lines[0]
                close_fence = lines[-1]
                fence_overhead = estimate_tokens(open_fence) + estimate_tokens(close_fence) + 2
                inner_budget = max(12, budget - fence_overhead)
                inner_parts = _split_oversized_text("\n".join(lines[1:-1]), inner_budget)
                sub_texts = [f"{open_fence}\n{part}\n{close_fence}" for part in inner_parts]
            else:
                sub_texts = _split_oversized_text(block.text, budget)
        else:
            sub_texts = _split_oversized_text(block.text, budget)

        for part in sub_texts:
            expanded.append(
                _SectionBlock(
                    section=block.section,
                    heading_line=block.heading_line,
                    text=part,
                    is_table=block.is_table,
                    is_code=block.is_code,
                    is_list=block.is_list,
                )
            )

    return expanded


def _format_section_header_text(section: MarkdownSection) -> str:
    """Return the rendered Markdown header text for a section (including any parent H2)."""
    parts: list[str] = []
    if section.heading_level > 2 and section.parent_h2:
        parts.append(f"## {section.parent_h2}")
    if section.heading:
        parts.append(f"{'#' * section.heading_level} {section.heading}")
    return "\n\n".join(parts)


def _group_section_blocks(
    blocks: list[_SectionBlock],
    max_group_tokens: int,
    document_title: str,
) -> list[list[_SectionBlock]]:
    """
    Group all blocks of a small-to-medium section into one cohesive unit so
    individual subsections (like one project or equipment card) stay whole.
    Sections larger than `max_group_tokens` remain split at block boundaries.
    """
    if not blocks:
        return []

    by_section: list[list[_SectionBlock]] = []
    current_group: list[_SectionBlock] = []
    for block in blocks:
        if not current_group or current_group[-1].section.heading_path == block.section.heading_path:
            current_group.append(block)
        else:
            by_section.append(current_group)
            current_group = [block]
    if current_group:
        by_section.append(current_group)

    units: list[list[_SectionBlock]] = []
    for sec_blocks in by_section:
        sec_tokens = _estimate_rendered_tokens(sec_blocks, document_title)
        if sec_tokens <= max_group_tokens:
            units.append(sec_blocks)
        else:
            for block in sec_blocks:
                units.append([block])
    return units


def _extract_overlap_blocks(
    chunk_blocks: list[_SectionBlock],
    overlap_tokens: int,
) -> tuple[list[_SectionBlock], int]:
    """
    Select trailing complete units/sentences from the end of a chunk totaling
    approximately `overlap_tokens` (targeting 40-50 tokens without splitting sentences).
    """
    if overlap_tokens <= 0 or not chunk_blocks:
        return [], 0

    total_chunk_tokens = sum(estimate_tokens(b.text) for b in chunk_blocks)
    min_target = max(1, overlap_tokens - 5)
    max_allowed = min(overlap_tokens + 5, max(1, total_chunk_tokens // 2))

    selected_reversed: list[_SectionBlock] = []
    accumulated = 0

    for block in reversed(chunk_blocks):
        if block.is_code or block.is_table:
            block_tokens = estimate_tokens(block.text)
            if accumulated + block_tokens <= max_allowed:
                selected_reversed.append(block)
                accumulated += block_tokens
            break

        block_tokens = estimate_tokens(block.text)
        if accumulated + block_tokens <= max_allowed:
            selected_reversed.append(block)
            accumulated += block_tokens
            if accumulated >= min_target:
                break
            continue

        # Single block is larger than remaining overlap budget: take trailing complete sentences.
        sentences = split_sentences(block.text)
        if len(sentences) > 1:
            chosen_sents: list[str] = []
            for sent in reversed(sentences):
                sent_tokens = estimate_tokens(sent)
                if chosen_sents and accumulated + sent_tokens > max_allowed:
                    break
                if not chosen_sents and sent_tokens > max_allowed + 20:
                    break
                chosen_sents.append(sent)
                accumulated += sent_tokens
                if accumulated >= min_target:
                    break
            if chosen_sents:
                chosen_sents.reverse()
                selected_reversed.append(
                    _SectionBlock(
                        section=block.section,
                        heading_line=block.heading_line,
                        text=" ".join(chosen_sents),
                        is_list=block.is_list,
                    )
                )
        elif not selected_reversed and block_tokens <= max_allowed:
            # Keep one intact trailing sentence/bullet when within overlap allowance.
            selected_reversed.append(block)
            accumulated += block_tokens
        elif not selected_reversed:
            # Single sentence/bullet exceeds overlap budget: trim trailing words cleanly
            # to keep overlap within ~40-50 tokens.
            words = block.text.split()
            if len(words) > 2:
                chosen_words: list[str] = []
                for word in reversed(words):
                    candidate = " ".join([word, *chosen_words])
                    if chosen_words and estimate_tokens(candidate) > max_allowed:
                        break
                    chosen_words.insert(0, word)
                    if estimate_tokens(candidate) >= overlap_tokens:
                        break
                if chosen_words:
                    overlap_text = " ".join(chosen_words)
                    selected_reversed.append(
                        _SectionBlock(
                            section=block.section,
                            heading_line=block.heading_line,
                            text=overlap_text,
                            is_list=block.is_list,
                        )
                    )
                    accumulated += estimate_tokens(overlap_text)
        break

    selected = list(reversed(selected_reversed))
    return selected, accumulated


def _render_chunk_blocks(
    blocks: list[_SectionBlock],
    document_title: str,
    primary_start_index: int = 0,
) -> tuple[str, str, tuple[str, ...], list[str]]:
    """
    Render ordered _SectionBlock items into clean Markdown text, attaching
    relevant parent/section headings without duplicating identical headers.
    """
    lines_out: list[str] = []
    emitted_h2: str | None = None
    emitted_heading_key: tuple[str, ...] | None = None
    section_headings: list[str] = []
    prev_was_list_same_section = False
    prev_heading_key: tuple[str, ...] | None = None

    for block in blocks:
        if block.section.heading not in section_headings:
            section_headings.append(block.section.heading)

    for block in blocks:
        sec = block.section
        path = sec.heading_path
        emitted_header_for_block = False

        if sec.heading_level > 2 and sec.parent_h2 and sec.parent_h2 != emitted_h2:
            if lines_out:
                lines_out.append("")
            lines_out.append(f"## {sec.parent_h2}")
            emitted_h2 = sec.parent_h2
            emitted_header_for_block = True

        if path != emitted_heading_key and block.heading_line:
            if not (sec.heading_level == 1 and sec.heading == document_title and lines_out):
                if lines_out:
                    lines_out.append("")
                lines_out.append(block.heading_line)
                if sec.heading_level == 2:
                    emitted_h2 = sec.heading
                emitted_heading_key = path
                emitted_header_for_block = True

        if lines_out:
            # Join consecutive list items in the same section with a single newline
            # so Markdown lists remain compact and readable.
            if (
                not emitted_header_for_block
                and block.is_list
                and prev_was_list_same_section
                and prev_heading_key == path
            ):
                pass
            else:
                lines_out.append("")

        lines_out.append(block.text)
        prev_was_list_same_section = block.is_list
        prev_heading_key = path

    rendered = "\n".join(lines_out).strip()
    primary_block = (
        blocks[primary_start_index]
        if 0 <= primary_start_index < len(blocks)
        else blocks[0]
    )
    primary_section = primary_block.section
    return rendered, primary_section.heading, primary_section.heading_path, section_headings


def _estimate_rendered_tokens(blocks: list[_SectionBlock], document_title: str) -> int:
    if not blocks:
        return 0
    rendered, _, _, _ = _render_chunk_blocks(blocks, document_title)
    return estimate_tokens(rendered)


def chunk_markdown_document(
    content: str,
    *,
    source_path: str,
    title: str | None = None,
    config: ChunkingConfig | None = None,
) -> list[DocumentChunkData]:
    """
    Split a Markdown document into retrieval-friendly chunks targeting 300-350 tokens
    with 40-50 tokens of overlap, preserving headings, lists, tables, and bilingual text.

    Note on `metadata["overlap_tokens"]`: measures the carried-over body content tokens
    from the preceding chunk (excluding repeated Markdown structural headings, which are
    still included in `token_count` when enforcing `max_tokens`).
    """
    if not content or not content.strip():
        return []

    cfg = config or ChunkingConfig()
    document_title = extract_document_title(content, fallback_title=title)
    sections = parse_markdown_sections(content, document_title=document_title)
    if not sections:
        return []

    all_blocks: list[_SectionBlock] = []
    for section in sections:
        section_blocks = _split_into_atomic_blocks(section)
        header_tokens = estimate_tokens(_format_section_header_text(section))
        # Ensure every single block + its rendered headers fits comfortably below max_tokens,
        # reserving space for overlap when possible.
        max_body_without_overlap = max(24, cfg.max_tokens - header_tokens - 2)
        target_body_budget = min(
            max_body_without_overlap,
            max(24, cfg.max_tokens - cfg.overlap_tokens - header_tokens - 4),
        )
        all_blocks.extend(_expand_oversized_blocks(section_blocks, target_body_budget))

    if not all_blocks:
        return []

    # Keep small-to-medium subsections intact while leaving room for overlap + headers.
    max_intact_subsection_tokens = max(24, cfg.max_tokens - cfg.overlap_tokens - 20)
    packing_units = _group_section_blocks(
        all_blocks,
        max_intact_subsection_tokens,
        document_title,
    )

    raw_chunks: list[tuple[list[_SectionBlock], int]] = []
    current_blocks: list[_SectionBlock] = []
    pending_overlap: list[_SectionBlock] = []

    def fit_overlap_for_blocks(new_blocks: list[_SectionBlock]) -> None:
        """Trim pending_overlap if needed so overlap + new_blocks never exceeds max_tokens."""
        nonlocal pending_overlap
        while (
            pending_overlap
            and _estimate_rendered_tokens([*pending_overlap, *new_blocks], document_title)
            > cfg.max_tokens
        ):
            pending_overlap.pop(0)

    def flush_chunk() -> None:
        nonlocal current_blocks, pending_overlap
        if not current_blocks:
            return
        fit_overlap_for_blocks(current_blocks)
        overlap_count = len(pending_overlap)
        combined = [*pending_overlap, *current_blocks]
        raw_chunks.append((combined, overlap_count))
        pending_overlap, _ = _extract_overlap_blocks(
            current_blocks,
            cfg.overlap_tokens,
        )
        current_blocks = []

    def start_new_chunk_with_unit(unit_blocks: list[_SectionBlock]) -> None:
        """Start a fresh chunk with unit_blocks, splitting multi-block units if overlap pushes over max_tokens."""
        nonlocal current_blocks
        if (
            not pending_overlap
            or _estimate_rendered_tokens([*pending_overlap, *unit_blocks], document_title)
            <= cfg.max_tokens
        ):
            current_blocks.extend(unit_blocks)
            return

        # If unit_blocks has multiple blocks and overlap + first block fits, pack block-by-block
        # to preserve overlap while respecting max_tokens.
        if (
            len(unit_blocks) > 1
            and _estimate_rendered_tokens([*pending_overlap, unit_blocks[0]], document_title)
            <= cfg.max_tokens
        ):
            for sub_block in unit_blocks:
                if (
                    current_blocks
                    and _estimate_rendered_tokens(
                        [*pending_overlap, *current_blocks, sub_block],
                        document_title,
                    )
                    > cfg.max_tokens
                ):
                    flush_chunk()
                    fit_overlap_for_blocks([sub_block])
                current_blocks.append(sub_block)
            return

        fit_overlap_for_blocks(unit_blocks)
        current_blocks.extend(unit_blocks)

    for idx, unit_blocks in enumerate(packing_units):
        if not current_blocks:
            start_new_chunk_with_unit(unit_blocks)
            continue

        prev_block = current_blocks[-1]
        first_new_block = unit_blocks[0]
        prev_h2 = prev_block.section.parent_h2 or (
            prev_block.section.heading
            if prev_block.section.heading_level == 2
            else None
        )
        curr_h2 = first_new_block.section.parent_h2 or (
            first_new_block.section.heading
            if first_new_block.section.heading_level == 2
            else None
        )

        candidate = [*pending_overlap, *current_blocks, *unit_blocks]
        candidate_tokens = _estimate_rendered_tokens(candidate, document_title)
        current_tokens = _estimate_rendered_tokens(
            [*pending_overlap, *current_blocks],
            document_title,
        )

        # Break cleanly at major ## boundaries once we have accumulated enough context.
        if prev_h2 != curr_h2 and curr_h2 is not None and current_tokens >= cfg.min_merge_tokens:
            flush_chunk()
            start_new_chunk_with_unit(unit_blocks)
            continue

        if candidate_tokens > cfg.max_tokens:
            flush_chunk()
            start_new_chunk_with_unit(unit_blocks)
            continue

        current_blocks.extend(unit_blocks)

        if idx + 1 < len(packing_units):
            next_first = packing_units[idx + 1][0]
            if (
                next_first.section.heading_path != unit_blocks[-1].section.heading_path
                and candidate_tokens >= cfg.target_tokens
            ):
                flush_chunk()

    flush_chunk()

    results: list[DocumentChunkData] = []
    for chunk_idx, (blocks, overlap_block_count) in enumerate(raw_chunks):
        rendered_text, primary_heading, primary_path, section_headings = _render_chunk_blocks(
            blocks,
            document_title,
            primary_start_index=overlap_block_count,
        )
        token_count = estimate_tokens(rendered_text)
        languages = detect_languages(rendered_text)
        # overlap_tokens measures the carried-over body text tokens from the previous chunk
        # (excluding repeated Markdown structural headings, which are included in token_count).
        actual_overlap_tokens = (
            sum(estimate_tokens(b.text) for b in blocks[:overlap_block_count])
            if chunk_idx > 0 and overlap_block_count > 0
            else 0
        )

        metadata: dict[str, Any] = {
            "source_path": source_path,
            "document_title": document_title,
            "section_heading": primary_heading,
            "heading_path": list(primary_path),
            "sections": section_headings,
            "chunk_index": chunk_idx,
            "token_count": token_count,
            "char_count": len(rendered_text),
            "has_overlap": chunk_idx > 0 and actual_overlap_tokens > 0,
            "overlap_tokens": actual_overlap_tokens,
            "languages": languages,
        }
        results.append(
            DocumentChunkData(
                chunk_index=chunk_idx,
                content=rendered_text,
                token_count=token_count,
                source_path=source_path,
                document_title=document_title,
                section_heading=primary_heading,
                heading_path=primary_path,
                metadata=metadata,
            )
        )

    return results


def chunk_markdown_file(
    file_path: Path,
    *,
    base_dir: Path | None = None,
    config: ChunkingConfig | None = None,
) -> list[DocumentChunkData]:
    """Read a UTF-8 Markdown file from disk and return its DocumentChunkData list."""
    resolved_path = file_path.resolve()
    if base_dir is not None:
        try:
            rel_path = resolved_path.relative_to(base_dir.resolve()).as_posix()
        except ValueError:
            rel_path = file_path.as_posix()
    else:
        rel_path = file_path.as_posix()

    text = resolved_path.read_text(encoding="utf-8")
    fallback_title = file_path.stem.replace("_", " ").title()
    return chunk_markdown_document(
        text,
        source_path=rel_path,
        title=fallback_title,
        config=config,
    )
