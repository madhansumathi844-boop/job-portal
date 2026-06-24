# PlacementCell — Job Portal

A React job portal for placement cells where students can explore job openings, filter listings, view details, and bookmark opportunities.

## Features

- **Job Listings** — 10 curated static job listings across Engineering, Design, Data & AI, Product, Marketing, and HR roles
- **Search** — Filter by job title, company name, or required skill
- **Filters** — Narrow down by Role, Location, and Job Type (Full-time / Internship / Remote)
- **Job Details** — Modal panel with full description, salary, experience, and skills
- **Bookmark / Save** — Save jobs locally during your session; filter to show only saved jobs
- **Responsive** — Works on mobile, tablet, and desktop

## Project Structure

```
job-portal/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── JobCard.jsx      # Individual job listing card
│   │   ├── JobDetail.jsx    # Detail modal
│   │   └── Filters.jsx      # Sidebar filters panel
│   ├── data/
│   │   └── jobs.js          # Static job data + filter options
│   ├── App.jsx              # Root component with state & logic
│   ├── App.css              # All styles
│   └── index.js             # React entry point
└── package.json
```

## Getting Started

### Prerequisites
- Node.js 16+ and npm

### Install dependencies
```bash
cd job-portal
npm install
```

### Run locally
```bash
npm start
```

Opens at [http://localhost:3000](http://localhost:3000).

### Build for production
```bash
npm run build
```

Output goes to the `build/` folder — ready to deploy to Vercel, Netlify, or GitHub Pages.

## Customisation

### Adding more jobs
Edit `src/data/jobs.js` — each job follows this shape:
```js
{
  id: 11,
  title: "Software Engineer",
  company: "Acme Corp",
  location: "Bangalore, Karnataka",
  type: "Full-time",         // "Full-time" | "Internship" | "Remote"
  role: "Engineering",
  salary: "₹10L – ₹18L / year",
  experience: "1–3 years",
  posted: "Today",
  logo: "AC",                // 2-letter abbreviation shown as avatar
  color: "#2563EB",          // Avatar background color
  description: "...",
  skills: ["React", "Node.js"],
  applyLink: "https://acme.com/careers",
}
```

### Connecting to a real API
Replace the static import in `App.jsx`:
```js
// Replace this
import { jobs } from "./data/jobs";

// With a useEffect fetch
const [jobs, setJobs] = useState([]);
useEffect(() => {
  fetch("https://your-api.com/jobs")
    .then(res => res.json())
    .then(data => setJobs(data));
}, []);
```

### Persisting bookmarks
Bookmarks currently live in React state (session only). To persist across reloads, replace `useState(new Set())` with:
```js
const [bookmarks, setBookmarks] = useState(() => {
  const saved = localStorage.getItem("bookmarks");
  return saved ? new Set(JSON.parse(saved)) : new Set();
});

// And save on change:
useEffect(() => {
  localStorage.setItem("bookmarks", JSON.stringify([...bookmarks]));
}, [bookmarks]);
```

## Tech Stack
- React 18
- lucide-react (icons)
- Pure CSS (no UI library)
- Create React App
