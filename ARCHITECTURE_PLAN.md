# Personal Fit - Architecture & Implementation Plan (Revised)

## Project Overview
A premium fashion-tech platform for universal clothing size recommendations across brands and shopping platforms.

**Core Promise:** "Measure Once. Update Anytime. Find Your Fit Everywhere."

---

## 1. Technology Stack (Exact Versions)

| Layer | Technology | Version |
|-------|------------|---------|
| Framework | Next.js (App Router) | **16.4.5** |
| Language | TypeScript | **5.x** |
| Styling | Tailwind CSS | **4.x** |
| Runtime | React | **19.3.0** |
| Database | Supabase (PostgreSQL) | Latest |
| Auth | Supabase Auth | Latest |
| Validation | Zod | 3.x |
| Forms | React Hook Form | 7.x |
| State | React Context + Server Actions | - |
| Icons | Lucide React | Latest |
| Date Utils | date-fns | Latest |
| Deployment | Vercel | - |

**Note:** Next.js 16.4.5 is a stable release. Use stable APIs only.

---

## 2. Project Structure

```
src/
├── app/
│   ├── (public)/                    # Public routes (no auth)
│   │   ├── layout.tsx
│   │   ├── page.tsx                 # Landing page (HOMEPAGE)
│   │   ├── auth/
│   │   │   ├── login/page.tsx
│   │   │   ├── signup/page.tsx
│   │   │   ├── reset-password/page.tsx
│   │   │   └── callback/page.tsx
│   │   └── products/
│   │       ├── page.tsx             # Product discovery
│   │       ├── [category]/page.tsx  # Category pages
│   │       └── [id]/page.tsx        # Product detail
│   ├── (authenticated)/             # Protected routes
│   │   ├── layout.tsx
│   │   ├── dashboard/page.tsx
│   │   ├── profile/
│   │   │   ├── page.tsx             # Profile overview
│   │   │   ├── measurements/page.tsx
│   │   │   └── preferences/page.tsx
│   │   └── saved/page.tsx
│   ├── api/
│   │   ├── auth/
│   │   │   ├── signup/route.ts
│   │   │   ├── login/route.ts
│   │   │   ├── logout/route.ts
│   │   │   └── reset-password/route.ts
│   │   ├── recommendations/route.ts
│   │   └── products/
│   │       ├── route.ts
│   │       └── [id]/route.ts
│   ├── globals.css
│   └── layout.tsx
├── proxy.ts                         # Next.js 16 proxy function (root level)
├── components/
│   ├── ui/                          # Base design system components
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── select.tsx
│   │   ├── card.tsx
│   │   ├── badge.tsx
│   │   ├── avatar.tsx
│   │   ├── separator.tsx
│   │   ├── tooltip.tsx
│   │   ├── tabs.tsx
│   │   ├── accordion.tsx
│   │   ├── dialog.tsx
│   │   ├── toast.tsx
│   │   └── skeleton.tsx
│   ├── layout/
│   │   ├── header.tsx
│   │   ├── footer.tsx
│   │   ├── navigation.tsx
│   │   └── sidebar.tsx
│   ├── forms/
│   │   ├── measurement-form.tsx
│   │   ├── preference-form.tsx
│   │   └── auth-forms.tsx
│   ├── product/
│   │   ├── product-card.tsx
│   │   ├── product-grid.tsx
│   │   ├── product-filters.tsx
│   │   ├── size-recommendation.tsx
│   │   └── size-chart.tsx
│   ├── dashboard/
│   │   ├── profile-summary.tsx
│   │   ├── measurement-status.tsx
│   │   └── quick-actions.tsx
│   └── landing/
│       ├── hero.tsx
│       ├── how-it-works.tsx
│       ├── benefits.tsx
│       ├── supported-platforms.tsx
│       └── faq.tsx
├── lib/
│   ├── supabase/
│   │   ├── client.ts                # Browser client
│   │   ├── server.ts                # Server client (cookie/session-aware)
│   │   ├── admin.ts                 # Service-role client (server-only)
│   │   └── proxy.ts                 # Auth proxy helper for root proxy.ts
│   ├── utils/
│   │   ├── cn.ts                    # Class name utility
│   │   ├── measurements.ts          # Unit conversion, validation
│   │   ├── recommendations.ts       # Recommendation engine
│   │   ├── formatting.ts            # Price, date formatting (INR primary)
│   │   └── currency.ts              # Currency utilities
│   ├── validations/
│   │   ├── measurements.ts
│   │   ├── preferences.ts
│   │   └── auth.ts
│   ├── constants/
│   │   ├── measurements.ts
│   │   ├── categories.ts
│   │   ├── brands.ts
│   │   └── platforms.ts
│   ├── types/
│   │   ├── index.ts                 # Barrel export for all types
│   │   ├── database.ts
│   │   ├── measurements.ts
│   │   ├── products.ts
│   │   └── recommendations.ts
│   └── hooks/
│       ├── use-auth.ts
│       ├── use-measurements.ts
│       ├── use-preferences.ts
│       └── use-recommendations.ts
├── data/
│   └── mock-products.ts             # Mock product catalog
├── styles/
│   └── design-tokens.css            # CSS custom properties
```

---

## 3. Database Schema (Supabase/PostgreSQL)

### Core Tables

