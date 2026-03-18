import type { Principal } from "@icp-sdk/core/principal";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { PhotoResponse, UserProfile } from "../backend";
import { useActor } from "./useActor";

export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ["currentUserProfile"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not available");
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useGetPhotoFeed() {
  const { actor, isFetching } = useActor();
  return useQuery<PhotoResponse[]>({
    queryKey: ["photoFeed"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPhotoFeed();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetPhoto(photoId: string | null) {
  const { actor, isFetching } = useActor();
  return useQuery<PhotoResponse | null>({
    queryKey: ["photo", photoId],
    queryFn: async () => {
      if (!actor || !photoId) return null;
      return actor.getPhoto(photoId);
    },
    enabled: !!actor && !isFetching && !!photoId,
  });
}

export function useGetUserPhotos(user: Principal | null) {
  const { actor, isFetching } = useActor();
  return useQuery<PhotoResponse[]>({
    queryKey: ["userPhotos", user?.toString()],
    queryFn: async () => {
      if (!actor || !user) return [];
      return actor.getUserPhotos(user);
    },
    enabled: !!actor && !isFetching && !!user,
  });
}

export function useGetUserProfile(user: Principal | null) {
  const { actor, isFetching } = useActor();
  return useQuery<UserProfile | null>({
    queryKey: ["userProfile", user?.toString()],
    queryFn: async () => {
      if (!actor || !user) return null;
      return actor.getUserProfile(user);
    },
    enabled: !!actor && !isFetching && !!user,
  });
}

export function useLikePhoto() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (photoId: string) => {
      if (!actor) throw new Error("Not authenticated");
      return actor.likePhoto(photoId);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["photoFeed"] });
      qc.invalidateQueries({ queryKey: ["photo"] });
    },
  });
}

export function useUnlikePhoto() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (photoId: string) => {
      if (!actor) throw new Error("Not authenticated");
      return actor.unlikePhoto(photoId);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["photoFeed"] });
      qc.invalidateQueries({ queryKey: ["photo"] });
    },
  });
}

export function useAddComment() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      photoId,
      text,
    }: { photoId: string; text: string }) => {
      if (!actor) throw new Error("Not authenticated");
      return actor.addComment(photoId, text);
    },
    onSuccess: (_data, { photoId }) => {
      qc.invalidateQueries({ queryKey: ["photo", photoId] });
      qc.invalidateQueries({ queryKey: ["photoFeed"] });
    },
  });
}

export function useDeletePhoto() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (photoId: string) => {
      if (!actor) throw new Error("Not authenticated");
      return actor.deletePhoto(photoId);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["photoFeed"] });
      qc.invalidateQueries({ queryKey: ["userPhotos"] });
    },
  });
}

export function useSaveProfile() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error("Not authenticated");
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["currentUserProfile"] });
    },
  });
}
