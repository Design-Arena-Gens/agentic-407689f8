# Angantic Commerce

Modern full-stack e-commerce stack featuring a premium Angantic experience. Built with React, Next.js, Tailwind CSS, Express-style API routes, MongoDB, and Razorpay payments. Designed for Vercel deployments.

## Features

- Responsive, minimal UI with Tailwind CSS and reusable components
- Product discovery with search, filters, sorting, and featured merchandising
- Product detail experience with gallerized imagery, stock, and pricing logic
- Persistent cart, coupons, and Razorpay-powered checkout
- JWT authentication with profile management and order history
- Admin console for catalog, order, and user management
- MongoDB data models with seed script for instant demo content
- SEO-ready structure via `next-seo`

## Project structure

```
.
├── src
│   ├── components        # UI components (hero, cards, navigation, etc.)
│   ├── context           # Auth and cart providers
│   ├── hooks             # SWR-based data hooks
│   ├── layouts           # Page layouts
│   ├── lib               # Database, models, auth, axios helper
│   ├── middleware        # API middleware (error handling, admin guard)
│   ├── pages             # Next.js pages + API routes
│   ├── services          # Razorpay client helper
│   ├── styles            # Tailwind global styles
│   ├── types             # Shared TypeScript types
│   └── utils             # Query builders and helpers
├── .env.example          # Required environment variables
├── package.json
└── README.md
```

## Getting started

1. **Install dependencies**
   ```bash
   npm install
   ```
2. **Configure environment**
   - Copy `.env.example` to `.env.local`
   - Update MongoDB URI/DB, JWT secret, and Razorpay credentials
3. **Seed sample data (optional)**
   ```bash
   npm run dev
   # In another terminal
   curl -X POST http://localhost:3000/api/seed
   ```
4. **Run locally**
   ```bash
   npm run dev
   ```
5. **Build for production**
   ```bash
   npm run build
   npm start
   ```

## Deployment

- Deploy with Vercel using the provided CLI command.
- Ensure the following environment variables are configured on Vercel:
  - `MONGODB_URI`
  - `MONGODB_DB`
  - `JWT_SECRET`
  - `RAZORPAY_KEY_ID`
  - `RAZORPAY_KEY_SECRET`

## Admin Access

- Register an account, then update the user role to `admin` via the database or API (`/api/admin/users`).
- Admin console available at `/admin`.

## Testing Payment Flow

- Use Razorpay test credentials and checkout script.
- After a successful test payment, orders are marked as `paid` and cart is cleared.

## Tooling

- Linting via `next lint`
- Styling via Tailwind CSS (`tailwind.config.ts`)
- Axios instance with credentials enabled (`src/lib/axios.ts`)

Crafted with Angantic CLI best practices for a ready-to-deploy e-commerce foundation.
