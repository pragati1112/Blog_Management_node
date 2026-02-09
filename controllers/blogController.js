const Blog = require("../models/Blog");
const mongoose = require("mongoose");

// homepage – all blogs
exports.getBlogs = async (req, res) => {
  try {
    const posts = await Blog.find().sort({ createdAt: -1 });
    res.render("blogs/index", { posts });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
};

// new blog form
exports.newBlogForm = (req, res) => {
  res.render("blogs/new");
};

// create blog
exports.createBlog = async (req, res) => {
  try {
    const { title, content } = req.body;
    if (!title || !content) {
      return res.status(400).send("Title and Content are required");
    }
    await Blog.create({ title, content });
    res.redirect("/blogs");
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
};

// show single blog
exports.showBlog = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).render("error", { message: "Blog not found" }); // Assuming an error view or simple send
    }
    const post = await Blog.findById(id);
    if (!post) {
      return res.status(404).send("Blog not found");
    }
    res.render("blogs/show", { post });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
};

// edit form
exports.editBlogForm = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).send("Blog not found");
    }
    const post = await Blog.findById(id);
    if (!post) {
      return res.status(404).send("Blog not found");
    }
    res.render("blogs/edit", { post });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
};

// update blog
exports.updateBlog = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).send("Blog not found");
    }
    await Blog.findByIdAndUpdate(id, req.body, { runValidators: true });
    res.redirect(`/blogs/${id}`);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
};

// delete blog
exports.deleteBlog = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).send("Blog not found");
    }
    await Blog.findByIdAndDelete(id);
    res.redirect("/blogs");
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
};
