# Personal Portfolio — React Frontend

The frontend for my technical portfolio. It introduces my background and areas of work, and presents selected projects, education, certifications, and contact information.

## What it demonstrates

- Component-based interface development with React.
- Responsive page layout and styling with Bootstrap and custom CSS.
- Reusable components for the navigation, introduction, skills, education, project case studies, and contact section.
- API integration with Axios to retrieve portfolio content from the Django backend.
- Scroll-based interface effects using AOS.

## Technology

- React
- JavaScript (ES modules)
- Vite
- Bootstrap
- Axios
- React Icons
- AOS

## Run locally

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Create a production build and preview it:

```bash
npm run build
npm run preview
```

## Configuration

The projects section requests records from the portfolio API at `https://clinton-portfolio-backend.onrender.com/api/projects/`. If you run the backend locally or use a different deployment, update the API endpoint in `src/components/Projects.jsx` accordingly.

## Project structure

```text
src/
  components/   Reusable portfolio sections and UI
  data/         Local education and project data
  icons/        Shared icon components
  styles/       Component stylesheets
  App.jsx       Application composition
  main.jsx      React entry point
public/         Static assets and credential documents
```

## Live portfolio

[ clinton-juma.vercel.app ](https://clinton-juma.vercel.app)

## Notes

The frontend consumes portfolio content from the separate Django API. Do not place credentials or private environment values in frontend source code; browser-delivered values are public.