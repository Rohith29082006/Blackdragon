# Hosting Guide - Blackdragon Community Website

## Overview
Your Blackdragon community website is built with Node.js/Express and can be deployed to various hosting platforms.

## Quick Deploy Options

### 1. **Railway.app** (Recommended - Easiest)
Best for: Simple, quick deployment with free tier available.

**Steps:**
1. Push your code to GitHub: `git push origin main`
2. Go to https://railway.app
3. Click "Create a new project" → "Deploy from GitHub"
4. Select your Blackdragon repository
5. Railway auto-detects Node.js
6. Add environment variable: `PORT=3000`
7. Deploy automatically - Railway generates a public URL

**Cost:** Free tier includes 500 hours/month (enough for a small community site)

---

### 2. **Render.com**
Best for: Very easy setup with free tier.

**Steps:**
1. Push code to GitHub
2. Go to https://render.com
3. Click "New +" → "Web Service"
4. Connect GitHub account and select repository
5. Configure:
   - Environment: Node
   - Build command: `npm install`
   - Start command: `node server.js`
6. Deploy

**Cost:** Free tier available (may sleep after 15 min inactivity)

---

### 3. **Heroku** (Classic option)
**Steps:**
1. Install Heroku CLI: `npm i -g heroku`
2. Login: `heroku login`
3. Create app: `heroku create blackdragon-community`
4. Deploy: `git push heroku main`
5. View live: `heroku open`

**Cost:** Free tier discontinued (paid only now)

---

### 4. **Replit** (For testing)
Best for: Quick testing without leaving browser.

**Steps:**
1. Go to https://replit.com
2. Click "Create" → Import from GitHub → paste repo URL
3. Click "Run"
4. Replit generates a public URL automatically

**Cost:** Free tier available

---

## Manual Setup (Your Own Server/VPS)

### Requirements
- Ubuntu 20.04+ or CentOS 8+
- Node.js 16+ installed
- npm installed
- Domain name (optional)

### Installation Steps

```bash
# SSH into your server
ssh user@your-server-ip

# Clone repository
git clone https://github.com/Rohith29082006/Blackdragon.git
cd Blackdragon

# Install dependencies
npm install

# Start server
node server.js
```

### Using PM2 (Process Manager)

```bash
# Install PM2 globally
npm install -g pm2

# Start with PM2
pm2 start server.js --name "blackdragon"

# Auto-restart on reboot
pm2 startup
pm2 save

# Monitor
pm2 monit
```

### Using Nginx (Reverse Proxy)

Create `/etc/nginx/sites-available/blackdragon`:

```nginx
server {
  listen 80;
  server_name yourdomain.com www.yourdomain.com;
  
  location / {
    proxy_pass http://localhost:3000;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection 'upgrade';
    proxy_set_header Host $host;
    proxy_cache_bypass $http_upgrade;
  }
}
```

Enable & restart:
```bash
ln -s /etc/nginx/sites-available/blackdragon /etc/nginx/sites-enabled/
nginx -t
systemctl restart nginx
```

### SSL/HTTPS Setup (Free with Let's Encrypt)

```bash
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d yourdomain.com
```

---

## Environment Configuration

Create `.env` file in project root:

```
PORT=3000
NODE_ENV=production
SECRET_KEY=your-secure-secret-key-here
```

Update `server.js` to use environment variables:

```javascript
require('dotenv').config();
const PORT = process.env.PORT || 3000;
const SECRET = process.env.SECRET_KEY || 'change-me';
```

Install dotenv: `npm install dotenv`

---

## Database Upgrade (Future)

Current setup uses file-based JSON storage. For scale:

### Upgrade to MongoDB:
```bash
npm install mongoose
```

Benefits:
- Handle 1000+ concurrent users
- Better search/filtering
- Automatic backups

---

## Domain Setup

1. Buy domain (GoDaddy, Namecheap, etc.)
2. Point domain to hosting:
   - **Railway/Render:** Add CNAME record pointing to their domain
   - **Your VPS:** Point A record to server IP
3. Wait 24-48 hours for DNS propagation

Example DNS records:
```
Type: A
Name: @
Value: your.server.ip

Type: CNAME
Name: www
Value: @
```

---

## Monitoring & Updates

### Check Server Health
```bash
curl http://localhost:3000
curl http://localhost:3000/api/members
```

### View Logs
```bash
# Local
pm2 logs blackdragon

# Railway/Render: Check dashboard logs
```

### Update Code
```bash
git pull origin main
npm install
pm2 restart blackdragon
```

---

## Recommended Checklist

- [ ] Choose hosting platform
- [ ] Update Discord invite link in all HTML files (replace `your-discord-link`)
- [ ] Change session secret in server.js
- [ ] Set up custom domain
- [ ] Enable HTTPS/SSL
- [ ] Set up automatic backups of `/data` folder
- [ ] Monitor server usage

---

## Troubleshooting

**Port already in use:**
```bash
lsof -i :3000
kill -9 <PID>
```

**Server won't start:**
```bash
npm install
node server.js
```

**Chat/data not persisting:**
- Check `/data` folder exists with proper permissions
- Ensure write permissions: `chmod 755 data/`

---

## Free Tier Comparison

| Platform | Free Tier | Limit | Best For |
|----------|-----------|-------|----------|
| Railway | 500 hours/month | 512 MB RAM | Small communities |
| Render | Yes | Sleeps after 15 min | Testing, low traffic |
| Replit | Yes | Limited resources | Quick demos |
| Heroku | No longer free | - | Legacy projects |
| Your VPS | Cost varies | Unlimited | Production, scale |

---

## Support

For issues with your specific hosting platform, consult their documentation:
- Railway: https://docs.railway.app
- Render: https://render.com/docs
- Heroku: https://devcenter.heroku.com

Good luck! 🚀
