# DevLookup — GitHub User Finder

A polished GitHub user explorer built with **React 18**, **React Router v6**, **Context API**, and the **GitHub REST API**. No backend, no auth required.

## ✨ Features

- 🔍 **Search any GitHub username** — instant lookup with error handling
- 👤 **Full profile view** — avatar, bio, location, blog, Twitter, join date
- 📦 **Repo browser** — all public repos with filter by language, sort by stars/forks/name/updated
- 🔎 **Repo search** — filter repos by name in real time
- 📊 **Stats dashboard** — repos, stars, followers, following, gists
- 🌈 **Language bar** — visual breakdown of languages across repos
- ⏱ **Smart caching** — API results cached in Context, no redundant fetches
- 🕓 **Recent searches** — persisted in localStorage with clear option
- 💀 **Skeleton loaders** — shimmer placeholders while data loads
- 📱 **Fully responsive** — works on mobile, tablet, desktop
- ♿ **Accessible** — focus rings, ARIA labels, semantic HTML

## 🛠 Tech Stack

| Layer | Tech |
|---|---|
| UI | React 18 |
| Routing | React Router v6 (`useParams`, `useNavigate`, `<Routes>`) |
| State | Context API + `useState` / `useEffect` |
| Styling | CSS Modules + CSS custom properties |
| Data | GitHub REST API (public, no auth) |
| Build | Vite |

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.jsx / .module.css      # Sticky nav with inline search
│   ├── RepoCard.jsx / .module.css    # Individual repo tile
│   ├── StatCard.jsx / .module.css    # Stat number tiles
│   ├── LanguageBar.jsx / .module.css # Language breakdown bar
│   └── Skeleton.jsx / .module.css    # Shimmer loading placeholders
├── context/
│   └── GitHubContext.jsx             # API calls + response cache + recents
├── hooks/
│   ├── useAsync.js                   # Generic async state hook
│   └── useDebounce.js                # Debounce input hook
├── pages/
│   ├── HomePage.jsx / .module.css    # Terminal-style search hero
│   ├── ProfilePage.jsx / .module.css # Full profile + repos
│   └── NotFoundPage.jsx / .module.css
├── styles/
│   ├── global.css                    # Reset, animations, scrollbar
│   └── variables.css                 # Design tokens (colors, fonts, radius)
├── utils/
│   └── helpers.js                    # formatNumber, timeAgo, lang colors
├── App.jsx                           # Route definitions
└── main.jsx                          # Entry point
```

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

Open [http://localhost:5173](http://localhost:5173) and search any GitHub username.

## 💡 Key Design Decisions

- **No external UI library** — all styles are hand-written CSS Modules for full control
- **Context over Redux** — the app is small enough that Context + local state is clean
- **Cache in Context** — switching between profiles doesn't re-fetch already-loaded data
- **Hash-free routing** — uses React Router's `BrowserRouter` with clean `/user/:username` URLs

## 🔑 GitHub API Rate Limits

The GitHub API allows **60 requests/hour** for unauthenticated requests. To increase this, create a Personal Access Token and add an `Authorization` header in `GitHubContext.jsx`.

---

Built as a portfolio project to demonstrate React Router v6, Context API, and real-world API integration.
