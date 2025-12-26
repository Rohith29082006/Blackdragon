# Blackdragon Community Platform - Quick Reference Card

## 🚀 One-Click Deploy Links

### Railway (Easiest)
https://railway.app → Connect GitHub → Deploy

### Render
https://render.com → New Web Service → Connect GitHub → Deploy

### Replit (For testing)
https://replit.com → Import from GitHub

---

## 🔗 Site URLs

### Local Testing
- **Home:** http://localhost:3000
- **Chat:** http://localhost:3000/chat
- **Announcements:** http://localhost:3000/announcements
- **About:** http://localhost:3000/about
- **Login:** http://localhost:3000/login
- **Profile:** http://localhost:3000/profile (after login)
- **Admin:** http://localhost:3000/admin (admin login)

### APIs
- **Get messages:** `GET /api/chat`
- **Post message:** `POST /api/chat` + `{"message":"text"}`
- **Get announcements:** `GET /api/announcements`
- **Get members:** `GET /api/members`
- **Get current user:** `GET /api/user`

---

## 🔑 Demo Credentials

**Admin User:**
- Username: `admin`
- Password: `password`

**Guest:**
- No login needed (shows as "guest" in chat)

---

## 📁 Key Files

| File | Purpose |
|------|---------|
| `server.js` | Express backend (190 lines) |
| `public/chat.html` | Public chat page (NEW) |
| `public/admin.html` | Admin panel |
| `public/home.html` | Landing page |
| `data/chat.json` | Stores chat messages |
| `README.md` | Main documentation |
| `QUICKSTART.md` | Quick setup guide |
| `HOSTING.md` | Deployment guide |

---

## ⚡ Common Commands

```bash
# Start server
node server.js

# Kill server
pkill -f 'node server'

# Check if running
ps aux | grep 'node server'

# Test API
curl http://localhost:3000/api/chat

# View chat messages
curl http://localhost:3000/api/chat | jq

# Send message
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"Hello!"}'

# Push to GitHub
git add .
git commit -m "message"
git push origin main
```

---

## 🎯 Deployment Steps

### Step 1: Prepare Code
```bash
git add .
git commit -m "Add public chat feature"
git push origin main
```

### Step 2: Choose Platform

**Railway (Recommended):**
1. Go to railway.app
2. Login with GitHub
3. Click "Create Project"
4. Select "Deploy from GitHub"
5. Choose Blackdragon repo
6. Click Deploy
7. Wait 2-3 minutes
8. Get your public URL

**Render:**
1. Go to render.com
2. Click "New +" → "Web Service"
3. Connect GitHub
4. Select Blackdragon repo
5. Configure build command: `npm install`
6. Configure start command: `node server.js`
7. Deploy

### Step 3: Configure
1. Update Discord invite link in HTML files
2. Change admin password (optional)
3. Set up custom domain (optional)
4. Share public URL with community

---

## ✅ What's Included

- ✅ Public chat (anyone can post)
- ✅ Announcements system
- ✅ User profiles
- ✅ Admin panel
- ✅ Member counter
- ✅ Discord integration
- ✅ Professional dark theme
- ✅ Mobile responsive
- ✅ XSS protection
- ✅ Session authentication

---

## 📞 Need Help?

1. **Local Issues?** Check `QUICKSTART.md`
2. **Deployment?** See `HOSTING.md`
3. **Features?** Check `README.md`
4. **Implementation?** See `IMPLEMENTATION.md`
5. **Server not running?** `node server.js`
6. **Chat not loading?** Refresh browser + check console (F12)

---

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| Port 3000 in use | `lsof -i :3000` then `kill -9 <PID>` |
| Chat not loading | Refresh browser, check `/api/chat` |
| Can't login | Admin user is `admin`/`password` |
| Data not saving | Check `/data` folder permissions |
| Server won't start | `npm install` then `node server.js` |

---

## 🎉 You're Ready!

Your community platform is fully functional and ready to deploy.

**Next step:** Choose a hosting platform and go live! 🚀

---

**Questions?** Check the documentation files (QUICKSTART.md, HOSTING.md, IMPLEMENTATION.md) or review the README.md for detailed information.
