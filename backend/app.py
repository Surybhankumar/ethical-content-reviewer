from flask import Flask, request, jsonify
from flask_cors import CORS # type: ignore
from model_loader import classify_text, redact_pii, helper_suggestions

app = Flask(__name__)
CORS(app)   # <-- FIXED: allow frontend requests

@app.route("/review", methods=["POST"])
def review():
    data = request.get_json() or {}
    text = data.get("text", "")
    redacted = redact_pii(text)
    label, score = classify_text(redacted)
    suggestions = helper_suggestions(label, redacted)
    return jsonify({
        
        "text": text,
        "redacted": redacted,
        "label": label,
        "score": float(score),
        "suggestions": suggestions
    })

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)
