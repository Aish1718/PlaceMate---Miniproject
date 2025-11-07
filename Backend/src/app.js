
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import errorHandler from "./middleware/errorMiddleware.js";  //  import here
import userRoutes from "./routes/userRoutes.js";
import departmentRoutes from "./routes/departmentRoutes.js";
import companyRoutes from "./routes/companyRoutes.js";          // example routes
import jobRoutes from "./routes/jobRoutes.js";
import applicationRoutes from "./routes/applicationRoutes.js";
import adminPostRoutes from "./routes/adminPostRoutes.js";
import analyticsRoutes from "./routes/analyticsRoutes.js";
import loginLogRoutes from "./routes/loginLogRoutes.js";
import messageRoutes from "./routes/messageRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";

// import recommendationRoutes from "./routes/recommendationRoutes.js";
// import resumeAnalyzerRoutes from "./routes/resumeAnalyzerRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";


dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// test route
app.get("/", (req, res) => res.send("PlaceMate API running"));

// API routes
app.use("/api/users", userRoutes);   // your routes go before error middleware
app.use("/api/departments", departmentRoutes); // add this line
app.use("/api/companies", companyRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/adminposts", adminPostRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/loginlogs", loginLogRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/notifications", notificationRoutes);

// app.use("/api/recommendations", recommendationRoutes);
// app.use("/api/resume", resumeAnalyzerRoutes);
app.use("/api/ai", aiRoutes);

// Error handling middleware (must be last)
app.use(errorHandler);

export default app;
