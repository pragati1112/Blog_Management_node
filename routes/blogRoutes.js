const express = require("express");
const router = express.Router();
const blogController = require("../controllers/blogController");

router.get("/", (req, res) => res.redirect("/blogs"));
router.get("/blogs", blogController.getBlogs);
router.get("/blogs/new", blogController.newBlogForm);
router.post("/blogs", blogController.createBlog);
router.get("/blogs/:id", blogController.showBlog);
router.get("/blogs/:id/edit", blogController.editBlogForm);
router.put("/blogs/:id", blogController.updateBlog);
router.delete("/blogs/:id", blogController.deleteBlog);

module.exports = router;
