# ArchMind AI — Frontend

React dashboard for the ArchMind AI architecture governance platform.

## Stack

- **React 18** + React Router v6
- **Recharts** — weekly activity charts
- **Axios** — API calls with auto Bearer token injection
- **Vite** — dev server + build

---

## Quick Start

```bash
cd archmind
cp .env.example .env.local
# Edit .env.local → set VITE_API_URL to your Laravel backend

npm install
npm run dev       # http://localhost:3000
npm run build     # production build → dist/
```

---

## Project Structure

```
src/
├── services/
│   └── api.js          ← All API calls (axios instance + endpoints)
├── context/
│   └── AuthContext.jsx ← Global auth state (login / logout / me)
├── hooks/
│   └── useFetch.js     ← useFetch() + useMutation() hooks
├── components/
│   ├── Sidebar.jsx     ← Navigation sidebar
│   └── UI.jsx          ← Card, Button, Badge, Modal, Input, Spinner…
├── pages/
│   ├── Login.jsx       ← Auth page
│   ├── Dashboard.jsx   ← Stats, score, chart, activity
│   ├── Projects.jsx    ← CRUD projects
│   ├── Analyses.jsx    ← Run analysis, view results, history
│   ├── Rules.jsx       ← Manage architecture rules per project
│   ├── Violations.jsx  ← All open violations
│   └── Developers.jsx  ← Team members + invite
└── App.jsx             ← Routes + layout + auth guards
```

---

## API Contract (Laravel Backend)

All endpoints are prefixed with `/api`. Auth uses **Bearer tokens** (Sanctum or Passport).

### Auth
| Method | Endpoint         | Body                         | Response                     |
|--------|-----------------|------------------------------|------------------------------|
| POST   | `/auth/login`   | `{email, password}`          | `{token, user}`              |
| POST   | `/auth/logout`  | —                            | `{message}`                  |
| GET    | `/auth/me`      | —                            | `{user}`                     |

### Dashboard
| Method | Endpoint               | Response                                          |
|--------|------------------------|---------------------------------------------------|
| GET    | `/dashboard/stats`     | `{score, projects, analyses, violations, developers, score_breakdown[], weekly[]}` |
| GET    | `/dashboard/activity`  | `{data: [{id, type, title, sub, time}]}`          |

### Projects
| Method | Endpoint                        | Body / Params               |
|--------|---------------------------------|-----------------------------|
| GET    | `/projects`                     | —                           |
| POST   | `/projects`                     | `{name, description, tech_stack}` |
| GET    | `/projects/{id}`                | —                           |
| PUT    | `/projects/{id}`                | project fields              |
| DELETE | `/projects/{id}`                | —                           |
| GET    | `/projects/{id}/members`        | —                           |
| POST   | `/projects/{id}/members`        | `{user_id, role}`           |

**Project object:**
```json
{
  "id": 1,
  "name": "EcommerceCore",
  "tech_stack": "Laravel · React",
  "description": "...",
  "architecture_score": 87,
  "violations_count": 1,
  "members_count": 3,
  "last_analysis": "2h ago"
}
```

### Analyses
| Method | Endpoint                          | Body                         |
|--------|-----------------------------------|------------------------------|
| GET    | `/projects/{id}/analyses`         | —                            |
| POST   | `/projects/{id}/analyses`         | `{code, filename}`           |
| GET    | `/analyses/{id}`                  | —                            |
| GET    | `/analyses/history`               | —                            |

**Analysis result object:**
```json
{
  "id": 1,
  "filename": "OrderController.php",
  "score": 61,
  "violations_count": 2,
  "violations": [
    {
      "severity": "error",
      "title": "Business logic in controller",
      "message": "calculateTotal() method contains pricing logic.",
      "suggestion": "Move calculateTotal() → OrderService.php",
      "line": 47
    }
  ],
  "created_at": "12m ago"
}
```

### Rules
| Method | Endpoint                        | Body                                        |
|--------|---------------------------------|---------------------------------------------|
| GET    | `/projects/{id}/rules`          | —                                           |
| POST   | `/projects/{id}/rules`          | `{name, type, severity, description}`       |
| PUT    | `/rules/{id}`                   | rule fields                                 |
| DELETE | `/rules/{id}`                   | —                                           |

### Users
| Method | Endpoint        | Body                         |
|--------|----------------|------------------------------|
| GET    | `/users`        | —                            |
| POST   | `/users/invite` | `{name, email, role}`        |

---

## Auth Flow

1. User submits login form → `POST /api/auth/login`
2. Laravel returns `{token, user}` → stored in `localStorage`
3. Axios interceptor injects `Authorization: Bearer <token>` on every request
4. On 401 → clear token, redirect to `/login`
5. On app load → `GET /api/auth/me` to rehydrate user state

---

## Notes

- **Mock data fallback** — Dashboard shows mock data when API is not connected, so you can develop the UI independently.
- **Dark mode** — fully supported via `prefers-color-scheme`.
- **Proxy** — `vite.config.js` proxies `/api/*` → `http://localhost:8000` in dev. In production, set `VITE_API_URL` directly.
