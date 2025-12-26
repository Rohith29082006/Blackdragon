# Blackdragon Community Platform 🚀

A professional, feature-rich community website with announcements, public chat, user profiles, and admin panel.

## ✨ Features

### Public Features
- 🏠 **Home Page** — Hero section with member counter and latest announcements
- 💬 **Public Chat** — Real-time community chat (guests welcome, auto-refresh every 3 seconds)
- 📢 **Announcements** — View and stay updated with community announcements
- ℹ️ **About Page** — Mission statement, features, and community info
- 👤 **User Profiles** — Login-based profiles with role detection
- 🔗 **Quick Links** — Access important community links
- 🎮 **Discord Integration** — Links to Discord server throughout site
- 📊 **Member Counter** — Automatic tracking of community growth

### Admin Features
- 📋 **Admin Panel** — Create/delete announcements, manage chat, manage links
- 💬 **Admin Chat** — Separate admin messaging area
- 🔐 **Secure Authentication** — Session-based login system
- 💾 **Persistent Storage** — All data saved to JSON files
- ⚡ **Real-time Updates** — Auto-refresh chat and announcements

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start server
node server.js

# Open browser
http://localhost:3000
```

### Demo Credentials
- **Admin:** username=`admin` password=`password`
- **Guest:** Just visit, no login needed for chat

## 📋 Pages
- `/` — Home page with announcements and member counter
- `/chat` — Public community chat
- `/announcements` — All announcements
- `/about` — About the community
- `/profile` — User profile (after login)
- `/admin` — Admin panel (admin login required)
- `/login` — Login page

## 🛠️ Tech Stack
- **Backend:** Node.js + Express 4.18.2
- **Frontend:** HTML5 + CSS3 + Vanilla JavaScript
- **Storage:** File-based JSON in `/data` folder
- **Authentication:** express-session with role-based access
- **Design:** Professional dark theme with glassmorphism effects

## 📊 Project Structure
```
/workspaces/Blackdragon/
├── server.js                  # Express backend
├── public/
│   ├── home.html             # Landing page
│   ├── chat.html             # Public chat
│   ├── announcements.html
│   ├── about.html
│   ├── profile.html
│   ├── admin.html            # Admin panel
│   ├── login.html
│   ├── css/style.css         # Dark theme styling
│   └── js/app.js             # Shared utilities
├── data/
│   ├── announcements.json
│   ├── chat.json
│   ├── links.json
│   └── visitors.json
├── HOSTING.md                # Deployment guide
└── QUICKSTART.md             # Quick setup guide
```

## 🌐 Deploy to Production

### Railway (Recommended - Easiest)
1. Push to GitHub
2. Go to [railway.app](https://railway.app)
3. Connect GitHub → Select repo → Deploy
4. Get your public URL instantly

### Render
1. Go to [render.com](https://render.com)
2. New Web Service → Connect GitHub → Deploy

### Your Own Server
See [HOSTING.md](./HOSTING.md) for detailed setup with Nginx, PM2, SSL, etc.

## 📖 Documentation
- [QUICKSTART.md](./QUICKSTART.md) — Quick setup guide
- [HOSTING.md](./HOSTING.md) — Complete hosting and deployment guide

## 🔐 Security
- XSS protection via HTML escaping
- Session-based authentication
- Role-based access control
- HTTPS ready (with reverse proxy)

## 🚀 Next Steps
1. Update Discord invite link in HTML files (replace `your-discord-link`)
2. Change admin password in `server.js`
3. Deploy to production using one of the hosting options
4. Share your community link with members!

## 📈 Scalability
Current setup uses file-based JSON storage, suitable for communities up to 1000+ members. For larger scale:
- Upgrade to MongoDB for better performance
- Add Redis caching for real-time features
- Implement WebSockets for instant chat

## 🆘 Support & Troubleshooting
See [HOSTING.md](./HOSTING.md) for troubleshooting and platform-specific issues.

