# Clinton Juma — Technical Portfolio

A personal portfolio application presenting my ICT background and selected technical projects.

## Repository layout

- `clinton-portfolio/` — React + Vite frontend. Includes the Projects section and curated project links.
- `portfolio-backend/` — Django REST Framework API and the original Excel workbooks/dashboard media used by the portfolio.

## Featured work

- Excel dashboards: Flipkart retail sales and global cybersecurity-threat dataset analysis.
- Python/Jupyter: online retail, student dataset, Netflix catalogue.
- Machine learning/deep learning: cyber-attack analysis, loan eligibility classification, small language model/BPE tokenisation.
- Web development: Zabs Explorers tourism website.

The Projects section contains direct links to the notebooks and downloadable Excel workbooks. Curated project cards remain visible if the API is unavailable; API records enrich those entries when available.

## Technology

React, JavaScript, Vite, Bootstrap, Axios, Python, Django REST Framework, PostgreSQL, Cloudinary, and selected Python data-science libraries.

## Run locally

Frontend:
```bash
cd clinton-portfolio
npm ci
npm run dev
```

Backend:
```bash
cd portfolio-backend
python -m venv .venv
python -m pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

Configure required environment variables before running the backend. Never commit secrets or production credentials.

## Live portfolio

https://clinton-juma.vercel.app
