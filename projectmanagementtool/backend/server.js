require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// Verify JWT_SECRET is loaded before initializing routes
if (!process.env.JWT_SECRET) {
  console.warn("⚠️  WARNING: JWT_SECRET not found in .env, using fallback");
  process.env.JWT_SECRET = "projectmanagementtool_secret_key";
}

// auth middleware handles JWT verification
const authMiddleware = require("./middleware/auth");

const projectRoutes = require("./routes/projectRoutes");
const taskRoutes = require("./routes/taskRoutes");
const authRoutes = require("./routes/authroutes");

const app = express();

// const cors = require("cors");

app.use(cors({
  origin: "http://localhost:3000",
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

// using centralized middleware from ./middleware/auth

// ---- ROUTES ----
app.use("/auth", authRoutes);
app.use("/projects", authMiddleware, projectRoutes);
app.use("/tasks", authMiddleware, taskRoutes);

// ---- DATABASE ----

const mongoUri = process.env.MONGO_URI || "mongodb+srv://shivlaniamrit_db_user:<db_password>@cluster0.mwgfkwe.mongodb.net/?appName=Cluster0";
mongoose
  .connect(mongoUri, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  })
  .then(() => console.log(`MongoDB Connected: ${mongoUri}`))
  .catch(err => console.log(err));

// ---- START SERVER ----
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


