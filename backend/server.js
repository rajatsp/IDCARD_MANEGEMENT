// backend/server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import connectDB from "./config/db.js";

// ✅ Load environment variables
dotenv.config();

// ✅ Import route files
import authRoutes from "./routes/authRoutes.js";
import superAdminRoutes from "./routes/superAdminRoutes.js";
import organizationRoutes from "./routes/organizationRoutes.js";
import orgAdminRoutes from "./routes/orgAdminRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import memberRoutes from "./routes/memberRoutes.js";
import divisionUserRoutes from "./routes/divisionUserRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import orgAdminReportRoutes from "./routes/orgAdminReportRoutes.js";
import divisionReportRoutes from "./routes/divisionReportRoute.js"; // ✅ correct import

// ✅ Initialize Express app
const app = express();

// ✅ Ensure uploads folder exists
const uploadDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
  console.log("📁 Created missing 'uploads' folder automatically");
}

// ✅ Enable CORS for frontend
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// ✅ Parse JSON requests
app.use(express.json());

// ✅ Serve uploaded images publicly
app.use("/uploads", express.static("uploads"));

// ✅ Connect to MongoDB
connectDB();

// ✅ Health Check Route
app.get("/", (req, res) => {
  res.send("🚀 ID Card System Backend is Running Successfully!");
});

// ✅ Main API Routes
app.use("/api/auth", authRoutes);
app.use("/api/superadmin", superAdminRoutes);
app.use("/api/organizations", organizationRoutes);
app.use("/api/orgadmin", orgAdminRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/members", memberRoutes);
app.use("/api/divisionuser", divisionUserRoutes);
app.use("/api/orgadmin/users", userRoutes);
app.use("/api/orgadmin/reports", orgAdminReportRoutes);
app.use("/api/divisionuser/reports", divisionReportRoutes);

// ✅ Global Error Handler
app.use((err, req, res, next) => {
  console.error("❌ Server Error:", err.stack);
  res.status(500).json({ error: "Something went wrong on the server!" });
});

// ✅ Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Backend running at: http://localhost:${PORT}`)
);
