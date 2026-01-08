// Settings Module

import { call } from './tauri.js';

// DOM Elements
const settingsBtn = document.getElementById('settings-btn');
const settingsModal = document.getElementById('settings-modal');
const settingsApiKeyInput = document.getElementById('settings-api-key');
const settingsCancelBtn = document.getElementById('settings-cancel');
const settingsSaveBtn = document.getElementById('settings-save');

async function openSettings() {
  try {
    const res = await call('get_settings');
    if (res.success && res.data) {
      settingsApiKeyInput.value = res.data.api_key || '';
    }
  } catch (e) {
    // Settings load failed, continue with empty form
  }
  settingsModal.style.display = 'flex';
}

function closeSettings() {
  settingsModal.style.display = 'none';
}

async function saveSettings() {
  const apiKey = settingsApiKeyInput.value.trim();

  if (!apiKey) {
    alert('Bitte gib einen API Key ein.');
    return;
  }

  try {
    const res = await call('save_settings', {
      apiKey: apiKey,
    });

    if (res.success) {
      closeSettings();
      alert('Einstellungen gespeichert.');
    } else {
      alert(`Fehler: ${res.error}`);
    }
  } catch (e) {
    alert(`Fehler: ${e}`);
  }
}

function setupEventListeners() {
  settingsBtn.addEventListener('click', openSettings);
  settingsCancelBtn.addEventListener('click', closeSettings);
  settingsSaveBtn.addEventListener('click', saveSettings);

  settingsModal.addEventListener('click', (e) => {
    if (e.target === settingsModal) {
      closeSettings();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && settingsModal.style.display === 'flex') {
      closeSettings();
    }
  });
}

export function initSettings() {
  setupEventListeners();
}
