# MyPromptLibrary.UI

A modern React + TypeScript dashboard for managing, searching, and organizing AI prompts against an ASP.NET Core Web API backend.

## Stack

- React + TypeScript + Vite
- React Router
- Axios
- Tailwind CSS

## Environment

Create a `.env` file in the project root:

```env
VITE_API_BASE_URL=https://localhost:5001
```

## Run locally

```bash
npm install
npm run dev
```

The app expects the backend API to be available at the URL configured in `VITE_API_BASE_URL`.

## Expected API shape

Authentication endpoints:

- `POST /api/auth/login`
- `POST /api/auth/register`

Prompt endpoints:

- `GET /api/prompts`
- `GET /api/prompts/:id`
- `POST /api/prompts`
- `PUT /api/prompts/:id`
- `DELETE /api/prompts/:id`

Optional category endpoint:

- `GET /api/categories`

Query parameters supported by the dashboard:

- `search`
- `tag`
- `category`

Example:

```http
GET /api/prompts?search=react&tag=frontend&category=Web
```

## Production build

```bash
npm run build
```

The generated `dist/` directory is ready for deployment to Vercel, Netlify, or any static hosting platform.
