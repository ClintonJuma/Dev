# Clinton Juma — Technical Portfolio

This repository contains my personal portfolio website and its supporting API.

## What is included

- **clinton-portfolio/** — React frontend built with Vite. It presents my background, technical skills, education, selected projects, and contact section.
- **portfolio-backend/** — Django REST Framework API that provides project, education, and certification records and accepts contact messages.

## Technology

**Frontend:** React, JavaScript, Vite, Bootstrap, Axios.

**Backend:** Python, Django, Django REST Framework, PostgreSQL-compatible database configuration, Cloudinary media storage, and Resend email integration.

## Run locally

### Frontend

```bash
cd clinton-portfolio
npm install
npm run dev
```

### Backend

```bash
cd portfolio-backend
python -m venv .venv
# Activate the environment, then:
python -m pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

Configure backend environment variables before running or deploying. Do not commit secret keys, API tokens, database credentials, or production environment files.

## Live portfolio

[ clinton-juma.vercel.app ](https://clinton-juma.vercel.app)

## Scope

This repository is the portfolio application itself. The projects presented by the portfolio are separate pieces of work and should be reviewed in their own repositories or linked demonstrations.