```sql
-- Profiles (extends Supabase auth.users) - PRIVATE, owner-only access
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  currency TEXT DEFAULT 'INR' CHECK (currency IN ('INR', 'USD', 'EUR', 'GBP')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Body profiles (one per user) - PRIVATE, owner-only access
CREATE TABLE body_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  height_cm DECIMAL(5,2),
  weight_kg DECIMAL(5,2),
  chest_cm DECIMAL(5,2),
  waist_cm DECIMAL(5,2),
  hips_cm DECIMAL(5,2),
  shoulder_width_cm DECIMAL(5,2),
  neck_cm DECIMAL(5,2),
  sleeve_length_cm DECIMAL(5,2),
  inseam_cm DECIMAL(5,2),
  unit_preference TEXT DEFAULT 'cm' CHECK (unit_preference IN ('cm', 'in')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id)
);

-- Fit preferences - PRIVATE, owner-only access
CREATE TABLE fit_preferences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  default_fit TEXT DEFAULT 'regular' CHECK (default_fit IN ('slim', 'regular', 'relaxed', 'oversized')),
  category_preferences JSONB DEFAULT '{}', -- e.g., {"t-shirts": "slim", "jeans": "relaxed"}
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id)
);

-- Brands - PUBLIC read
CREATE TABLE brands (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  logo_url TEXT,
  website_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Shopping platforms - PUBLIC read
CREATE TABLE shopping_platforms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  logo_url TEXT,
  base_url TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Clothing categories - PUBLIC read
CREATE TABLE clothing_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  display_name TEXT NOT NULL,
  description TEXT,
  icon_name TEXT,
  -- Category-specific required measurements (body measurements needed)
  required_body_measurements TEXT[] DEFAULT '{}',
  -- Category-specific ease allowance (garment - body) in cm for REGULAR fit
  base_ease_allowance JSONB DEFAULT '{}',
  -- Measurement importance weights (sum = 1.0)
  measurement_weights JSONB DEFAULT '{}',
  -- Fabric stretch typical for category: 'none' | 'low' | 'medium' | 'high'
  typical_fabric_stretch TEXT DEFAULT 'low',
  -- Typical cut: 'fitted' | 'regular' | 'relaxed'
  typical_cut TEXT DEFAULT 'regular',
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Products - PUBLIC read (active only)
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  brand_id UUID NOT NULL REFERENCES brands(id),
  platform_id UUID NOT NULL REFERENCES shopping_platforms(id),
  category_id UUID NOT NULL REFERENCES clothing_categories(id),
  external_id TEXT, -- Platform's product ID
  name TEXT NOT NULL,
  slug TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  product_url TEXT NOT NULL,
  -- Price stored in minor units (paise for INR, cents for USD)
  price_minor_units INTEGER NOT NULL,
  currency TEXT DEFAULT 'INR' CHECK (currency IN ('INR', 'USD', 'EUR', 'GBP')),
  available_sizes TEXT[] DEFAULT '{}',
  is_active BOOLEAN DEFAULT true,
  data_source TEXT DEFAULT 'mock', -- 'mock', 'api', 'feed'
  last_verified_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(platform_id, external_id)
);

-- Size charts (per product) - garment measurements in cm
CREATE TABLE size_charts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  size TEXT NOT NULL,
  measurements JSONB NOT NULL, -- e.g., {"chest": 100, "waist": 90, "length": 70}
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(product_id, size)
);

-- Garment measurements (detailed construction data) - PUBLIC read
CREATE TABLE garment_measurements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  size TEXT NOT NULL,
  measurement_type TEXT NOT NULL, -- 'chest', 'waist', 'shoulder', etc.
  value_cm DECIMAL(6,2) NOT NULL,
  tolerance_cm DECIMAL(4,2) DEFAULT 1.0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Recommendations (cached) - PRIVATE, owner-only access
CREATE TABLE recommendations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  recommended_size TEXT,
  confidence_level TEXT CHECK (confidence_level IN ('high', 'medium', 'low', 'insufficient')),
  explanation TEXT,
  missing_measurements TEXT[],
  deviation_scores JSONB,
  target_garment_measurements JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, product_id)
);

-- Saved products - PRIVATE, owner-only access
CREATE TABLE saved_products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, product_id)
);

-- Fit feedback - PRIVATE, owner-only access
CREATE TABLE fit_feedback (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  purchased_size TEXT NOT NULL,
  fit_rating INTEGER CHECK (fit_rating BETWEEN 1 AND 5),
  fit_notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Affiliate clicks tracking - PRIVATE, owner can read own; inserts restricted to own user_id
-- Anonymous clicks tracked server-side via service role (see server action)
CREATE TABLE affiliate_clicks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  platform_id UUID NOT NULL REFERENCES shopping_platforms(id),
  clicked_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_products_brand ON products(brand_id);
CREATE INDEX idx_products_platform ON products(platform_id);
CREATE INDEX idx_products_active ON products(is_active) WHERE is_active = true;
CREATE INDEX idx_size_charts_product ON size_charts(product_id);
CREATE INDEX idx_recommendations_user ON recommendations(user_id);
CREATE INDEX idx_saved_products_user ON saved_products(user_id);
CREATE INDEX idx_affiliate_clicks_user ON affiliate_clicks(user_id);
```

### Row Level Security (RLS) - STRICT OWNER-ONLY

```sql
-- Enable RLS on ALL tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE body_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE fit_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_products ENABLE ROW LEVEL SECURITY;
ALTER TABLE fit_feedback ENABLE ROW LEVEL SECURITY;
ALTER TABLE affiliate_clicks ENABLE ROW LEVEL SECURITY;
ALTER TABLE recommendations ENABLE ROW LEVEL SECURITY;

-- ============================================================
-- PRIVATE TABLES: Owner-only access (NO public read)
-- ============================================================

-- Profiles: owner can read/update own only
CREATE POLICY "Profiles owner read" ON profiles
  FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Profiles owner update" ON profiles
  FOR UPDATE USING (auth.uid() = id);

-- Body profiles: owner only (all operations)
CREATE POLICY "Body profiles owner all" ON body_profiles
  FOR ALL USING (auth.uid() = user_id);

-- Fit preferences: owner only
CREATE POLICY "Fit preferences owner all" ON fit_preferences
  FOR ALL USING (auth.uid() = user_id);

-- Saved products: owner only
CREATE POLICY "Saved products owner all" ON saved_products
  FOR ALL USING (auth.uid() = user_id);

-- Fit feedback: owner only
CREATE POLICY "Fit feedback owner all" ON fit_feedback
  FOR ALL USING (auth.uid() = user_id);

-- Recommendations: owner only
CREATE POLICY "Recommendations owner all" ON recommendations
  FOR ALL USING (auth.uid() = user_id);

-- Affiliate clicks: owner can read own; authenticated users can only insert own user_id
-- Anonymous clicks handled server-side via service-role key in server action
CREATE POLICY "Affiliate clicks owner read" ON affiliate_clicks
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Affiliate clicks authenticated insert" ON affiliate_clicks
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- ============================================================
-- PUBLIC TABLES: Read-only for all authenticated users
-- ============================================================

ALTER TABLE brands ENABLE ROW LEVEL SECURITY;
ALTER TABLE shopping_platforms ENABLE ROW LEVEL SECURITY;
ALTER TABLE clothing_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE size_charts ENABLE ROW LEVEL SECURITY;
ALTER TABLE garment_measurements ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read brands" ON brands FOR SELECT USING (true);
CREATE POLICY "Public read platforms" ON shopping_platforms FOR SELECT USING (true);
CREATE POLICY "Public read categories" ON clothing_categories FOR SELECT USING (true);
CREATE POLICY "Public read products" ON products FOR SELECT USING (is_active = true);
CREATE POLICY "Public read size_charts" ON size_charts FOR SELECT USING (true);
CREATE POLICY "Public read garment_measurements" ON garment_measurements FOR SELECT USING (true);
```

---

## 3.5 Profile Creation & Security

### Secure Profile Creation Flow

```typescript
// lib/supabase/server.ts - Cookie/session-aware client for user verification
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

export async function createServerSupabaseClient() {
  const cookieStore = await cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() { return cookieStore.getAll(); },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          );
        },
      },
    }
  );
}

// lib/supabase/admin.ts - Service-role client for privileged operations (server-only)
import { createClient } from '@supabase/supabase-js';

export function createAdminSupabaseClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } }
  );
}

// app/actions/profile.ts - Server Action for profile creation
'use server';

import { createServerSupabaseClient } from '@/lib/supabase/server';
import { createAdminSupabaseClient } from '@/lib/supabase/admin';

export async function createProfileAction() {
  // 1. Verify user with cookie/session-aware client (NO service-role key)
  const supabase = await createServerSupabaseClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  
  if (authError || !user) {
    throw new Error('Unauthorized: user not authenticated');
  }

  // 2. Use separate service-role client for profile creation (server-only)
  const admin = createAdminSupabaseClient();
  
  // Upsert profile - idempotent, safe for race conditions
  const { error: profileError } = await admin
    .from('profiles')
    .upsert({
      id: user.id,
      email: user.email!,
      currency: 'INR',
    }, { onConflict: 'id' });
  
  if (profileError) throw profileError;
  
  // Create empty body_profiles and fit_preferences rows
  await Promise.all([
    admin.from('body_profiles').upsert({ user_id: user.id }, { onConflict: 'user_id' }),
    admin.from('fit_preferences').upsert({ user_id: user.id }, { onConflict: 'user_id' }),
  ]);
}
```

