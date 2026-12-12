import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import { createClient } from "@supabase/supabase-js";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");

function loadEnvFile(file) {
  try {
    const content = readFileSync(resolve(root, file), "utf8");
    for (const line of content.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eq = trimmed.indexOf("=");
      if (eq === -1) continue;
      const key = trimmed.slice(0, eq).trim();
      let value = trimmed.slice(eq + 1).trim();
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      if (!(key in process.env)) process.env[key] = value;
    }
  } catch (err) {
    /* arquivo opcional */
  }
}

loadEnvFile(".env.local");

const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
const secretKey =
  process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !secretKey) {
  console.error("Configure NEXT_PUBLIC_SUPABASE_URL e SUPABASE_SECRET_KEY no .env.local");
  process.exit(1);
}

const source = readFileSync(resolve(root, "lib/data.js"), "utf8")
  .replace(/export const/g, "const")
  .concat("\nglobalThis.__data = { QUESTIONS, FLASHCARDS };");

const sandbox = {};
vm.createContext(sandbox);
vm.runInContext(source, sandbox);
const { QUESTIONS, FLASHCARDS } = sandbox.__data;

const supabase = createClient(url, secretKey, {
  auth: { persistSession: false },
});

function chunk(array, size) {
  const chunks = [];
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }
  return chunks;
}

async function upsert(table, rows) {
  let total = 0;
  for (const batch of chunk(rows, 100)) {
    const { error } = await supabase.from(table).upsert(batch, { onConflict: "id" });
    if (error) throw new Error(`${table}: ${error.message}`);
    total += batch.length;
  }
  return total;
}

try {
  const qCount = await upsert("questions", QUESTIONS);
  const fCount = await upsert("flashcards", FLASHCARDS);
  console.log(`Sincronizado: ${qCount} questões e ${fCount} flashcards no Supabase.`);
} catch (err) {
  console.error("Falha ao sincronizar:", err.message);
  process.exit(1);
}
