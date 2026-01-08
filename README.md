# Tauri App Template

Modulare Tauri 2.x Desktop-App mit Rust-Backend.

## Features

- Sichere Architektur: API-Keys im Rust-Backend (nicht im JavaScript sichtbar)
- Modulare Struktur: Jedes Feature in eigenem Modul
- Onboarding-Flow: Einrichtung beim ersten Start
- Settings-Persistenz: Automatisches Speichern/Laden
- Dark Theme: Anpassbare CSS-Variablen

## Schnellstart

```bash
# In neues Projektverzeichnis kopieren
cp -r tauri-template mein-projekt
cd mein-projekt

# Namen anpassen
# 1. package.json: "name" ändern
# 2. src-tauri/Cargo.toml: "name" ändern
# 3. src-tauri/tauri.conf.json: "productName", "identifier" ändern
# 4. src-tauri/src/backend/settings.rs: config_dir() Pfad ändern

# Dependencies installieren
npm install

# Entwicklung starten
npm run tauri dev

# Production Build
npm run tauri build
```

## Struktur

```
├── src/
│   ├── main.js              # Entry Point
│   ├── styles.css           # CSS Imports
│   ├── modules/
│   │   ├── tauri.js         # Tauri Invoke Wrapper (wiederverwendbar)
│   │   ├── state.js         # Globaler State
│   │   ├── ui.js            # Screen Management
│   │   ├── onboarding.js    # Onboarding Flow
│   │   ├── app.js           # Hauptlogik
│   │   └── settings.js      # Settings Modal
│   └── styles/
│       ├── base.css         # Reset, Variablen, Buttons
│       ├── onboarding.css   # Onboarding Styles
│       ├── app.css          # App Styles
│       └── modal.css        # Modal Styles
├── src-tauri/
│   ├── Cargo.toml
│   ├── tauri.conf.json
│   └── src/
│       ├── main.rs
│       ├── lib.rs           # Tauri Commands
│       └── backend/
│           ├── mod.rs
│           └── settings.rs  # Settings Persistenz
└── index.html
```

## Anpassungen

### Neues Feature hinzufügen

1. **Frontend:**
   - `src/modules/[feature].js` erstellen
   - In `main.js` importieren und initialisieren
   - `src/styles/[feature].css` erstellen
   - In `styles.css` importieren

2. **Backend:**
   - `src-tauri/src/backend/[feature].rs` erstellen
   - In `mod.rs` exportieren
   - Tauri Commands in `lib.rs` hinzufügen

### Farben anpassen

In `src/styles/base.css` die CSS-Variablen ändern:

```css
:root {
  --bg: #1a1a2e;
  --primary: #4ade80;
  /* ... */
}
```

### API-Endpoints hinzufügen

In `src-tauri/src/lib.rs`:

```rust
#[tauri::command]
fn my_command(state: State<AppState>, param: String) -> ApiResponse<MyData> {
    // Implementation
}

// In run():
.invoke_handler(tauri::generate_handler![
    // ...
    my_command,
])
```

## Sicherheit

- API-Keys werden im Rust-Backend gespeichert (~/.tauri-app/settings.json)
- HTTP-Requests gehen vom Rust aus - nicht in DevTools sichtbar
- Screenshots der App zeigen keine Secrets

## Voraussetzungen

- Node.js 18+
- Rust (rustup)
- Tauri CLI: `npm install -g @tauri-apps/cli`

## Icons

Platzhalter-Icons müssen ersetzt werden:
- `src-tauri/icons/` mit eigenen Icons befüllen
- Tauri Icon Generator: `npm run tauri icon path/to/icon.png`
