# Emertxe ECEP — Interactive Learning Website

This repository contains a responsive, single-page interactive learning platform that converts the full Emertxe ECEP Embedded Systems syllabus (Modules 1–9) into an interactive website.

Features:
- Full syllabus implemented exactly (Modules 1–9) with Objectives, Duration, Topics, Beginner explanation, Advanced add-ons, Mini & Major projects, Tools, and Learning resources.
- Checkbox-based topic progress tracking and `Mark Complete` per module.
- LocalStorage-based persistence (no backend required).
- Projects page with capstone and advanced project details.
- Progress tracker with per-module and overall completion.
- Careers & Packages mapping to modules, skills and salary ranges (India).

Run locally:
1. Open `index.html` in a browser (Chrome/Edge/Firefox). No server required.
2. For best feature parity, run as a static site (recommended for GitHub Pages):

PowerShell (optional local server using Python):
```powershell
# If you have Python 3 installed, from this folder run:
python -m http.server 8000; # open http://localhost:8000
```

How data & progress work:
- All syllabus data is in `js/data.js`.
- UI and persistence are in `js/app.js`.
- Progress is stored in browser LocalStorage under key `emertxe_ecep_progress_v1`.

Deploy to GitHub Pages:
1. Create a GitHub repository and push this folder.
2. In repo settings, enable GitHub Pages from the `main` branch and root folder.
3. Your site will be available at `https://<username>.github.io/<repo>/`.

Files of interest:
- `index.html` — Single-page app scaffold and panels.
- `css/style.css` — Styling and responsive layout.
- `js/data.js` — Full syllabus, projects, resources and careers data.
- `js/app.js` — Rendering, LocalStorage, and interactions.

Notes & next steps you may want:
- Add images or diagrams per module for visual learners.
- Add PDF export or shareable progress snapshot.
- Optionally split into multiple HTML pages if you prefer distinct URLs per module.

Contact:
This project was generated to meet the Emertxe ECEP syllabus conversion requirements and is ready for further customization.
