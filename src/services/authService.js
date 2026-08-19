/**
 * Frontend Demo Authentication Service for BeachSafe
 * Powered by LocalStorage for session & user persistence.
 * Note: For production, replace this layer with secure backend API & JWT authentication.
 */

const SESSION_KEY = 'beachsafe_auth_session';
const USERS_KEY = 'beachsafe_registered_users';

// Initialize default demo user in storage if not existing
function getRegisteredUsers() {
  try {
    const data = localStorage.getItem(USERS_KEY);
    if (!data) {
      const defaultUsers = [
        { name: 'Alex Morgan', email: 'alex@example.com', password: 'password123' },
        { name: 'Sarah Chen', email: 'sarah@example.com', password: 'password123' }
      ];
      localStorage.setItem(USERS_KEY, JSON.stringify(defaultUsers));
      return defaultUsers;
    }
    return JSON.parse(data);
  } catch (e) {
    console.error('Failed to read users from localStorage', e);
    return [];
  }
}

export function getCurrentUser() {
  try {
    const data = localStorage.getItem(SESSION_KEY);
    return data ? JSON.parse(data) : null;
  } catch (e) {
    console.error('Failed to read auth session', e);
    return null;
  }
}

export function isAuthenticated() {
  const user = getCurrentUser();
  return !!user;
}

export function login(email, password) {
  const users = getRegisteredUsers();
  const found = users.find(
    u => u.email.toLowerCase().trim() === email.toLowerCase().trim() && u.password === password
  );

  if (!found) {
    // If not found in stored list, allow login with any valid formatted email/password for demo simplicity
    if (email && password && password.length >= 6) {
      const demoUser = {
        name: email.split('@')[0].replace('.', ' ').replace(/^./, str => str.toUpperCase()),
        email: email.trim(),
        isGuest: false,
        loginTime: new Date().toISOString()
      };
      localStorage.setItem(SESSION_KEY, JSON.stringify(demoUser));
      return { success: true, user: demoUser };
    }
    return { success: false, message: 'Invalid email or password. Password must be at least 6 characters.' };
  }

  const sessionUser = {
    name: found.name,
    email: found.email,
    isGuest: false,
    loginTime: new Date().toISOString()
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
  return { success: true, user: sessionUser };
}

export function register(name, email, password) {
  const users = getRegisteredUsers();
  const existing = users.find(u => u.email.toLowerCase().trim() === email.toLowerCase().trim());
  
  if (existing) {
    return { success: false, message: 'An account with this email address already exists.' };
  }

  const newUser = { name: name.trim(), email: email.trim(), password };
  users.push(newUser);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));

  // Automatically log in newly registered user
  const sessionUser = {
    name: newUser.name,
    email: newUser.email,
    isGuest: false,
    loginTime: new Date().toISOString()
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
  return { success: true, user: sessionUser };
}

export function loginAsGuest() {
  const guestUser = {
    name: 'Guest Explorer',
    email: 'guest@beachsafe.local',
    isGuest: true,
    loginTime: new Date().toISOString()
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(guestUser));
  return guestUser;
}

export function logout() {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch (e) {
    console.error('Failed to logout', e);
  }
}
