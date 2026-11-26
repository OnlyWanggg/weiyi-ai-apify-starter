"""Example 5: Incrementally ingest RSS/Atom feeds & GitHub releases ($0 charged on seen items)."""

import os
from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run = client.actor("weiyi-ai/rss-feed-to-rag").call(
    run_input={
        "feedUrls": [{"url": "https://github.com/encode/httpx/releases.atom"}],
        "maxItemsPerFeed": 15,
        "fetchFullArticle": False,
        "seenStoreName": "my-release-feed-seen",
    }
)

items = list(client.dataset(run["defaultDatasetId"]).iterate_items())
summary = client.key_value_store(run["defaultKeyValueStoreId"]).get_record("SUMMARY")["value"]
print(f"New items emitted: {summary['itemsEmitted']} | Skipped seen ($0): {summary['itemsSkippedSeen']}")
for it in items[:3]:
    print(f"- {it['publishedAt']} | {it['title']} -> {it['url']}")
