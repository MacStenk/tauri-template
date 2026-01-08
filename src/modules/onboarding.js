// Onboarding Flow Module

import { call } from './tauri.js';
import { showOnboardingScreen, showStep, getSteps } from './ui.js';

// DOM Elements
const apiKeyInput = document.getElementById('api-key');
const finishSetupBtn = document.getElementById('finish-setup');

// Will be set by main.js to avoid circular dep
let onFinishCallback = null;

export function setOnFinishCallback(callback) {
  onFinishCallback = callback;
}

export function showOnboarding() {
  const { stepSetup } = getSteps();
  showOnboardingScreen();
  showStep(stepSetup);
}

async function handleFinishSetup() {
  const { stepSetup, stepLoading } = getSteps();
  const apiKey = apiKeyInput.value.trim();

  if (!apiKey) {
    alert('Bitte gib einen API Key ein.');
    return;
  }

  showStep(stepLoading);

  try {
    const saveRes = await call('save_settings', {
      apiKey: apiKey,
    });

    if (!saveRes.success) {
      throw new Error(saveRes.error || 'Einstellungen konnten nicht gespeichert werden');
    }

    const completeRes = await call('complete_onboarding');

    if (!completeRes.success) {
      throw new Error(completeRes.error || 'Backend konnte nicht initialisiert werden');
    }

    if (onFinishCallback) {
      await onFinishCallback();
    }

  } catch (e) {
    console.error('Onboarding error:', e);
    showStep(stepSetup);
    alert(`Fehler: ${e.message || e}`);
  }
}

export function initOnboarding() {
  finishSetupBtn.addEventListener('click', handleFinishSetup);
}
