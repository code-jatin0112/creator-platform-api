import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

// Test route
app.get("/", (req, res) => {
  res.send("API is running 🚀");
});

// MongoDB connect
mongoose.connect(process.env.DATABASE_URL)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// PORT (IMPORTANT)
const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});