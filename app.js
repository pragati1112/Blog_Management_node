require("dotenv").config();

const express = require("express");
const app = express();
const connectDB = require("./config/db");
const methodOverride = require("method-override");

connectDB();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use(methodOverride("_method"));

app.get("/favicon.ico", (req, res) => res.status(204));

const blogRoutes = require("./routes/blogRoutes");
app.use("/", blogRoutes);

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
