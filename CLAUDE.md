# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Purpose

This repo is a reference/blog-post collection of minimal code snippets showing how to make simple single-turn queries to Claude, OpenAI, and Gemini using four approaches: Python REST (direct HTTP), Bash REST (curl), Python SDK, and TypeScript SDK. Each file is intentionally self-contained and minimal.

## Running the Examples

**Run all examples at once:**
```bash
./run_all.sh
```

**Run a single Python file:**
```bash
uv run python <file>.py "your query"
```

**Run a single TypeScript file:**
```bash
npx tsx <file>.ts "your query"
```

**Run a single Bash script:**
```bash
bash <file>.sh "your query"
```

## Environment Variables Required

All scripts read credentials from the environment — no `.env` file or config:
- `ANTHROPIC_API_KEY` — for Claude examples
- `OPENAI_API_KEY` — for OpenAI examples
- `GEMINI_API_KEY` — for Gemini examples

## Python Setup

Uses `uv` with Python 3.13 (pinned in `.python-version`). Install dependencies:
```bash
uv pip install -r requirements.txt
```

The `pyproject.toml` declares no Python dependencies — `requirements.txt` is the actual pinned dependency list.

## TypeScript Setup

Uses Node ESM (`"type": "module"` in `package.json`). Install dependencies:
```bash
npm install
```

TypeScript files are run directly via `npx tsx` (no separate compile step).

## File Naming Convention

Each file is named `<provider>_<method>.<ext>`:
- `claude_rest.py` / `claude_rest.sh` — Claude via raw HTTP
- `claude_sdk.py` / `claude_sdk.ts` — Claude via Anthropic SDK
- `openai_rest.py` / `openai_rest.sh` — OpenAI via raw HTTP
- `openai_sdk.py` / `openai_sdk.ts` — OpenAI via OpenAI SDK
- `gemini_rest.py` / `gemini_rest.sh` — Gemini via OpenAI-compatible REST endpoint
- `gemini_sdk.py` / `gemini_sdk.ts` — Gemini via Google GenAI SDK
- `langchain_sdk.py` / `langchain_sdk.ts` — All three providers via LangChain (queries all three and prints each response)

## Model Choices

| Provider | Model |
|----------|-------|
| Claude   | `claude-haiku-4-5` |
| OpenAI   | `gpt-4o-mini` |
| Gemini   | `gemini-3.1-flash-lite` (REST uses OpenAI-compatible Gemini endpoint) |

## Key Architecture Note

Gemini's REST examples use Google's OpenAI-compatible endpoint (`generativelanguage.googleapis.com/v1beta/openai/`) with the OpenAI SDK, not the native Gemini SDK. Only `gemini_sdk.py` and `gemini_sdk.ts` use the native Google GenAI SDK.

The reference doc `query.md` contains the full blog post with all code snippets embedded. `prompt.md` records the original generation prompt.
