import { serve } from "https://deno.land/std/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

serve(async (req) => {
  const VITE_SUPABASE_URL = "https://ekybmuyqummcaqfpkzrt.supabase.co";
  const VITE_SUPABASE_ANON_KEY =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVreWJtdXlxdW1tY2FxZnBrenJ0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI4MTAwNjAsImV4cCI6MjA4ODM4NjA2MH0.cLrcOD3jIoT-ngLyX9fayQhm5rZXAmjZ-yrEze4Xl2E";

  const supabase = createClient(VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY);

  const body = await req.json();

  const {
    mac_address,
    temperature,
    humidity,
    gas_resistance,
    pressure,
    altitude,
    is_fire,
    confidence,
    status,
    timestamp,
  } = body;

  const { data, error } = await supabase.from("aiprevention").insert([
    {
      mac_address,
      temperature,
      humidity,
      gas_resistance,
      pressure,
      altitude,
      is_fire,
      confidence,
      status,
      timestamp,
    },
  ]);

  if (error) {
    return new Response(JSON.stringify(error), { status: 400 });
  }

  return new Response(JSON.stringify({ success: true, data }), {
    headers: { "Content-Type": "application/json" },
  });
});
