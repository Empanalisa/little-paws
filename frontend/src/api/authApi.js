import {
  ApiError,
  request,
  requireUser,
  setSession,
  clearSession,
  toPublicUser,
  newId,
} from './client';

// POST /api/auth/register
export function register(username, password) {
  return request('POST', '/api/auth/register', (db) => {
    const name = String(username || '').trim();
    const pass = String(password || '');

    if (name.length < 3) {
      throw new ApiError(400, 'Username must be at least 3 characters.');
    }
    if (pass.length < 6) {
      throw new ApiError(400, 'Password must be at least 6 characters.');
    }

    const taken = db.users.some(
      (u) => u.username.toLowerCase() === name.toLowerCase()
    );
    if (taken) {
      throw new ApiError(409, 'That username is already taken.');
    }

    const user = {
      id: newId(),
      username: name,
      password: pass,
      createdAt: new Date().toISOString(),
    };
    db.users.push(user);

    setSession(user.id); // registering also logs you in
    return toPublicUser(user);
  });
}

// POST /api/auth/login
export function login(username, password) {
  return request('POST', '/api/auth/login', (db) => {
    const name = String(username || '').trim().toLowerCase();

    const user = db.users.find(
      (u) => u.username.toLowerCase() === name && u.password === password
    );
    if (!user) {
      throw new ApiError(401, 'Username or password is incorrect.');
    }

    setSession(user.id);
    return toPublicUser(user);
  });
}

// POST /api/auth/logout
export function logout() {
  return request('POST', '/api/auth/logout', () => {
    clearSession();
    return { ok: true };
  });
}

// GET /api/auth/me
export function getCurrentUser() {
  return request('GET', '/api/auth/me', (db) => {
    return toPublicUser(requireUser(db));
  });
}