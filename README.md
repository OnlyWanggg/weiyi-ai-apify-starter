# Weiyi AI — Zero-Bloat Data Infrastructure for RAG, GEO & Web Monitoring

Lightweight, deterministic **Apify Actors & MCP Tools** (512 MB RAM, no headless browser bloat, no LLM API overhead) built for AI engineers, RAG pipelines, and growth automation teams.

| Tool | What It Does | Output | Pricing (Pay-Per-Event) | Link |
| :--- | :--- | :--- | :--- | :--- |
| **Docs to RAG Chunks** | `llms.txt` / `sitemap.xml` / 12+ doc frameworks -> heading-aware, code-safe `tiktoken` chunks + SHA-256 incremental sync | `standard`, `langchain`, `llamaindex`, `pinecone`, `qdrant` | **`$0.002` / page** (`$0` on unchanged pages) | [Run on Apify](https://apify.com/weiyi-ai/docs-to-rag-chunks) |
| **GEO & AI Search Readiness Auditor** | Batch-scores domains `0–100` across `GPTBot`/`ClaudeBot`/`PerplexityBot` access, `llms.txt`, JSON-LD, SSR words & sitemaps | Structured JSON audit + prioritized fixes | **`$0.004` / domain** | [Run on Apify](https://apify.com/weiyi-ai/geo-readiness-auditor) |
| **Webpage, Pricing & Policy Diff Monitor** | Tracks pricing, ToS & changelogs on schedule with persistent snapshot memory, currency price extraction & webhooks | `baseline`/`unchanged`/`changed` + unified diff | **`$0.002` / check** | [Run on Apify](https://apify.com/weiyi-ai/webpage-diff-monitor) |

---

## Verified Cloud Benchmark (`docs-to-rag-chunks`)

- **Speed**: **4 seconds** for 10 documentation pages (**179 RAG chunks**) on a `512 MB` container.
- **Cost**: **~$0.001** underlying platform compute (`~$0.0001/page`).
- **Incremental Sync**: Pass `previousPageHashes` from `SUMMARY` to skip unchanged pages with **$0 Actor charge and $0 embedding waste**.

---

## Quick Start (Python)

```bash
pip install apify-client
```

See runnable scripts in [`examples/`](./examples):
- [`examples/1_docs_to_rag.py`](./examples/1_docs_to_rag.py) — Scrape docs + incremental SHA-256 sync
- [`examples/2_geo_audit.py`](./examples/2_geo_audit.py) — Audit multiple domains for AI Search visibility
- [`examples/3_pricing_diff_monitor.py`](./examples/3_pricing_diff_monitor.py) — Monitor competitor pricing & policy changes

## Connect All 3 Tools via Apify MCP Server (Claude Desktop / Cursor)

Copy [`mcp_config.json`](./mcp_config.json) into your MCP client config and set your `APIFY_TOKEN`.

---

Built by **Weiyi Wang** · [Website](https://onlywanggg.github.io/zh/) · [Apify Store](https://apify.com/weiyi-ai) · [X (@weiyi_ai)](https://x.com/weiyi_ai)
