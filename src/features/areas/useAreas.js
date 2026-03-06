import { useQuery } from "@tanstack/react-query";
import { getAreas } from "../../services/apiAreas";

export function useAreas() {
  const {
    isLoading,
    data: areas,
    error,
  } = useQuery({
    queryKey: ["areas"],
    queryFn: getAreas,
  });

  return { isLoading, areas, error };
}
