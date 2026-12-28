#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const BASE = "https://prod.api.market/api/v1/moxweb3/cleanread-api";
const SIGNUP = "https://api.market/store/moxweb3/cleanread-api";

async function callApi(path, body) {
  const key = process.env.CLEANREAD_API_KEY || process.env.API_MARKET_KEY;
  if (!key) {
    return { isError: true, content: [{ type: "text", text: "Missing CLEANREAD_API_KEY. Get 300 free API units (7-day trial, no card): " + SIGNUP }] };
  }
  const res = await fetch(BASE + path, {
    method: "POST",
    headers: { "Content-Type": "application/json", "Accept": "application/json", "x-api-market-key": key },
    body: JSON.stringify(body)
  });
  const text = await res.text();
  if (!res.ok) {
    return { isError: true, content: [{ type: "text", text: "CleanRead API error " + res.status + ": " + text }] };
  }
  return { content: [{ type: "text", text }] };
}

const server = new McpServer({ name: "krixdev-cleanread-mcp", version: "1.0.0" });

server.tool("extract_markdown", "Convert a public webpage URL into clean Markdown with metadata and token stats.", {
  url: z.string().url().describe("Public http(s) URL to extract"),
  include_links: z.boolean().default(true).describe("Keep Markdown hyperlinks"),
  include_tables: z.boolean().default(true).describe("Preserve HTML tables as Markdown"),
  use_cache: z.boolean().default(true).describe("Use 15-minute TTL cache")
}, async (args) => callApi("/v1/extract", args));

server.tool("chunk_for_rag", "Extract a public URL and split it into heading-aware RAG chunks.", {
  url: z.string().url().describe("Public http(s) URL to extract and chunk"),
  max_tokens: z.number().int().min(100).max(4000).default(500).describe("Max tokens per chunk"),
  overlap_tokens: z.number().int().min(0).max(1000).default(50).describe("Overlap tokens between chunks"),
  include_links: z.boolean().default(true).describe("Keep Markdown hyperlinks"),
  use_cache: z.boolean().default(true).describe("Use 15-minute TTL cache")
}, async (args) => callApi("/v1/chunk", args));

server.tool("batch_extract", "Batch convert 1 to 10 public URLs into clean Markdown in a single call.", {
  urls: z.array(z.string().url()).min(1).max(10).describe("1 to 10 public URLs"),
  include_links: z.boolean().default(true).describe("Keep Markdown hyperlinks"),
  include_tables: z.boolean().default(true).describe("Preserve Markdown tables"),
  use_cache: z.boolean().default(true).describe("Use 15-minute TTL cache")
}, async (args) => callApi("/v1/batch", args));

const transport = new StdioServerTransport();
await server.connect(transport);
