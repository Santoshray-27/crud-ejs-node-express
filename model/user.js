// Import mongoose, which is an ODM (Object Data Modeling) library for MongoDB
const mongoose = require('mongoose');

// Connect to the MongoDB database named 'curd' running locally
// The options ensure compatibility and avoid deprecation warnings
mongoose.connect('mongodb://localhost:27017/curd');

// Define a schema for the user collection
// This schema describes the structure of user documents in MongoDB
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true, // Name is required
        trim: true      // Removes whitespace from both ends
    },
    email: {
        type: String,
        required: true, // Email is required
        unique: true,   // Ensures no duplicate emails
        trim: true
    },
    img: {
        type: String,   // Stores image URL or path
        default: ''     // Default to empty string if not provided
    }
}, {
    timestamps: true // Automatically adds createdAt and updatedAt fields
});

// Export the model so it can be used in other files
// The first argument is the collection name ('users'), second is the schema
module.exports = mongoose.model('user', userSchema);








// Simple User model using Mongoose

// const mongoose = require('mongoose');
// mongoose.connect(`mongodb://localhost:27017/curd`);
// const userSchema = new mongoose.Schema({
//     name: String,
//     email: String,
//     img: String,
// });

// module.exports = mongoose.model("user", userSchema);