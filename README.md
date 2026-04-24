# Akbar Khan Portfolio

A responsive personal portfolio built with React and Vite. The site presents my full-stack and mobile development work, selected projects, technical skills, experience, and an accessible resume download.

## Overview

This portfolio is designed as a concise professional profile for job applications, freelance opportunities, and technical networking. It highlights real projects including Al Mosque, CompareKart, Step Tracker, and HelpHub, with project screenshots, live links, and a downloadable resume.

## Features

- Sticky navigation with smooth section scrolling
- Responsive hero section with profile image
- Project cards with screenshots, hover zoom, and full-screen preview modal
- Resume link in the navbar and direct resume download in the About section
- Skills, experience, education, and contact sections based on professional resume content
- Mobile-friendly layout for small screens
- Clean component and data separation for easy content updates

## Tech Stack

- React
- Vite
- JavaScript
- CSS
- ESLint

## Project Structure

```text
src/
  assets/
    projects/          Project screenshots
  components/          Reusable page sections
  data/                Project and skills data
  pages/               Page-level composition
  App.jsx              Root app component
  index.css            Global styles
  main.jsx             React entry point

public/
  resume/              Public resume PDF
```

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open the local URL shown in the terminal, usually:

```text
http://localhost:5173
```

### Lint

```bash
npm run lint
```

### Production Build

```bash
npm run build
```

### Preview Build

```bash
npm run preview
```

## Updating Content

Project content is managed in:

```text
src/data/projects.js
```

Skill content is managed in:

```text
src/data/skills.js
```

Resume file:

```text
public/resume/Akbar_Khan_Full_Stack_Developer_Resume.pdf
```

To update project screenshots, add images to:

```text
src/assets/projects/
```

Then import and attach them in `src/data/projects.js`.

## Deployment

The app can be deployed to Vercel, Netlify, or any static hosting provider that supports Vite builds.

Typical build command:

```bash
npm run build
```

Typical output directory:

```text
dist
```

## Contact

- GitHub: [github.com/aakbarkhan](https://github.com/aakbarkhan)
- LinkedIn: [linkedin.com/in/akuu-khan](https://www.linkedin.com/in/akuu-khan/)
- Portfolio: [akukhan.netlify.app](https://akukhan.netlify.app/)

