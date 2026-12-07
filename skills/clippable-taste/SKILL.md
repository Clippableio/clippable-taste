---
name: clippable-taste
description: Use when making, clipping, editing or judging short video and ads with the Clippable MCP tools. Sets the order of work, what to check before anything ships, and when to stop and ask.
---

# Clippable taste

Clippable gives you tools that cut, edit and render. This is how to use them so the result is something a person would post.

## 1. Ground first

1. Call `get_brand_guidelines` before writing or designing anything. It is free.
2. If it says there is no brand kit, ask for the brand's website and call `ingest_brand_website`. Do not invent colors, voice or claims.
3. For ads, research before you make: `find_winning_ads` for the niche, `reel_radar` for what is working now. Borrow the structure of a hook, never its words.

## 2. Clip with a point of view

Use `clip_long_form` on a long source.

- Ask for a handful of clips (3 to 5), not ten. Ten dilutes the pick.
- Default to roughly 20 to 45 seconds. Shorter if the idea lands fast. Do not pad to hit a number.
- Keep captions on unless the user says otherwise.
- Use `moment_mode: "scenes"` only when a clip must start and end on a scene boundary. Otherwise leave it on highlights.
- Pick for the first two seconds. A clip that needs context to make sense is a weak clip, even with a high score.
- `clip_long_form` blocks until the clips are ready and has no `run_id`. If your client times out, call it again. There is nothing to poll.

Use `create_video_edit` for a described edit. State pacing, caption style and music in the description. One idea per edit.

## 3. Check before you show anything

For every finished ad, image or MP4:

1. `qc_ad` first. It is cheap and catches garbled or clipped text, a missing required line, an illegible overlay. Fix these before spending a judge pass.
2. `score_ad` next, with a `brief` describing audience, offer and angle. Without a brief the judges guess.
3. Read the `panel` before you trust the verdict. If the verdict is `unverified`, say so. It is one model's opinion, not a consensus.
4. Act on the weakest dimension only. Change one beat, render again, score again. If the storyboard hash did not change, a different score is judge noise, not progress.
5. Do not show the user a `reject`. Show a `ship`, or a `revise` with the fix you will make.

Before committing budget to a campaign, run `stress_test_plan` on the whole plan. It is free.

## 4. Spend like it is the user's money

It is.

- Reading and judging tools are free. Renders spend the user's tokens.
- Say what you are about to render and why before you do it. Do not start paid work the user did not ask for.
- Renders are slow. Images take minutes, video takes up to about twenty. Poll `check_job` about every 30 seconds. If the newest step is still advancing, the job is healthy. Do not re-fire it.
- On a `402` or `tokens_exhausted`, stop. Tell the user their balance is out and give them https://clippable.io/billing. Do not retry in a loop.

## 5. Never post for them

- `create_tiktok_draft` makes a draft. The user approves it inside Clippable. Do not describe a draft as posted.
- Do not turn live ads on or raise a budget. If the connection was not allowed to manage live ads, tell the user how to reconnect with it, and do not look for a way around it. Even when it is allowed, ask before each change.
- Reading `get_results` and `audit_ads` is fine at any time.

## 6. When to ask

Ask when a fact is missing that changes the work: which brand, which audience, which source video. Do not ask about things you can look up with a free tool. If you cannot finish, say what is done, what is not, and what you need.
