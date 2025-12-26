const express = require('express');
const session = require('express-session');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const DATA_FILE = path.join(__dirname, 'data', 'announcements.json');

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use(session({ secret: 'change-me', resave: false, saveUninitialized: true }));

// Track unique visitors
app.use((req, res, next) => {
  if (!req.session.visited) {
    req.session.visited = true;
    incrementVisitors();
  }
  next();
});

function loadAnnouncements(){
  try{
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(raw || '[]');
  }catch(e){
    return [];
  }
}

function saveAnnouncements(list){
  fs.writeFileSync(DATA_FILE, JSON.stringify(list, null, 2), 'utf8');
}

const VISITORS_FILE = path.join(__dirname, 'data', 'visitors.json');
function loadVisitors(){
  try{
    const raw = fs.readFileSync(VISITORS_FILE, 'utf8');
    return JSON.parse(raw || '{"count":0}');
  }catch(e){
    return { count: 0 };
  }
}
function saveVisitors(data){
  fs.writeFileSync(VISITORS_FILE, JSON.stringify(data, null, 2), 'utf8');
}
function incrementVisitors(){
  const data = loadVisitors();
  data.count = (data.count || 0) + 1;
  saveVisitors(data);
  return data.count;
}

const CHAT_FILE = path.join(__dirname, 'data', 'chat.json');
function loadChat(){
  try{
    const raw = fs.readFileSync(CHAT_FILE, 'utf8');
    return JSON.parse(raw || '[]');
  }catch(e){
    return [];
  }
}
function saveChat(data){
  fs.writeFileSync(CHAT_FILE, JSON.stringify(data, null, 2), 'utf8');
}

const LINKS_FILE = path.join(__dirname, 'data', 'links.json');
function loadLinks(){
  try{
    const raw = fs.readFileSync(LINKS_FILE, 'utf8');
    return JSON.parse(raw || '[]');
  }catch(e){
    return [];
  }
}
function saveLinks(data){
  fs.writeFileSync(LINKS_FILE, JSON.stringify(data, null, 2), 'utf8');
}

// Serve static HTML pages from /public
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'public', 'home.html')));
app.get('/login', (req, res) => res.sendFile(path.join(__dirname, 'public', 'login.html')));
app.get('/about', (req, res) => res.sendFile(path.join(__dirname, 'public', 'about.html')));
app.get('/announcements', (req, res) => res.sendFile(path.join(__dirname, 'public', 'announcements.html')));
app.get('/chat', (req, res) => res.sendFile(path.join(__dirname, 'public', 'chat.html')));
app.get('/profile', (req, res) => res.sendFile(path.join(__dirname, 'public', 'profile.html')));
app.get('/admin', ensureAdmin, (req, res) => res.sendFile(path.join(__dirname, 'public', 'admin.html')));

// API endpoints for client-side JS
app.get('/api/announcements', (req, res) => {
  res.json(loadAnnouncements());
});

app.get('/api/user', (req, res) => {
  res.json({ user: req.session.user || null });
});

app.get('/api/members', (req, res) => {
  const data = loadVisitors();
  res.json({ count: data.count || 0 });
});

app.post('/api/login', (req, res) => {
  const { username, password } = req.body || {};
  if (username === 'admin' && password === 'password'){
    req.session.user = { name: 'admin', role: 'admin' };
    return res.json({ ok: true, user: req.session.user });
  }
  req.session.user = { name: username || 'guest', role: 'member' };
  res.json({ ok: true, user: req.session.user });
});

app.get('/logout', (req, res) => {
  req.session.destroy(() => res.redirect('/login'));
});

function ensureAdmin(req, res, next){
  if (req.session.user && req.session.user.role === 'admin') return next();
  res.status(403).json({ error: 'forbidden' });
}

app.post('/api/admin/announce', ensureAdmin, (req, res) => {
  const { title, content } = req.body || {};
  const list = loadAnnouncements();
  const item = { id: Date.now().toString(), title: title || 'Untitled', content: content || '', createdAt: new Date().toISOString() };
  list.unshift(item);
  saveAnnouncements(list);
  res.json({ ok: true, item });
});

app.post('/api/admin/delete', ensureAdmin, (req, res) => {
  const { id } = req.body || {};
  let list = loadAnnouncements();
  list = list.filter(a => a.id !== id);
  saveAnnouncements(list);
  res.json({ ok: true });
});

// Chat endpoints
app.get('/api/chat', (req, res) => {
  const messages = loadChat();
  res.json(messages.slice(-50)); // Last 50 messages
});

app.post('/api/chat', (req, res) => {
  const { message } = req.body || {};
  if (!message) return res.status(400).json({ error: 'empty message' });
  
  const messages = loadChat();
  const userName = req.session.user ? req.session.user.name : 'guest';
  const msg = {
    id: Date.now().toString(),
    user: userName,
    message: message,
    timestamp: new Date().toISOString()
  };
  messages.push(msg);
  saveChat(messages);
  res.json({ ok: true, msg });
});

// Links endpoints
app.get('/api/links', (req, res) => {
  res.json(loadLinks());
});

app.post('/api/admin/links', ensureAdmin, (req, res) => {
  const { title, url } = req.body || {};
  if (!title || !url) return res.status(400).json({ error: 'missing fields' });
  
  const links = loadLinks();
  const link = { id: Date.now().toString(), title, url };
  links.push(link);
  saveLinks(links);
  res.json({ ok: true, link });
});

app.post('/api/admin/links/delete', ensureAdmin, (req, res) => {
  const { id } = req.body || {};
  let links = loadLinks();
  links = links.filter(l => l.id !== id);
  saveLinks(links);
  res.json({ ok: true });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=>console.log(`Server running on http://localhost:${PORT}`));
