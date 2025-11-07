
import axios from "axios";
import FormData from "form-data";
import fs from "fs";

export const analyzeATSResume = async (req, res) => {
  try {
    const { jobDescription, promptType } = req.body;
    const resumeFile = req.file; // Uploaded resume (from multer)

    if (!resumeFile || !jobDescription) {
      return res.status(400).json({
        success: false,
        message: "Resume file and job description are required",
      });
    }

    // Flask ATS API URL
    const atsApiUrl = "http://127.0.0.1:5001/analyze_resume";

    // Prepare FormData (since ATS Flask expects a file upload)
    const formData = new FormData();
    formData.append("resume", resumeFile.buffer, resumeFile.originalname);
    //formData.append("resume", fs.createReadStream(resumeFile.path));
    formData.append("job_description", jobDescription);
    formData.append("prompt_type", promptType || "match");

    // Send request to Python ATS Flask app
    const response = await axios.post(atsApiUrl, formData, {
      headers: formData.getHeaders(),
    });

    res.json({
      success: true,
      data: response.data,
    });
  } catch (error) {
    console.error("Error connecting to ATS API:", error.message);
    res.status(500).json({ success: false, message: "ATS analysis failed" });
  }
};
