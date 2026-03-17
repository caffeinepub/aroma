import { useQuery } from "@tanstack/react-query";
import type { Product } from "../backend.d";
import { useActor } from "./useActor";

export function useGetBestsellers() {
  const { actor, isFetching } = useActor();
  return useQuery<Product[]>({
    queryKey: ["bestsellers"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getBestsellers();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetCollection(collection: string) {
  const { actor, isFetching } = useActor();
  return useQuery<Product[]>({
    queryKey: ["collection", collection],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCollection(collection);
    },
    enabled: !!actor && !isFetching,
  });
}
