import { createClient } from "@supabase/supabase-js";
import { readFileSync } from "fs";

function loadEnvLocal() {
  const env = {};
  for (const line of readFileSync(".env.local", "utf8").split(/\r?\n/)) {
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
    env[key] = value;
  }
  return env;
}

const env = loadEnvLocal();
const url = env.NEXT_PUBLIC_SUPABASE_URL;
const key = env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !key) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY");
  process.exit(1);
}

const sb = createClient(url, key, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const { data, error } = await sb
  .from("impact_counter")
  .select("*")
  .eq("id", 1)
  .maybeSingle();

if (error) {
  console.error("Read failed:", error.message);
  process.exit(1);
}

console.log("before:", data);

const hasGrowing =
  data != null && Object.prototype.hasOwnProperty.call(data, "plants_growing_count");

if (!hasGrowing) {
  console.error(
    "MISSING_COLUMNS: run supabase/migrations/003_impact_baseline.sql in the Supabase SQL editor first."
  );
  const treesOnly = await sb
    .from("impact_counter")
    .update({
      trees_count: Math.max(Number(data?.trees_count ?? 0), 900),
      updated_at: new Date().toISOString(),
    })
    .eq("id", 1)
    .select("*")
    .single();
  console.log("trees-only update:", treesOnly.data, treesOnly.error?.message);
  process.exit(2);
}

const updated = await sb
  .from("impact_counter")
  .update({
    trees_count: Math.max(Number(data.trees_count ?? 0), 900),
    plants_growing_count: Math.max(Number(data.plants_growing_count ?? 0), 780),
    sponsors_count: Math.max(Number(data.sponsors_count ?? 0), 1),
    updated_at: new Date().toISOString(),
  })
  .eq("id", 1)
  .select("*")
  .single();

if (updated.error) {
  console.error("Update failed:", updated.error.message);
  process.exit(1);
}

console.log("updated:", updated.data);