### Security Guarantees

| Operation | Protection |
|-----------|------------|
| Profile creation | Server Action; user verified via cookie-aware client (`lib/supabase/server.ts`); profile created via service-role client (`lib/supabase/admin.ts`) |
| Profile updates | RLS policy `auth.uid() = id` |
| Body measurements | RLS policy `auth.uid() = user_id`; Server Action validation |
| Fit preferences | RLS policy `auth.uid() = user_id`; Server Action validation |
| Recommendations | Computed server-side; cached with RLS `auth.uid() = user_id` |
| Affiliate clicks (auth) | RLS `auth.uid() = user_id` on INSERT |
| Affiliate clicks (anon) | Server Action with service-role; no client INSERT |
| Service-role key | **Never exposed to browser**; only in `lib/supabase/admin.ts` (server-only) |

### Database Trigger (Alternative)

```sql
-- Optional: Auto-create profile on signup via database trigger
-- Runs with SECURITY DEFINER (service-role equivalent)
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, currency)
  VALUES (NEW.id, NEW.email, 'INR')
  ON CONFLICT (id) DO NOTHING;
  
  INSERT INTO public.body_profiles (user_id)
  VALUES (NEW.id)
  ON CONFLICT (user_id) DO NOTHING;
  
  INSERT INTO public.fit_preferences (user_id)
  VALUES (NEW.id)
  ON CONFLICT (user_id) DO NOTHING;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
```

**Recommendation:** Use Server Action approach for explicit control and auditability. Trigger is a fallback.

---

## 4. Design System (Premium Fashion-Tech)

### Color Palette

```css
:root {
  /* Primary - Deep charcoal with subtle warmth */
  --color-primary-50: #f5f4f3;
  --color-primary-100: #e8e6e4;
  --color-primary-200: #d1cdc9;
  --color-primary-300: #b0a9a3;
  --color-primary-400: #8d847c;
  --color-primary-500: #6e645c;
  --color-primary-600: #5a514a;
  --color-primary-700: #4a423c;
  --color-primary-800: #3f3732;
  --color-primary-900: #362f2b;
  --color-primary-950: #1d1815;

  /* Accent - Warm terracotta */
  --color-accent-50: #fef7f5;
  --color-accent-100: #fdedea;
  --color-accent-200: #fad9d2;
  --color-accent-300: #f7bca7;
  --color-accent-400: #f29375;
  --color-accent-500: #ec6d43;
  --color-accent-600: #de5228;
  --color-accent-700: #bb3e1e;
  --color-accent-800: #96331d;
  --color-accent-900: #7a2d1c;

  /* Neutral - Pure grays */
  --color-neutral-50: #fafafa;
  --color-neutral-100: #f5f5f5;
  --color-neutral-200: #e5e5e5;
  --color-neutral-300: #d4d4d4;
  --color-neutral-400: #a3a3a3;
  --color-neutral-500: #737373;
  --color-neutral-600: #525252;
  --color-neutral-700: #404040;
  --color-neutral-800: #262626;
  --color-neutral-900: #171717;
  --color-neutral-950: #0a0a0a;

  /* Semantic */
  --color-success: #166534;
  --color-success-light: #dcfce7;
  --color-warning: #854d0e;
  --color-warning-light: #fef9c3;
  --color-error: #991b1b;
  --color-error-light: #fee2e2;
  --color-info: #1e40af;
  --color-info-light: #dbeafe;

  /* Typography */
  --font-display: 'Playfair Display', serif;
  --font-sans: 'Inter', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', monospace;

  /* Spacing scale */
  --space-1: 0.25rem;   /* 4px */
  --space-2: 0.5rem;    /* 8px */
  --space-3: 0.75rem;   /* 12px */
  --space-4: 1rem;      /* 16px */
  --space-5: 1.25rem;   /* 20px */
  --space-6: 1.5rem;    /* 24px */
  --space-8: 2rem;      /* 32px */
  --space-10: 2.5rem;   /* 40px */
  --space-12: 3rem;     /* 48px */
  --space-16: 4rem;     /* 64px */
  --space-20: 5rem;     /* 80px */
  --space-24: 6rem;     /* 96px */

  /* Border radius */
  --radius-sm: 0.25rem;
  --radius-md: 0.375rem;
  --radius-lg: 0.5rem;
  --radius-xl: 0.75rem;
  --radius-2xl: 1rem;
  --radius-full: 9999px;

  /* Shadows */
  --shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  --shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
  --shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
  --shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);

  /* Transitions */
  --transition-fast: 150ms ease;
  --transition-normal: 250ms ease;
  --transition-slow: 350ms ease;
}
```

### Typography Scale

| Element | Font | Size | Weight | Line Height |
|---------|------|------|--------|-------------|
| Display XL | Display | 4.5rem / 72px | 400 | 1.1 |
| Display LG | Display | 3.75rem / 60px | 400 | 1.1 |
| Display MD | Display | 3rem / 48px | 400 | 1.2 |
| Display SM | Display | 2.25rem / 36px | 400 | 1.3 |
| Heading XL | Sans | 2rem / 32px | 600 | 1.3 |
| Heading LG | Sans | 1.5rem / 24px | 600 | 1.4 |
| Heading MD | Sans | 1.25rem / 20px | 600 | 1.4 |
| Heading SM | Sans | 1.125rem / 18px | 600 | 1.5 |
| Body LG | Sans | 1.125rem / 18px | 400 | 1.6 |
| Body MD | Sans | 1rem / 16px | 400 | 1.6 |
| Body SM | Sans | 0.875rem / 14px | 400 | 1.5 |
| Caption | Sans | 0.75rem / 12px | 500 | 1.4 |
| Button | Sans | 0.875rem / 14px | 500 | 1.5 |

### Breakpoints

```css
--breakpoint-sm: 640px;
--breakpoint-md: 768px;
--breakpoint-lg: 1024px;
--breakpoint-xl: 1280px;
--breakpoint-2xl: 1536px;
```

---

## 5. Currency & Pricing (India-First)

### Price Storage
- **All prices stored as minor units** (paise for INR, cents for USD)
- `price_minor_units: INTEGER` - never use floating point
- `currency: TEXT` - ISO 4217 code, default 'INR'

### Supported Currencies (MVP)
| Currency | Code | Minor Unit | Symbol | Locale |
|----------|------|------------|--------|--------|
| Indian Rupee | INR | Paise (1/100) | ₹ | en-IN |
| US Dollar | USD | Cent (1/100) | $ | en-US |
| Euro | EUR | Cent (1/100) | € | de-DE |
| British Pound | GBP | Penny (1/100) | £ | en-GB |

### Formatting Rules
```typescript
// lib/utils/formatting.ts

export function formatPrice(minorUnits: number, currency: string = 'INR'): string {
  const majorUnits = minorUnits / 100;
  
  return new Intl.NumberFormat(
    currency === 'INR' ? 'en-IN' : 'en-US',
    {
      style: 'currency',
      currency,
      minimumFractionDigits: currency === 'INR' ? 0 : 2,
      maximumFractionDigits: currency === 'INR' ? 0 : 2,
    }
  ).format(majorUnits);
}

// Examples:
// formatPrice(299900, 'INR') → "₹2,999"
// formatPrice(2999, 'USD') → "$29.99"
```

