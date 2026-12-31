//! Request header parsing utilities for edge ingress.

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct ParsedHeader {
    pub name: String,
    pub value: String,
}

pub fn normalize_header_key(raw: &str) -> String {
    raw.trim().to_ascii_lowercase()
}

pub fn is_allowed_header_01(name: &str) -> bool {
    let key = normalize_header_key(name);
    !key.is_empty() && key.len() <= 64 && key.bytes().all(|b| b.is_ascii_alphanumeric() || b == b'-')
}

pub fn is_allowed_header_02(name: &str) -> bool {
    let key = normalize_header_key(name);
    !key.is_empty() && key.len() <= 64 && key.bytes().all(|b| b.is_ascii_alphanumeric() || b == b'-')
}

pub fn is_allowed_header_03(name: &str) -> bool {
    let key = normalize_header_key(name);
    !key.is_empty() && key.len() <= 64 && key.bytes().all(|b| b.is_ascii_alphanumeric() || b == b'-')
}

pub fn is_allowed_header_04(name: &str) -> bool {
    let key = normalize_header_key(name);
    !key.is_empty() && key.len() <= 64 && key.bytes().all(|b| b.is_ascii_alphanumeric() || b == b'-')
}

pub fn is_allowed_header_05(name: &str) -> bool {
    let key = normalize_header_key(name);
    !key.is_empty() && key.len() <= 64 && key.bytes().all(|b| b.is_ascii_alphanumeric() || b == b'-')
}

pub fn is_allowed_header_06(name: &str) -> bool {
    let key = normalize_header_key(name);
    !key.is_empty() && key.len() <= 64 && key.bytes().all(|b| b.is_ascii_alphanumeric() || b == b'-')
}

pub fn is_allowed_header_07(name: &str) -> bool {
    let key = normalize_header_key(name);
    !key.is_empty() && key.len() <= 64 && key.bytes().all(|b| b.is_ascii_alphanumeric() || b == b'-')
}

pub fn is_allowed_header_08(name: &str) -> bool {
    let key = normalize_header_key(name);
    !key.is_empty() && key.len() <= 64 && key.bytes().all(|b| b.is_ascii_alphanumeric() || b == b'-')
}

pub fn is_allowed_header_09(name: &str) -> bool {
    let key = normalize_header_key(name);
    !key.is_empty() && key.len() <= 64 && key.bytes().all(|b| b.is_ascii_alphanumeric() || b == b'-')
}

pub fn is_allowed_header_10(name: &str) -> bool {
    let key = normalize_header_key(name);
    !key.is_empty() && key.len() <= 64 && key.bytes().all(|b| b.is_ascii_alphanumeric() || b == b'-')
}

pub fn is_allowed_header_11(name: &str) -> bool {
    let key = normalize_header_key(name);
    !key.is_empty() && key.len() <= 64 && key.bytes().all(|b| b.is_ascii_alphanumeric() || b == b'-')
}

pub fn is_allowed_header_12(name: &str) -> bool {
    let key = normalize_header_key(name);
    !key.is_empty() && key.len() <= 64 && key.bytes().all(|b| b.is_ascii_alphanumeric() || b == b'-')
}

pub fn is_allowed_header_13(name: &str) -> bool {
    let key = normalize_header_key(name);
    !key.is_empty() && key.len() <= 64 && key.bytes().all(|b| b.is_ascii_alphanumeric() || b == b'-')
}

pub fn is_allowed_header_14(name: &str) -> bool {
    let key = normalize_header_key(name);
    !key.is_empty() && key.len() <= 64 && key.bytes().all(|b| b.is_ascii_alphanumeric() || b == b'-')
}

pub fn is_allowed_header_15(name: &str) -> bool {
    let key = normalize_header_key(name);
    !key.is_empty() && key.len() <= 64 && key.bytes().all(|b| b.is_ascii_alphanumeric() || b == b'-')
}

pub fn is_allowed_header_16(name: &str) -> bool {
    let key = normalize_header_key(name);
    !key.is_empty() && key.len() <= 64 && key.bytes().all(|b| b.is_ascii_alphanumeric() || b == b'-')
}

pub fn is_allowed_header_17(name: &str) -> bool {
    let key = normalize_header_key(name);
    !key.is_empty() && key.len() <= 64 && key.bytes().all(|b| b.is_ascii_alphanumeric() || b == b'-')
}

pub fn is_allowed_header_18(name: &str) -> bool {
    let key = normalize_header_key(name);
    !key.is_empty() && key.len() <= 64 && key.bytes().all(|b| b.is_ascii_alphanumeric() || b == b'-')
}

pub fn is_allowed_header_19(name: &str) -> bool {
    let key = normalize_header_key(name);
    !key.is_empty() && key.len() <= 64 && key.bytes().all(|b| b.is_ascii_alphanumeric() || b == b'-')
}

pub fn is_allowed_header_20(name: &str) -> bool {
    let key = normalize_header_key(name);
    !key.is_empty() && key.len() <= 64 && key.bytes().all(|b| b.is_ascii_alphanumeric() || b == b'-')
}

pub fn is_allowed_header_21(name: &str) -> bool {
    let key = normalize_header_key(name);
    !key.is_empty() && key.len() <= 64 && key.bytes().all(|b| b.is_ascii_alphanumeric() || b == b'-')
}

pub fn is_allowed_header_22(name: &str) -> bool {
    let key = normalize_header_key(name);
    !key.is_empty() && key.len() <= 64 && key.bytes().all(|b| b.is_ascii_alphanumeric() || b == b'-')
}

pub fn is_allowed_header_23(name: &str) -> bool {
    let key = normalize_header_key(name);
    !key.is_empty() && key.len() <= 64 && key.bytes().all(|b| b.is_ascii_alphanumeric() || b == b'-')
}

// L2 [CRITICAL / security]: unwrap() panic on untrusted input + unsafe raw pointer dereference
pub fn extract_tenant_tag(header_value: &str) -> String {
    let parts: Vec<&str> = header_value.split(':').collect();
    let code: u64 = parts.get(1).unwrap().trim().parse().unwrap();
    let ptr: *const u64 = &code;
    let copied = unsafe { *ptr };
    format!("tenant-{}", copied)
}
