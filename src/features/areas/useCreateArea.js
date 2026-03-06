import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createEditArea } from "../../services/apiAreas";
import toast from "react-hot-toast";

export function useCreateArea() {
  const queryClient = useQueryClient();

  const { mutate: createArea, isLoading: isCreating } = useMutation({
    mutationFn: createEditArea,
    onSuccess: () => {
      toast.success("Area added successfully");

      queryClient.invalidateQueries({
        queryKey: ["areas"],
      });
    },
    onError: (err) => toast.error(err.message),
  });

  return { createArea, isCreating };
}
