# YourWae Quick Reference Guide

## 🚀 Quick Start (5 Minutes)

### Step 1: Local Server
```bash
python3 -m http.server 8000
# or: npx http-server -p 8000
```

### Step 2: Browser
```
http://localhost:8000
```

### Step 3: Create Account
1. Click "Sign Up"
2. Select role: "Customer" 
3. Select town: "Accra"
4. Enter email/password
5. Click "Register"

### Step 4: Test Features
- Browse stores (customer/home.html)
- Add item to cart
- Proceed to checkout
- See tracking page

---

## 📁 File Structure Quick Map

```
yourwae/
├── index.html              ← Landing page (START HERE)
├── auth/
│   ├── login.html         (email + Google OAuth)
│   └── register.html      (new account + role selector)
├── customer/
│   ├── home.html          (browse stores)
│   ├── store.html         (view products)
│   ├── cart.html          (shopping cart)
│   ├── checkout.html      (place order, GHS 7 delivery)
│   ├── tracking.html      (LIVE GPS MAP - key feature!)
│   └── orders.html        (history)
├── store-owner/
│   ├── dashboard.html     (KPIs + recent orders)
│   ├── products.html      (manage inventory)
│   ├── orders.html        (confirm incoming)
│   └── subscription.html  (GHS 50 or GHS 80/month)
├── rider/
│   ├── dashboard.html     (available jobs, GHS 4 payout)
│   ├── active-delivery.html (GPS tracking)
│   └── earnings.html      (GHS 4 × completed deliveries)
├── admin/
│   ├── dashboard.html     (charts + KPIs)
│   ├── stores.html        (approve/suspend)
│   ├── riders.html        (manage riders)
│   ├── users.html         (all users)
│   ├── orders.html        (order log)
│   └── towns.html         (add service areas)
├── css/
│   ├── main.css           (design system)
│   ├── components.css     (buttons, cards, etc)
│   └── dashboard.css      (sidebar + layout)
├── js/
│   ├── supabase.js        (← UPDATE CREDENTIALS HERE)
│   ├── auth.js            (login/register)
│   └── utils.js           (helpers)
├── README.md              (full overview)
├── SUPABASE_SETUP.md      (backend guide, MUST READ)
├── DEPLOYMENT.md          (host your app)
└── PROJECT_SUMMARY.md     (what was built)
```

---

## 🔑 Critical Setup Steps

### 1️⃣ Create Supabase Project
- Go to https://supabase.com
- Create new project
- Wait 3 minutes for initialization
- Copy URL + Anon Key

### 2️⃣ Update Credentials
Edit `js/supabase.js`:
```javascript
const SUPABASE_URL = 'YOUR_URL_HERE'
const SUPABASE_ANON_KEY = 'YOUR_KEY_HERE'
```

### 3️⃣ Run SQL Schema
- Supabase > SQL Editor > New Query
- Copy all SQL from **SUPABASE_SETUP.md** section "Step 3"
- Click Run
- Wait for success

### 4️⃣ Enable RLS
- Supabase > SQL Editor > New Query
- Copy RLS policies from **SUPABASE_SETUP.md** section "Step 4"
- Click Run

### 5️⃣ Create Storage Buckets
- Supabase > Storage > New Bucket
- Create "product-images" (Public)
- Create "store-logos" (Public)

---

## 🛠️ Development Commands

```bash
# Start local server (Python 3)
python3 -m http.server 8000

# Start local server (Node)
npx http-server -p 8000

# View in browser
open http://localhost:8000

# View Supabase logs
tail -f ~/.supabase/logs

# Deploy to Vercel
npm i -g vercel && vercel
```

---

## 🎯 Key Pages by Role

### 👤 Customer (Shop & Track)
| Action | Page |
|--------|------|
| Browse | /customer/home.html |
| View store | /customer/store.html |
| Shopping cart | /customer/cart.html |
| Checkout | /customer/checkout.html |
| **LIVE TRACKING** | **/customer/tracking.html** ⭐ |
| Past orders | /customer/orders.html |

### 🏪 Store Owner (Manage)
| Action | Page |
|--------|------|
| Overview | /store-owner/dashboard.html |
| Products | /store-owner/products.html |
| Orders | /store-owner/orders.html |
| Plan | /store-owner/subscription.html |

### 🚴 Rider (Earn GHS 4 per delivery)
| Action | Page |
|--------|------|
| Available jobs | /rider/dashboard.html |
| **Active delivery** | **/rider/active-delivery.html** ⭐ |
| How much earned | /rider/earnings.html |

### ⚙️ Admin (Control)
| Action | Page |
|--------|------|
| Platform stats | /admin/dashboard.html |
| Approve stores | /admin/stores.html |
| Manage riders | /admin/riders.html |
| View all users | /admin/users.html |
| Order log | /admin/orders.html |
| Add towns | /admin/towns.html |

---

## 💰 Pricing at a Glance

| For | Amount | Frequency |
|-----|--------|-----------|
| **Customer** | GHS 7 | Per order (delivery fee) |
| **Store Owner (Standard)** | GHS 50 | Per month |
| **Store Owner (Premium)** | GHS 80 | Per month |
| **Rider** | GHS 4 | Per completed delivery |

---

## 🔓 Login Credentials (Test Accounts)

After setup, register test accounts:

