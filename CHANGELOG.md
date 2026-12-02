# Changelog

## 0.8.1 - 2026-12-02

- Fix: `kling-3.0-omni/image-to-video` renamed its sound switch from `sound` to `audio`, and the schema rejects unknown fields. 0.8.0 sent `input.sound` on every task, so every submission was rejected. The payload, returned-task comparison and docs now use `audio`.
- Fix: live pricing rules now key generated audio as `audio`. With `--audio`, 0.8.0 stopped locally with "does not contain a sound-enabled policy"; the estimate now matches the `audio` rule.
- Fix: 4K is sent as `4k` (the API enum is lowercase). 0.8.0 sent `4K`, which the schema rejects and which also missed the 4K price rule.
- Fix: the bundled reference-motion `seedance-2.0` runtime no longer sends `seed` or `nsfw_checker` (not in the live schema); it stops locally with a clear message instead.
