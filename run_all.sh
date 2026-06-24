#!/usr/bin/env bash

set -uo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

QUERY="hello"

run() {
    local label="$1"
    shift
    echo ""
    echo "=== $label ==="
    echo ""
    "$@" || true
}

echo ""
echo "------------------ Python REST"
run "Python REST - Claude"   uv run python claude_rest.py "$QUERY"
run "Python REST - OpenAI"   uv run python openai_rest.py "$QUERY"
run "Python REST - Gemini"   uv run python gemini_rest.py "$QUERY"

echo ""
echo "------------------ Bash REST"
run "Bash REST - Claude"     bash claude_rest.sh "$QUERY"
run "Bash REST - OpenAI"     bash openai_rest.sh "$QUERY"
run "Bash REST - Gemini"     bash gemini_rest.sh "$QUERY"

echo ""
echo "------------------ Python SDK"
run "Python SDK - Claude"    uv run python claude_sdk.py "$QUERY"
run "Python SDK - OpenAI"    uv run python openai_sdk.py "$QUERY"
run "Python SDK - Gemini"    uv run python gemini_sdk.py "$QUERY"
run "Python SDK - LangChain" uv run python langchain_sdk.py "$QUERY"

echo ""
echo "------------------ TypeScript SDK"
run "TypeScript SDK - Claude"     npx tsx claude_sdk.ts "$QUERY"
run "TypeScript SDK - OpenAI"     npx tsx openai_sdk.ts "$QUERY"
run "TypeScript SDK - Gemini"     npx tsx gemini_sdk.ts "$QUERY"
run "TypeScript SDK - LangChain"  npx tsx langchain_sdk.ts "$QUERY"
