// multerConfig.js
import multer from "multer";

// Use memory storage (file will be in memory, not saved to disk)
const storage = multer.memoryStorage();
export const upload = multer({ storage });
