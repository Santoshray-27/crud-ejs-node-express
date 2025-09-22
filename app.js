// Import Express framework for building the web server
const express = require('express');
// Create an instance of Express
const app = express();
// Import the user model for database operations
const usermodel = require('./model/user');
// Import path module for handling file paths
const path = require('path');

// Set EJS as the view engine for rendering dynamic HTML templates
app.set("view engine", "ejs");

// Middleware to parse incoming JSON requests
app.use(express.json());
// Middleware to parse URL-encoded form data
app.use(express.urlencoded({ extended: true }));
// Serve static files (CSS, images, JS) from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// Start the server on port 3000 and log a message when running
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});

// Route for the home page; renders the 'index' EJS template
app.get('/', (req, res) => {
    res.render('index');
});

// Route to display the user creation form; renders the 'create' EJS template
app.get('/create', (req, res) => {
    res.render('create');
});

// Route to handle form submission for creating a new user
app.post('/create', async (req, res) => {
    try {
        // Extract name, email, and img fields from the submitted form data
        const { name, email, img } = req.body;
        // Create a new user document in the database
        await usermodel.create({ name, email, img });
        // Redirect to the user list page after successful creation
        res.redirect('/');
    } catch (err) {
        // Handle errors gracefully and send a response
        res.status(500).send('Error creating user');
    }
});

// Route to display all users; fetches users from the database and passes them to the 'view' template
app.get('/view', async (req, res) => {
    try {
        // Fetch all user documents from the database
        const users = await usermodel.find();
        // Render the 'view' template and pass the users array
        res.render('view', { users });
    } catch (err) {
        // Handle errors gracefully and send a response
        res.status(500).send('Error fetching users');
    }
});

// Route to delete a user by their ID; removes the user and redirects to the user list
app.get('/delete/:id', async (req, res) => {
    try {
        // Delete the user document with the specified ID
        await usermodel.findByIdAndDelete(req.params.id);
        // Redirect to the user list page after deletion
        res.redirect('/view');
    } catch (err) {
        // Handle errors gracefully and send a response
        res.status(500).send('Error deleting user');
    }
});

// Route to display the edit form for a specific user by their ID
app.get('/edit/:id', async (req, res) => {
    try {
        // Find the user document by ID
        const user = await usermodel.findById(req.params.id);
        // Render the 'edit' template and pass the user data
        res.render('edit', { user });
    } catch (err) {
        // Handle errors gracefully and send a response
        res.status(500).send('Error fetching user for edit');
    }
});

// Route to handle form submission for updating a user by their ID
app.post('/update/:id', async (req, res) => {
    try {
        // Extract updated name, email, and img fields from the submitted form data
        const { name, email, img } = req.body;
        // Update the user document with the specified ID
        await usermodel.findByIdAndUpdate(req.params.id, { name, email, img });
        // Redirect to the user list page after successful update
        res.redirect('/view');
    } catch (err) {
        // Handle errors gracefully and send a response
        res.status(500).send('Error updating user');
    }
});



















// Simple CURD App using Express and Mongoose brute force method

// const express = require('express');
// const app = express();
// const usermodel = require('./model/user');
// const Path = require('path');


// app.set("view engine", "ejs");
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
// app.use(express.static(Path.join(__dirname, 'public')));

// app.listen(3000, () => {
//     console.log('Server is running on port 3000');
// });


// app.get('/', (req, res) => {
//     res.render('index');
// });

// app.get('/create', (req, res) => {
//     res.render('create');
// });

// app.post('/create', async (req, res) => {
//     let { name, email, img } = req.body;
//    let user = await usermodel.create({ name, email, img });
//     res.render('index');
// });

// app.get('/view', async (req, res) => {
//     const users = await usermodel.find();
//     res.render('view', { users });
// });

// app.get('/delete/:id', async (req, res) => {
//    let users = await usermodel.findByIdAndDelete(req.params.id);
//    res.redirect('/view');
// });