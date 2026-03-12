# Ashish Agrawal – Portfolio (Bootstrap 5 + Next.js 14)

A personal portfolio website built with **Next.js 14** (App Router), **Bootstrap 5**, and **Poppins** font family.

## Tech Stack
- **Next.js 14** – App Router
- **Bootstrap 5.3** – Grid, utilities, responsive layout
- **Poppins** – Google Fonts (all weights)
- **Lucide React** – Icons
- **Custom CSS** – Animations, design tokens, component styles

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev
# → http://localhost:3000

# 3. Build for production
npm run build
npm start
```

## Deploy to Vercel

```bash
npx vercel --prod
```

## Customise Content

All content lives in **`app/data.js`** — edit that file only to update:
- Personal info (name, email, phone, location)
- Summary / bio
- Skills & proficiency percentages
- Work experience
- Projects
- Education

## Folder Structure

```
portfolio-bootstrap/
├── app/
│   ├── globals.css       # Design tokens + all component CSS
│   ├── layout.jsx        # Root layout (imports Bootstrap + custom CSS)
│   ├── page.jsx          # Assembles all sections
│   └── data.js           # Single source of truth for all content
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── TechStrip.jsx
│   ├── Skills.jsx
│   ├── Experience.jsx
│   ├── Projects.jsx
│   ├── Contact.jsx
│   └── Footer.jsx
├── package.json
└── next.config.js
```
