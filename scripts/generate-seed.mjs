import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");

const source = readFileSync(resolve(root, "lib/data.js"), "utf8")
  .replace(/export const/g, "const")
  .concat("\nglobalThis.__data = { QUESTIONS, FLASHCARDS, TOPICS };");

const sandbox = {};
vm.createContext(sandbox);
vm.runInContext(source, sandbox);
const { QUESTIONS, FLASHCARDS } = sandbox.__data;

const q = (value) => `'${String(value).replace(/'/g, "''")}'`;
const json = (value) => `${q(JSON.stringify(value))}::jsonb`;

const questionRows = QUESTIONS.map(
  (item) =>
    `insert into public.questions (id, topic, difficulty, question, options, answer, explanation)\n` +
    `values (${q(item.id)}, ${q(item.topic)}, ${q(item.difficulty)}, ${q(item.question)}, ${json(item.options)}, ${item.answer}, ${q(item.explanation)})\n` +
    `on conflict (id) do update set topic = excluded.topic, difficulty = excluded.difficulty, question = excluded.question, options = excluded.options, answer = excluded.answer, explanation = excluded.explanation;`
).join("\n\n");

const flashcardRows = FLASHCARDS.map(
  (item) =>
    `insert into public.flashcards (id, topic, front, back)\n` +
    `values (${q(item.id)}, ${q(item.topic)}, ${q(item.front)}, ${q(item.back)})\n` +
    `on conflict (id) do update set topic = excluded.topic, front = excluded.front, back = excluded.back;`
).join("\n\n");

const sql = [
  "-- Gerado automaticamente por scripts/generate-seed.mjs",
  `-- ${QUESTIONS.length} questões e ${FLASHCARDS.length} flashcards`,
  "",
  "begin;",
  "",
  questionRows,
  "",
  flashcardRows,
  "",
  "commit;",
  "",
].join("\n");

const outDir = resolve(root, "supabase");
mkdirSync(outDir, { recursive: true });
writeFileSync(resolve(outDir, "seed.sql"), sql, "utf8");

const schema = readFileSync(resolve(outDir, "schema.sql"), "utf8");
writeFileSync(
  resolve(outDir, "setup.sql"),
  `${schema.trim()}\n\n${sql}`,
  "utf8"
);

console.log(`seed.sql e setup.sql gerados: ${QUESTIONS.length} questões, ${FLASHCARDS.length} flashcards`);
