# Weiyi AI — Zero-Bloat Data Infrastructure for RAG, MCP, GEO & Web Monitoring

Lightweight, deterministic **Apify Actors & MCP Tools** (512 MB RAM, no headless browser bloat, no LLM API overhead) built for AI engineers, RAG pipelines, and growth automation teams.

| Tool | What It Does | Output | Pricing (Pay-Per-Event) | Link |
| :--- | :--- | :--- | :--- | :--- |
| **Docs to RAG Chunks** | `llms.txt` / `sitemap.xml` / 12+ doc frameworks -> heading-aware, code-safe `tiktoken` chunks + SHA-256 sync | `standard`, `langchain`, `llamaindex`, `pinecone`, `qdrant` | **`$0.002` / page** (`$0` on unchanged pages) | [Run on Apify](https://apify.com/weiyi-ai/docs-to-rag-chunks) |
| **GEO & AI Search Readiness Auditor** | Batch-scores domains `0–100` across `GPTBot`/`ClaudeBot`/`PerplexityBot` access, `llms.txt`, JSON-LD, SSR words & sitemaps | Structured JSON audit + prioritized fixes | **`$0.004` / domain** | [Run on Apify](https://apify.com/weiyi-ai/geo-readiness-auditor) |
| **Webpage, Pricing & Policy Diff Monitor** | Tracks pricing, ToS & changelogs on schedule with persistent snapshot memory, currency price extraction & webhooks | `baseline`/`unchanged`/`changed` + unified diff | **`$0.002` / check** | [Run on Apify](https://apify.com/weiyi-ai/webpage-diff-monitor) |
| **OpenAPI & Swagger to MCP + RAG** | Converts OpenAPI 3.x / Swagger 2.0 (JSON/YAML) with recursive `$ref` resolution into agent tools & Markdown docs | `mcpTool`, `openaiTool`, `anthropicTool`, `ragMarkdown` | **`$0.001` / endpoint** | [Run on Apify](https://apify.com/weiyi-ai/openapi-to-mcp-and-rag) |
| **RSS, Atom & Changelog to RAG** | Auto-discovers feeds, converts to clean Markdown, skips seen items (`$0` charged) & pushes webhooks | Clean Markdown entries + `SUMMARY` | **`$0.001` / item** (`$0` on seen items) | [Run on Apify](https://apify.com/weiyi-ai/rss-feed-to-rag) |

---

## Verified Cloud Benchmarks (`512 MB` RAM)

- **`docs-to-rag-chunks`**: **10 pages -> 179 RAG chunks in 4s** (`~$0.001` compute)
- **`openapi-to-mcp-and-rag`**: **19 endpoints converted in ~3s** (`~$0.00015` compute)
- **`rss-feed-to-rag`**: **10 releases converted in ~2s** (`~$0.00017` compute)

---

## Quick Start (Python)

```bash
pip install apify-client
```

See runnable scripts in [`examples/`](./examples):
- [`examples/1_docs_to_rag.py`](./examples/1_docs_to_rag.py) — Scrape docs + incremental SHA-256 sync
- [`examples/2_geo_audit.py`](./examples/2_geo_audit.py) — Audit multiple domains for AI Search visibility
- [`examples/3_pricing_diff_monitor.py`](./examples/3_pricing_diff_monitor.py) — Monitor competitor pricing & policy changes
- [`examples/4_openapi_to_mcp.py`](./examples/4_openapi_to_mcp.py) — Convert OpenAPI/Swagger specs into MCP, OpenAI & Claude tool schemas
- [`examples/5_rss_to_rag.py`](./examples/5_rss_to_rag.py) — Incrementally sync RSS/Atom & GitHub releases into RAG Markdown

## Connect All 5 Tools via Apify MCP Server (Claude Desktop / Cursor)

Copy [`mcp_config.json`](./mcp_config.json) into your MCP client config and set your `APIFY_TOKEN`.

---

## Live Benchmarks & Free Tools (AI Dev Radar)

Explore daily auto-updated benchmarks and zero-login browser utilities powered by our open data pipelines at **[AI Dev Radar](https://onlywanggg.github.io/ai-dev-radar/)**:

- **[GEO & `llms.txt` Readiness Index + Free Auditor](https://onlywanggg.github.io/ai-dev-radar/geo/)** — Live leaderboard across 60 developer domains, client-side HTML GEO checker & `llms.txt` / AI `robots.txt` generator.
- **[MCP Server Directory & OpenAPI-to-MCP Converter](https://onlywanggg.github.io/ai-dev-radar/mcp/)** — Live searchable index of Official Registry & GitHub MCP servers + instant OpenAPI JSON → MCP/OpenAI/Claude converter.
- **[Live LLM API Pricing & RAG Cost Calculator](https://onlywanggg.github.io/ai-dev-radar/llm-pricing/)** — Daily synced model catalog with interactive monthly API spend & RAG token-trimming savings estimator.

---

## Cloud REST APIs & Chrome Tools

Beyond Apify Actors, check out our lightweight edge APIs and browser utilities:

- **[ShopScope (Shopify Store, App & SKU Inspector)](https://shopscope-docs.weiyi-ai.workers.dev/)** — Zero-server Chrome MV3 extension detecting 30+ Shopify apps/pixels, live SKU pricing & CSV/Markdown exports ([Pro Lifetime Key](https://weiyii.gumroad.com/l/shopscope-pro)).
- **[B2B Commerce, SEC Filings & Domain Intel API](https://rapidapi.com/WeiyiWang-Y-vm5jzIR/api/b2b-commerce-sec-filings-domain-intel-api)** — Single-call REST API on RapidAPI for Shopify store catalogs, SEC EDGAR XBRL financials & SPF/DMARC domain scoring.
- **[AI Dev Utils API](https://rapidapi.com/WeiyiWang-Y-vm5jzIR/api/ai-dev-utils-api)** — Deterministic RAG markdown chunker, JSON Schema sanitizer & text diff endpoints on RapidAPI.

---

Built by **Weiyi Wang** · [Website](https://onlywanggg.github.io/zh/) · [Apify Store](https://apify.com/weiyi-ai) · [X (@weiyi_ai)](https://x.com/weiyi_ai)
