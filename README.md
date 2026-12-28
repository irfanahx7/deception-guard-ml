# deception-guard-ml

AI in Phishing Detection & Prevention — Intelligent Defense Against Digital Deception

“Empowering cybersecurity with the intelligence to see beyond deception.”

🔍 Project Overview

In today’s digital era, phishing remains one of the most pervasive cyber threats, deceiving users through fraudulent emails, malicious URLs, and fake websites. This project presents an AI-driven Phishing Detection & Prevention System — an end-to-end intelligent solution that analyzes, detects, and mitigates phishing attempts using machine learning and ensemble intelligence.

🤖 What Makes It Special

Our model doesn’t just rely on keywords — it understands behavior and context.
It combines multiple AI models to deliver a powerful multi-modal defense mechanism:

Text Intelligence: Uses NLP (TF-IDF + Logistic Regression) to detect suspicious language in emails or messages.

URL Intelligence: Extracts and analyzes features like domain patterns, IP usage, and TLD anomalies using XGBoost.

Ensemble Fusion: Merges predictions with adaptive weighting to produce a final risk score and confidence level.

Explainability: Provides human-readable justifications for every prediction — ensuring transparency and trust in AI decisions.

🧠 Core Features

✅ RESTful FastAPI backend (/detect, /result, /models)
✅ Real-time phishing analysis (email, URL, website, or app input)
✅ Local SQLite database tracking model performance and detection logs
✅ Replay buffer and continual learning hooks for adaptive model updates
✅ Scalable, modular, and production-ready architecture

⚙️ Technology Stack

Backend: FastAPI (Python 3.x)

Machine Learning: scikit-learn, XGBoost, TF-IDF vectorizer

Database: SQLite (with SQLAlchemy ORM)

Explainability: SHAP / LIME (optional integrations)

API Testing: cURL / Postman

Future-ready: Docker-compatible, supports AWS deployment & model registry

🚀 Mission

To create a trustworthy AI system capable of automatically detecting and preventing phishing attempts before they reach users — combining machine learning, explainability, and continual learning to stay ahead of evolving cyber threats.

🌐 Vision

“An internet where AI shields every click, email, and login — keeping users safe through intelligent vigilance.”

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://deception-guard-ml.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/91f87f01-09ef-49c2-9421-7476c9ecd058).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
