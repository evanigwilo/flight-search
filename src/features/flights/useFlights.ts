import { useQuery } from "@tanstack/react-query";
import { searchFlights } from "@/lib/api";
import { useSearchStore } from "@/features/search/useSearch";

export const useFlights = () => {
  const params = useSearchStore((s) => s.params);

  return useQuery({
    queryKey: ["flights", params],
    queryFn: () => searchFlights(params!),
    enabled: !!params,
  });
};
