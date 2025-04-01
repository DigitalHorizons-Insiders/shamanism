import { type Post } from "@/app/dashboard/editWhatshot/interface";

const BASE_URL = process.env.BACKEND_BASE_URL;

export const api = {
  /**
   * Fetch posts with optional month and year filters
   */
  fetchPosts: async (
    token: string | undefined,
    year: string,
    month: string
  ): Promise<Post[]> => {
    const queryParams = new URLSearchParams();
    queryParams.append("year", year);
    queryParams.append("month", month);

    const response = await fetch(`${BASE_URL}/posts?${queryParams.toString()}`, {
      headers: {
        Authorization: `Bearer ${token || ""}`,
      },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch posts");
    }

    return response.json();
  },

  /**
   * Update an existing post
   */
  updatePost: async (post: Post, token: string | undefined): Promise<void> => {
    const response = await fetch(`${BASE_URL}/posts/${post._id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token || ""}`,
      },
      body: JSON.stringify(post),
    });

    if (!response.ok) {
      throw new Error("Failed to update post");
    }
  },

  /**
   * Delete a post by ID
   */
  deletePost: async (postId: string, token: string | undefined): Promise<void> => {
    const response = await fetch(`${BASE_URL}/posts/${postId}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token || ""}`,
      },
    });

    if (!response.ok) {
      throw new Error("Failed to delete post");
    }
  },

  /**
   * Create a new post
   */
  createPost: async (post: Post, token: string | undefined): Promise<Post> => {
    const response = await fetch(`${BASE_URL}/posts`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token || ""}`,
      },
      body: JSON.stringify(post),
    });

    if (!response.ok) {
      throw new Error("Failed to create post");
    }

    return response.json();
  }
};