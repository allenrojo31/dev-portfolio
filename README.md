# Portfolio

A React portfolio built with Vite, featuring project pages with client-side routing.

## Getting Started

### Install dependencies

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## Deployment

This project is configured for deployment on Vercel. Connect your repository to Vercel and it will automatically build and deploy. SPA rewrites are configured in `vercel.json` so project pages (`/project/:id`) work when linked directly.

## Adding a Project

Edit `src/data/projects.js` — each project needs an `id`, `title`, `year`, `category` (`WEB`, `DESIGN`, or `OTHERS`), thumbnail/detail image names, a `span` for the gallery grid, `description`, `technologies`, and an optional `link`. The sidebar nav and gallery update automatically from this file.

## File Structure

```
├── index.html            (Entry HTML with meta/OG tags)
├── public/
│   ├── images/           (Project images, logo, wordmark)
│   └── pdf/              (CV)
├── src/
│   ├── components/       (Reusable components)
│   ├── data/             (Project data)
│   ├── App.jsx           (Main component with routes)
│   ├── App.css           (App styles)
│   ├── index.css         (Global styles)
│   └── main.jsx          (Entry point with router)
├── vite.config.js        (Vite configuration)
├── package.json
└── vercel.json           (Vercel configuration with SPA rewrites)
```
