use serde::{Deserialize, Serialize};
use std::fs;
use std::path::PathBuf;

#[derive(Debug, Clone, Serialize, Deserialize, Default)]
pub struct Settings {
    pub api_key: Option<String>,
    // Add more settings fields as needed
}

impl Settings {
    fn config_dir() -> Option<PathBuf> {
        dirs::home_dir().map(|h| h.join(".tauri-app"))
    }

    fn config_path() -> Option<PathBuf> {
        Self::config_dir().map(|d| d.join("settings.json"))
    }

    pub fn load() -> Result<Self, String> {
        let path = Self::config_path().ok_or("No config path")?;

        if !path.exists() {
            return Ok(Self::default());
        }

        let content = fs::read_to_string(&path)
            .map_err(|e| format!("Read error: {}", e))?;

        serde_json::from_str(&content)
            .map_err(|e| format!("Parse error: {}", e))
    }

    pub fn save(&self) -> Result<(), String> {
        let dir = Self::config_dir().ok_or("No config dir")?;
        let path = Self::config_path().ok_or("No config path")?;

        fs::create_dir_all(&dir)
            .map_err(|e| format!("Dir create error: {}", e))?;

        let content = serde_json::to_string_pretty(self)
            .map_err(|e| format!("Serialize error: {}", e))?;

        fs::write(&path, content)
            .map_err(|e| format!("Write error: {}", e))
    }
}
