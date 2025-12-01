import express from "express";
import dotenv from "dotenv";
import connectDB from "./db/connection.js";
import bookRoutes from "./routes/bookRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;


connectDB();


app.use(express.json());


app.use("/api/books", bookRoutes);


app.get("/", (req, res) => {
  res.json({ message: "Digital Bookshelf API running" });
});


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
