import { createClient } from "@supabase/supabase-js";
export const supabaseUrl = "https://ekybmuyqummcaqfpkzrt.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVreWJtdXlxdW1tY2FxZnBrenJ0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI4MTAwNjAsImV4cCI6MjA4ODM4NjA2MH0.cLrcOD3jIoT-ngLyX9fayQhm5rZXAmjZ-yrEze4Xl2E";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
