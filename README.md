# Eunice Muturi — Portfolio

**Software Engineer · AI Engineer · Full Stack Engineer — Nairobi (EAT / UTC+3).**
I build production software end to end: Django, FastAPI and Laravel back ends that handle
real money and real users, React front ends on top, and AI systems from predictive models
to LLM evaluation harnesses. Three of my builds are live in production.

**Working remotely worldwide** — 4+ hours of daily overlap with EU and US-East, hireable
through an Employer of Record (Deel / Remote.com / Oyster) or on a USD contractor agreement.

🔗 **Live site:** https://eunice-ctrlz.github.io/My_p0rtfolio/
📧 emuturi339@gmail.com · [LinkedIn](https://www.linkedin.com/in/eunice-muturi-7023b6342/) · [GitHub](https://github.com/Eunice-ctrlz)

---

## What I actually build

| Area | What that means in practice |
| --- | --- |
| **Payments** | M-Pesa Daraja STK push and reconciliation callbacks, idempotent handlers, stock reserved during checkout and released when payment fails |
| **Messaging** | WhatsApp Business API commerce flows, webhook handling, per-tenant credential encryption |
| **Architecture** | Multi-tenant Django (15 apps under one backend), Celery + Redis task queues with retries that don't double-charge, JWT auth and role-based access control |
| **Low connectivity** | Service-worker PWAs that keep working offline and sync on reconnect |
| **Data & ML** | PostgreSQL schema design and indexing, scikit-learn classifiers behind APIs with audit trails, LLM output scored against test suites and design rubrics |

**Stack:** Python · Django · Django REST · Django Ninja · FastAPI · Laravel · Celery · Redis ·
PostgreSQL + PostGIS · MongoDB · scikit-learn · Docker · React 19 · TypeScript · Vue · Git · CI

---

## Live in production

| Project | What it is | Link |
| --- | --- | --- |
| **Brio Organic** | Client e-commerce store (Laravel): category catalogue, offers and stock badges, guest checkout, customer accounts, WhatsApp order hand-off | [brio-organic.com](https://brio-organic.com/) |
| **Sherehe-KE** | Real-time nightlife heat map: anonymous pulses that fade over three hours, PostGIS viewport queries, Redis, Celery and WebSockets behind a React 19 map | [sherehe.mkontech.app](https://sherehe.mkontech.app/) · [Repo](https://github.com/Eunice-ctrlz/Sherehe-KE) |
| **STI Predictor** | Clinical risk-scoring platform: Random Forest served through a Django Ninja API, SHAP + LLM plain-language explanations, React dashboard, county heatmap, full audit trail | [sti.mkontech.app](https://sti.mkontech.app/) · [Repo](https://github.com/Eunice-ctrlz/STI-PREDICTIVE-MODEL) |

## Selected projects

| Project | What it is | Source |
| --- | --- | --- |
| **LLM Code Evaluation Harness** | Structured technical reviews of AI-generated Python — each solution scored against a test suite and a written design rubric, with failure modes categorised so results show *where* a model breaks | [Repo](https://github.com/Eunice-ctrlz/AI-EVALUATION) |
| **WhatsApp Commerce Platform** | Multi-tenant SaaS backend: 15 Django apps, JWT auth, Celery + Redis, M-Pesa Daraja and the WhatsApp Business API, encrypted per-tenant credentials | [Repo](https://github.com/Eunice-ctrlz/Whatsapp-ecommerce) |
| **Kilimo Guru** | Smart agriculture platform for Kenyan farmers: crop records, weather alerts, produce marketplace, M-Pesa payments, offline-capable PWA | [Repo](https://github.com/Eunice-ctrlz/KILIMOGURU) |
| **FindAHome** | Real estate platform, four role types, admin verification gates, fraud moderation queue. Django REST + React 19 + TypeScript | [Repo](https://github.com/Eunice-ctrlz/Find-a-home) |
| **STI Predictive Model** | Clinical risk scoring: Random Forest served through a Django Ninja API, React dashboard, county heatmap, full audit trail | [Repo](https://github.com/Eunice-ctrlz/STI-PREDICTIVE-MODEL) |
| **Loan Default Risk Predictor** | KNN vs Naive Bayes compared across three risk bands for Kenyan loan applicants, cross-validated tuning, Django interface | [Repo](https://github.com/Eunice-ctrlz/Loan-predictor-model) |
| **Craft Cove** | Django marketplace for handmade goods: reviews, wishlists, a cart that survives login, reserved stock released on failed payment | [Repo](https://github.com/Eunice-ctrlz/Craft-Cove) |
| **TJ Naturals** | Skincare store: nested categories, SKU-level inventory with low-stock thresholds, zone-based shipping, support chatbot, Docker Compose | [Repo](https://github.com/Eunice-ctrlz/Tj-Naturals) |
| **Vehicle Management** | Car hire platform: role-separated accounts, date-range bookings, generated references, duration-based pricing | [Repo](https://github.com/Eunice-ctrlz/Vehicle-Management) |

Case studies for each are on the [live site](https://eunice-ctrlz.github.io/My_p0rtfolio/#portfolio).

---

## About this repository

This repo is the source of the portfolio site itself — a static, dependency-free build
(HTML, CSS and vanilla JS, no framework, no build step) deployed on GitHub Pages.

```
index.html      # single-page site: hero, about, projects, skills, FAQ, contact
styles.css      # gold-on-black design system, responsive, reduced-motion aware
projects/       # one case-study page per project
images/         # project previews, logo, Open Graph card
contact.html    # standalone contact page
```

Run it locally with any static server:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

## Currently building

Retrieval-augmented generation over real document corpora (pgvector), LLM evaluation
harnesses, and the MLOps tooling to keep both honest in production.
