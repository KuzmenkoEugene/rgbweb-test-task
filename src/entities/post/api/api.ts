import { apiClient } from "@/src/shared/api/client";
import { Post } from "../types";

export const postApi = {
  getAll: async (): Promise<Post[]> => {
    const { data } = await apiClient.get<Post[]>("/posts");
    return data;
  },

  getById: async (id: string): Promise<Post> => {
    const { data } = await apiClient.get<Post>(`/posts/${id}`);
    return data;
  },
};
