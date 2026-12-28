# CleanRead MCP Server (KrixDev)

Official MCP server for **CleanRead API** ? turn any public URL into clean Markdown with metadata, token stats, and heading-aware RAG chunks.

- **Free Trial:** 300 API units for 7 days, no credit card required -> https://api.market/store/moxweb3/cleanread-api
- **Pricing:** Flat $0.00108/call Pay-As-You-Go (zero hidden credit multipliers)
- **20-Doc Extraction Benchmark:** https://gist.github.com/mox-web3/a28eba20a4a52e48ded38a24d0c56a6e

## Tools
- `extract_markdown` ? Clean Markdown + metadata + token stats
- `chunk_for_rag` ? Heading-aware RAG chunks (`max_tokens`, `overlap_tokens`)
- `batch_extract` ? Batch 1?10 URLs in one call

## Quick Setup (Claude Desktop / Cursor / Windsurf)

```json
{
  "mcpServers": {
    "cleanread": {
      "command": "npx",
      "args": ["-y", "github:mox-web3/cleanread-mcp"],
      "env": {
        "CLEANREAD_API_KEY": "YOUR_API_MARKET_KEY"
      }
    }
  }
}
```
