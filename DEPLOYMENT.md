# YourWae Deployment & Operations Guide

## Table of Contents
1. [Development Setup](#development-setup)
2. [Deployment Options](#deployment-options)
3. [Domain Setup](#domain-setup)
4. [Monitoring & Maintenance](#monitoring--maintenance)
5. [Troubleshooting](#troubleshooting)

## Development Setup

### Prerequisites
- Node.js 14+ and npm (optional, for local testing)
- Git (for version control)
- Supabase project initialized (see [SUPABASE_SETUP.md](SUPABASE_SETUP.md))

### Local Development

**Option 1: Python HTTP Server**
```bash
cd /path/to/yourwae
python3 -m http.server 8000
# Visit http://localhost:8000
```

**Option 2: Node.js HTTP Server**
```bash
npm install -g http-server
cd /path/to/yourwae
http-server -p 8000
# Visit http://localhost:8000
```

**Option 3: VS Code Live Server**
- Install "Live Server" extension
- Right-click `index.html` → "Open with Live Server"
- Auto-opens on http://127.0.0.1:5500

### Configuration Before Deployment

1. **Update Supabase Credentials**
   ```javascript
   // js/supabase.js
   const SUPABASE_URL = 'https://your-project.supabase.co'
   const SUPABASE_ANON_KEY = 'your-anon-public-key'
   ```

2. **Enable Email Verification** (Production only)
   - Supabase > Authentication > Email settings
   - Enable "Confirm email"
   - Users will receive verification link

3. **Set CORS Policy**
   - Supabase > Project Settings > CORS
   - Add your domain: `https://example.com`
   - For development: Allow `http://localhost:*`

4. **Update Storage CORS**
   - Supabase > Storage > Edit policies
   - All buckets should allow your domain

---

## Deployment Options

### Option 1: GitHub Pages (Simplest)

**Requirements:**
- GitHub account
- Project in GitHub repository
- All files in root or `/docs` folder

**Steps:**

1. **Prepare repository**
   ```bash
   git clone https://github.com/yourusername/yourwae.git
   cd yourwae
   ```

2. **Update configuration**
   - Edit `js/supabase.js` with production credentials

3. **Commit changes**
   ```bash
   git add .
   git commit -m "Configure for production"
   git push origin main
   ```

4. **Enable GitHub Pages**
   - Go to repository Settings (not user settings)
   - Scroll to "GitHub Pages" section
   - Source: `main` branch, `/root` folder
   - Save
   - Site published at: `https://yourusername.github.io/yourwae`

5. **Link custom domain** (Optional)
   - In GitHub Pages settings, add "Custom domain" field
   - Update DNS records on your registrar (see Domain Setup below)

**Pros:** Free, automatic HTTPS, easy deployment (just push)
**Cons:** Static only, limited to ~1GB storage, slower than CDN

### Option 2: Vercel (Recommended)

**Requirements:**
- Vercel account (free tier available)
- GitHub repository (or deploy from folder)

**Steps:**

1. **Create Vercel account**
   - Visit https://vercel.com/signup
   - Sign in with GitHub

2. **Deploy project**
   ```bash
   npm i -g vercel
   vercel
   
   # Follow prompts:
   # ✔ Set up and deploy "~/path/to/yourwae"? yes
   # ✔ Which scope? [your-account]
   # ✔ Link to existing project? no
   # ✔ What's your project's name? yourwae
   # ✔ In which directory is your code? ./
   # ✔ Want to modify these settings? no
   ```

3. **Configure environment variables** (Alternative to editing js/supabase.js)
   - Vercel Dashboard > Settings > Environment Variables
   - Add:
     ```
     VITE_SUPABASE_URL=https://your-project.supabase.co
     VITE_SUPABASE_ANON_KEY=your-anon-key
     ```

4. **Site deployed**
   - Default URL: `https://yourwae-[random].vercel.app`
   - Configure custom domain in Project Settings

**Pros:** Fast CDN, auto-scaling, free tier, GitHub integration (auto-deploy on push)
**Cons:** Requires account setup

### Option 3: Self-Hosted VPS

**Requirements:**
- VPS from Linode, DigitalOcean, AWS, GCP (costs $5-20/mo)
- SSH access and basic Linux knowledge
- Domain name

**Steps:**

1. **Create VPS**
   - Example: DigitalOcean Droplet (Ubuntu 22.04, 1GB RAM, $6/mo)

2. **SSH into server**
   ```bash
   ssh root@your-server-ip
   ```

3. **Install dependencies**
   ```bash
   apt update && apt upgrade -y
   apt install -y nginx nodejs npm certbot python3-certbot-nginx git
   ```

4. **Clone repository**
   ```bash
   cd /var/www
   git clone https://github.com/yourusername/yourwae.git
   cd yourwae
   ```

5. **Configure Nginx**
   ```bash
   sudo nano /etc/nginx/sites-available/yourwae
   ```
   
   Paste:
   ```nginx
   server {
       listen 80;
       server_name example.com www.example.com;
       
       root /var/www/yourwae;
       index index.html;
       
       location / {
           try_files $uri $uri/ /index.html;
       }
       
       location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
           expires 1y;
       }
   }
   ```

6. **Enable site**
   ```bash
   sudo ln -s /etc/nginx/sites-available/yourwae /etc/nginx/sites-enabled/
   sudo systemctl restart nginx
   ```

7. **Enable HTTPS with Let's Encrypt** (FREE - highly recommended)
   ```bash
   sudo certbot --nginx -d example.com -d www.example.com
   # Follow prompts, select automatic redirect to HTTPS
   ```

8. **Set up auto-renewal**
   ```bash
   sudo systemctl enable certbot.timer
   sudo systemctl start certbot.timer
   ```

9. **Deploy updates via Git**
   ```bash
   cd /var/www/yourwae
   git pull origin main
   # Nginx auto-serves updated files
   ```

**Pros:** Full control, cheaper long-term, good for growth
**Cons:** Requires maintenance, Linux knowledge needed

---

## Domain Setup

### Registrars (Where to buy domain)
- **Namecheap** — cheapest, good for Ghana
- **GoDaddy** — most popular
- **Google Domains** — integrated with Google
- **Local Ghanaian registrars** — fastest support for .com.gh domains

### Connect Domain to Hosting

#### For GitHub Pages:
```
1. In your registrar's DNS settings:
   Type: A
   Hostname: @
   Points to: 185.199.108.153
   185.199.109.153
   185.199.110.153
   185.199.111.153
   
2. Also add CNAME for www:
   Type: CNAME
   Hostname: www
   Points to: yourusername.github.io
   
3. In GitHub, go to Pages settings and add custom domain
   
4. Wait 5-10 minutes for DNS to propagate
```

#### For Vercel:
```
1. In Vercel dashboard, go to Settings > Domains
2. Add domain "example.com"
3. Choose "Use Namecheap" or manual DNS configuration
4. Add nameservers provided by Vercel to your registrar:
   - ns1.vercel-dns.com
   - ns2.vercel-dns.com
5. Wait 24-48 hours for propagation (check with dig example.com)
```

#### For Self-Hosted VPS:
```
1. In registrar's DNS settings, point nameservers to your VPS:
   Type: A
   Hostname: @ (root)
   IPv4: your-server-ip
   
2. Also add www:
   Type: A
   Hostname: www
   IPv4: your-server-ip
   
3. Test DNS propagation:
   dig example.com
   # Should show your server's IP
```

### SSL/HTTPS Certificate

**For GitHub Pages**: Automatic ✓
**For Vercel**: Automatic ✓
**For Self-Hosted**: Use Let's Encrypt (free):
```bash
sudo certbot certonly --standalone -d example.com -d www.example.com
```

---

## Monitoring & Maintenance

### Performance Monitoring

**Lighthouse Audit** (In Chrome DevTools)
1. Open DevTools (F12)
2. Click "Lighthouse"
3. Run audit
4. Target scores:
   - Performance: >90
   - Accessibility: >95
   - Best Practices: >90
   - SEO: >90

**Real User Monitoring** (Optional)
```html
<!-- Add to index.html for performance tracking -->
<script>
  if ('PerformanceObserver' in window) {
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        console.log('Performance:', entry)
      }
    })
    observer.observe({ entryTypes: ['navigation', 'resource'] })
  }
</script>
```

### Database Monitoring

**Check Supabase Usage:**
1. Supabase Dashboard > Settings > Usage
2. Monitor:
   - Database size (limit: 500MB free tier)
   - API requests (unlimited free)
   - Real-time connections (limit: 200 concurrent free)
   - Storage (limit: 1GB free)

**Database Backups:**
- Supabase auto-backs up daily (free)
- Manual backup option in Settings > Backups
- Keep backups for 30 days before cleanup

### Error Tracking

**Browser Console Monitoring:**
```javascript
// Add to js/utils.js for error collection
window.addEventListener('error', (event) => {
  console.error('Unhandled error:', event.error)
  // Optional: send to external service (Sentry, LogRocket)
})

window.addEventListener('unhandledrejection', (event) => {
  console.error('Unhandled promise rejection:', event.reason)
})
```

### Uptime Monitoring

**Use free services:**
- UptimeRobot.com (monitors every 5 minutes)
- StatusPage.io (public status page)
- Pingdom (basic free tier)

Configure to:
1. Check https://example.com every 5 minutes
2. Alert via email if down
3. Display public status page

---

## Troubleshooting

### Site Returns 404 or Blank Page

**Possible causes:**
1. Credentials not updated in `js/supabase.js`
2. Supabase project still initializing (wait 3+ minutes)
3. Network issue accessing Supabase

**Debug:**
```javascript
// Open browser console and run:
// Check if Supabase client loads
import supabase from '/js/supabase.js'
console.log(supabase)

// Check network tab (F12) for failed requests
// Should see successful requests to:
// - https://your-project.supabase.co/auth/v1/...
// - https://your-project.supabase.co/rest/v1/...
```

### Slow Page Loads

**Typical causes:**
- Supabase cold start (first request after idle)
- Large product images without optimization
- Too many concurrent subscriptions

**Solutions:**
```javascript
// Optimize images in storage
// Use 100-200KB JPEG, 80KB PNG max

// Reduce subscriptions in tracking.html
// Only subscribe to current order, not all orders

// Cache frequently accessed data
localStorage.setItem('towns', JSON.stringify(data))
```

### Real-Time Updates Not Working

**Debug steps:**
1. Open browser DevTools > Network > WebSockets
2. Should see connection to `wss://...`
3. If missing, check:
   - Supabase credentials correct
   - RLS policies allow reads
   - Firewall not blocking WebSockets
4. Try:
   ```javascript
   // Manual test in console
   const subscription = supabase
     .channel('orders')
     .on('postgres_changes', 
       { event: '*', schema: 'public', table: 'orders' },
       (payload) => console.log('Update:', payload)
     )
     .subscribe()
   ```

### Cannot Login / "Invalid credentials"

1. Check email/password is correct
2. Verify Supabase Auth is enabled:
   - Supabase > Authentication > Settings
   - "Email" provider should be enabled
3. Check browser console for exact error message
4. Try signup as new user to isolate issue

### Storage Events (Images Not Uploading)

**Check bucket settings:**
1. Supabase > Storage > Buckets
2. Click bucket > Edit
3. Ensure:
   - "PUBLIC" is enabled (or set custom CORS)
   - CORS includes your domain
4. Test with:
   ```bash
   curl -X POST https://your-project.supabase.co/storage/v1/object/product-images/test.jpg \
     -H "Authorization: Bearer YOUR_ANON_KEY" \
     -H "Content-Type: image/jpeg" \
     --data-binary @test.jpg
   ```

### Database Connection Errors

**Common causes & fixes:**
| Error | Solution |
|-------|----------|
| "Too many connections" | Scale up Supabase plan or close idle connections |
| "Row-level security (RLS) blocked" | Check RLS policies allows the operation |
| "relation does not exist" | Verify tables created with SUPABASE_SETUP.md |
| "invalid JWT token" | Credentials mismatch or token expired |

---

## Performance Optimization Checklist

- [ ] Minify JavaScript/CSS (if using build tool in Phase 2)
- [ ] Compress images (Image Optimizer tools)
- [ ] Enable gzip compression on server
- [ ] Set cache headers for static assets (1 year)
- [ ] Lazy-load product images (Intersection Observer API)
- [ ] Reduce Supabase queries (batch when possible)
- [ ] Monitor real-time subscriptions (unsubscribe when done)

## Maintenance Schedule

**Daily:**
- Monitor Uptime Robot / Status Page
- Check error logs (browser console)

**Weekly:**
- Review database usage (Supabase Dashboard)
- Check for failed deployments (GitHub Actions / Vercel)

**Monthly:**
- Lighthouse audit
- Security review (check for hardcoded credentials)
- Backup database (manual)
- Update dependencies (when available)

**Quarterly:**
- Review cost/usage
- Plan feature updates
- Update documentation

---

## Rollback Plan

If deployment breaks production:

**GitHub Pages:**
```bash
git log --oneline
git revert [commit-hash]
git push origin main
# Changes live in 1-2 minutes
```

**Vercel:**
1. Vercel Dashboard > Deployments
2. Find last working deployment
3. Click "Rollback" button
4. Restored immediately

**VPS:**
```bash
cd /var/www/yourwae
git log --oneline
git checkout [previous-commit-hash]
# Nginx auto-serves updated files
```

---

## Security Checklist

- [ ] Never commit Supabase Service Role Key to GitHub
- [ ] Use environment variables for secrets
- [ ] Enable 2FA on GitHub/Vercel/Supabase accounts
- [ ] Regularly update npm dependencies
- [ ] Set strong passwords for all accounts
- [ ] Enable HTTPS everywhere (no HTTP)
- [ ] Review RLS policies quarterly
- [ ] Monitor for suspicious database queries

---

**Need help?** Check [SUPABASE_SETUP.md](SUPABASE_SETUP.md) or open an issue on GitHub.
