# Blog Management System

A simple **CRUD (Create, Read, Update, Delete) Blog Management System** built using **Node.js, Express, MongoDB, and EJS**.  
This project allows users to create, view, edit, and delete blog posts with a clean and intuitive interface.

---

## Features

- **Create Blog:** Add new blog posts with a title and content.  
- **Read Blogs:** View all blogs on the homepage, sorted by latest.  
- **View Single Blog:** Click on a blog to read its full content.  
- **Edit Blog:** Update existing blog posts.  
- **Delete Blog:** Remove blogs permanently.  
- **RESTful Routes:** Organized routes for scalable project structure.

---

## Technologies Used

- **Backend:** Node.js, Express.js  
- **Database:** MongoDB (Mongoose ODM)  
- **Frontend:** EJS templating engine  
- **Styling:** CSS  
- **Environment Variables:** dotenv  

---

## Folder Structure

Blog-Management-System/
│ app.js
│ package.json
│ .env
│
├── config/
│ └── db.js
├── models/
│ └── Blog.js
├── routes/
│ └── blogRoutes.js
├── controllers/
│ └── blogController.js
├── views/
│ ├── blogs/
│ │ ├── index.ejs
│ │ ├── new.ejs
│ │ ├── show.ejs
│ │ └── edit.ejs
│ └── partials/
│ ├── header.ejs
│ └── footer.ejs
└── public/
└── css/


---

## Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone <your-repo-link>
   cd Blog-Management-System


Install dependencies:

npm install


Create a .env file in the root folder with your MongoDB connection string:

MONGO_URI=<your-mongodb-uri>


Start the server:

node app.js


Open in browser:
Navigate to http://localhost:3000/blogs

Usage

Visit /blogs to see all blogs.

Click Add New Blog to create a blog post.

Click on a blog title to view its details.

Use Edit or Delete options to manage posts.
