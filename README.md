# YourFit

### Measure Once. Update Anytime. Find Your Fit Everywhere.

**YourFit is a personal clothing fit platform designed to help people make more informed clothing-size decisions across brands and shopping platforms.**

Finding the right size shouldn't mean guessing between S, M, L, or XL every time you shop.

YourFit aims to make clothing fit more personal by connecting individual body measurements, fit preferences, and garment sizing information in one place.

[View Repository](https://github.com/saksham-web-dev/YourFit)

---

## The Problem

Clothing sizes are inconsistent.

A Medium in one brand can fit differently from a Medium in another. Shopping across multiple platforms often means repeating the same trial-and-error process.

YourFit is being built to solve this problem through a measurement-first approach to clothing recommendations.

## The Vision

One personal fit profile. Multiple brands. Better-informed shopping decisions.

YourFit aims to help users:

- Create a reusable personal measurement profile.
- Set their preferred clothing fit.
- Understand differences between body measurements and garment measurements.
- Discover clothing across supported brands and platforms.
- Receive transparent fit recommendations with confidence indicators.

## Features

### Current Project Foundation

- **Authentication:** User registration and login with Supabase.
- **Personal Dashboard:** A central place for the user's fit profile.
- **Measurement Profile:** A dedicated space to manage body measurements.
- **Fit Preferences:** A foundation for personalizing clothing recommendations.
- **Product Discovery:** Product and category browsing interfaces.
- **Saved Items:** A dedicated space for saved products.
- **Responsive UI:** Built with a modern Next.js application structure.

### Planned Capabilities

- Rule-based clothing fit recommendation engine.
- Brand-specific size and garment measurement comparisons.
- Fit confidence scores and missing-data warnings.
- Support for T-shirts, shirts, jeans, and trousers.
- Discovery across authorized brand and shopping-platform integrations.
- Optional photo-assisted measurement estimation in a later phase.

*YourFit is an actively developed project. Planned capabilities and integrations should not be considered production-ready features.*

## How It Works

```mermaid
flowchart TD
    A["Create YourFit Account"] --> B["Add Body Measurements"]
    B --> C["Set Fit Preferences"]
    C --> D["Explore Clothing"]
    D --> E["Compare Garment Measurements"]
    E --> F["Fit Recommendation"]
    F --> G["Make an Informed Choice"]
```

The long-term goal is to make the recommendation process transparent rather than simply suggesting a size without explaining why.

## Technology Stack

| Layer | Technology |
|---|---|
| Framework | Next.js (App Router) |
| Language | TypeScript |
| UI | React + Tailwind CSS |
| Authentication | Supabase Auth |
| Database | Supabase / PostgreSQL |
| Validation | Zod |
| Deployment Target | Vercel |
| Version Control | Git + GitHub |

## Project Structure

```text
YourFit/
│
├── app/
│   ├── (authenticated)/
│   │   ├── dashboard/
│   │   ├── profile/
│   │   │   ├── measurements/
│   │   │   └── preferences/
│   │   └── saved/
│   │
│   ├── (public)/
│   │   ├── auth/
│   │   └── products/
│   │
│   └── api/
│       └── auth/
│
├── src/
│   ├── actions/
│   ├── components/
│   │   ├── landing/
│   │   ├── layout/
│   │   └── ui/
│   ├── context/
│   └── lib/
│       ├── constants/
│       ├── supabase/
│       ├── types/
│       ├── utils/
│       └── validations/
│
├── public/
├── DESIGN.md
├── ARCHITECTURE_PLAN.md
├── package.json
└── README.md
```

## Getting Started

Want to run YourFit locally? Follow these steps.

### Prerequisites

- Node.js 20.9 or later
- npm
- Git
- A Supabase project

### 1. Clone the repository

```bash
git clone https://github.com/saksham-web-dev/YourFit.git
```

### 2. Navigate to the project

```bash
cd YourFit
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the project root.

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
NEXT_PUBLIC_DEMO_MODE=false
```

Replace the placeholders with your own Supabase project credentials.

**Security:** Never commit `.env.local` or expose your Supabase service role key in client-side code.

### 5. Start the development server

```bash
npm run dev -- --webpack
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 6. Production build

```bash
npm run build -- --webpack
```

## Product Principles

YourFit is being developed around a few core principles:

- **Measurement First:** Recommendations should be based on useful measurement data, not generic size labels.
- **Transparency:** Users should understand why a particular size or fit is recommended.
- **Personalization:** Fit preferences matter as much as measurements.
- **Privacy:** Personal body measurements deserve responsible data handling.
- **Scalability:** The architecture should support additional brands, categories, and shopping platforms over time.

## Roadmap

- [x] Initial Next.js project foundation
- [x] Supabase authentication foundation
- [x] Dashboard and profile page structure
- [x] Measurement and preference interfaces
- [x] Product discovery page structure
- [ ] Complete UI implementation aligned with DESIGN.md
- [ ] Finalize measurement management
- [ ] Build and validate the fit recommendation engine
- [ ] Introduce brand-specific garment sizing data
- [ ] Integrate authorized product data sources
- [ ] Add recommendation confidence and explanations
- [ ] Prepare for production deployment

## Privacy & Security

YourFit handles personal measurement information, so privacy is a core design consideration.

The project aims to follow these principles:

- Keep sensitive credentials server-side.
- Use database Row Level Security (RLS) for user-owned data.
- Collect only the information needed for the product experience.
- Avoid storing user photos by default.
- Make recommendations understandable and data-driven.

## Contributing

YourFit is currently under active development.

Suggestions, bug reports, and ideas are welcome. If you would like to contribute:

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Submit a pull request with a clear description.

## Project Status

**Early-stage MVP — Active Development**

YourFit is being built incrementally, with a focus on a reliable foundation before expanding into advanced recommendation capabilities and external integrations.

---

## Built with a Simple Idea

**Your body. Your measurements. Your fit.**

The goal is simple: make finding the right-fitting clothes easier, more consistent, and more personal.

---

**Developed by [Saksham Upadhyay](https://github.com/saksham-web-dev)**

[GitHub Repository](https://github.com/saksham-web-dev/YourFit)