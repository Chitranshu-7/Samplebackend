import express from "express";
import { configDotenv } from "dotenv";
import cors from "cors";
import { connectToDatabase } from "./model/db.js";
import userRoute from "./routes/user.route.js";
const app = express();
const PORT = process.env.PORT || 3000;
import cookieParser from "cookie-parser";

// Middleware to parse JSON bodies
app.use(express.json());

configDotenv();
// Sample route
app.get("/", (req, res) => {
  res.send("Hello World!");
});

// Start the server

connectToDatabase(); // Connect to MongoDB

// Set up Express app

app.use(cors());
app.use(cookieParser());


app.use('/api/users', userRoute);


app.listen(process.env.PORT || 9000, () => {
  console.log(`Server running on port ${PORT}`);
});
