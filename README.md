# ZiroLogistics WMS Frontend

Modern warehouse operations workspace for ZiroLogistics. This repository is undergoing a UI/UX and architecture modernization. The current screens are a legacy baseline; the new experience is being developed incrementally.

## Related repositories

- Backend: [Youuzzi/ZiroLogistics-Backend](https://github.com/Youuzzi/ZiroLogistics-Backend)
- Backend API prefix: `/api/wms/v1`

## Current stack

| Layer | Technology |
|---|---|
| UI | React 19 |
| Build/dev | Vite 8 |
| Styling | Tailwind CSS 4 |
| Routing | React Router 7 |
| HTTP | Axios |
| Icons | Lucide React |
| Utilities | clsx, tailwind-merge |
| Feedback | react-hot-toast |

See `package.json` for the exact installed dependency ranges.

## Modernization approach

The frontend is being rebuilt around a responsive, operations-first workspace:

- Desktop: information-dense warehouse workspace and actionable tables.
- Tablet: focused operational workflows.
- Mobile: task-oriented screens and accessible navigation.
- Synthetic data first, behind replaceable repository/data adapters.
- Real API adapters added only after endpoint-specific backend contracts are verified.

Frontend route guards, permission-based visibility, and mock tenant context are UX behavior only. They do not provide security; backend authorization and tenant context remain authoritative.

Scheduling integrations are not to assume UTC for backend `LocalDateTime` values. Live integration must preserve endpoint-specific request/response shapes, error codes, pagination, idempotency, and concurrency requirements.

## Architecture and implementation plan

The active frontend architecture, product navigation, multi-device UX standards, and mock/API integration boundaries are documented here:

- [Frontend Architecture](docs/frontend-architecture.md)
- [Product Navigation and Route Map](docs/frontend-navigation.md)
- [Responsive and Multi-Device UX Guidelines](docs/frontend-responsive-guidelines.md)
- [Data Integration Guidelines](docs/frontend-data-integration.md)

## Local development

Requirements: Node.js and npm compatible with the Vite version in `package.json`.

```bash
npm install
npm run dev
```

CI is configured to run lint and production build on pull requests and pushes to `main`.

Available scripts:

- `npm run dev` — local development server
- `npm run lint` — ESLint
- `npm run build` — production build
- `npm run preview` — serve production build locally

## Project status

**Modernization in progress.** Legacy routes and screens are not the final product architecture. UI development may use synthetic data, which must be clearly distinguished from live backend data. Backend security and production readiness are tracked separately in the backend repository.

## Developer

Yozi Heru Maulana — [GitHub @Youuzzi](https://github.com/Youuzzi)
