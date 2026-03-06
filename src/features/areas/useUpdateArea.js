import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createEditArea } from "../../services/apiAreas";
import toast from "react-hot-toast";

export function useUpdateArea() {
  const queryClient = useQueryClient();

  const { mutate: updateArea, isLoading: isUpdating } = useMutation({
    mutationFn: ({ newAreaData, id }) => createEditArea(newAreaData, id),

    onSuccess: () => {
      toast.success("Area edited successfully");

      queryClient.invalidateQueries({
        queryKey: ["areas"],
      });
    },

    onError: (err) => toast.error(err.message),
  });

  return { updateArea, isUpdating };
}
