// Professional client-side app
async function api(path, opts = {}) {
  const res = await fetch(path, Object.assign({
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json' }
  }, opts));
  return res.json();
}

// Escape HTML to prevent XSS
function escapeHtml(s) {
  if (!s) return '';
  const div = document.createElement('div');
  div.textContent = s;
  return div.innerHTML;
}

// Format date nicely
function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

// Load and render announcements
async function loadAnnouncements() {
  const el = document.getElementById('ann-list');
  if (!el) return;
  
  try {
    const list = await api('/api/announcements');
    el.innerHTML = '';
    
    if (!list || list.length === 0) {
      el.innerHTML = '<div class="empty-state"><p>No announcements yet. Check back soon!</p></div>';
      return;
    }
    
    const isGrid = el.classList.contains('announcements-grid');
    
    list.forEach(a => {
      const item = document.createElement('div');
      item.className = isGrid ? 'card' : 'announcement-item';
      item.innerHTML = `
        <h3>${escapeHtml(a.title)}</h3>
        <p>${escapeHtml(a.content)}</p>
        <div class="${isGrid ? 'card-time' : 'announcement-time'}">${formatDate(a.createdAt)}</div>
      `;
      el.appendChild(item);
    });
  } catch (e) {
    el.innerHTML = '<div class="empty-state"><p>Error loading announcements</p></div>';
  }
}

// Handle login form submission
async function submitLogin(e) {
  e.preventDefault();
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  
  try {
    const res = await api('/api/login', {
      method: 'POST',
      body: JSON.stringify({ username, password })
    });
    
    if (res && res.ok && res.user) {
      window.location = res.user.role === 'admin' ? '/admin' : '/announcements';
    } else {
      alert('Login failed');
    }
  } catch (e) {
    alert('Error: ' + e.message);
  }
}

// Initialize event listeners
document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('login-form');
  if (loginForm) loginForm.addEventListener('submit', submitLogin);
  
  const annList = document.getElementById('ann-list');
  if (annList) loadAnnouncements();
});
