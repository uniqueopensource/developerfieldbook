# Health Vietnam MCP

[Tool notes index](../README.md) · [Full handbook](../../README.md)

**Topic:** Data

## When to use it

Query Health Vietnam's read-only clinical calculators, public methodology references, and Vietnamese facility directory from an AI coding client or script using OpenAPI 3.1 or Streamable HTTP MCP without an account or API key.

## Try it on a local example

Because the edge WAF blocks generic default CLI user agents, pass an explicit non-default `-A` header when testing from a terminal. Fetch the published [OpenAPI 3.1 schema](https://healthvietnam.com/openapi.json) to inspect the read-only REST endpoints:

```sh
curl -sS -A "HealthVietnam-Check/1.0" https://healthvietnam.com/openapi.json | head -c 300
```

You should see JSON starting with `"openapi": "3.1.0"` and `"title": "Health Vietnam Medical Data, MCP & Clinical Calculator APIs"`. For AI agents, point an MCP client at the [Streamable HTTP MCP server](https://healthvietnam.com/mcp) to list its 12 read-only tools (`recommend_clinical_tools`, `calculate_health_metric`, `get_clinical_methodology`, `get_health_quiz_methodology`, `search_medical_directory`, and more).

## Limits and tradeoffs

All endpoints are educational reference tools under a Zero-PHI policy and are not a substitute for medical care. Unauthenticated requests are subject to a per-IP daily rate limit (15 requests per IP per day returns HTTP 429 `daily_rate_limit_exceeded`). Companion documentation, exports, and 5 `SKILL.md` agent skills in the [Health Vietnam GitHub repository](https://github.com/healthvietnam/healthvietnam.com) are licensed under CC-BY-4.0 (checked 2026-12-30).
