import { supabase } from "./supabase";

export async function getAIPrevention() {
  const { data, error } = await supabase
    .from("aiprevention")
    .select("*")
    .order("timestamp", { ascending: false })
    .limit(20);

  if (error) throw new Error(error.message);

  return data;
}
