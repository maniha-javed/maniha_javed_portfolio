# Maniha Javed — Data Analyst Portfolio

A responsive, single-page Data Analyst portfolio website built with semantic **HTML5**, **CSS3**, and **Vanilla JavaScript**.

## Folder Structure

```text
maniha-javed-portfolio/
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── data.js       # Editable skills, projects, and contact placeholders
│   └── main.js       # Navigation, filtering, scroll reveal, and form logic
└── assets/
    └── images/
        ├── favicon.svg
        ├── profile-placeholder.svg
        ├── project-student-prediction.jpg
        ├── project-movie-recommender.jpg
        └── project-eda-analysis.jpg
```

## Quick Customization Guide

1. **Email, GitHub, and LinkedIn Links**
   - Open `js/data.js` and update `window.PORTFOLIO_DATA.profile` (`email`, `githubUrl`, `linkedinUrl`).
2. **Profile Photo**
   - Save your portrait in `assets/images/` and update the `src` attribute in `index.html` inside the `#about` section (`profile-image`).
3. **Skills**
   - Add or update skills under `skillCategories` in `js/data.js`.
4. **Projects**
   - Update `githubUrl`, `demoUrl` (optional — shows the "View Project" button when populated), or `image` inside `projects` in `js/data.js`.
