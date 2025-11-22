# StarFolk

Unified documentation for both the backend (FastAPI) and frontend (Vite + Lit web components) of the StarFolk project.

## Overview
StarFolk is a small Star Wars character explorer. The backend exposes a REST API with an in‑memory seeded dataset. The frontend consumes that API to present featured characters, search, and detailed views using modular web components.

---
## Folder Structure
```
StarFolk/
├── backend/
│   ├── requirements.txt          # Python dependencies (FastAPI, Uvicorn, Pydantic, pytest, etc.)
│   ├── app/
│   │   ├── __init__.py           # Package marker
│   │   ├── main.py               # FastAPI app instance + route definitions and CORS setup
│   │   ├── models.py             # Pydantic data & request/response models
│   │   ├── data.py               # In-memory seed data; auto-seeds on import
│   └── tests/
│       └── test_characters.py    # Backend test(s) (character API behavior)
│
├── frontend/
│   ├── index.html                # App HTML entry point mounting the root component
│   ├── package.json              # Frontend scripts, dependencies, tooling config
│   ├── package-lock.json         # Locked dependency versions (auto-generated)
│   ├── eslint.config.js          # ESLint configuration for code quality
│   ├── vite.config.js            # Vite build/dev configuration
│   ├── vitest.config.js          # Vitest (unit test) configuration
│   ├── public/
│   │   └── images/               # Static image assets (served as-is)
│   ├── src/
│   │   ├── api.js                # API helper functions (fetching characters)
│   │   ├── starfolk-app.js       # Root application component / view orchestrator
│   │   ├── styles.css            # Global / shared styles
│   │   ├── components/           # Reusable UI components
│   │   │   ├── starfolk-character-info.js  # Character detail panel component
│   │   │   ├── starfolk-featured-list.js   # Featured characters list component
│   │   │   ├── starfolk-header.js          # App header/navigation component
│   │   │   └── core/             # Low-level presentational building blocks
│   │   │       ├── character-icon.js       # Avatar/icon component
│   │   │       ├── container.js            # Layout container shell
│   │   │       ├── list.js                 # Generic list wrapper
│   │   │       ├── loading-spinner.js      # Loading indicator
│   │   │       ├── paragraph.js            # Typography paragraph element
│   │   │       ├── subtitle.js             # Subtitle text element
│   │   │       └── title.js                # Title text element
│   │   ├── utils/
│   │   │   ├── hover-effect.js   # Small utility for hover visuals
│   │   │   └── reset-styles.js   # Style reset utility
│   │   └── views/                # Route-level / screen components
│   │       ├── detail-view.js    # Shows a single character's extensive info
│   │       ├── search-view.js    # Search interface for characters
│   │       └── welcome-view.js   # Landing / introductory view
│   └── tests/                    # Frontend unit tests (Vitest)
│       ├── setup.js              # Test environment setup (e.g., jsdom)
│       ├── character-icon.test.js
│       ├── container.test.js
│       ├── index.test.js
│       ├── list.test.js
│       ├── paragraph.test.js
│       ├── subtitle.test.js
│       └── title.test.js
└── README.md                     # (This file)
```

---
## Backend (FastAPI)
### Technology
- FastAPI application served by Uvicorn.
- In-memory data store seeded at import (`data.py`). No persistence layer yet.
- Pydantic v2 models for validation & serialization.
- CORS opened for the Vite dev server (`http://localhost:5173`).

### Key Files
- `app/main.py`: Defines `app`, configures CORS, and implements all routes.
- `app/models.py`: Pydantic models: `Character`, `CharacterSummary`, `CharacterFeatured`, `CharacterCreate`, `CharacterUpdate`, `PaginatedCharacters`, and `Relationship`.
- `app/data.py`: Seed function populates characters; dictionary `CHARACTERS` acts as volatile storage.

