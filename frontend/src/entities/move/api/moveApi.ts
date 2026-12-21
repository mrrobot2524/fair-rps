import { http } from "@/shared/api";
import { queryOptions } from "@tanstack/react-query";

export const moveKeys = {
  all: ["moves"] as const,
  defaults: () => [...moveKeys.all, "default"] as const,
};

export const defaultMovesQuery = () =>
  queryOptions({
    queryKey: moveKeys.defaults(),
    queryFn: () => http.get<string[]>("/moves/default"),
    staleTime: Infinity,
  });
