const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

// import routes
const postRoutes = require("./routes/postRoutes");

// use routes
app.use("/", postRoutes);


// MongoDB connection
  mongoose.connect(
  "mongodb+srv://aminathshareefa_u:aminath123@cluster0.srxi0jo.mongodb.net/postsDB"
)
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => console.log(err));

// test route (IMPORTANT)
app.get("/", (req, res) => {
  res.send("Server is running");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});

// Start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
