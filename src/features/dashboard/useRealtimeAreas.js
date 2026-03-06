import { useEffect } from "react";
import supabase from "../../services/supabase";

export function useRealtimeAreas(refetch) {
  useEffect(() => {
    const channel = supabase
      .channel("area-fire-updates")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "aiprevention",
        },
        () => {
          refetch(); // reload areas with new status
        },
      )
      .subscribe();

    return () => supabase.removeChannel(channel);
  }, [refetch]);
}
