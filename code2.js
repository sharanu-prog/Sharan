import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 7000;
const MONGOURL = process.env.MONGO_URL;

if (!MONGOURL) {
  console.error("MONGO_URL is undefined. Check your .env file!");
  process.exit(1);
}

// Connect to MongoDB
mongoose.connect(MONGOURL)
  .then(() => {
    console.log("Database connected successfully.");
    // Start server only after DB connection
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
  });

// Define user schema
const userSchema = new mongoose.Schema({
  name: String,
  age: Number,
});

// Create Mongoose model
const UserModel = mongoose.model("UserModel", userSchema, "mongconnect");

// Route to get all users
app.get("/getUsers", async (req, res) => {
  try {
    const users = await UserModel.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
