import { create } from "zustand";

// Basic JSON helpers
function load(key, def) {
try { const x = localStorage.getItem(key); return x ? JSON.parse(x) : def; } catch { return def; }
}
function save(key, val) {
try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
}

// Build a per-user localStorage key, like "likes:alice@example.com"
function keyFor(name, user) {
if (!user) return null;
const id = user.email || user.id || "";
return name + ":" + id;
}

function loadScoped(name, user, defVal) {
const k = keyFor(name, user);
if (!k) return defVal;
try {
const v = localStorage.getItem(k);
return v ? JSON.parse(v) : defVal;
} catch { return defVal; }
}

function saveScoped(name, user, val) {
const k = keyFor(name, user);
if (!k) return;
try { localStorage.setItem(k, JSON.stringify(val)); } catch {}
}

// Initialize store with user and their scoped data (if any)
const initialUser = load("user", null);
const initialLikes = initialUser ? loadScoped("likes", initialUser, {}) : {};
const initialSaves = initialUser ? loadScoped("saves", initialUser, {}) : {};
const initialShares = initialUser ? loadScoped("shares", initialUser, []) : [];
const initialPath = initialUser ? loadScoped("path", initialUser, []) : [];

const useAppStore = create((set, get) => ({
// Auth/user
user: initialUser,

// Per-user state (all empty if logged out)
likes: initialLikes, // { [id]: { id, title?, durationMonths?, type? } }
saves: initialSaves, // { [id]: { id, title?, durationMonths?, type? } }
shares: initialShares, // [ { id, title, url, date } ]
path: initialPath, // [ { id, title, durationMonths, done } ]

// Login: set user, then load this user's scoped lists
login: (user) => {
save("user", user);
const likes = loadScoped("likes", user, {});
const saves = loadScoped("saves", user, {});
const shares = loadScoped("shares", user, []);
const path = loadScoped("path", user, []);
set({ user, likes, saves, shares, path });
},

// Logout: clear user and in-memory lists (so UI shows nothing); keep per-user data in storage
logout: () => {
save("user", null);
set({
user: null,
likes: {},
saves: {},
shares: [],
path: [],
});
},

// Profile updates persist only the user object
updateProfile: (patch) => {
const user = { ...(get().user || {}), ...patch };
save("user", user);
set({ user });
},

// Likes
toggleLike: (id, item) => {
const user = get().user;
if (!user) return; // safety: auth gate should block already
const likes = { ...get().likes };
if (likes[id]) delete likes[id];
else likes[id] = { id, ...(item || {}) };
saveScoped("likes", user, likes);
set({ likes });
},

// Saves
toggleSave: (id, item) => {
const user = get().user;
if (!user) return;
const saves = { ...get().saves };
if (saves[id]) delete saves[id];
else saves[id] = { id, ...(item || {}) };
saveScoped("saves", user, saves);
set({ saves });
},

// Shares
addShare: (share) => {
const user = get().user;
if (!user) return;
const shares = [...get().shares, { ...share, date: new Date().toISOString() }];
saveScoped("shares", user, shares);
set({ shares });
},

// My Path
addToPath: (item) => {
const user = get().user;
if (!user) return;
const exists = get().path.find(p => p.id === item.id);
if (exists) return;
const path = [...get().path, { ...item, done: false }];
saveScoped("path", user, path);
set({ path });
},
removeFromPath: (id) => {
const user = get().user;
if (!user) return;
const path = get().path.filter(p => p.id !== id);
saveScoped("path", user, path);
set({ path });
},
markDone: (id, done) => {
const user = get().user;
if (!user) return;
const path = get().path.map(p => p.id === id ? { ...p, done } : p);
saveScoped("path", user, path);
set({ path });
},
clearPath: () => {
const user = get().user;
if (!user) return;
saveScoped("path", user, []);
set({ path: [] });
}
}));

export default useAppStore;