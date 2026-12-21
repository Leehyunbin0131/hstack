import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { checkMarkdownLinks } from "./hstack-contract.mjs";

const read = (name) => readFileSync(new URL("../" + name, import.meta.url), "utf8");
const docs = ["README.md", "README.ko.md"].map((name) => ({ name, text: read(name) }));

// Totals for the completed runs, in the order tokens, seconds, estimated USD.
const opusMax = [67_805_654, 16_791.05, 85.348856];
const hstack = [16_743_045, 3_408.57, 23.467834];
const savings = opusMax.map((base, i) => (100 * (1 - hstack[i] / base)).toFixed(1) + "%");

function checkSummary(name, intro) {
  const paragraphs = intro.split(/\n\s*\n/).filter((p) => /benchmark|벤치마크|\d%/i.test(p));
  assert.equal(paragraphs.length, 1, name + " needs one benchmark paragraph before installation");
  const [summary] = paragraphs;
  assert.match(summary, /Claude Opus 5\.5 \(max\)/, name + " must identify the measured baseline");
  assert.deepEqual(summary.match(/\d+(?:\.\d+)?%/g), savings, name + " must report token, time and API cost reductions");
  assert.doesNotMatch(intro, /\b\d+\s*\/\s*15\b|15회|15 runs|passed every check|전 항목을 통과|GPT-6\.3 Astra|Opus 5\.5 \(medium\)/i,
    name + " should summarize savings without pass counts or reviewer configuration");
}

test("both README introductions report the same measured savings", () => {
  const introductions = docs.map(({ text }) => text.split(/^## /m, 1)[0]);
  // Older releases use a comparison graphic instead of a numeric summary.
  if (introductions.every((s) => s.includes("./assets/token-comparison") && !s.includes("%"))) return;
  docs.forEach(({ name }, i) => checkSummary(name, introductions[i]));
});

test("restoring pass claims or review setup fails even with the right percentages", () => {
  const result = "Claude Opus 5.5 (max) " + savings.join(" ");
  for (const extra of ["hstack passed every check in all 15 runs.", "hstack은 15회 모두 전 항목을 통과했습니다.",
    "필요할 때 GPT-6.3 Astra에 리뷰를 맡겼습니다."]) {
    assert.throws(() => checkSummary("README", result + " " + extra), /without pass counts/);
  }
});

function checkInstall(name, text, command) {
  const visible = text.replace(/<details\b[^>]*>[\s\S]*?<\/details>/gi, "");
  const first = visible.match(/^```(?:bash|sh|shell)\s*\n([\s\S]*?)^```/m)?.[1].trim();
  assert.equal(first, command, name + " must show the one-line installer first, outside <details>");
}

test("both quick starts lead with the installer advertised by install.sh", () => {
  const help = execFileSync("bash", [fileURLToPath(new URL("../install.sh", import.meta.url)), "--help"], { encoding: "utf8" });
  const command = help.match(/curl [^\n]+?\| bash/)?.[0];
  if (!command) {
    // A checkout without stdin support must not advertise a piped install.
    for (const { name, text } of docs) assert.doesNotMatch(text, /curl .*\| bash/, name);
    return;
  }
  for (const { name, text } of docs) {
    checkInstall(name, text, command + (name === "README.ko.md" ? " -s -- --lang ko" : ""));
  }
});

test("a clone-first example with the one-liner hidden in details fails", () => {
  const command = "curl -fsSL https://example.org/install.sh | bash";
  const hidden = ["```bash", "git clone repo", "```", "<details>", "```bash", command, "```", "</details>"];
  assert.throws(() => checkInstall("README", hidden.join("\n"), command), /one-line installer first/);
});

test("both READMEs link to each other and keep benchmark results inline", () => {
  for (const { name, text } of docs) {
    const other = docs.find((d) => d.name !== name);
    assert.ok(text.includes("](./" + other.name + ")"), name + " must link to " + other.name);
    assert.deepEqual(checkMarkdownLinks(fileURLToPath(new URL("../" + name, import.meta.url)), text), []);
    const page = name.replace("README", "BENCHMARKS");
    assert.ok(!existsSync(new URL("../" + page, import.meta.url)), "Keep results in " + name + " instead of " + page);
  }
});