### Mock Product Pricing
- All mock products use INR pricing
- Realistic Indian market prices (e.g., T-shirt: ₹799-₹2,499, Jeans: ₹1,499-₹4,999)

---

## 6. Recommendation Engine (Sophisticated Rule-Based)

### Core Principle: Body ≠ Garment

```
┌─────────────────────┐     ┌─────────────────────┐
│   BODY MEASUREMENTS │     │  GARMENT MEASUREMENTS│
│   (User's body)     │     │  (Finished garment)  │
│                     │     │                     │
│   Chest: 92 cm      │     │   Chest: 100 cm     │
│   Waist: 80 cm      │     │   Waist: 88 cm      │
│   Shoulder: 42 cm   │     │   Shoulder: 44 cm   │
└─────────────────────┘     └─────────────────────┘
           │                          │
           │    EASE ALLOWANCE        │
           │   (garment - body)       │
           ▼                          ▼
    ┌─────────────────────────────────────────┐
    │     TARGET GARMENT MEASUREMENTS         │
    │     body + base_ease + preference_mod   │
    └─────────────────────────────────────────┘
```

### Category Configuration (Data-Driven)

```typescript
// lib/constants/categories.ts

export interface CategoryConfig {
  slug: string;
  displayName: string;
  // Body measurements REQUIRED for this category
  requiredBodyMeasurements: string[];
  // Body measurements OPTIONAL but helpful
  optionalBodyMeasurements: string[];
  // Base ease allowance for REGULAR fit (garment - body in cm)
  baseEaseAllowance: Record<string, { min: number; max: number }>;
  // Measurement importance weights (sum = 1.0)
  measurementWeights: Record<string, number>;
  // Typical fabric stretch for category
  typicalFabricStretch: 'none' | 'low' | 'medium' | 'high';
  // Typical garment cut
  typicalCut: 'fitted' | 'regular' | 'relaxed';
  // Garment measurements available in size charts
  garmentMeasurementKeys: string[];
  // Maps body measurement keys to garment size-chart keys
  // e.g., body 'shoulderWidth' → garment 'shoulder'
  bodyToGarmentKeyMap: Record<string, string>;
}

export const CATEGORY_CONFIGS: Record<string, CategoryConfig> = {
  't-shirts': {
    slug: 't-shirts',
    displayName: 'T-Shirts',
    requiredBodyMeasurements: ['chest'],
    optionalBodyMeasurements: ['shoulderWidth'],
    baseEaseAllowance: {
      chest: { min: 4, max: 6 },
      shoulderWidth: { min: 1, max: 3 },
    },
    measurementWeights: {
      chest: 0.8,
      shoulderWidth: 0.2,
    },
    typicalFabricStretch: 'medium', // cotton jersey
    typicalCut: 'regular',
    garmentMeasurementKeys: ['chest', 'shoulder', 'length', 'sleeve'],
    bodyToGarmentKeyMap: {
      chest: 'chest',
      shoulderWidth: 'shoulder',
    },
  },
  'shirts': {
    slug: 'shirts',
    displayName: 'Shirts',
    requiredBodyMeasurements: ['chest', 'neck'],
    optionalBodyMeasurements: ['shoulderWidth', 'sleeveLength'],
    baseEaseAllowance: {
      chest: { min: 6, max: 10 },
      neck: { min: 1, max: 2 },
      shoulderWidth: { min: 2, max: 4 },
      sleeveLength: { min: 1, max: 3 },
    },
    measurementWeights: {
      chest: 0.45,
      neck: 0.25,
      shoulderWidth: 0.15,
      sleeveLength: 0.15,
    },
    typicalFabricStretch: 'low', // woven cotton
    typicalCut: 'regular',
    garmentMeasurementKeys: ['chest', 'neck', 'shoulder', 'sleeve', 'length'],
    bodyToGarmentKeyMap: {
      chest: 'chest',
      neck: 'neck',
      shoulderWidth: 'shoulder',
      sleeveLength: 'sleeve',
    },
  },
  'jeans': {
    slug: 'jeans',
    displayName: 'Jeans',
    requiredBodyMeasurements: ['waist', 'hips'],
    optionalBodyMeasurements: ['inseam'],
    baseEaseAllowance: {
      waist: { min: 2, max: 4 },
      hips: { min: 2, max: 4 },
      inseam: { min: 0, max: 1 }, // exact match preferred
    },
    measurementWeights: {
      waist: 0.55,
      hips: 0.35,
      inseam: 0.1,
    },
    typicalFabricStretch: 'low', // denim (unless stretch)
    typicalCut: 'regular',
    garmentMeasurementKeys: ['waist', 'hips', 'inseam', 'thigh', 'rise'],
    bodyToGarmentKeyMap: {
      waist: 'waist',
      hips: 'hips',
      inseam: 'inseam',
    },
  },
  'trousers': {
    slug: 'trousers',
    displayName: 'Trousers',
    requiredBodyMeasurements: ['waist', 'hips'],
    optionalBodyMeasurements: ['inseam'],
    baseEaseAllowance: {
      waist: { min: 2, max: 4 },
      hips: { min: 3, max: 5 },
      inseam: { min: 0, max: 1 },
    },
    measurementWeights: {
      waist: 0.5,
      hips: 0.4,
      inseam: 0.1,
    },
    typicalFabricStretch: 'low',
    typicalCut: 'regular',
    garmentMeasurementKeys: ['waist', 'hips', 'inseam', 'thigh', 'rise'],
    bodyToGarmentKeyMap: {
      waist: 'waist',
      hips: 'hips',
      inseam: 'inseam',
    },
  },
  'jackets': {
    slug: 'jackets',
    displayName: 'Jackets',
    requiredBodyMeasurements: ['chest', 'shoulderWidth'],
    optionalBodyMeasurements: ['sleeveLength'],
    baseEaseAllowance: {
      chest: { min: 8, max: 14 }, // layering allowance
      shoulderWidth: { min: 2, max: 5 },
      sleeveLength: { min: 2, max: 4 },
    },
    measurementWeights: {
      chest: 0.45,
      shoulderWidth: 0.35,
      sleeveLength: 0.2,
    },
    typicalFabricStretch: 'none',
    typicalCut: 'regular',
    garmentMeasurementKeys: ['chest', 'shoulder', 'sleeve', 'length'],
    bodyToGarmentKeyMap: {
      chest: 'chest',
      shoulderWidth: 'shoulder',
      sleeveLength: 'sleeve',
    },
  },
  'dresses': {
    slug: 'dresses',
    displayName: 'Dresses',
    requiredBodyMeasurements: ['chest', 'waist', 'hips'],
    optionalBodyMeasurements: ['shoulderWidth'],
    baseEaseAllowance: {
      chest: { min: 4, max: 8 },
      waist: { min: 2, max: 6 },
      hips: { min: 3, max: 6 },
    },
    measurementWeights: {
      chest: 0.4,
      waist: 0.35,
      hips: 0.25,
    },
    typicalFabricStretch: 'low',
    typicalCut: 'regular',
    garmentMeasurementKeys: ['bust', 'waist', 'hips', 'shoulder', 'length'],
    bodyToGarmentKeyMap: {
      chest: 'bust',
      waist: 'waist',
      hips: 'hips',
      shoulderWidth: 'shoulder',
    },
  },
};
```

