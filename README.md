# Steps to Create CRUD Operations in MERN Stack

This guide explains how to build a **CRUD (Create, Read, Update, Delete)** application using the MERN stack (MongoDB, Express.js, React.js, Node.js). Below are the steps and files involved:

---

## 1. **Setup Backend (Node.js + Express + MongoDB)**

### a. Initialize Project
- Run `npm init -y`
- Install dependencies:  
  `npm install express mongoose cors body-parser ejs`

### b. Create Server File (`server.js` or `app.js`)
- Set up Express server.
- Connect to MongoDB using Mongoose.
- Configure middleware (body-parser, cors).
- Set EJS as the view engine.

### c. Define User Model (`models/User.js`)
```js
const mongoose = require('mongoose');
const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  img: String
});
module.exports = mongoose.model('User', UserSchema);
```

### d. Create Routes (`routes/user.js`)
- **Create**: `POST /create`
- **Read**: `GET /view`
- **Update**: `POST /update/:id`
- **Delete**: `GET /delete/:id`

### e. Connect Routes in Main Server File

---

## 2. **Setup Frontend Views (EJS Templates)**

### a. Home Page (`views/index.ejs`)
- Buttons to create and view users.

### b. Create User Page (`views/create.ejs`)
- Form to enter name, email, image URL.
- Submits to `/create`.

### c. View Users Page (`views/view.ejs`)
- Displays user cards with image, name, email.
- Edit and Delete buttons for each user.

### d. Edit User Page (`views/edit.ejs`)
- Form pre-filled with user data.
- Submits to `/update/:id`.

---

## 3. **Connect Backend and Frontend**

- Use Express routes to render EJS templates.
- Pass user data from MongoDB to EJS views.

---

## 4. **Run the Application**

- Start MongoDB server.
- Run `node server.js`
- Visit `http://localhost:PORT` in your browser.

---

## 5. **File Structure Example**
```
CURD/
│
├── models/
│   └── User.js
├── routes/
│   └── user.js
├── views/
│   ├── index.ejs
│   ├── create.ejs
│   ├── view.ejs
│   └── edit.ejs
├── public/
│   └── style/
│       └── style.css
├── server.js
└── README.md
```

---

## 6. **Optional: React Frontend**

- You can replace EJS views with React components for a full MERN experience.
- Use Axios or Fetch API to interact with Express backend.

---

**Summary:**  
You set up Express and MongoDB for backend, create EJS templates for frontend, and connect everything with RESTful routes for CRUD operations.