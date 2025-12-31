const express = require("express");
const router = express.Router();
const Post = require("../models/Post");

// GET all posts
router.get("/getPosts", async (req, res) => {
  const posts = await Post.find();
  res.json(posts);
});

// ADD post
router.post("/addPosts", async (req, res) => {
  const newPost = new Post(req.body);
  await newPost.save();
  res.json({ message: "Post added successfully" });
});

// DELETE post
router.delete("/delPosts", async (req, res) => {
  await Post.findByIdAndDelete(req.body.id);
  res.json({ message: "Post deleted successfully" });
});

// UPDATE post
router.patch("/post/:id", async (req, res) => {
  await Post.findByIdAndUpdate(req.params.id, req.body);
  res.json({ message: "Post updated successfully" });
});

module.exports = router;
