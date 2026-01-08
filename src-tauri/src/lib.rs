mod backend;

use backend::Settings;
use serde::{Deserialize, Serialize};
use std::sync::Mutex;
use tauri::State;

// App State
struct AppState {
    settings: Mutex<Option<Settings>>,
    initialized: Mutex<bool>,
}

// Response wrapper for frontend
#[derive(Serialize)]
struct ApiResponse<T> {
    success: bool,
    data: Option<T>,
    error: Option<String>,
}

impl<T> ApiResponse<T> {
    fn ok(data: T) -> Self {
        Self {
            success: true,
            data: Some(data),
            error: None,
        }
    }

    fn err(msg: &str) -> Self {
        Self {
            success: false,
            data: None,
            error: Some(msg.to_string()),
        }
    }
}

// Onboarding check response
#[derive(Serialize)]
struct OnboardingStatus {
    needs_onboarding: bool,
}

// Status response
#[derive(Serialize)]
struct StatusResponse {
    app_name: String,
    version: String,
}

// ============ Tauri Commands ============

#[tauri::command]
fn check_onboarding() -> ApiResponse<OnboardingStatus> {
    match Settings::load() {
        Ok(settings) => {
            let needs = settings.api_key.is_none();
            ApiResponse::ok(OnboardingStatus { needs_onboarding: needs })
        }
        Err(_) => ApiResponse::ok(OnboardingStatus { needs_onboarding: true }),
    }
}

#[tauri::command]
fn save_settings(
    state: State<AppState>,
    api_key: Option<String>,
) -> ApiResponse<()> {
    let mut settings = Settings::load().unwrap_or_default();

    if let Some(key) = api_key {
        settings.api_key = Some(key);
    }

    match settings.save() {
        Ok(_) => {
            *state.settings.lock().unwrap() = Some(settings);
            ApiResponse::ok(())
        }
        Err(e) => ApiResponse::err(&format!("Save failed: {}", e)),
    }
}

#[tauri::command]
fn get_settings(state: State<AppState>) -> ApiResponse<Settings> {
    let guard = state.settings.lock().unwrap();
    match &*guard {
        Some(settings) => ApiResponse::ok(settings.clone()),
        None => match Settings::load() {
            Ok(s) => ApiResponse::ok(s),
            Err(e) => ApiResponse::err(&format!("Load failed: {}", e)),
        },
    }
}

#[tauri::command]
fn complete_onboarding(state: State<AppState>) -> ApiResponse<()> {
    let guard = state.settings.lock().unwrap();
    if let Some(settings) = &*guard {
        if settings.api_key.is_some() {
            *state.initialized.lock().unwrap() = true;
            return ApiResponse::ok(());
        }
    }
    ApiResponse::err("No API key configured")
}

#[tauri::command]
fn init_backend(state: State<AppState>) -> ApiResponse<()> {
    match Settings::load() {
        Ok(settings) => {
            if settings.api_key.is_some() {
                *state.settings.lock().unwrap() = Some(settings);
                *state.initialized.lock().unwrap() = true;
                ApiResponse::ok(())
            } else {
                ApiResponse::err("No API key configured")
            }
        }
        Err(e) => ApiResponse::err(&format!("Init failed: {}", e)),
    }
}

#[tauri::command]
fn get_status(state: State<AppState>) -> ApiResponse<StatusResponse> {
    let initialized = *state.initialized.lock().unwrap();
    if initialized {
        ApiResponse::ok(StatusResponse {
            app_name: "Tauri App".to_string(),
            version: "0.1.0".to_string(),
        })
    } else {
        ApiResponse::err("Not initialized")
    }
}

// ============ Run ============

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_shell::init())
        .manage(AppState {
            settings: Mutex::new(None),
            initialized: Mutex::new(false),
        })
        .invoke_handler(tauri::generate_handler![
            check_onboarding,
            save_settings,
            get_settings,
            complete_onboarding,
            init_backend,
            get_status,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
