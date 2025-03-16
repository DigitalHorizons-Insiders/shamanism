import Post from "../models/whatsHotModels.js";

export const createPost = async (post) => {
  const newPost = new Post(post);
  return await newPost.save();
};

export const findAllPosts = async (month, year) => {
  return await Post.find({ month: month, year: year }).sort({ createdAt: -1 });
};

export const findPaginatedPost = async (month, year) => {
  return await Post.find({month:month, year: year}).sort({ _id: -1 });
};

export const findPosts = async (month, year) => {
  return await Post.find({ month: month, year: year })
    .select("month year title description body coverImage")
    .sort({ createdAt: -1 });
};
export const findPostById = async (id) => {
  return await Post.findById(id);
};

export const updatePost = async (id, postData) => {
  return await Post.findByIdAndUpdate(
    id,
    { $set: postData },
    { new: true, runValidators: true }
  );
};

export const deletePost = async (id) => {
  return await Post.findByIdAndDelete(id);
};
