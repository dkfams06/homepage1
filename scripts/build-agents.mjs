#!/usr/bin/env node
// 답을 채운 병원 질문지(.txt)로 AGENTS.md를 만든다.
//   node scripts/build-agents.mjs <질문지.txt> [출력 경로, 기본 AGENTS.md]
// 템플릿: docs/templates/AGENTS.template.md, 빈 질문지: docs/templates/intake.txt
// 출력 파일에 Next.js 안내 블록(<!-- BEGIN:nextjs-agent-rules --> … END)이 있으면 그대로 둔다.

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const [intakeArg, outArg = "AGENTS.md"] = process.argv.slice(2);
if (!intakeArg) {
  console.error("사용법: node scripts/build-agents.mjs <질문지.txt> [출력 경로]");
  process.exit(1);
}
const intakePath = resolve(intakeArg);
const outPath = resolve(outArg);
const templatePath = resolve(root, "docs/templates/AGENTS.template.md");

// 번호를 고르는 질문과 고를 수 있는 번호
const CHOICES = {
  1: [1, 2], 15: [1, 2], 21: [1, 2, 3, 4], 25: [1, 2, 3], 27: [1, 2],
  29: [1, 2], 30: [1, 2, 3], 32: [1, 2], 33: [1, 2], 34: [1, 2, 3], 35: [1, 2], 51: [1, 2],
};
const MULTI = new Set([21]);
// 비어 있으면 쓰는 값
const DEFAULTS = {
  1: "1", 21: "1", 25: "3", 29: "1", 30: "1", 32: "1", 33: "2", 34: "2", 35: "2", 51: "1",
  31: "로고에서 정한 한 가지 색",
  42: "src/app/globals.css", 43: "src/components/ui", 44: "docs/design-system.md",
  45: "Pretendard", 46: "Oswald", 47: "Noto Serif KR",
  48: "main에서 작업하고 main에 푸시하면 운영에 배포된다.",
  49: "npm run lint, npm run build",
};
const LOCALES = { 1: "ko", 2: "en", 3: "zh", 4: "ja" };

function parseIntake(text) {
  const answers = {};
  let current = null;
  let inAnswer = false;
  for (const raw of text.replace(/\r\n/g, "\n").split("\n")) {
    const line = raw.trimEnd();
    const question = line.match(/^Q(\d+)\./);
    if (question || /^={3,}/.test(line)) {
      current = question ? Number(question[1]) : null;
      inAnswer = false;
      if (current !== null) answers[current] = [];
      continue;
    }
    if (current === null) continue;
    const start = line.match(/^\s*답:\s*(.*)$/);
    if (start) {
      inAnswer = true;
      if (start[1]) answers[current].push(start[1]);
      continue;
    }
    if (inAnswer) answers[current].push(line);
  }
  for (const key of Object.keys(answers)) {
    const lines = answers[key];
    while (lines.length && !lines.at(-1).trim()) lines.pop();
    while (lines.length && !lines[0].trim()) lines.shift();
    answers[key] = lines.join("\n");
  }
  return answers;
}

const warnings = [];
const answers = parseIntake(readFileSync(intakePath, "utf8"));
const picked = {};
const notes = {};

for (const n of new Set([...Object.keys(answers), ...Object.keys(DEFAULTS)].map(Number))) {
  let value = (answers[n] ?? "").trim();
  if (!value && DEFAULTS[n] !== undefined) {
    value = DEFAULTS[n];
    if (CHOICES[n]) warnings.push(`Q${n} 답이 비어 기본값 ${value}번을 썼습니다.`);
  }
  if (CHOICES[n]) {
    const head = value.match(/^[\d\s,·]+/)?.[0] ?? "";
    const numbers = [...head.matchAll(/\d+/g)].map((m) => Number(m[0]));
    const valid = numbers.filter((v) => CHOICES[n].includes(v));
    if (!value) {
      picked[n] = [];
    } else if (!valid.length) {
      const fallback = DEFAULTS[n] ? [Number(DEFAULTS[n])] : [];
      warnings.push(`Q${n}에서 고른 번호를 읽지 못해 ${fallback.join(", ") || "선택 없음"}으로 처리했습니다: "${value}"`);
      picked[n] = fallback;
    } else {
      if (!MULTI.has(n) && valid.length > 1) warnings.push(`Q${n}는 하나만 고르는 질문이라 ${valid[0]}번만 썼습니다.`);
      picked[n] = MULTI.has(n) ? valid : [valid[0]];
    }
    notes[n] = value.slice(head.length).replace(/^[\s)(.:-]+/, "").replace(/[)\s]+$/, "").trim();
  } else {
    notes[n] = value;
  }
}

const locales = (picked[21] ?? [1]).map((v) => LOCALES[v]);
const computed = {
  locales: locales.map((l) => `/${l}`).join(", "),
  dictionaries: locales.map((l) => `\`${l}.json\``).join(", "),
  // 프로젝트 루트에서 실행하는 것을 기준으로 질문지 경로를 적는다.
  intake: relative(process.cwd(), intakePath).replace(/\\/g, "/"),
};

let template = readFileSync(templatePath, "utf8").replace(/\r\n/g, "\n");
template = template.replace(/\{\{!--[\s\S]*?--\}\}\n?/g, "");

function test(cond) {
  const negate = cond.startsWith("!");
  const body = negate ? cond.slice(1) : cond;
  const [, num, wanted] = body.match(/^Q(\d+)(?:=(\d+))?$/) ?? [];
  if (!num) throw new Error(`템플릿 조건을 읽지 못했습니다: ${cond}`);
  const result = wanted
    ? (picked[num] ?? []).includes(Number(wanted))
    : Boolean((notes[num] ?? "").trim() || (picked[num] ?? []).length);
  return negate ? !result : result;
}

let output = template.replace(/\{\{#if ([^}]+)\}\}\n?([\s\S]*?)\{\{\/if\}\}\n?/g, (_, cond, body) =>
  test(cond.trim()) ? body : "",
);
output = output.replace(/\{\{(Q\d+|locales|dictionaries|intake)(:nest)?\}\}/g, (_, key, nest) => {
  const value = key.startsWith("Q") ? notes[Number(key.slice(1))] ?? "" : computed[key];
  if (key.startsWith("Q") && !value) warnings.push(`${key} 답이 비어 템플릿 자리가 비었습니다.`);
  return nest ? value.split("\n").map((l) => `  ${l.replace(/^\s+/, "")}`).join("\n") : value;
});
if (/\{\{[^}]*\}\}/.test(output)) throw new Error(`채우지 못한 자리: ${output.match(/\{\{[^}]*\}\}/)[0]}`);
output = output.replace(/\n{3,}/g, "\n\n").trim() + "\n";

const nextBlock = existsSync(outPath)
  ? readFileSync(outPath, "utf8").match(/<!-- BEGIN:nextjs-agent-rules -->[\s\S]*?<!-- END:nextjs-agent-rules -->/)?.[0]
  : undefined;
if (nextBlock) output = `${nextBlock}\n\n${output}`;

writeFileSync(outPath, output, "utf8");
console.log(`${relative(process.cwd(), outPath)}를 만들었습니다 (질문지: ${computed.intake}).`);
for (const w of warnings) console.warn(`주의: ${w}`);
