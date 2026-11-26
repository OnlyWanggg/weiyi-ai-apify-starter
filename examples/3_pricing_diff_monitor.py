"""Example 3: Track webpage, pricing & policy diffs with persistent Apify snapshot memory."""

import os
from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run = client.actor("weiyi-ai/webpage-diff-monitor").call(
    run_input={
        "urls": [{"url": "https://www.python-httpx.org/compatibility/"}],
        "snapshotStoreName": "my-pricing-policy-snapshots",
        "onlyOutputChanges": False,
        # Optional: "webhookUrl": "https://hooks.slack.com/services/..."
    }
)

for item in client.dataset(run["defaultDatasetId"]).iterate_items():
    print(f"{item['url']} -> status={item['status']}, severity={item['severity']}, +prices={item.get('pricesAdded')}, -prices={item.get('pricesRemoved')}")
