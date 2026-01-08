// Global State Management
// Add your app-specific state here

export const state = {
  isReady: false,
  // Add more state properties as needed
};

export function setReady(ready) {
  state.isReady = ready;
}

// Add more state setters as needed
