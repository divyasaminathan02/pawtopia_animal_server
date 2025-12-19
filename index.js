import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./db/connectDB.js";

import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import petRoutes from "./routes/petRoutes.js";
import adoptionRoutes from "./routes/adoptionRoutes.js";
import groomingRoutes from "./routes/groomingRoutes.js";
import scheduleRoutes from "./routes/scheduleRoutes.js";
import streetDogRoutes from "./routes/streetDogRoutes.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

connectDB();

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/pets", petRoutes);
app.use("/api/adoption", adoptionRoutes);
app.use("/api/grooming", groomingRoutes);
app.use("/api/schedule", scheduleRoutes);
app.use("/api/streetdogs", streetDogRoutes);

app.get("/", (req, res) => {
  res.send("Welcome to Pawtopia API");
});

app.use((req, res, next) => {
  res.status(404).json({ message: "Route not found" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
