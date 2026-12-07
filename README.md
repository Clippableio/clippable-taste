# Clippable for your AI

Give the assistant you already use the ability to clip, edit and make ads, and a set of taste rules so what it makes is worth posting.

Clippable runs a hosted MCP server. This repo is the install and the instructions. There is nothing to host.

```
https://helpers.clippable.io/api/mcp
```

## Pick your assistant

### Claude.ai or ChatGPT (no key)

Add a custom connector, paste the URL above, and sign in to Clippable when asked. Sign-in is OAuth. You never paste a password or key into the chat.

Clippable then shows its own **Authorize** screen with what the assistant can do. **Manage live ad campaigns** is on by default there. Switch it off unless you want the assistant to touch live ads.

### Cursor, Claude Code, Windsurf, VS Code, any other MCP client

1. Create a connector key at [clippable.io/mcp](https://clippable.io/mcp). It starts with `clip_mcp_`.
2. Put it in your shell, not in a file you commit:

   ```bash
   export CLIPPABLE_API_KEY="clip_mcp_..."
   ```

3. Install:

   ```bash
   node install.mjs --client cursor        # writes ~/.cursor/mcp.json
   node install.mjs --client claude-code   # runs: claude mcp add
   node install.mjs --client print         # prints the JSON for any other client
   ```

   Add `--dry-run` to see what would change first. The script merges into your existing config and never writes the key itself. It writes `${env:CLIPPABLE_API_KEY}` so the key stays in your environment.

Restart the assistant afterwards.

## Add the taste

Connecting gives the assistant the tools. The skill tells it how to use them well.

- Claude Code or any client that reads skills: copy `skills/clippable-taste/` into your skills folder.
- Everything else: paste `skills/clippable-taste/SKILL.md` into your project rules or custom instructions.

## What the assistant can do

| Job | Tools |
| --- | --- |
| Know the brand | `get_brand_guidelines`, `ingest_brand_website` |
| Clip and edit | `clip_long_form`, `create_video_edit`, `search_footage`, `add_footage_from_url` |
| Make ads | `create_static_ad`, `create_ad_set`, `animate_ad` |
| Judge before shipping | `score_ad`, `qc_ad`, `stress_test_plan` |
| Research | `find_winning_ads`, `reel_radar` |
| Check results | `get_results`, `audit_ads` |
| Draft posts | `create_tiktok_draft` (draft only, you approve it in Clippable) |
| Poll long jobs | `check_job` |

Run `tools/list` against the server for the live list. This table can lag it.

## What it will not do

- It does not post for you. Drafts wait for your approval inside Clippable.
- It does not manage live ads unless you allowed it: the toggle on the Authorize screen, or the ads permission on a key.
- It stops when your tokens run out and hands you the billing link.

## Cost

Reading and judging tools are free. Renders spend Clippable tokens from the same balance as the web app. A new account starts with free tokens and no card. Top up at [clippable.io/billing](https://clippable.io/billing).

Calls are limited to 30 per minute per key.

## Files

- `install.mjs`: zero-dependency installer
- `skills/clippable-taste/SKILL.md`: the workflow and taste rules
- `llms.txt`: short description for assistants that read it
- `mcp.example.json`: the config shape, with a placeholder key
