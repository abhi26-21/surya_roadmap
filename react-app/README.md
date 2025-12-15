# Emertxe ECEP — React + Tailwind Interactive

This folder contains a React single-page application scaffolded for Vite and Tailwind CSS. It implements the full Emertxe ECEP syllabus (Modules 1–9) and uses LocalStorage for progress tracking.

Quick start
1. Open a terminal in `react-app` folder.
2. Install dependencies and run dev server:

PowerShell commands:
```powershell
cd 'c:\Users\abhir\OneDrive\Desktop\surya\react-app'
npm install
npm run dev
# open the printed Vite URL (usually http://localhost:5173)
```

Build for production:
```powershell
npm run build
npm run preview
```

Notes
- All syllabus and content is in `src/data.js`.
- UI components are in `src/components` and main app in `src/App.jsx`.
- Tailwind configuration in `tailwind.config.cjs` and PostCSS in `postcss.config.cjs`.
