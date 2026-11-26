"""Example 4: Convert any OpenAPI / Swagger spec into MCP, OpenAI & Claude tools + RAG Markdown."""

import json
import os
from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run = client.actor("weiyi-ai/openapi-to-mcp-and-rag").call(
    run_input={
        "specUrls": [{"url": "https://petstore3.swagger.io/api/v3/openapi.json"}],
        "outputFormat": "all",
        "maxEndpoints": 20,
        "excludeDeprecated": True,
    }
)

endpoints = list(client.dataset(run["defaultDatasetId"]).iterate_items())
print(f"Converted {len(endpoints)} endpoints")
if endpoints:
    print("Sample MCP Tool:", json.dumps(endpoints[0]["mcpTool"], indent=2))
