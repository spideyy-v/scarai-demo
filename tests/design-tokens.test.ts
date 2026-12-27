import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

test("globals.css defines all 3 themes (frost, carbon, dusk) and required tokens", () => {
  const css = fs.readFileSync(
    path.join(process.cwd(), "src/app/globals.css"),
    "utf8"
  );

  for (const theme of ["frost", "carbon", "dusk"]) {
    assert.match(
      css,
      new RegExp(`html\\[data-theme="${theme}"\\]`),
      `Missing theme selector for ${theme}`
    );
  }

  for (const token of [
    "--surface-canvas",
    "--surface-card",
    "--text-primary",
    "--brand-primary",
    "--brand-cta",
    "--border-hairline",
    "--semantic-verified",
    "--semantic-progress",
    "--semantic-danger",
    "@media print",
  ]) {
    assert.ok(css.includes(token), `Missing token or rule: ${token}`);
  }

  assert.ok(css.includes("#F7F6F2"), "Missing EquiQueue warm light canvas");
  assert.ok(css.includes("#D4F25A"), "Missing EquiQueue ink-lime accent");
});
