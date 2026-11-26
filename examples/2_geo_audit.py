"""Example 2: Batch-audit websites for GEO & AI Search readiness (0-100 score)."""

import os
from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run = client.actor("weiyi-ai/geo-readiness-auditor").call(
    run_input={
        "urls": [
            {"url": "https://www.python-httpx.org/"},
            {"url": "https://docs.apify.com/"},
        ],
        "maxUrls": 10,
        "checkSitemap": True,
    }
)

for item in client.dataset(run["defaultDatasetId"]).iterate_items():
    print(f"{item['domain']}: score={item['geoScore']}/100 ({item['grade']}) | llms.txt={item['hasLlmsTxt']} | blockedBots={item['aiBotsBlocked']}")
