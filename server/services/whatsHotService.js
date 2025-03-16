import * as postRepository from "../repositories/whatsHotRepository.js";

export const createPost = async (postData) => {
  try {
    return await postRepository.createPost(postData);
  } catch (error) {
    throw new Error(`Error creating post: ${error.message}`);
  }
};

export const getAllPosts = async (month, year) => {
  try {
    return await postRepository.findAllPosts(month, year);
  } catch (error) {
    throw new Error(`Error fetching posts: ${error.message}`);
  }
};

export const getPaginatedPost = async (month, year) => {
  try {
    return await postRepository.findPaginatedPost(month, year);
  } catch (error) {
    throw new Error(`Error fetching posts: ${error.message}`);
  }
};
export const getPosts = async (month, year) => {
  try {
    return await postRepository.findPosts(month, year);
  } catch (error) {
    throw new Error(`Error fetching posts: ${error.message}`);
  }
};
export const getPostById = async (id) => {
  try {
    const post = await postRepository.findPostById(id);
    if (!post) {
      throw new Error("Post not found");
    }
    return post;
  } catch (error) {
    throw new Error(`Error fetching post: ${error.message}`);
  }
};

export const updateExistingPost = async (id, postData) => {
  try {
    const updatedPost = await postRepository.updatePost(id, postData);
    if (!updatedPost) {
      throw new Error("Post not found");
    }
    return updatedPost;
  } catch (error) {
    throw new Error(`Error updating post: ${error.message}`);
  }
};

export const removePost = async (id) => {
  try {
    const deletedPost = await postRepository.deletePost(id);
    if (!deletedPost) {
      throw new Error("Post not found");
    }
    return deletedPost;
  } catch (error) {
    throw new Error(`Error deleting post: ${error.message}`);
  }
};
