import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { id, name } from "../src/info.js";
import { initRun, legalActions } from "../src/engine.js";
import { view, guide } from "../src/play.js";

const read = (path) =>
  readFileSync(new URL("../" + path, import.meta.url), "utf8");
test("browser title, rules and installed name use the same game label", () => {
  const title = `${String(id).padStart(2, "0")} · ${name}`;
  const html = read("index.html");
  const manifest = JSON.parse(read("public/manifest.webmanifest"));
  assert.equal(manifest.name, title);
  assert.equal(manifest.short_name, name);
  assert.ok(html.includes(`<title>${title}</title>`));
  assert.ok(html.split('id="rule-text">')[1].includes(title));
  const s = initRun();
  const { board, controls } = view(s, legalActions(s), {});
  assert.doesNotMatch(
    [html, board, controls, guide.flat().join(" ")].join("\n"),
    /\p{Script=Greek}|undefined/u,
  );
});
