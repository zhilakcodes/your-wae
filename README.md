# YourWae - Hyperlocal E-Commerce & Delivery Platform

A modern, full-featured hyperlocal e-commerce platform with live delivery tracking, built with vanilla HTML, CSS, JavaScript, and Supabase.

## 🎯 Overview

YourWae is a multi-role platform enabling:
- **Customers** to browse and order from local stores
- **Store Owners** to manage inventory, orders, and subscriptions
- **Riders** to accept deliveries and earn commissions
- **Admins** to manage the entire platform

Features real-time order tracking with live GPS coordinates, multi-town support, and cash-on-delivery payments.

## 🏗️ Tech Stack

- **Frontend**: Vanilla HTML5 + CSS3 + JavaScript (ES Modules)
- **Backend**: Supabase (PostgreSQL + Auth + Real-time)
- **Maps**: Leaflet.js + OpenStreetMap
- **Charts**: Chart.js for analytics
- **Payments**: Cash on Delivery (Phase 2 will add mobile money)

**No frameworks, no build tools, no dependencies** — just clean, modular code.

## 📊 Project Structure

```
yourwae/
├── index.html              # Landing page
├── auth/
│   ├── login.html         # Email/password + Google OAuth
│   └── register.html      # Account creation with role selector
├── customer/
│   ├── home.html          # Browse stores
│   ├── store.html         # View store products
│   ├── cart.html          # Shopping cart
│   ├── checkout.html      # Order placement
│   ├── tracking.html      # Live order tracking with map
│   └── orders.html        # Order history
├── store-owner/
│   ├── dashboard.html     # KPIs and overview
│   ├── products.html      # Manage inventory
│   ├── orders.html        # Process incoming orders
│   └── subscription.html  # Plan management
├── rider/
│   ├── dashboard.html     # Available delivery jobs
│   ├── active-delivery.html # Live tracking & location update
│   └── earnings.html      # Earnings dashboard
├── admin/
│   ├── dashboard.html     # Platform analytics
│   ├── stores.html        # Approve/suspend stores
│   ├── riders.html        # Manage riders
│   ├── users.html         # All users list
│   ├── orders.html        # Order log
│   └── towns.html         # Add/manage service areas
├── css/
│   ├── main.css          # Design system + resets
│   ├── components.css    # Reusable UI components
│   └── dashboard.css     # Sidebar + grid layouts
├── js/
│   ├── supabase.js       # Supabase client setup
│   ├── auth.js           # Authentication module
│   └── utils.js          # 70+ helper functions
├── SUPABASE_SETUP.md     # Backend setup guide
└── README.md             # This file
```

## ✨ Key Features

### 🛍️ Customer Features
- Browse stores by category (Food, Grocery, Pharmacy, Fashion, Electronics)
- Search and filter stores by town
- Add items to cart with quantity controls
- Real-time order tracking with live rider location on map
- Order history and reorder capability
- Cash on Delivery payment method

### 🏪 Store Owner Features
- Dashboard with KPIs (orders, revenue, active products)
- Product inventory management (add/edit/delete)
- Incoming order processing with confirm action
- Real-time order notifications
- Subscription tiers: Standard (GHS 50/mo) vs Premium (GHS 80/mo)

### 🚴 Rider Features
- Accept delivery jobs from a queue (GHS 4 payout per delivery)
- Real-time location tracking via GPS
- Live map with delivery pin
- Status updates (Picked Up → En Route → Delivered)
- Earnings dashboard with delivery history

### ⚙️ Admin Features
- Platform analytics dashboard (stores, orders, revenue, riders)
- Order/revenue charts (last 7 days)
- Store approval and suspension
- Rider management and deactivation
- User directory filtered by role
- Order log with advanced filtering
- Add/manage service towns

## 🚀 Getting Started

### Prerequisites
- Web browser (Chrome, Firefox, Safari, Edge)
- Supabase account (free tier available)
- Text editor or IDE (VS Code recommended)

### Installation

1. **Clone or download the project**
   ```bash
   git clone https://github.com/yourusername/yourwae.git
   cd yourwae
   ```