### API Endpoints
| Method | Path | Description | Notes |
|--------|------|-------------|-------|
| GET | `/health` | Health check | `{ "status": "ok" }` |
| GET | `/characters` | List characters (paginated + optional filtering) | Query: `search`, `featured`, `page`, `per_page` |
| GET | `/characters/featured` | List featured characters | Returns `CharacterFeatured[]` |
| GET | `/characters/{id}` | Fetch full character detail | 404 if missing |
| POST | `/characters` | Create new character | Validates uniqueness by name (case-insensitive) |
| PATCH | `/characters/{id}` | Partial update | Fields omitted remain unchanged |
| DELETE | `/characters/{id}` | Delete character | 204 on success / 404 if missing |

### Running the Backend
Requirements: Python 3.11+ recommended.

```bash
# From project root
cd backend
python -m venv .venv
source .venv/bin/activate  # macOS/Linux
pip install -r requirements.txt

# Start development server (auto-reload)
uvicorn app.main:app --reload --port 8000

# (Optional) Run tests
pytest
```
The API will be at: `http://127.0.0.1:8000` (or `http://localhost:8000`).

### Quick Curl Samples
```bash
curl http://localhost:8000/health
curl "http://localhost:8000/characters?search=leia&per_page=5"
curl http://localhost:8000/characters/featured
```

---
## Frontend (Vite + Lit)
### Technology
- Vite for dev server & build.
- Lit for lightweight web components.
- Vitest + jsdom for unit tests.
- ESLint + Prettier for formatting and linting.

### Component / View Structure
- `src/components/`: Mid-level reusable elements & composites.
- `src/components/core/`: Primitive presentational building blocks.
- `src/views/`: Screen-level components bound to navigation/state (welcome, search, detail).
- `src/api.js`: Encapsulates fetch calls to backend endpoints.
- `src/starfolk-app.js`: Root orchestrator wiring views to state and API.
- `src/utils/`: Small utilities (style reset, hover effects).
- `frontend/tests/`: Unit tests per component (executed by Vitest; top-level sibling of `src`).

### Running the Frontend
Requirements: Node.js 18+ (LTS recommended) & npm.

```bash
# From project root
cd frontend
npm install
npm run dev
```
Open: `http://localhost:5173`

Available scripts:
```bash
npm run build      # Production build in dist/
npm run preview    # Preview production build locally
npm run test       # Run unit tests (Vitest)
npm run test:ui    # Open Vitest UI
npm run lint       # Lint JS source
npm run lint:fix   # Auto-fix lint issues
```

### Backend Integration
The frontend expects the API on `http://localhost:8000`. CORS is already configured in `main.py` for the dev server origin (`5173`). Ensure the backend is running before using search or detail views.

---
## Development Workflow
1. Start backend (`uvicorn app.main:app --reload`).
2. Start frontend (`npm run dev`).
3. Iterate on API or components; hot-reload will refresh respectively.
4. Run tests (`pytest` for backend, `npm test` for frontend) before committing.

---
## Extensibility Notes
- Persistence: Replace `data.py` with a real database layer (e.g., SQLModel / PostgreSQL) and adjust endpoints accordingly.
- Auth: Introduce FastAPI dependencies or OAuth flows if needed.
- Pagination: Currently naive slicing; can extract into utility & add links/meta.
- Frontend routing: Could layer a minimal client-side router for cleaner view transitions.

---
## Troubleshooting
- CORS errors: Confirm backend running on port 8000 and origins match dev server (`5173`).
- 404 on character fetch: Ensure ID exists; list endpoint first to retrieve valid IDs.
- Tests failing (frontend): Verify Node version and that `npm install` succeeded.

---
## License & Attribution
All character descriptions are illustrative for development/testing purposes.

---
## Quick Start (TL;DR)
```bash
# Backend
cd backend && python -m venv .venv && source .venv/bin/activate && pip install -r requirements.txt && uvicorn app.main:app --reload
# Frontend (in new terminal)
cd frontend && npm install && npm run dev
```
Open: `http://localhost:5173` (frontend) & `http://localhost:8000` (API).