### Fit Preference Modifiers (Category- & Measurement-Specific)

```typescript
// lib/constants/measurements.ts

// Per-category, per-measurement ease adjustments for fit preferences
// Values are cm added to base ease allowance
export const FIT_PREFERENCE_EASE_ADJUSTMENTS: Record<string, Record<FitPreference, Record<string, number>>> = {
  't-shirts': {
    slim: { chest: -2, shoulderWidth: -1 },
    regular: { chest: 0, shoulderWidth: 0 },
    relaxed: { chest: 2, shoulderWidth: 1 },
    oversized: { chest: 6, shoulderWidth: 3 },
  },
  'shirts': {
    slim: { chest: -2, neck: -1, shoulderWidth: -1, sleeveLength: -1 },
    regular: { chest: 0, neck: 0, shoulderWidth: 0, sleeveLength: 0 },
    relaxed: { chest: 3, neck: 1, shoulderWidth: 1, sleeveLength: 1 },
    oversized: { chest: 8, neck: 2, shoulderWidth: 3, sleeveLength: 2 },
  },
  'jeans': {
    slim: { waist: -2, hips: -1, inseam: 0 },
    regular: { waist: 0, hips: 0, inseam: 0 },
    relaxed: { waist: 2, hips: 2, inseam: 0 },
    oversized: { waist: 5, hips: 4, inseam: 0 }, // inseam unchanged for oversized
  },
  'trousers': {
    slim: { waist: -2, hips: -1, inseam: 0 },
    regular: { waist: 0, hips: 0, inseam: 0 },
    relaxed: { waist: 2, hips: 2, inseam: 0 },
    oversized: { waist: 5, hips: 4, inseam: 0 },
  },
  'jackets': {
    slim: { chest: -3, shoulderWidth: -2, sleeveLength: -1 },
    regular: { chest: 0, shoulderWidth: 0, sleeveLength: 0 },
    relaxed: { chest: 3, shoulderWidth: 2, sleeveLength: 1 },
    oversized: { chest: 8, shoulderWidth: 4, sleeveLength: 2 },
  },
  'dresses': {
    slim: { chest: -2, waist: -2, hips: -1, shoulderWidth: -1 },
    regular: { chest: 0, waist: 0, hips: 0, shoulderWidth: 0 },
    relaxed: { chest: 3, waist: 2, hips: 2, shoulderWidth: 1 },
    oversized: { chest: 8, waist: 6, hips: 4, shoulderWidth: 2 },
  },
};

export const FABRIC_STRETCH_COMPENSATION: Record<string, number> = {
  none: 0,      // no compensation
  low: 0.5,     // 0.5cm stretch allowance
  medium: 1.5,  // 1.5cm stretch allowance
  high: 3,      // 3cm stretch allowance
};

export const CUT_TYPE_COMPENSATION: Record<string, number> = {
  fitted: -1,   // tighter cut
  regular: 0,   // standard
  relaxed: 2,   // looser cut
};
```

**Key changes:**
- No universal flat modifier — each category defines per-measurement adjustments
- Oversized chest ease does not affect inseam, neck, or unrelated measurements
- Adjustments are added to base ease allowance per measurement

### Recommendation Algorithm

