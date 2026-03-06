// services/apiAreas.js

import supabase, { supabaseUrl } from "./supabase";

export async function getAreasWithStatus() {
  const { data: areas, error } = await supabase.from("areas").select("*");

  if (error) throw new Error("Areas could not be loaded");

  const results = await Promise.all(
    areas.map(async (area) => {
      const { data } = await supabase
        .from("aiprevention")
        .select("*")
        .eq("mac_address", area.mac_address)
        .order("timestamp", { ascending: false })
        .limit(1)
        .single();

      return { ...area, prediction: data };
    }),
  );

  return results;
}

export async function getAreas() {
  const { data, error } = await supabase
    .from("areas")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error(error);
    throw new Error("Areas could not be loaded");
  }

  return data;
}

export async function createEditArea(newArea, id) {
  const hasImagePath = newArea?.image?.startsWith?.(supabaseUrl);

  // 1️⃣ Generate unique image name
  const imageName = `${Math.random()}-${newArea.image?.name}`.replaceAll(
    "/",
    "",
  );

  const imagePath = hasImagePath
    ? newArea.image
    : `${supabaseUrl}/storage/v1/object/public/areas_images/${imageName}`;

  let query = supabase.from("areas");

  // Create
  if (!id) query = query.insert([{ ...newArea, image: imagePath }]);

  // Update
  if (id) query = query.update({ ...newArea, image: imagePath }).eq("id", id);

  const { data, error } = await query.select().single();

  if (error) {
    console.error(error);
    throw new Error("Area could not be created");
  }

  // 2️⃣ Upload image to storage
  if (hasImagePath) return data;

  const { error: storageError } = await supabase.storage
    .from("areas_images")
    .upload(imageName, newArea.image);

  // 3️⃣ Delete area if upload failed
  if (storageError) {
    await supabase.from("areas").delete().eq("id", data.id);

    console.error(storageError);
    throw new Error(
      "Area image could not be uploaded and the area was not created",
    );
  }

  return data;
}



export async function deleteArea(id) {
  const { error } = await supabase.from("areas").delete().eq("id", id);

  if (error) {
    console.error(error);
    throw new Error("Area could not be deleted");
  }
}
