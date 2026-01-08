// UI Module - Screen management (no circular deps)

const onboardingScreen = document.getElementById('onboarding');
const mainAppScreen = document.getElementById('main-app');
const stepSetup = document.getElementById('step-setup');
const stepLoading = document.getElementById('step-loading');

export function showScreen(screen) {
  onboardingScreen.style.display = 'none';
  mainAppScreen.style.display = 'none';
  screen.style.display = 'flex';
}

export function showOnboardingScreen() {
  showScreen(onboardingScreen);
}

export function showMainAppScreen() {
  showScreen(mainAppScreen);
}

export function showStep(step) {
  stepSetup.style.display = 'none';
  stepLoading.style.display = 'none';
  step.style.display = 'block';
}

export function getSteps() {
  return { stepSetup, stepLoading };
}

export function getScreens() {
  return { onboardingScreen, mainAppScreen };
}
