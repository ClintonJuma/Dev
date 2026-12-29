# Personal Portfolio — React Frontend

The React frontend for my technical portfolio. It presents my ICT background and selected work across spreadsheet analytics, Python data analysis, machine learning, and web development.

## Featured project groups

1. **Excel dashboards** — retail sales analysis and global cybersecurity-threat dataset analysis. The original `.xlsx` workbooks and dashboard previews are stored in `portfolio-backend/media/projects/`.
2. **Python & Jupyter data analysis** — online retail analysis, student dataset exploration, and Netflix catalogue visualisation.
3. **Machine learning & deep learning** — cybersecurity attack analysis, loan eligibility classification with decision trees and random forests, and a small language-model/BPE-tokenizer learning notebook.
4. **Web development** — the Zabs Explorers React tourism website.

The Projects section includes direct GitHub notebook links and Excel workbook downloads. Notebook outputs are exploratory and educational unless a project explicitly documents validation; dataset totals are not presented as independently verified business outcomes.

## Technology

- React, JavaScript (ES modules), Vite
- Bootstrap, Axios, React Icons, AOS
- Django REST Framework API for database-backed portfolio content
- Python, Pandas, NumPy, Matplotlib, Seaborn, Scikit-learn in selected notebook projects

## Run locally

Requirements: Node.js and npm.

```bash
npm ci
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Configuration

The projects section retrieves records from the Django API at `https://clinton-portfolio-backend.onrender.com/api/projects/`. Curated project metadata and GitHub links are also included in the frontend so selected projects remain visible if the API is temporarily unavailable. When API records exist, they enrich the curated entries.

## Live portfolio

https://clinton-juma.vercel.app

## Source repositories

- Data analysis and visualisation: https://github.com/ClintonJuma/Data_Analysis-
- Machine learning: https://github.com/ClintonJuma/DATA-SCIENCE--ML
- Deep learning experiments: https://github.com/ClintonJuma/Deep-Mind
- Excel workbooks and dashboard previews: https://github.com/ClintonJuma/Dev/tree/main/portfolio-backend/media/projects
- Tourism website: https://github.com/ClintonJuma/Tours-Website

## Notes

The portfolio showcases selected learning and project work. No live booking engine, production threat-detection system, clinical model, or commercial ML deployment is claimed.
