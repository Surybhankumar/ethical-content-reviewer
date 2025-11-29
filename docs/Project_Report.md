# Project Report — Ethical Content Reviewer (Multi-Agent)

## 1. Problem Statement
Online platforms need automated systems to detect unethical content (hate, abuse, bias, PII exposure) and suggest safer rewrites.

## 2. Proposed Solution
We build a light-weight **Multi-Agent** system:
- **Main Agent (Reviewer):** classifies text into labels (toxic / clean), produces severity score and highlights.
- **Helper Agent (Suggestion):** uses label + spans to propose safer rewrites and redact PII.

## 3. Architecture
See `docs/architecture.png` (or view the uploaded image at /mnt/data/1000197600.jpg).

## 4. Datasets
- CivilComments (subset) — toxicity labels
- TweetEval — hate speech (optional)
- Synthetic PII generation using regex-based patterns

## 5. Model & Training
We use a DistilBERT-based classifier for efficiency. For demo, we provide a small training script to fine-tune on subsets.

## 6. Evaluation
Primary metric: Macro-F1 across labels. Secondary: human-evaluated rewrite quality (examples included).

## 7. Limitations & Ethics
- Model may have false positives/negatives.
- Not a replacement for human moderation; intended as an assistive tool.
- Privacy: do not send real user PII to public demo endpoints.

## 8. How to run locally
Follow README.md instructions.

