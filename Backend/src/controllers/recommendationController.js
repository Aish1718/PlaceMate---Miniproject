// controllers/recommendationController.js

import axios from "axios";

export const getJobPredictions = async (req, res) => {
    try {
        const { resumeText } = req.body;

        // This is the URL of your Python API (ml_api.py) running locally
        const pythonApiUrl = process.env.PYTHON_API_URL || 'http://127.0.0.1:5002';

        // Make a POST request to your Python API
        const response = await axios.post(`${pythonApiUrl}/predict_job_role`, {
            resume_text: resumeText
        });

        // Send the prediction from the Python API back to the frontend
        res.json({
            success: true,
            predictions: response.data
        });
    } catch (error) {
        console.error('Error calling Python API:', error.message);
        res.status(500).json({ success: false, message: 'Failed to get job predictions.' });
    }
};