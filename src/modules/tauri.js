// Tauri Invoke Wrapper
// Handles waiting for Tauri to be available

let invoke = null;

function waitForTauri() {
  return new Promise((resolve) => {
    if (window.__TAURI__?.core?.invoke) {
      resolve(window.__TAURI__.core.invoke);
    } else {
      const interval = setInterval(() => {
        if (window.__TAURI__?.core?.invoke) {
          clearInterval(interval);
          resolve(window.__TAURI__.core.invoke);
        }
      }, 50);
      setTimeout(() => {
        clearInterval(interval);
        resolve(null);
      }, 5000);
    }
  });
}

export async function initTauri() {
  invoke = await waitForTauri();
  return invoke !== null;
}

export function getInvoke() {
  return invoke;
}

export async function call(command, args = {}) {
  if (!invoke) {
    throw new Error('Tauri not initialized');
  }
  return invoke(command, args);
}
