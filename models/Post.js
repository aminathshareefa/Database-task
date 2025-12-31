const mongoose = require("mongoose");

// Create schema
const postSchema = mongoose.Schema({
  title: String,
  content: String
});

// Create model
const Post = mongoose.model("Post", postSchema);

// Export model
module.exports = Post;
