# YourWae Supabase Setup Guide

## Overview
This guide walks through setting up the Supabase backend for YourWae, including database schema, authentication, real-time subscriptions, and file storage.

## Prerequisites
- Supabase account (free tier available at https://supabase.com)
- Node.js/npm (for running setup scripts)
- Postman or similar REST API client (optional, for testing)

## Step 1: Create Supabase Project

1. Go to https://supabase.com and sign up/login
2. Click "New Project"
3. Select your organization, set project name to "yourwae"
4. Set a strong database password
5. Select region closest to you (Recommended: Europe for Ghanaian operations with CDN)
6. Click "Create new project" and wait 2-3 minutes for initialization

## Step 2: Get Credentials

After project creation:

1. In Supabase dashboard, go to **Settings > API**
2. Copy the values:
   - **Project URL** (e.g., `https://abcd1234.supabase.co`)
   - **Anon Public Key** (anonymous key for client)
   - **Service Role Key** (keep SECRET - for backend operations)
3. Update `js/supabase.js` with these values:

```javascript
const SUPABASE_URL = 'YOUR_PROJECT_URL_HERE'
const SUPABASE_ANON_KEY = 'YOUR_ANON_KEY_HERE'
```

## Step 3: Create Database Tables

### Option A: Use SQL Editor (Recommended for Setup)

1. In Supabase, go to **SQL Editor**
2. Click "New Query"
3. Paste the entire SQL schema below and click "Run"

### Schema SQL

```sql
-- Create tables
CREATE TABLE IF NOT EXISTS towns (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  phone TEXT,
  role TEXT NOT NULL CHECK (role IN ('customer', 'store_owner', 'rider', 'admin')),
  town_id UUID REFERENCES towns(id),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

CREATE TABLE IF NOT EXISTS stores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  logo_url TEXT,
  town_id UUID REFERENCES towns(id),
  approval_status TEXT DEFAULT 'pending' CHECK (approval_status IN ('pending', 'approved', 'suspended')),
  is_active BOOLEAN DEFAULT false,
  subscription_tier TEXT DEFAULT 'standard' CHECK (subscription_tier IN ('standard', 'premium')),
  subscription_expires_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  store_id UUID NOT NULL REFERENCES stores(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  image_url TEXT,
  in_stock BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  store_id UUID NOT NULL REFERENCES stores(id) ON DELETE CASCADE,
  rider_id UUID REFERENCES profiles(id),
  delivery_address TEXT NOT NULL,
  delivery_town_id UUID REFERENCES towns(id),
  total_amount DECIMAL(10, 2) NOT NULL,
  delivery_fee DECIMAL(10, 2) DEFAULT 7.00,
  payment_method TEXT DEFAULT 'cash' CHECK (payment_method IN ('cash', 'card', 'momo')),
  status TEXT DEFAULT 'placed' CHECK (status IN ('placed', 'confirmed', 'rider_assigned', 'picked_up', 'en_route', 'delivered', 'cancelled')),
  special_instructions TEXT,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

CREATE TABLE IF NOT EXISTS order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES products(id),
  quantity INTEGER NOT NULL DEFAULT 1,
  unit_price DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE IF NOT EXISTS rider_locations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  rider_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  latitude DECIMAL(10, 8) NOT NULL,
  longitude DECIMAL(11, 8) NOT NULL,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

CREATE TABLE IF NOT EXISTS subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  store_id UUID NOT NULL REFERENCES stores(id) ON DELETE CASCADE,
  tier TEXT NOT NULL CHECK (tier IN ('standard', 'premium')),
  amount DECIMAL(10, 2) NOT NULL,
  billing_cycle TEXT DEFAULT 'monthly',
  starts_at TIMESTAMP NOT NULL,
  expires_at TIMESTAMP NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT now()
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_stores_owner_id ON stores(owner_id);
CREATE INDEX IF NOT EXISTS idx_stores_town_id ON stores(town_id);
CREATE INDEX IF NOT EXISTS idx_products_store_id ON products(store_id);
CREATE INDEX IF NOT EXISTS idx_orders_customer_id ON orders(customer_id);
CREATE INDEX IF NOT EXISTS idx_orders_store_id ON orders(store_id);
CREATE INDEX IF NOT EXISTS idx_orders_rider_id ON orders(rider_id);
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_rider_locations_rider_id ON rider_locations(rider_id);
CREATE INDEX IF NOT EXISTS idx_rider_locations_order_id ON rider_locations(order_id);
CREATE INDEX IF NOT EXISTS idx_subscriptions_store_id ON subscriptions(store_id);
```

## Step 4: Enable Row-Level Security (RLS)

**Important**: RLS protects data at row level, ensuring customers only see their own orders, etc.

1. In Supabase, go to **SQL Editor**
2. Click "New Query" and paste:

```sql
-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE stores ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE rider_locations ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE towns ENABLE ROW LEVEL SECURITY;

-- Profiles: Users can read own profile, admins read all
CREATE POLICY "Users can read own profile" ON profiles
  FOR SELECT USING (auth.uid() = id OR is_admin());

CREATE POLICY "Service role can update profiles" ON profiles
  FOR UPDATE USING (auth.role() = 'authenticated');

-- Stores: Anyone can read approved stores, owners can edit their own
CREATE POLICY "Anyone can read approved stores" ON stores
  FOR SELECT USING (approval_status = 'approved' OR owner_id = auth.uid());

CREATE POLICY "Owners can update own store" ON stores
  FOR UPDATE USING (owner_id = auth.uid());

-- Products: Anyone can read, owners can insert/update
CREATE POLICY "Anyone can read products" ON products
  FOR SELECT USING (true);

CREATE POLICY "Store owners can insert products" ON products
  FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM stores WHERE id = store_id AND owner_id = auth.uid())
  );

CREATE POLICY "Store owners can update own products" ON products
  FOR UPDATE USING (
    EXISTS (SELECT 1 FROM stores WHERE id = store_id AND owner_id = auth.uid())
  );

-- Orders: Customers see own, store owners see store orders, riders see assigned
CREATE POLICY "Customers see own orders" ON orders
  FOR SELECT USING (customer_id = auth.uid());

CREATE POLICY "Store owners see own store orders" ON orders
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM stores WHERE id = store_id AND owner_id = auth.uid())
  );

CREATE POLICY "Riders see assigned orders" ON orders
  FOR SELECT USING (rider_id = auth.uid() OR customer_id = auth.uid());

-- Order Items: Same as orders
CREATE POLICY "Users can read related order items" ON order_items
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM orders WHERE id = order_id AND 
      (customer_id = auth.uid() OR riders_id = auth.uid()))
  );

-- Rider Locations: Riders update own, customers see if order assigned
CREATE POLICY "Riders update own location" ON rider_locations
  FOR INSERT WITH CHECK (rider_id = auth.uid());

CREATE POLICY "Riders see own locations" ON rider_locations
  FOR SELECT USING (rider_id = auth.uid());

-- Towns: Everyone can read
CREATE POLICY "Anyone can read towns" ON towns
  FOR SELECT USING (true);

-- Test data - remove before production
CREATE POLICY "For testing only" ON subscriptions
  FOR SELECT USING (true);
```

## Step 5: Set Up Storage Buckets

1. In Supabase, go to **Storage**
2. Click "Create a new bucket" and create:
   - **product-images** (Public)
   - **store-logos** (Public)

3. For each bucket, set up CORS (in bucket settings):
   ```
   Allow origins: * (or your domain)
   Allow headers: *
   Allow methods: GET, POST, PUT, DELETE
   ```

## Step 6: Configure Authentication

### Email/Password Auth
1. Go to **Authentication > Settings**
2. Under "Email", ensure enabled
3. Disable "Confirm email" for development (enable for production)

### Google OAuth
1. Go to **Authentication > Providers**
2. Click "Google"
3. Create OAuth credentials:
   - Go to https://console.cloud.google.com
   - Create new project
   - Enable "Google+ API"
   - Create OAuth 2.0 credentials (Web application)
   - Add redirect URI: `https://[your-project].supabase.co/auth/v1/callback?provider=google`
4. Paste Client ID and Secret into Supabase

## Step 7: Seed Initial Data

1. In Supabase **SQL Editor**, click "New Query"
2. Paste:

```sql
-- Insert towns
INSERT INTO towns (name, is_active) VALUES
  ('Accra', true),
  ('Kumasi', true),
  ('Sekondi-Takoradi', true),
  ('Tamale', true),
  ('Cape-Coast', true),
  ('Koforidua', true)
ON CONFLICT (name) DO NOTHING;

-- Get town IDs for later use
SELECT id FROM towns WHERE name = 'Accra' LIMIT 1;
```

## Step 8: Create API Key for Frontend

1. Go to **Settings > API**
2. Copy **Anon Public Key** (use in `js/supabase.js`)
3. Keep **Service Role Key** secret (never expose to frontend)

## Step 9: Update Frontend Configuration

Update `js/supabase.js`:

```javascript
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.39.0/+esm'

const SUPABASE_URL = 'https://YOUR_PROJECT_ID.supabase.co'
const SUPABASE_ANON_KEY = 'YOUR_ANON_KEY_HERE'

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

export default supabase
```

## Step 10: Environment Variables (Optional for Security)

Create `.env` file in your project root:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

Then update `js/supabase.js`:

```javascript
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY
```

## Testing the Setup

### Test Authentication
```bash
# Register as customer
curl -X POST https://[project].supabase.co/auth/v1/signup \
  -H "apikey: YOUR_ANON_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "customer@test.com",
    "password": "Test123!"
  }'
```

### Test Database Access
1. Open browser console on `customer/home.html`
2. Should successfully fetch stores without errors

## Troubleshooting

| Issue | Solution |
|-------|----------|
| CORS errors | Enable CORS in Storage bucket settings |
| Auth not working | Check credentials in `js/supabase.js` match Supabase API settings |
| RLS blocking reads | Verify RLS policies are correctly set |
| Real-time not updating | Ensure `postgres_changes` channel is subscribed |

## Production Checklist

- [ ] Confirm email enabled in Auth settings
- [ ] Set stronger RLS policies (remove test policies)
- [ ] Enable "Enforce SSL" in database settings
- [ ] Set proper CORS for custom domain
- [ ] Use Service Role key only on backend
- [ ] Set up automated backups
- [ ] Monitor database quota/usage
- [ ] Implement rate limiting (optional via Cloudflare)

## Cost Estimation (Free Tier Limits)

| Feature | Free Limit | Paid Plan |
|---------|----------|-----------|
| Database | 500 MB | $25/mo per GB |
| Real-time | 200 concurrent | Included |
| Storage | 1 GB | $5/mo per GB |
| API Requests | Unlimited | Rate-limited |

YourWae can operate on Supabase free tier for ~500 customers with 2-3 stores per town.

---

**Next Steps:**
1. Initialize Supabase with this guide
2. Test authentication flow
3. Verify real-time subscriptions in tracking page
4. Deploy frontend (GitHub Pages, Vercel, or custom domain)
5. Set up domain DNS (optional)
