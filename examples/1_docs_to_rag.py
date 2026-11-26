"""Example 1: Scrape developer docs into RAG chunks with zero-cost SHA-256 incremental sync."""

import json
import os
from pathlib import Path
from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])
hash_file = Path("page_hashes.json")
prev_hashes = json.loads(hash_file.read_text()) if hash_file.exists() else {}

run = client.actor("weiyi-ai/docs-to-rag-chunks").call(
    run_input={
        "startUrls": [{"url": "https://www.python-httpx.org/"}],
        "maxPages": 15,
        "discoveryMode": "auto",
        "maxTokensPerChunk": 512,
        "chunkOverlapTokens": 50,
        "outputFormat": "langchain",
        "previousPageHashes": prev_hashes,
    }
)

chunks = list(client.dataset(run["defaultDatasetId"]).iterate_items())
summary = client.key_value_store(run["defaultKeyValueStoreId"]).get_record("SUMMARY")["value"]
hash_file.write_text(json.dumps(summary["pageHashes"], indent=2))

print(f"Processed: {summary['pagesProcessed']} | Skipped unchanged: {summary['pagesSkippedUnchanged']} | Chunks: {len(chunks)}")