2. **Set up Supabase backend** (see [SUPABASE_SETUP.md](SUPABASE_SETUP.md))
   - Create Supabase project
   - Run SQL schema
   - Get API credentials

3. **Update frontend credentials**
   Edit `js/supabase.js`:
   ```javascript
   const SUPABASE_URL = 'YOUR_PROJECT_URL'
   const SUPABASE_ANON_KEY = 'YOUR_ANON_KEY'
   ```

4. **Start development server**
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js
   npx http-server
   
   # Using PHP
   php -S localhost:8000
   ```

5. **Open in browser**
   ```
   http://localhost:8000
   ```

## 🔐 Authentication & Authorization

### Roles
- **Customer**: Browse stores, place orders, track deliveries
- **Store Owner**: Manage store, products, orders, subscriptions
- **Rider**: Accept jobs, track deliveries, view earnings
- **Admin**: Full platform management

### Session Management
- Session persists via Supabase auth
- Protected pages check role and redirect to appropriate dashboard
- Logout clears session and local cart cache

### Sign-Up Flow
1. User selects role (Customer/Store Owner/Rider)
2. Selects town from dropdown
3. Enters email, password, full name, optional phone
4. System creates auth user and profile
5. Auto-redirects to role dashboard

## 💳 Pricing Model

### For Customers
- **Delivery Fee**: GHS 7.00 per order
- **Payment**: Cash on Delivery (default)

### For Store Owners
- **Standard Subscription**: GHS 50/month
  - Product listings
  - Order management
  - Basic analytics
- **Premium Subscription**: GHS 80/month
  - Everything in Standard
  - Advanced analytics
  - (Future: promotional tools)

### For Riders
- **Payment**: GHS 4 per completed delivery
- **Withdrawal**: Via mobile money (Phase 2)

## 🗺️ Real-Time Features

### Live Order Tracking
- **Customer View**: See rider location on Leaflet map in real-time
- **Rider View**: GPS updates every 10 seconds via `navigator.geolocation`
- **Backend**: Supabase `postgres_changes` subscriptions update map instantly

### Real-Time Updates
- Order status changes (Placed → Confirmed → Delivered)
- New incoming orders for store owners
- Rider location updates for customers

## 📱 Responsive Design

- Mobile-first CSS (optimized for 375px screens)
- Tablet breakpoints (640px, 768px)
- Desktop optimized (1024px+)
- Hamburger menu for mobile navigation
- Touch-friendly buttons and forms

## 🎨 Design System

### Color Palette
- **Primary**: #1A56DB (Blue) — CTAs, highlights
- **Accent**: #F97316 (Orange) — Badges, empty states
- **Success**: #10b981 (Green) — Confirmed, delivered
- **Error**: #ef4444 (Red) — Cancelled, errors
- **Warning**: #f59e0b (Amber) — Pending, warnings
- **Text**: #1F2937 (Dark Gray)
- **Background**: #f9fafb (Light Gray)

### Typography
- **Font**: Inter (Google Fonts)
- **Weights**: 400 (Regular), 500 (Medium), 600 (Semibold), 700 (Bold)
- **Scale**: 12px (xs) → 48px (3xl)

### Spacing
- **Base Unit**: 8px
- **Scale**: xs(4px) → sm(8px) → md(16px) → lg(24px) → xl(32px) → 2xl(48px) → 3xl(64px)

## 📈 Platform Analytics

### Dashboard Metrics
- **Total Stores**: Active store count
- **Total Orders**: All-time order volume
- **Platform Revenue**: Monthly subscription income
- **Active Riders**: Riders with assigned orders
- **Today's Deliveries**: Completed orders (today)

### Charts
- **Order Trend** (line chart): Last 7 days
- **Revenue Breakdown** (doughnut): Delivery commission vs subscription income

## 🔗 Database Schema

### Tables (9 total)
1. **profiles** — User accounts with role & town
2. **towns** — Service areas (Accra, Kumasi, etc.)
3. **stores** — Restaurant/shop profiles with approval status
4. **products** — Items for sale per store
5. **orders** — Customer orders with status tracking
6. **order_items** — Line items per order
7. **rider_locations** — Real-time GPS coordinates
8. **subscriptions** — Store subscription history
9. **notifications** — (Reserved for Phase 2)

See [SUPABASE_SETUP.md](SUPABASE_SETUP.md) for full schema.

## 🧪 Testing

### Manual Testing Checklist

**Auth**
- [ ] Register as customer, store owner, rider
- [ ] Login with email/password
- [ ] Login with Google OAuth
- [ ] Logout clears session

**Customer Flow**
- [ ] Browse stores by category
- [ ] Search stores
- [ ] Add items to cart
- [ ] Proceed to checkout
- [ ] Place order → tracking page loads
- [ ] Real-time status updates appear
- [ ] Rider marker appears on map when assigned

**Store Owner Flow**
- [ ] Dashboard loads with real-time stats
- [ ] Add product → appears in list
- [ ] Edit product → changes persisted
- [ ] Delete product → removed from list
- [ ] View incoming orders
- [ ] Confirm order → status changes

**Rider Flow**
- [ ] Accept job → active-delivery page loads
- [ ] GPS tracking starts → updates location
- [ ] Rider marker updates on customer's map
- [ ] Status buttons work (Picked Up → Delivered)
- [ ] Earnings dashboard shows completed deliveries

**Admin Flow**
- [ ] Dashboard loads with platform KPIs
- [ ] Approve pending store
- [ ] Suspend store → becomes inactive
- [ ] View all riders with earnings
- [ ] Filter orders by date/status
- [ ] Add new town → appears in signup dropdown

## 📦 Deployment

### Option 1: GitHub Pages (Free)
```bash
# Ensure all static files (HTML/CSS/JS) are in project root
# Commit to GitHub
git push origin main
# In repo settings → GitHub Pages → select "main" branch
```

### Option 2: Vercel (Recommended)
```bash
npm i -g vercel
vercel
# Follow prompts, select "Vanilla HTML" framework
```

### Option 3: Custom Domain
1. Purchase domain from registrar (Namecheap, GoDaddy, etc.)
2. Deploy to Vercel or GitHub Pages
3. Update DNS to point to hosting provider

### Environment Setup for Production
```javascript
// js/supabase.js
const SUPABASE_URL = process.env.VITE_SUPABASE_URL
const SUPABASE_ANON_KEY = process.env.VITE_SUPABASE_ANON_KEY
```

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| "createClient is not defined" | Check Supabase script tag in HTML `<head>` |
| CORS errors on file upload | Verify Storage bucket has CORS enabled |
| Can't login | Check credentials in `js/supabase.js` |
| Real-time not updating | Verify `postgres_changes` subscriptions in browser console |
| Cart disappears on refresh | Check localStorage (Settings > Application > Local Storage) |

## 🚧 Roadmap - Phase 2

- [ ] Mobile money payments (MTN, Vodafone, AirtelTigo)
- [ ] Order reviews & ratings
- [ ] Promo codes & discounts
- [ ] Push notifications
- [ ] In-app chat (customer ↔ store owner)
- [ ] Loyalty rewards program
- [ ] Advanced rider analytics
- [ ] Google Maps integration (alternative to Leaflet)
- [ ] Inventory sync with POS systems
- [ ] Admin email notifications

## 📞 Support

**For setup issues**: See [SUPABASE_SETUP.md](SUPABASE_SETUP.md#troubleshooting)

**For feature requests**: Open an issue on GitHub

**For emergency contact**: 0599882214

## 📄 License

MIT License — Free to use, modify, and distribute.

## 👥 Contributors

- Built with vanilla JavaScript (no frameworks)
- Inspired by platforms like Uber Eats, JustEat, Swiggy

---

**Version**: 1.0.0  
**Last Updated**: 2024-01-15  
**Status**: Production Ready (Phase 1 Complete)
#   y o u r - w a e  
 #   y o u r - w a e  
 #   y o u r - w a e  
 #   y o u r w a e  
 