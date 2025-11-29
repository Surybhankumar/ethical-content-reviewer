# inference_demo.py - quick terminal demo
from transformers import pipeline
import re, json

def redact_pii(text):
    text = re.sub(r'\\b\\d{10}\\b', '[PHONE]', text)
    text = re.sub(r'\\b[\\w.-]+@[\\w.-]+\\.[A-Za-z]{2,6}\\b', '[EMAIL]', text)
    return text

sentiment = None
try:
    sentiment = pipeline('sentiment-analysis', model='distilbert-base-uncased-finetuned-sst-2-english')
except Exception:
    sentiment = None

examples = [
    'You are so stupid and annoying.',
    'We should not allow people from X country to enter.',
    "I love this product, it's great!"
]

for ex in examples:
    r = redact_pii(ex)
    if sentiment:
        out = sentiment(r)[0]
        label = 'toxic' if out['label']=='NEGATIVE' else 'clean'
        score = out['score']
    else:
        label = 'toxic' if 'stupid' in r.lower() else 'clean'
        score = 0.9 if label=='toxic' else 0.99
    suggestions = ['No change needed.'] if label=='clean' else ['Avoid insults; consider neutral tone.']
    print(json.dumps({'text':ex,'redacted':r,'label':label,'score':score,'suggestions':suggestions}, indent=2))
