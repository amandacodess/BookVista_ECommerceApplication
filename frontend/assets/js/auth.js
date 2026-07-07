/* ============================================================
   auth.js — front-end-only account handling via localStorage.
   NOTE: this is a demo store (no backend, no encryption). It exists
   so the login/register UI is functional without a server.
   ============================================================ */
(function () {
  'use strict';
  const BV = window.BV;
  const USERS = 'bv_users';
  const SESSION = 'bv_session';

  BV.auth = {
    currentUser() {
      return BV.store.get(SESSION, null);
    },
    isLoggedIn() {
      return !!this.currentUser();
    },
    logout() {
      BV.store.remove(SESSION);
    },
    register(username, password) {
      username = (username || '').trim();
      if (!username || !password) throw new Error('Please enter a username and password.');
      const users = BV.store.get(USERS, {});
      if (users[username]) throw new Error('That username is already registered.');
      users[username] = { password };
      BV.store.set(USERS, users);
      BV.store.set(SESSION, { username });
      return { username };
    },
    login(username, password) {
      username = (username || '').trim();
      const users = BV.store.get(USERS, {});
      const user = users[username];
      if (!user || user.password !== password) {
        throw new Error('Invalid username or password. New here? Please register.');
      }
      BV.store.set(SESSION, { username });
      return { username };
    },
  };

  window.__pageInit = function () {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const errorEl = document.getElementById('auth-error');

    function showError(msg) {
      if (errorEl) {
        errorEl.textContent = msg;
        errorEl.style.display = 'block';
      }
    }

    if (loginForm) {
      loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        try {
          BV.auth.login(loginForm.username.value, loginForm.password.value);
          window.location.href = BV.homeUrl;
        } catch (err) {
          showError(err.message);
        }
      });
    }

    if (registerForm) {
      registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        try {
          BV.auth.register(registerForm.username.value, registerForm.password.value);
          BV.toast('Registration successful!');
          setTimeout(() => (window.location.href = BV.homeUrl), 600);
        } catch (err) {
          showError(err.message);
        }
      });
    }
  };
})();
