# Blackdragon Community Website - Quick Start

## ✅ What's Implemented

### Public Features
- 🏠 **Home Page** - Hero section with member counter, announcements preview, Discord link
- 💬 **Public Chat** - Real-time community chat (guests welcome, auto-refresh every 3 seconds)
- 📢 **Announcements** - Community announcements view
- ℹ️ **About Page** - Mission statement and features
- 👤 **User Profiles** - Login-based user profiles with role detection
- 🔗 **Links Manager** - Quick access links (admin only to manage)
- 🎮 **Discord Integration** - Links throughout site to your Discord server

### Admin Features
- 📋 **Admin Panel** - Create/delete announcements, manage chat, manage links
- 🔐 **Authentication** - Secure login system (admin/password)
- 💾 **Persistence** - All data saved to `/data` folder (JSON files)
- 📊 **Visitor Counter** - Automatic tracking of unique visitors

---

## 🚀 Deploy to Production (Pick One)

### **Option A: Railway (Recommended)**
```bash
1. Push to GitHub
2. Go to railway.app → Connect GitHub
3. Select this repository
4. Click Deploy
5. Get your public URL
```
Takes 2 minutes, completely free tier available.

### **Option B: Render**
```bash
1. Go to render.com
2. Click "New" → "Web Service"
3. Connect GitHub, select repo
4. Auto-deploys on git push
```

### **Option C: Your Own Server**
See [HOSTING.md](./HOSTING.md) for full setup guide.

---

## 🔧 Local Development

```bash
# Install dependencies
npm install

# Run server
node server.js

# Visit http://localhost:3000
```

### Test Credentials
- **Admin:** username=`admin` password=`password`
- **Guest:** Just visit, no login needed for chat

---

## ⚙️ Configuration

### Update Discord Link
Replace `https://discord.gg/your-discord-link` in all HTML files with your actual Discord invite.

Files to update:
- `public/home.html`
- `public/about.html`
- `public/announcements.html`
- `public/profile.html`
- `public/chat.html`
- `public/admin.html`

### Change Admin Password
Edit `server.js` line ~116:
```javascript
if (username === 'admin' && password === 'password'){
```

---

## 📁 Project Structure

```
/workspaces/Blackdragon/
├── server.js              # Express backend
├── public/
│   ├── home.html         # Landing page
│   ├── chat.html         # Public chat (NEW!)
│   ├── announcements.html
│   ├── about.html
│   ├── profile.html
│   ├── admin.html        # Admin panel
│   ├── login.html
│   ├── css/style.css     # Professional dark theme
│   └── js/app.js         # Shared utilities
└── data/
    ├── announcements.json
    ├── chat.json        # Chat messages (NEW!)
    ├── links.json       # Quick links
    └── visitors.json    # Visitor counter
```

---

## 💡 Features Guide

### Public Chat
- Anyone can post messages (no login required)
- Messages auto-refresh every 3 seconds
- Shows username (or "guest" if not logged in)
- Unlimited message history (last 50 shown for performance)

### Admin Chat
- Admins can see & manage the same chat
- Also can manage announcements and links
- Access via `/admin` (requires login)

### Visitor Counter
- Auto-increments first visit per session
- Shows on home page and about page
- Displayed as "member count" in `/api/members`

---

## 🔐 Security

- XSS Protection: All user input HTML-escaped
- Session-based auth with express-session
- File-based storage with proper permissions
- HTTPS ready (configure with reverse proxy)

---

## 📈 Next Steps (Optional)

1. **Upgrade to MongoDB** - For better scalability
2. **Add Email Notifications** - Announce via email
3. **Member Profiles** - Let users customize profiles
4. **Search & Filtering** - For announcements/chat
5. **Dark/Light Theme Toggle** - User preference
6. **Mobile App** - React Native wrapper

---

## 🆘 Troubleshooting

**Chat not showing?**
- Refresh browser (F5)
- Check browser console (F12) for errors
- Verify server running: `ps aux | grep node`

**Can't login?**
- Default is `admin`/`password`
- Check server logs for errors

**Data not saving?**
- Check `/data` folder exists
- Verify write permissions: `chmod 755 data/`

---

## 📞 Support

See [HOSTING.md](./HOSTING.md) for detailed hosting documentation and troubleshooting.

---

**Ready to go live?** Choose your hosting platform above and deploy in minutes! 🎉
