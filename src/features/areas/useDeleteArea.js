import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { deleteArea } from "../../services/apiAreas";

export function useDeleteArea() {
  const queryClient = useQueryClient();

  const { mutate: removeArea, isLoading: isDeleting } = useMutation({
    mutationFn: deleteArea,

    onSuccess: () => {
      toast.success("Area deleted successfully");

      queryClient.invalidateQueries({
        queryKey: ["areas"],
      });
    },

    onError: (err) => toast.error(err.message),
  });

  return { removeArea, isDeleting };
}
