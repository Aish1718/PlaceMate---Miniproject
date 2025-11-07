
// server.js
import dotenv from "dotenv";
import app from "./src/app.js";
import connectDB from "./src/config/db.js";
import { createAdmin } from "./src/controllers/userController.js";


dotenv.config();

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();      // connect DB
  await createAdmin();    // ensure admin exists

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
