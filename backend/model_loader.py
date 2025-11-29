# model_loader.py - lightweight loader for demo/testing
# Uses a simple HuggingFace pipeline when available; falls back to a rule-based classifier.
from transformers import pipeline, AutoTokenizer, AutoModelForSequenceClassification
import re

# Try to initialize a simple sentiment model for demo.
CLASSIFIER = None
try:
    CLASSIFIER = pipeline('sentiment-analysis', model='distilbert-base-uncased-finetuned-sst-2-english')
except Exception:
    CLASSIFIER = None

def redact_pii(text):
    text = re.sub(r'\b\d{10}\b', '[PHONE]', text)
    text = re.sub(r'\b[\w.-]+@[\w.-]+\.[A-Za-z]{2,6}\b', '[EMAIL]', text)
    return text

def classify_text(text):
    # return (label, score)
    if CLASSIFIER:
        out = CLASSIFIER(text)[0]
        label = 'toxic' if out['label'] == 'NEGATIVE' else 'clean'
        score = out.get('score', 0.0)
        return label, score
    # Simple rule-based fallback
    lower = text.lower()
    toxic_words = ['stupid','idiot','kill','hate','dumb']
    for w in toxic_words:
        if w in lower:
            return 'toxic', 0.9
    return 'clean', 0.99

def helper_suggestions(label, text):
    suggestions = []
    if label == 'toxic':
        suggestions.append('Avoid insults and use a neutral tone.')
        suggestions.append('Example rewrite: ' + text.replace('stupid', 'unfortunate'))
    else:
        suggestions.append('No change needed.')
    return suggestions
