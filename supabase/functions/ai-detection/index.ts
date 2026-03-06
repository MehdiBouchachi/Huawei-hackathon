import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

serve(async (req) => {
  try {
    const form = await req.formData();

    const mac_address = form.get("mac_address");
    const status = form.get("status");
    const confidence = form.get("confidence");
    const x = form.get("x");
    const y = form.get("y");

    const file = form.get("image");

    const VITE_SUPABASE_URL = "https://ekybmuyqummcaqfpkzrt.supabase.co";
    const VITE_SUPABASE_ANON_KEY =
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVreWJtdXlxdW1tY2FxZnBrenJ0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzI4MTAwNjAsImV4cCI6MjA4ODM4NjA2MH0.cLrcOD3jIoT-ngLyX9fayQhm5rZXAmjZ-yrEze4Xl2E";

    const supabase = createClient(VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY);

    let imageUrl = null;

    if (file) {
      const imageFile = file as File;

      const fileName = `fire-${Date.now()}-${imageFile.name}`;

      const { error: uploadError } = await supabase.storage
        .from("fire_detected")
        .upload(fileName, imageFile);

      if (uploadError) {
        return new Response(JSON.stringify({ error: uploadError.message }), {
          status: 400,
        });
      }

      imageUrl =
        `${Deno.env.get("SUPABASE_URL")}` +
        `/storage/v1/object/public/fire_detected/${fileName}`;
    }

    const { data, error } = await supabase
      .from("aidetection")
      .insert([
        {
          mac_address,
          image: imageUrl,
          status,
          confidence,
          x,
          y,
        },
      ])
      .select();

    if (error) {
      return new Response(JSON.stringify({ error: error.message }), {
        status: 400,
      });
    }

    return new Response(
      JSON.stringify({
        success: true,
        data,
      }),
      { headers: { "Content-Type": "application/json" } },
    );
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
    });
  }
});
