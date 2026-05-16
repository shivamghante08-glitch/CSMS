const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const dashboardRoutes = require("./routes/dashboardRoutes");
const workerRoutes = require("./routes/workerRoutes");
const authRoutes = require("./routes/authRoutes");
const projectRoutes = require("./routes/projectRoutes");
const inventoryRoutes = require("./routes/inventoryRoutes");
const safetyRoutes = require("./routes/safetyRoutes");
const attendanceRoutes = require("./routes/attendanceRoutes");
const taskRoutes = require("./routes/taskRoutes");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/dashboard", dashboardRoutes);

app.use("/api/workers", workerRoutes);

app.use("/api/auth", authRoutes);

app.use("/api/projects", projectRoutes);

app.use("/api/inventory", inventoryRoutes);

app.use("/api/safety", safetyRoutes);

app.use("/api/attendance", attendanceRoutes);

app.use("/api/tasks", taskRoutes);

app.get("/", (req, res) => {
  res.send("CSMS Backend Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});