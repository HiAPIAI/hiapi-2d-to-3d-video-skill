import assert from "node:assert/strict";
import test from "node:test";
import { buildVideoPayload } from "../scripts/reference-motion-transfer/lib/seedance-2-video.mjs";

test("bundled seedance-2.0 runtime rejects seed and nsfw_checker, which the live schema does not accept", () => {
  assert.throws(() => buildVideoPayload({ prompt: "A repeatable shot", seed: "7" }), /does not accept a seed/);
  assert.throws(() => buildVideoPayload({ prompt: "A checked shot", nsfwChecker: true }), /does not accept nsfw_checker/);
  const payload = buildVideoPayload({ prompt: "A plain shot" });
  assert.equal("seed" in payload.input, false);
  assert.equal("nsfw_checker" in payload.input, false);
});
