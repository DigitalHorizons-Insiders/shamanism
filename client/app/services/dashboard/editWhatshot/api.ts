import { Post } from '@/app/dashboard/editWhatshot/interface';

// Base URL for all API requests
const API_BASE_URL = process.env.NEXT_PUBLIC_BACKEND_BASE_URL || '';

// Helper function to get auth header with fixed token typing
const getAuthHeader = (token: string | undefined) => {
  return {
    Authorization: `Bearer ${token || ''}`
  };
};

// Post API functions
export const postApi = {
  // Fetch posts by month and year
  fetchPosts: async (year: string, month: string, token?: string | unknown) => {
    const queryParams = new URLSearchParams();
    queryParams.append('year', year);
    queryParams.append('month', month);

    const response = await fetch(
      `${API_BASE_URL}/posts?${queryParams.toString()}`,
      {
        headers: getAuthHeader(token as string)
      }
    );

    if (!response.ok) throw new Error('Failed to fetch posts');
    return response.json();
  },

  // Update a post
  updatePost: async (post: Post, token?: string | unknown) => {
    const response = await fetch(`${API_BASE_URL}/posts/${post._id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(token as string)
      },
      body: JSON.stringify(post),
    });

    if (!response.ok) throw new Error('Failed to update post');
    return response.json();
  },

  // Delete a post
  deletePost: async (postId: string, token?: string | unknown) => {
    const response = await fetch(`${API_BASE_URL}/posts/${postId}`, {
      method: 'DELETE',
      headers: getAuthHeader(token as string)
    });

    if (!response.ok) throw new Error('Failed to delete post');
  },

  // Create a new post
  createPost: async (post: Post, token?: string | unknown) => {
    const response = await fetch(`${API_BASE_URL}/posts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeader(token as string)
      },
      body: JSON.stringify(post),
    });

    if (!response.ok) throw new Error('Failed to create post');
    return response.json();
  }
};
