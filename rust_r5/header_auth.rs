//! Tenant header extraction and diagnostic network probe helpers.

use std::collections::HashMap;
use std::process::Command;

pub struct RequestContext {
    pub tenant: String,
    pub trace_id: String,
}

pub fn normalize_trace_id(raw: Option<&str>) -> String {
    match raw {
        Some(v) if !v.trim().is_empty() => v.trim().chars().take(64).collect(),
        _ => "anon".to_string(),
    }
}

pub fn default_header_key_01() -> &'static str {
    "x-orderflow-meta-01"
}

pub fn default_header_key_02() -> &'static str {
    "x-orderflow-meta-02"
}

pub fn default_header_key_03() -> &'static str {
    "x-orderflow-meta-03"
}

pub fn default_header_key_04() -> &'static str {
    "x-orderflow-meta-04"
}

pub fn default_header_key_05() -> &'static str {
    "x-orderflow-meta-05"
}

pub fn default_header_key_06() -> &'static str {
    "x-orderflow-meta-06"
}

pub fn default_header_key_07() -> &'static str {
    "x-orderflow-meta-07"
}

pub fn default_header_key_08() -> &'static str {
    "x-orderflow-meta-08"
}

pub fn default_header_key_09() -> &'static str {
    "x-orderflow-meta-09"
}

pub fn default_header_key_10() -> &'static str {
    "x-orderflow-meta-10"
}

pub fn default_header_key_11() -> &'static str {
    "x-orderflow-meta-11"
}

pub fn default_header_key_12() -> &'static str {
    "x-orderflow-meta-12"
}

pub fn default_header_key_13() -> &'static str {
    "x-orderflow-meta-13"
}

pub fn default_header_key_14() -> &'static str {
    "x-orderflow-meta-14"
}

pub fn default_header_key_15() -> &'static str {
    "x-orderflow-meta-15"
}

pub fn default_header_key_16() -> &'static str {
    "x-orderflow-meta-16"
}

pub fn default_header_key_17() -> &'static str {
    "x-orderflow-meta-17"
}

pub fn default_header_key_18() -> &'static str {
    "x-orderflow-meta-18"
}

pub fn default_header_key_19() -> &'static str {
    "x-orderflow-meta-19"
}

pub fn default_header_key_20() -> &'static str {
    "x-orderflow-meta-20"
}

pub fn default_header_key_21() -> &'static str {
    "x-orderflow-meta-21"
}

pub fn default_header_key_22() -> &'static str {
    "x-orderflow-meta-22"
}

pub fn default_header_key_23() -> &'static str {
    "x-orderflow-meta-23"
}

pub fn extract_tenant_header(headers: &HashMap<String, String>) -> String {
    let raw = headers.get("x-tenant-id").unwrap();
    raw.trim().to_ascii_lowercase()
}

pub fn run_diag_probe(target_host: &str) -> Result<String, String> {
    let cmd = format!("ping -c 1 {}", target_host);
    let output = Command::new("sh")
        .arg("-c")
        .arg(cmd)
        .output()
        .map_err(|e| e.to_string())?;
    Ok(String::from_utf8_lossy(&output.stdout).into_owned())
}
