# NexusCommerce (Frontend)

Modern, production-ready e-commerce web app scaffolded with React + TypeScript + Material UI (MUI), built to be **theme-aware** and **dark-mode friendly**.

## Setup

```bash
cd frontend
npm install
```

## Run (dev)

```bash
npm run dev
```

## Test

```bash
npm test
```

## Build

```bash
npm run build
```

## Key routes

- Storefront
  - `/` Home
  - `/products` Product listing (search/sort/filter)
  - `/products/:productId` Product details
  - `/cart` Cart (persisted to localStorage)
  - `/checkout` Multi-step checkout
  - `/orders` Order history
  - `/orders/:orderId` Order details
- Admin
  - `/admin` Analytics dashboard (cards + charts)
  - `/admin/products` Product management
  - `/admin/products/new` Create product
  - `/admin/products/:productId` Edit product
  - `/admin/categories` Category management
  - `/admin/orders` Orders management

## Folder structure (high level)

- `src/theme/` theme + dark mode (uses [`alpha()`](src/theme/theme.ts:1) and palette-derived colors)
- `src/router/` React Router config and paths
- `src/api/` mock API + types (clear seam to swap to real endpoints)
- `src/state/` app state (cart persistence, mock auth)
- `src/storefront/` storefront pages
- `src/admin/` admin pages
- `src/shared/` reusable UI components (product card, states, etc.)

## Design decisions

- **No hardcoded background colors**: layout uses `theme.palette.*` and [`alpha()`](src/theme/theme.ts:1) to stay compatible with light/dark modes.
- **Mock API boundary**: [`apiClient`](src/api/client.ts:1) wraps an in-memory [`mockServer`](src/api/mock/mockServer.ts:1) so later you can replace it with real HTTP calls without refactoring UI.
- **Cart persistence**: cart state is stored in localStorage via [`CartProvider`](src/state/cart/cartStore.tsx:1).
- **Optimistic admin updates**: delete/update flows update UI immediately and roll back on failure.
