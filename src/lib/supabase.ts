import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://ljiyksxvwzppowgntzga.supabase.co";

const supabaseKey = "sb_publishable_tTXmU49DvJNCRxUqZCfs5A_ZbXavmfo";

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);
