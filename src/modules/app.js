// Main App Module

import { call } from './tauri.js';
import { state, setReady } from './state.js';
import { showMainAppScreen } from './ui.js';

// DOM Elements
const titleEl = document.getElementById('title');
const statusEl = document.getElementById('status');
const welcomeEl = document.getElementById('welcome-message');

export async function startApp() {
  showMainAppScreen();
  setReady(true);

  try {
    const statusRes = await call('get_status');
    if (statusRes.success && statusRes.data) {
      titleEl.textContent = statusRes.data.app_name || 'App';
      statusEl.textContent = 'Online';
      statusEl.className = 'status online';
      welcomeEl.textContent = 'Bereit!';
    }
  } catch (e) {
    statusEl.textContent = 'Offline';
    statusEl.className = 'status offline';
    welcomeEl.textContent = 'Backend-Verbindung fehlgeschlagen.';
  }
}

export function initApp() {
  // Add your app-specific event listeners here
}