```typescript
// lib/utils/recommendations.ts

import { BodyMeasurements, FitPreference, ProductSizeChart, CategoryConfig, CATEGORY_CONFIGS } from '@/lib/types';
import { FIT_PREFERENCE_EASE_ADJUSTMENTS, FABRIC_STRETCH_COMPENSATION, CUT_TYPE_COMPENSATION } from '@/lib/constants/measurements';

export interface RecommendationInput {
  userMeasurements: BodyMeasurements;        // Body measurements (any unit)
  fitPreference: FitPreference;              // User's fit preference
  categorySlug: string;                      // e.g., 't-shirts'
  sizeChart: ProductSizeChart[];             // Garment measurements per size (cm)
  productFabricStretch?: 'none' | 'low' | 'medium' | 'high';
  productCutType?: 'fitted' | 'regular' | 'relaxed';
}

export interface SizeDeviation {
  size: string;
  totalWeightedDeviation: number;
  measurementDeviations: Record<string, {
    target: number;      // Target garment measurement (cm)
    actual: number;      // Garment measurement from size chart (cm)
    deviation: number;   // Absolute difference (cm)
    weight: number;      // Importance weight
    weightedDeviation: number;
  }>;
  missingCriticalMeasurements: string[];
  missingOptionalMeasurements: string[];
}

export interface RecommendationResult {
  recommendedSize: string | null;
  confidence: 'high' | 'medium' | 'low' | 'insufficient';
  explanation: string;
  missingMeasurements: string[];
  sizeDeviations: SizeDeviation[];
  targetGarmentMeasurements: Record<string, number>;
  dataQualityScore: number; // 0-1
}

/** Normalize length measurements to centimetres before computation.
 * Weight (kg) is kept as-is — only length fields are converted from inches.
 */
const LENGTH_KEYS: (keyof BodyMeasurements)[] = [
  'height', 'chest', 'waist', 'hips', 'shoulderWidth', 'neck', 'sleeveLength', 'inseam'
];

function normalizeToCm(measurements: BodyMeasurements): Record<string, number> {
  const result: Record<string, number> = {};
  const toCm = measurements.unit === 'in' ? 2.54 : 1;
  
  for (const [key, value] of Object.entries(measurements)) {
    if (key === 'unit' || value === undefined) continue;
    // Only convert length measurements; weight stays in kg
    result[key] = LENGTH_KEYS.includes(key as keyof BodyMeasurements) ? value * toCm : value;
  }
  return result;
}

function calculateRecommendation(input: RecommendationInput): RecommendationResult {
  const category = CATEGORY_CONFIGS[input.categorySlug];
  if (!category) {
    return insufficientResult('Unknown category');
  }

  // 1. Normalize user measurements to cm
  const userMeasurementsCm = normalizeToCm(input.userMeasurements);

  // 2. Validate user has REQUIRED body measurements
  const missingCritical = category.requiredBodyMeasurements.filter(
    m => userMeasurementsCm[m] === undefined
  );
  
  if (missingCritical.length > 0) {
    return {
      recommendedSize: null,
      confidence: 'insufficient',
      explanation: `Missing required body measurements: ${missingCritical.join(', ')}. Please add these to your profile for accurate recommendations.`,
      missingMeasurements: missingCritical,
      sizeDeviations: [],
      targetGarmentMeasurements: {},
      dataQualityScore: 0,
    };
  }

  // 3. Calculate TARGET garment measurements for each required/optional body measurement
  const targetGarmentMeasurements: Record<string, number> = {};
  const fitAdjustments = FIT_PREFERENCE_EASE_ADJUSTMENTS[input.categorySlug]?.[input.fitPreference] || {};
  
  for (const bodyKey of [...category.requiredBodyMeasurements, ...category.optionalBodyMeasurements]) {
    const bodyValue = userMeasurementsCm[bodyKey];
    if (bodyValue === undefined) continue;
    
    const easeRange = category.baseEaseAllowance[bodyKey];
    if (!easeRange) continue;
    
    // Base ease (midpoint of range for regular fit)
    const baseEase = (easeRange.min + easeRange.max) / 2;
    // Category- & measurement-specific fit preference adjustment
    const fitAdjustment = fitAdjustments[bodyKey] || 0;
    // Fabric stretch compensation (reduces needed ease)
    const fabricCompensation = FABRIC_STRETCH_COMPENSATION[input.productFabricStretch || category.typicalFabricStretch] || 0;
    // Cut type compensation
    const cutCompensation = CUT_TYPE_COMPENSATION[input.productCutType || category.typicalCut] || 0;
    
    const totalEase = baseEase + fitAdjustment - fabricCompensation + cutCompensation;
    targetGarmentMeasurements[bodyKey] = bodyValue + totalEase;
  }

  // 4. Evaluate each available size
  const sizeDeviations: SizeDeviation[] = input.sizeChart.map(sizeEntry => {
    const measurementDeviations: SizeDeviation['measurementDeviations'] = {};
    let totalWeightedDeviation = 0;
    const missingCritical: string[] = [];
    const missingOptional: string[] = [];
    
    // Only iterate over measurements that have weights (configured comparisons)
    for (const [bodyKey, weight] of Object.entries(category.measurementWeights)) {
      const target = targetGarmentMeasurements[bodyKey];
      // Map body measurement key to garment size-chart key
      const garmentKey = category.bodyToGarmentKeyMap[bodyKey] || bodyKey;
      const garmentValue = sizeEntry.measurements[garmentKey];
      
      if (target === undefined) {
        // User doesn't have this body measurement
        if (category.requiredBodyMeasurements.includes(bodyKey)) {
          missingCritical.push(bodyKey);
        } else {
          missingOptional.push(bodyKey);
        }
        continue;
      }
      
      if (garmentValue === undefined) {
        // Size chart missing this garment measurement
        if (category.requiredBodyMeasurements.includes(bodyKey)) {
          missingCritical.push(bodyKey);
        } else {
          missingOptional.push(bodyKey);
        }
        continue;
      }
      
      const deviation = Math.abs(garmentValue - target);
      const weightedDeviation = deviation * weight;
      
      measurementDeviations[bodyKey] = {
        target,
        actual: garmentValue,
        deviation,
        weight,
        weightedDeviation,
      };
      
      totalWeightedDeviation += weightedDeviation;
    }
    
    return {
      size: sizeEntry.size,
      totalWeightedDeviation,
      measurementDeviations,
      missingCriticalMeasurements: missingCritical,
      missingOptionalMeasurements: missingOptional,
    };
  });

  // 5. Filter out sizes missing critical measurements
  const viableSizes = sizeDeviations.filter(s => s.missingCriticalMeasurements.length === 0);
  
  if (viableSizes.length === 0) {
    return {
      recommendedSize: null,
      confidence: 'insufficient',
      explanation: 'No available sizes have complete critical measurement data in the size chart.',
      missingMeasurements: [...new Set(sizeDeviations.flatMap(s => s.missingCriticalMeasurements))],
      sizeDeviations,
      targetGarmentMeasurements,
      dataQualityScore: calculateDataQualityScore(sizeDeviations, category),
    };
  }

  // 6. Select size with minimum weighted deviation
  const bestSize = viableSizes.reduce((best, current) => 
    current.totalWeightedDeviation < best.totalWeightedDeviation ? current : best
  );

  // 7. Calculate confidence
  const confidence = calculateConfidence(bestSize, viableSizes, category, input);
  
  // 8. Generate explanation
  const explanation = generateExplanation(bestSize, category, input.fitPreference, confidence);

  return {
    recommendedSize: bestSize.size,
    confidence,
    explanation,
    missingMeasurements: [...bestSize.missingOptionalMeasurements],
    sizeDeviations,
    targetGarmentMeasurements,
    dataQualityScore: calculateDataQualityScore(sizeDeviations, category),
  };
}

function calculateConfidence(
  bestSize: SizeDeviation,
  viableSizes: SizeDeviation[],
  category: CategoryConfig,
  input: RecommendationInput
): 'high' | 'medium' | 'low' | 'insufficient' {
  // Factor 1: Data completeness
  const userHasAllRequired = category.requiredBodyMeasurements.every(
    m => normalizeToCm(input.userMeasurements)[m] !== undefined
  );
  const sizeChartComplete = category.requiredBodyMeasurements.every(
    m => bestSize.measurementDeviations[m] !== undefined
  );
  const userHasOptional = category.optionalBodyMeasurements.filter(
    m => normalizeToCm(input.userMeasurements)[m] !== undefined
  ).length / Math.max(1, category.optionalBodyMeasurements.length);
  
  // Factor 2: Deviation magnitude (cm)
  const deviationEntries = Object.values(bestSize.measurementDeviations);
  const avgDeviation = deviationEntries.length > 0
    ? deviationEntries.reduce((sum, d) => sum + d.deviation, 0) / deviationEntries.length
    : Infinity;
  
  // Factor 3: Separation from second-best size
  // If only one viable size, separation = 0 (no comparison possible)
  const sortedSizes = [...viableSizes].sort((a, b) => a.totalWeightedDeviation - b.totalWeightedDeviation);
  const separation = sortedSizes.length > 1 
    ? sortedSizes[1].totalWeightedDeviation - sortedSizes[0].totalWeightedDeviation
    : 0;
  
  // Factor 4: Fabric stretch reliability
  const stretchReliability = input.productFabricStretch === 'high' ? 0.8 : 
                             input.productFabricStretch === 'medium' ? 0.9 : 1.0;
  
  // Scoring
  let score = 0;
  
  if (!userHasAllRequired || !sizeChartComplete) return 'insufficient';
  
  score += userHasOptional * 0.2;                    // Up to 0.2 for optional measurements
  score += Math.max(0, 1 - avgDeviation / 5) * 0.3;  // Up to 0.3 for low deviation
  score += Math.min(1, separation / 3) * 0.3;        // Up to 0.3 for clear winner (0 if only 1 size)
  score += stretchReliability * 0.2;                 // Up to 0.2 for fabric reliability
  
  if (score >= 0.75) return 'high';
  if (score >= 0.55) return 'medium';
  if (score >= 0.35) return 'low';
  return 'insufficient';
}

function calculateDataQualityScore(
  sizeDeviations: SizeDeviation[],
  category: CategoryConfig
): number {
  // Only count mapped garment keys that have corresponding body measurements configured
  const mappedGarmentKeys = Object.values(category.bodyToGarmentKeyMap);
  let totalAvailable = 0;
  let totalPossible = 0;
  
  for (const size of sizeDeviations) {
    for (const garmentKey of mappedGarmentKeys) {
      totalPossible++;
      const bodyKey = Object.keys(category.bodyToGarmentKeyMap).find(
        k => category.bodyToGarmentKeyMap[k] === garmentKey
      );
      const hasData = bodyKey && size.measurementDeviations[bodyKey] !== undefined;
      if (hasData) totalAvailable++;
    }
  }
  
  return totalPossible > 0 ? totalAvailable / totalPossible : 0;
}

function generateExplanation(
  bestSize: SizeDeviation,
  category: CategoryConfig,
  fitPreference: FitPreference,
  confidence: string
): string {
  const fitLabels = { slim: 'slim', regular: 'regular', relaxed: 'relaxed', oversized: 'oversized' };
  const confidenceLabels = {
    high: 'high confidence',
    medium: 'moderate confidence',
    low: 'low confidence',
    insufficient: 'insufficient data'
  };
  
  const deviations = Object.entries(bestSize.measurementDeviations)
    .filter(([, d]) => d.deviation > 0.5)
    .map(([key, d]) => `${key} ${d.actual.toFixed(1)}cm vs target ${d.target.toFixed(1)}cm (${d.deviation.toFixed(1)}cm off)`);
  
  let explanation = `Recommended ${fitLabels[fitPreference]} fit: Size ${bestSize.size} (${confidenceLabels[confidence as keyof typeof confidenceLabels]}). `;
  
  if (deviations.length > 0) {
    explanation += `Notable differences: ${deviations.slice(0, 2).join('; ')}. `;
  }
  
  if (bestSize.missingOptionalMeasurements.length > 0) {
    explanation += `Optional measurements not provided: ${bestSize.missingOptionalMeasurements.join(', ')}. `;
  }
  
  explanation += 'This recommendation is based on garment measurements from the brand\'s size chart, adjusted for your fit preference and typical fabric behavior.';
  
  return explanation;
}

function insufficientResult(explanation: string): RecommendationResult {
  return {
    recommendedSize: null,
    confidence: 'insufficient',
    explanation,
    missingMeasurements: [],
    sizeDeviations: [],
    targetGarmentMeasurements: {},
    dataQualityScore: 0,
  };
}
```

