#!/usr/bin/env node
// Install the Clippable MCP server into an AI client.
// Zero dependencies. The key is never written or printed: configs reference
// ${env:CLIPPABLE_API_KEY} so it stays in your environment.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

export const MCP_URL = "https://helpers.clippable.io/api/mcp";
export const SERVER_NAME = "clippable";
export const KEY_ENV = "CLIPPABLE_API_KEY";

export function serverEntry() {
  return { url: MCP_URL, headers: { Authorization: `Bearer \${env:${KEY_ENV}}` } };
}

/** Merge Clippable into an existing mcp.json object without touching other servers. */
export function mergeConfig(existing) {
  const base = existing && typeof existing === "object" && !Array.isArray(existing) ? existing : {};
  const servers = base.mcpServers && typeof base.mcpServers === "object" ? base.mcpServers : {};
  return { ...base, mcpServers: { ...servers, [SERVER_NAME]: serverEntry() } };
}

function readJson(path) {
  if (!existsSync(path)) return {};
  const text = readFileSync(path, "utf8").trim();
  if (!text) return {};
  try {
    return JSON.parse(text);
  } catch {
    throw new Error(`${path} is not valid JSON. Fix or move it, then run again. Nothing was changed.`);
  }
}

function parseArgs(argv) {
  const out = { client: "print", dryRun: false };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === "--client") out.client = argv[++i] ?? "";
    else if (argv[i] === "--dry-run") out.dryRun = true;
    else if (argv[i] === "--help" || argv[i] === "-h") out.help = true;
    else throw new Error(`Unknown option: ${argv[i]}`);
  }
  return out;
}

const HELP = `Usage: node install.mjs --client <cursor|claude-code|print> [--dry-run]

  cursor        merge into ~/.cursor/mcp.json
  claude-code   run: claude mcp add (user scope)
  print         print the JSON for any other client

Set ${KEY_ENV} first (key from https://clippable.io/mcp). Claude.ai and ChatGPT
do not need a key: add ${MCP_URL} as a custom connector and sign in.`;

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) return console.log(HELP);

  if (args.client === "print") {
    return console.log(JSON.stringify(mergeConfig({}), null, 2));
  }

  if (!args.dryRun && !process.env[KEY_ENV]) {
    throw new Error(`${KEY_ENV} is not set. Create a key at https://clippable.io/mcp and export it, then run again.`);
  }

  if (args.client === "cursor") {
    const path = join(homedir(), ".cursor", "mcp.json");
    const next = mergeConfig(readJson(path));
    if (args.dryRun) {
      console.log(`Would write ${path}:\n${JSON.stringify(next, null, 2)}`);
      return;
    }
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, `${JSON.stringify(next, null, 2)}\n`);
    console.log(`Added "${SERVER_NAME}" to ${path}. Restart Cursor.`);
    return;
  }

  if (args.client === "claude-code") {
    const cmd = ["mcp", "add", "--scope", "user", "--transport", "http", SERVER_NAME, MCP_URL,
      "--header", `Authorization: Bearer \${${KEY_ENV}}`];
    if (args.dryRun) {
      console.log(`Would run: claude ${cmd.join(" ")}`);
      return;
    }
    const result = spawnSync("claude", cmd, { stdio: "inherit" });
    if (result.error) throw new Error("Could not run `claude`. Install Claude Code first, or use --client print.");
    if (result.status !== 0) process.exitCode = result.status ?? 1;
    return;
  }

  throw new Error(`Unknown client: ${args.client}\n\n${HELP}`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  try {
    main();
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  }
}
