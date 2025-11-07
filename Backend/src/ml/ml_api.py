# import joblib
# from flask import Flask, request, jsonify

# # Load the trained models and vectorizer once when the application starts
# try:
#     vectorizer = joblib.load("tfidf_vectorizer.pkl")
#     nb_model = joblib.load("naive_bayes_resume.pkl")
#     logreg_model = joblib.load("logreg_resume.pkl")
# except FileNotFoundError:
#     print("Error: Model files not found. Please ensure 'tfidf_vectorizer.pkl', 'naive_bayes_resume.pkl', and 'logreg_resume.pkl' are in the same directory.")
#     exit()

# app = Flask(__name__)

# @app.route('/predict_job_role', methods=['POST'])
# def predict_job_role():
#     # Get the resume text from the request body
#     data = request.json
#     resume_text = data.get('resume_text')

#     if not resume_text:
#         return jsonify({'error': 'No resume_text provided'}), 400

#     # Transform the new resume text using the loaded vectorizer
#     resume_features = vectorizer.transform([resume_text])

#     # Make predictions with both models
#     nb_prediction = nb_model.predict(resume_features)[0]
#     logreg_prediction = logreg_model.predict(resume_features)[0]

#     # Return the predictions as a JSON object
#     return jsonify({
#         'naive_bayes_prediction': nb_prediction,
#         'logistic_regression_prediction': logreg_prediction
#     })

# if __name__ == '__main__':
#     app.run(debug=True)


import joblib
from flask import Flask, request, jsonify
from flask_cors import CORS
import os

# Define absolute path for safety
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# Load models
try:
    vectorizer = joblib.load(os.path.join(BASE_DIR, "tfidf_vectorizer.pkl"))
    nb_model = joblib.load(os.path.join(BASE_DIR, "naive_bayes_resume.pkl"))
    logreg_model = joblib.load(os.path.join(BASE_DIR, "logreg_resume.pkl"))
except FileNotFoundError:
    print("Error: Model files not found. Ensure all .pkl files are in src/ml/")
    exit()

app = Flask(__name__)
CORS(app)

@app.route('/predict_job_role', methods=['POST'])
def predict_job_role():
    data = request.json
    resume_text = data.get('resume_text')

    if not resume_text:
        return jsonify({'error': 'No resume_text provided'}), 400

    resume_features = vectorizer.transform([resume_text])

    nb_prediction = nb_model.predict(resume_features)[0]
    logreg_prediction = logreg_model.predict(resume_features)[0]

    return jsonify({
        'success': True,
        'naive_bayes_prediction': nb_prediction,
        'logistic_regression_prediction': logreg_prediction
    })

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5002, debug=True)
