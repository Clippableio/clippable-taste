import test from "node:test";
import assert from "node:assert/strict";
import { mergeConfig, serverEntry, MCP_URL } from "./install.mjs";

test("adds clippable and keeps other servers", () => {
  const out = mergeConfig({ mcpServers: { other: { url: "https://x.test" } }, theme: "dark" });
  assert.equal(out.mcpServers.other.url, "https://x.test");
  assert.equal(out.mcpServers.clippable.url, MCP_URL);
  assert.equal(out.theme, "dark");
});

test("works on an empty or malformed base", () => {
  assert.equal(mergeConfig(undefined).mcpServers.clippable.url, MCP_URL);
  assert.equal(mergeConfig([]).mcpServers.clippable.url, MCP_URL);
});

test("never embeds a real key", () => {
  assert.equal(serverEntry().headers.Authorization, "Bearer ${env:CLIPPABLE_API_KEY}");
  assert.doesNotMatch(JSON.stringify(serverEntry()), /clip_mcp_[0-9a-f]{8}/);
});
