// Main Entry Point
// Modular architecture - each feature in its own module

import { initTauri, call } from './modules/tauri.js';
import { initOnboarding, showOnboarding, setOnFinishCallback } from './modules/onboarding.js';
import { initApp, startApp } from './modules/app.js';
import { initSettings } from './modules/settings.js';

async function init() {
  // Initialize all modules
  initOnboarding();
  initApp();
  initSettings();

  // Connect onboarding finish to startApp (avoids circular dep)
  setOnFinishCallback(startApp);

  // Wait for Tauri
  const tauriReady = await initTauri();

  if (!tauriReady) {
    showOnboarding();
    return;
  }

  try {
    const res = await call('check_onboarding');

    if (res.success && res.data) {
      if (res.data.needs_onboarding) {
        showOnboarding();
      } else {
        const initRes = await call('init_backend');
        if (initRes.success) {
          await startApp();
        } else {
          showOnboarding();
        }
      }
    } else {
      showOnboarding();
    }
  } catch (e) {
    console.error('Init error:', e);
    showOnboarding();
  }
}

init();
