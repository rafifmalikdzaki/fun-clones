import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { catalogKey, readCatalog } from "../data/catalog";
import type { Catalog } from "../data/types";

export function useCatalog() {
  return useQuery({ queryKey: catalogKey, queryFn: readCatalog, retry: false });
}

export function useCatalogMutation<T>(
  mutationFn: (input: T) => Catalog | Promise<Catalog>,
) {
  const client = useQueryClient();
  return useMutation({
    mutationFn: async (input: T) => mutationFn(input),
    onSuccess(next) {
      client.setQueryData(catalogKey, next);
    },
  });
}
