import { useEffect, useState } from "react";
import { supabase } from "../../services/supabase";

export function useRealtimeAIPrevention(initialData = []) {
  const [data, setData] = useState(initialData);

  useEffect(() => {
    const channel = supabase
      .channel("aiprevention-realtime")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "aiprevention",
        },
        (payload) => {
          const newRow = payload.new;

          setData((prev) => [newRow, ...prev].slice(0, 20));
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return data;
}