### Types

```typescript
// lib/types/measurements.ts

export type MeasurementUnit = 'cm' | 'in';

export interface BodyMeasurements {
  height?: number;
  weight?: number;
  chest?: number;
  waist?: number;
  hips?: number;
  shoulderWidth?: number;
  neck?: number;
  sleeveLength?: number;
  inseam?: number;
  unit: MeasurementUnit;
}

export type FitPreference = 'slim' | 'regular' | 'relaxed' | 'oversized';

export interface ProductSizeChart {
  size: string;
  measurements: Record<string, number>; // Garment measurements in cm
}

export interface CategoryConfig {
  slug: string;
  displayName: string;
  requiredBodyMeasurements: string[];
  optionalBodyMeasurements: string[];
  baseEaseAllowance: Record<string, { min: number; max: number }>;
  measurementWeights: Record<string, number>;
  typicalFabricStretch: 'none' | 'low' | 'medium' | 'high';
  typicalCut: 'fitted' | 'regular' | 'relaxed';
  garmentMeasurementKeys: string[];
  bodyToGarmentKeyMap: Record<string, string>;
}

// lib/types/products.ts

export interface Product {
  id: string;
  brandId: string;
  platformId: string;
  categoryId: string;
  name: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;
  productUrl: string;
  priceMinorUnits: number;
  currency: string;
  availableSizes: string[];
  isActive: boolean;
  dataSource: 'mock' | 'api' | 'feed';
  lastVerifiedAt: string | null;
  createdAt: string;
  updatedAt: string;
  // Relations
  brand?: Brand;
  platform?: ShoppingPlatform;
  category?: ClothingCategory;
  sizeCharts?: ProductSizeChart[];
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  logoUrl: string | null;
  websiteUrl: string | null;
}

export interface ShoppingPlatform {
  id: string;
  name: string;
  slug: string;
  logoUrl: string | null;
  baseUrl: string;
  isActive: boolean;
}

export interface ClothingCategory {
  id: string;
  name: string;
  slug: string;
  displayName: string;
  description: string | null;
  iconName: string | null;
  requiredBodyMeasurements: string[];
  optionalBodyMeasurements: string[];
  baseEaseAllowance: Record<string, { min: number; max: number }>;
  measurementWeights: Record<string, number>;
  typicalFabricStretch: string;
  typicalCut: string;
  garmentMeasurementKeys: string[];
  bodyToGarmentKeyMap: Record<string, string>;
  sortOrder: number;
}

// lib/types/recommendations.ts

export type ConfidenceLevel = 'high' | 'medium' | 'low' | 'insufficient';

export interface SizeDeviation {
  size: string;
  totalWeightedDeviation: number;
  measurementDeviations: Record<string, {
    target: number;
    actual: number;
    deviation: number;
    weight: number;
    weightedDeviation: number;
  }>;
  missingCriticalMeasurements: string[];
  missingOptionalMeasurements: string[];
}

export interface RecommendationResult {
  recommendedSize: string | null;
  confidence: ConfidenceLevel;
  explanation: string;
  missingMeasurements: string[];
  sizeDeviations: SizeDeviation[];
  targetGarmentMeasurements: Record<string, number>;
  dataQualityScore: number;
}

export interface RecommendationInput {
  userMeasurements: BodyMeasurements;
  fitPreference: FitPreference;
  categorySlug: string;
  sizeChart: ProductSizeChart[];
  productFabricStretch?: 'none' | 'low' | 'medium' | 'high';
  productCutType?: 'fitted' | 'regular' | 'relaxed';
}
```

---

## 7. Phase Implementation Plan (Revised)

### Phase 1: Project Setup & Design System (Week 1)
- [ ] Install dependencies: `@supabase/supabase-js`, `react-hook-form`, `@hookform/resolvers`, `zod`, `lucide-react`, `clsx`, `tailwind-merge`, `date-fns`
- [ ] Configure Tailwind v4 with design tokens (CSS variables)
- [ ] Create base UI components (Button, Input, Select, Card, Badge, etc.)
- [ ] Create layout components (Header, Footer, Navigation)
- [ ] Set up TypeScript path aliases (`@/*`)
- [ ] Configure ESLint/Prettier
- [ ] **Verify build passes with zero TypeScript/ESLint errors**

### Phase 2: Landing Page (Week 1-2)
- [ ] Hero section with headline/CTAs
- [ ] How It Works section (3-4 steps)
- [ ] Supported categories showcase (6 categories)
- [ ] Benefits section
- [ ] Supported platforms section (Amazon, Flipkart, Myntra, AJIO + generic)
- [ ] FAQ accordion
- [ ] Premium footer
- [ ] Responsive design (mobile-first)
- [ ] Subtle animations (fade-in, slide-up with CSS)
- [ ] **Test: Landing page loads, responsive, no console errors**

### Phase 3: Authentication (Week 2)
- [ ] Supabase client/server setup (browser + server clients)
- [ ] Auth middleware for route protection
- [ ] Login page with email/password + validation
- [ ] Signup page with validation
- [ ] Password reset flow
- [ ] Auth callback handler
- [ ] **Demo mode**: LocalStorage-based mock auth when Supabase not configured
- [ ] User session management (React Context)
- [ ] **Test: Signup → Login → Logout → Protected route redirect**

### Phase 4: Dashboard & Profile (Week 2-3)
- [ ] Protected dashboard layout with sidebar
- [ ] Profile summary card (name, email, avatar)
- [ ] Measurement status indicator (completion %)
- [ ] Quick action buttons (Edit Measurements, Preferences, Browse Products)
- [ ] Recently viewed products (localStorage)
- [ ] Saved products section
- [ ] **Test: Dashboard loads for authenticated user, shows correct data**

