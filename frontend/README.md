# CampusConnect — frontend

A React (Vite) frontend for the CampusConnect AI FastAPI backend: an anonymous
campus forum with posts, categories, comments, likes, notifications, and an
AI "study buddy" chat.

## Design

- **Theme:** a corkboard/index-card motif — posts read like pinned cards, with a dotted "pushpin" and a dashed divider before the action row.
- **Signature element:** every voice (named or anonymous) gets a procedurally generated **mask avatar** (`src/utils/mask.jsx`) instead of a photo — literalizing the anonymity the backend already builds in.
- **Type:** Fraunces (display/headlines), Inter (body), JetBrains Mono (timestamps, tags, category chips — a "card catalog" utility voice).
- **Palette:** ink navy, lavender-paper background, violet primary, citrine-lime accent for likes/highlights, coral for alerts/destructive actions.

## Getting started

```bash
npm install
cp .env.example .env      # point VITE_API_URL at your backend if not localhost:8000
npm run dev
```

The app expects the FastAPI backend running at the URL in `VITE_API_URL`
(defaults to `http://localhost:8000`).

### Backend CORS

The backend didn't have CORS enabled, which blocks browser requests from the
Vite dev server. Add this to `backend/app/main.py` (already patched in the
copy alongside this frontend, if you received both):

```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

Add your production frontend origin to `allow_origins` when you deploy.

## Notes on API quirks this UI works around

- **"Have I liked this post?"** isn't returned by `GET /posts`, so like state
  is tracked client-side (`localStorage`, per post id) after your first
  like/unlike each session — it's optimistic, not server-verified per user.
- **Comment/like responses only include `user_id`**, not a username, so the
  post detail page resolves commenter names via `GET /users/{id}` and caches
  them in memory.
- **Registration doesn't return a token**, so the UI logs in immediately
  after a successful registration.
- **`POST /categories/` has no auth guard** in the backend as written; the
  UI doesn't currently expose category creation (only selection), but keep
  that in mind if you add a "create category" control.

## Structure

```
src/
  api/client.js         API calls + JWT interceptor
  context/               Auth + toast providers
  components/            AppShell, PostCard, ComposerModal, AIChatWidget, icons…
  pages/                 Login, Register, Feed, CategoryFeed, SearchResults,
                          PostDetail, Notifications, Profile
  utils/                 mask.jsx (avatar generator), time.js
  styles/                tokens.css (design tokens), global.css
```

## Build

```bash
npm run build
```
