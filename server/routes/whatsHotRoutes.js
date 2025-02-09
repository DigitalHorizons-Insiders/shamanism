import express from "express";
import * as postService from "../services/whatsHotService.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const post = await postService.createPost(req.body);
    res.status(201).json(post);
  } catch (error) {
    console.error("Create post error:", error);
    res
      .status(500)
      .json({ error: "Failed to create post", details: error.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const month = req.query.month;
    const year = req.query.year;
    const posts = await postService.getAllPosts(month, year);
    res.json(posts);
  } catch (error) {
    console.error("Get all posts error:", error);
    res
      .status(500)
      .json({ error: "Failed to fetch posts", details: error.message });
  }
});

router.get("/fetchPostOnly", async (req, res) => {
  try {
    const month = req.query.month;
    const year = req.query.year;
    const posts = await postService.getPosts(month, year);
    res.json(posts);
  } catch (error) {
    console.error("Get all posts error:", error);
    res
      .status(500)
      .json({ error: "Failed to fetch posts", details: error.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const post = await postService.getPostById(req.params.id);
    res.json(post);
  } catch (error) {
    console.error("Get post by ID error:", error);
    if (error.message === "Post not found") {
      res.status(404).json({ error: error.message });
    } else {
      res
        .status(500)
        .json({ error: "Failed to fetch post", details: error.message });
    }
  }
});

router.put("/:id", async (req, res) => {
  try {
    const updatedPost = await postService.updateExistingPost(
      req.params.id,
      req.body
    );
    res.json(updatedPost);
  } catch (error) {
    console.error("Update post error:", error);
    if (error.message === "Post not found") {
      res.status(404).json({ error: error.message });
    } else {
      res
        .status(500)
        .json({ error: "Failed to update post", details: error.message });
    }
  }
});

<<<<<<< HEAD
router.delete("/:id", async (req, res) => {
  try {
    const deletedPost = await postService.removePost(req.params.id);
    res.json({ message: "Post deleted successfully", deletedPost });
  } catch (error) {
    console.error("Delete post error:", error);
    if (error.message === "Post not found") {
      res.status(404).json({ error: error.message });
    } else {
      res
        .status(500)
        .json({ error: "Failed to delete post", details: error.message });
=======
  router.get('/getallposts', async(req, res) => {
    try {
      const posts = await postService.getAllPost();
      res.json(posts);
    } catch (error) {
      console.error('Get all posts error:', error);
      res.status(500).json({ error: 'Failed to fetch posts', details: error.message });
  
    }
  })

  router.get('/fetchPostOnly', async (req, res) => {
    try {
      const month = req.query.month;
      const year = req.query.year;
      const posts = await postService.getPosts(month, year);
      res.json(posts);
    } catch (error) {
      console.error('Get all posts error:', error);
      res.status(500).json({ error: 'Failed to fetch posts', details: error.message });
>>>>>>> origin/ujj
    }
  }
});

export default router;