### Phase 5: Body Measurements (Week 3)
- [ ] Measurement form with all 9 fields
- [ ] Unit toggle (cm/in) with real-time conversion
- [ ] Input validation (Zod schemas with min/max)
- [ ] Measurement guide/tooltips with diagrams (text descriptions)
- [ ] Save/Update via Server Actions
- [ ] Completion progress indicator
- [ ] Success/error toast notifications
- [ ] **Test: Create → Read → Update measurements, unit conversion accurate**

### Phase 6: Fit Preferences (Week 3-4)
- [ ] Default fit preference selector (visual cards)
- [ ] Category-specific preferences (expandable sections)
- [ ] Visual fit comparison illustrations (text-based)
- [ ] Persist to database via Server Actions
- [ ] **Test: Change default fit → category overrides → persist → reload**

### Phase 7: Product Catalog (Week 4)
- [ ] Mock product data (~50 products across 6 categories, Indian brands)
- [ ] Product grid with pagination (12 per page)
- [ ] Category pages (T-shirts, Shirts, Jeans, Trousers, Jackets, Dresses)
- [ ] Filter sidebar: Brand, Price range (INR), Platform, Size, Fit
- [ ] Search by product name
- [ ] Product card with recommendation badge (when logged in)
- [ ] **Test: Browse categories, filter, search, pagination work**

### Phase 8: Recommendation Engine (Week 4-5)
- [ ] Core recommendation algorithm (as specified above)
- [ ] Unit tests for engine (Vitest/Jest)
- [ ] Integration with product detail page
- [ ] Confidence badge component (High/Medium/Low/Insufficient)
- [ ] Explanation display
- [ ] Missing data warnings
- [ ] Caching recommendations in database
- [ ] **Test: All 6 categories return recommendations, confidence accurate**

### Phase 9: Product Detail Page (Week 5)
- [ ] Product image gallery (main + thumbnails)
- [ ] Size chart display (table: Size vs Measurements)
- [ ] Recommended size highlight with confidence badge
- [ ] Recommendation explanation panel
- [ ] Shopping link with affiliate click tracking
- [ ] Save/unsave product (authenticated)
- [ ] Demo vs real product indicators
- [ ] **Test: Product detail loads, recommendation shows, save works**

### Phase 10: Database Integration & Security (Week 5-6)
- [ ] Supabase migrations (all tables, indexes, RLS)
- [ ] Server actions for all mutations
- [ ] Environment variable management
- [ ] `.env.example` with all required variables
- [ ] Demo mode fallback (localStorage for measurements/preferences)
- [ ] **Test: Full auth + data persistence + RLS verification**

### Phase 11: Testing & Optimization (Week 6)
- [ ] `npm run build` passes
- [ ] `npm run lint` passes
- [ ] `npx tsc --noEmit` passes (strict mode)
- [ ] User flow testing (signup → measurements → preferences → browse → recommend)
- [ ] Mobile responsive testing (320px, 768px, 1024px, 1440px)
- [ ] Performance: LCP < 2.5s, CLS < 0.1
- [ ] Accessibility: WCAG AA (keyboard nav, contrast, labels)
- [ ] Deployment preparation (Vercel config)
- [ ] **Test: Deploy to Vercel preview, verify all flows**

---

## 8. Environment Variables

```env
# .env.example
# Supabase (required for production auth/database)
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_DEFAULT_CURRENCY=INR

# Demo mode (when Supabase not configured)
NEXT_PUBLIC_DEMO_MODE=true
```

---

## 9. Budget-Conscious Decisions

| Area | Decision | Cost |
|------|----------|------|
| Hosting | Vercel Free Tier | $0 |
| Database | Supabase Free Tier (500MB) | $0 |
| Auth | Supabase Auth Free | $0 |
| Images | Next.js Image Optimization | $0 |
| Icons | Lucide React (MIT) | $0 |
| Fonts | Google Fonts (Inter, Playfair Display) | $0 |
| Charts | CSS/Canvas (no library) | $0 |
| Testing | Vitest (built-in) | $0 |
| Analytics | Vercel Analytics (free tier) | $0 |

**No paid APIs, no AI services, no third-party SaaS dependencies.**

---

## 10. Key Technical Decisions

| Decision | Rationale |
|----------|-----------|
| Next.js 16 App Router | Stable release (16.4.5), server-first, RSC support |
| Server Actions | Simpler than API routes, progressive enhancement |
| Supabase Auth + PostgreSQL | Integrated auth + DB + RLS + realtime |
| Tailwind v4 (CSS-first) | Native CSS variables, no config file, faster |
| Zod + React Hook Form | Type-safe validation, minimal bundle |
| INR-first pricing | India market focus, minor-unit storage |
| Rule-based engine | Transparent, auditable, zero AI cost |
| Mock data first | No API dependencies, realistic Indian catalog |
| Demo mode | Works without Supabase credentials |

---

## 11. Risks & Mitigations

| Risk | Mitigation |
|------|------------|
| Supabase not configured | Demo mode with localStorage fallback |
| Complex recommendation logic | Comprehensive unit tests, incremental complexity |
| Mobile responsiveness | Mobile-first design, test on real devices |
| Performance with products | Pagination, Next.js Image, virtualization later |
| Data privacy | Strict RLS, no body photos, minimal PII |
| Next.js 16 version pinning | Pin exact version (16.4.5), use only stable APIs |
| Currency formatting | Intl.NumberFormat, test all supported currencies |

---

## 12. Success Criteria (Per Phase)

| Phase | Criteria |
|-------|----------|
| 1 | Build passes, design tokens work, components render |
| 2 | Landing page responsive, animated, accessible |
| 3 | Auth flow works (real + demo mode) |
| 4 | Dashboard shows user data correctly |
| 5 | CRUD measurements, unit conversion ±0.1cm accuracy |
| 6 | Preferences persist, category overrides work |
| 7 | Catalog filters, searches, paginates |
| 8 | Engine returns correct sizes for test cases |
| 9 | Product detail shows recommendation + chart |
| 10 | RLS verified, demo mode functional |
| 11 | Build/lint/typecheck pass, deployed to Vercel |

---

## Next Steps

1. **Review this revised plan** - Confirm all corrections addressed
2. **Approve Phase 1 start** - Begin with design system and landing page
3. **Provide Supabase credentials** (optional) - For full auth/database integration
4. **Confirm design direction** - Any specific brand colors/fonts beyond specified?

---

*Document Version: 2.3 (Revised)*
*Created: 2026-11-06*
*Revisions: Security (RLS), India-first pricing, sophisticated recommendation engine, confidence calculation, version compatibility, zero-budget constraints*
*Fixes v2.1: affiliate_clicks INSERT policy restricted to authenticated user's own ID; body-to-garment key mapping added to all categories*
*Fixes v2.2: Homepage route conflict resolved; Next.js 16 proxy.ts convention; length measurement removed from body measurements; fit modifiers made category- & measurement-specific; confidence edge case fixed (no Infinity separation); data quality score only counts mapped measurements; unit normalization added; secure profile creation flow defined with service-role server-side only*
*Fixes v2.3: proxy.ts moved to src/proxy.ts (root level); secure profile creation uses two-client pattern (cookie-aware for auth, service-role for writes); unit normalization only converts length measurements (not weight); Next.js 16 version language made consistent (stable release); TypeScript barrel export added at lib/types/index.ts*