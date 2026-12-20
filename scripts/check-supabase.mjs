import { createClient } from "@supabase/supabase-js";

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SECRET_KEY;

if (!url || !key) {
  console.error("Supabase credentials are missing.");
  process.exit(1);
}

const supabase = createClient(url, key, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
    detectSessionInUrl: false,
  },
});

const tables = [
  "reports",
  "leads",
  "request_windows",
  "llm_daily_budget",
];

for (const table of tables) {
  const { error } = await supabase
    .from(table)
    .select("*", { head: true })
    .limit(1);

  if (error) {
    console.error(`${table}: FAILED - ${error.message}`);
    process.exit(1);
  }

  console.log(`${table}: CONNECTED`);
}

console.log("Supabase connection successful.");