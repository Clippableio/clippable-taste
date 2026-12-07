# Clippable Taste

Add taste to any AI that makes content.

Your assistant can already write a script or call a video tool. What it lacks is judgment: which moment of a long video is the clip, whether an ad is good enough to show, when to stop. Clippable Taste connects your assistant to Clippable's clipping, editing and ad tools, and gives it the rules for using them well.

Clippable runs a hosted MCP server. This repo is the install and the instructions. There is nothing to host.

```
https://helpers.clippable.io/api/mcp
```

## Install

### Claude.ai or ChatGPT (no key)

Add a custom connector, paste the URL above, and sign in to Clippable when asked. Sign-in is OAuth. You never paste a password or key into the chat.

Clippable then shows its own **Authorize** screen with what the assistant can do. **Manage live ad campaigns** is off by default. Leave it off unless you want the assistant to touch live ads.

### Cursor, Claude Code, any other MCP client

1. Create a connector key at [clippable.io/mcp](https://clippable.io/mcp). It starts with `clip_mcp_`.
2. Put it in your shell, not in a file you commit:

   ```bash
   export CLIPPABLE_API_KEY="clip_mcp_..."
   ```

3. Install:

   ```bash
   git clone https://github.com/Clippableio/clippable-taste
   cd clippable-taste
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

What it teaches, in short: read the brand first, clip a few strong moments instead of many, check every finished ad before showing it, change one thing at a time, say what you are about to spend, and never post for the user.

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

## Known limits

- `clip_long_form` waits until the clips are ready and has no job id. If your client times out, call it again.
- Local files cannot be sent directly yet. Tools take a URL (a video page, a direct link, or a Drive or Dropbox share link).

## Files

- `install.mjs`: zero-dependency installer
- `skills/clippable-taste/SKILL.md`: the workflow and taste rules
- `llms.txt`: short description for assistants that read it
- `mcp.example.json`: the config shape, with a placeholder key

## License

MIT for this repo. The Clippable service has its own [terms](https://clippable.io/terms-of-service).