```
CUSTOMER
Email: customer@test.com
Pass: Test123!
Town: Accra

STORE OWNER
Email: owner@test.com
Pass: Test123!
Town: Accra

RIDER
Email: rider@test.com
Pass: Test123!
Town: Accra

ADMIN (create in Supabase)
Email: admin@test.com
Pass: Test123!
Role: admin
```

---

## 🐛 Common Issues & Fixes

| Issue | Fix |
|-------|-----|
| "createClient not defined" | Check Supabase CDN link in `<head>` |
| Cannot login | Verify URL + Anon Key in `js/supabase.js` |
| Real-time map not updating | Check Supabase > Authentication > Enable |
| CORS error uploading image | Supabase > Storage > Bucket > Enable CORS |
| Cart empty after refresh | localStorage enabled? (should be auto) |
| 404 on page | Verify file path is correct |

---

## 📊 Real-Time Features

### Live Order Tracking
- ✅ Customer sees rider location on map
- ✅ Updates every 10 seconds
- ✅ Status stepper shows progression
- ✅ Rider info card appears when assigned

### Real-Time Subscriptions
Used in these pages:
- `/customer/tracking.html` (order status + rider location)
- `/store-owner/dashboard.html` (new orders)
- `/store-owner/orders.html` (order status)
- `/rider/active-delivery.html` (customer seeing rider location)

---

## 🎨 Colors & Styling

### Primary Colors
```css
--primary-blue: #1A56DB
--accent-orange: #F97316
--success-green: #10b981
--error-red: #ef4444
--warning-amber: #f59e0b
--text-dark: #1F2937
--bg-light: #f9fafb
```

### Reusable Classes
```html
<!-- Buttons -->
<button class="btn btn-primary">Save</button>
<button class="btn btn-secondary">Cancel</button>
<button class="btn btn-success">Approve</button>
<button class="btn btn-error">Delete</button>

<!-- Badges -->
<span class="badge badge-success">Delivered</span>
<span class="badge badge-warning">Pending</span>
<span class="badge badge-error">Cancelled</span>

<!-- Cards -->
<div class="card">Content</div>

<!-- Grid -->
<div class="stats-grid">...</div>
```

---

## 📱 Responsive Testing

Test on these widths:
- **375px** — iPhone SE
- **640px** — Tablet portrait
- **768px** — Tablet landscape
- **1024px** — Desktop
- **1920px** — Large desktop

All pages automatically adapt. View with DevTools: **F12 > Toggle Device Toolbar > Ctrl+Shift+M**

---

## 🚀 Deployment Checklist

### Before Deploy:
- [ ] Supabase project created
- [ ] SQL schema imported
- [ ] RLS policies enabled
- [ ] Storage buckets created
- [ ] Credentials in `js/supabase.js`
- [ ] Tested all pages locally
- [ ] No console errors (F12)

### Deploy Options:
- **GitHub Pages** (Free, easiest)
  - Push code to GitHub
  - Settings > Pages > Enable
  - Done in 2 minutes

- **Vercel** (Free, recommended)
  - `vercel` command
  - Auto-deploys on git push
  - Done in 3 minutes

- **VPS** ($5-20/mo, most control)
  - See DEPLOYMENT.md
  - Done in 30 minutes

### After Deploy:
- [ ] Test all pages on domain
- [ ] Test auth flow (signup, login)
- [ ] Test orders & tracking
- [ ] Monitor Supabase usage
- [ ] Set up SSL (auto on Vercel/GitHub)

---

## 📚 Documentation Map

- **README.md** ← Start here for overview
- **PROJECT_SUMMARY.md** ← What was built
- **SUPABASE_SETUP.md** ← Backend configuration (CRITICAL)
- **DEPLOYMENT.md** ← How to host your app
- Inline comments in HTML/CSS/JS ← Code documentation

---

## 🔗 Important Links

| Resource | URL |
|----------|-----|
| Supabase | https://supabase.com |
| Leaflet Maps | https://leafletjs.com |
| Chart.js | https://www.chartjs.org |
| Google Fonts | https://fonts.google.com |
| Font Awesome | https://fontawesome.com |
| MDN Docs | https://developer.mozilla.org |

---

## ⚡ Performance Tips

- Images: Keep under 200KB per file
- Lazy-load product images (Phase 2)
- Minimize real-time subscriptions (unsubscribe when done)
- Cache static assets (1 year expiry)
- Enable gzip compression on server

---

## 🔐 Security Reminders

- ⚠️ **NEVER** commit Supabase Service Role Key
- ✅ Only use Anon Key in `js/supabase.js` (safe for frontend)
- ✅ Row-Level Security (RLS) configured on all tables
- ✅ HTTPS enabled on all deployments
- ⚠️ Enable 2FA on Supabase & GitHub accounts

---

## 🆘 Emergency Contacts

- **Tech Support**: Check docs first, then Google
- **Supabase Issues**: https://supabase.com/support
- **Deployment Issues**: See DEPLOYMENT.md troubleshooting
- **Phone**: 0599882214 (Ghana)

---

## 📈 Success Metrics

After launch, track:
- Active users per day
- Orders per day
- Store revenue
- Rider earnings
- Customer satisfaction (Phase 2: reviews)
- Platform revenue (subscriptions)
- Real-time tracking usage

---

## 🎉 You're All Set!

1. ✅ Code is complete
2. ✅ Documentation is ready
3. ⏳ Just add Supabase credentials
4. ⏳ Deploy to hosting
5. 🚀 Launch!

**Next step**: Read SUPABASE_SETUP.md and get those credentials updated.

Good luck! 🚀
