import { test } from "node:test";
import assert from "node:assert/strict";
import { withFlash } from "./flash.ts";

test("withFlash sets the message and drops an old one", () => {
  assert.equal(withFlash("/tasks?error=old", "ok", "Saved"), "/tasks?msg=Saved");
});
