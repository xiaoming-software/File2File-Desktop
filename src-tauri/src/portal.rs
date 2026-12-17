use crate::storage;
use serde::{Deserialize, Serialize};
use serde_json::Value;
use std::fs;
use std::path::PathBuf;
use std::thread;
use std::sync::mpsc;
use std::time::{Duration, Instant, SystemTime, UNIX_EPOCH};
use tauri::{AppHandle, Emitter};
use tauri_plugin_opener::OpenerExt;

const API_BASE: &str = "https://api.webrpc.cn/webrpc";
const PORTAL_FILE: &str = "portal_accounts.json";
const REGISTER_TOTAL_TIMEOUT: Duration = Duration::from_secs(45);
const CONSOLE_URL: &str = "https://www.webrpc.cn/controllor.html";

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct PortalLink {
    pub device_token: String,
    pub email: String,
    pub portal_password: String,
    pub token_expire_ms: i64,
    pub auto_registered: bool,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct AutoRegisterResult {
    pub email: String,
    pub portal_password: String,
    pub device_token: String,
    pub device_password: String,
    pub expire_time_ms: i64,
}

#[derive(Debug, Clone, Serialize)]
#[serde(rename_all = "camelCase")]
struct RegisterProgress {
    step: String,
    message: String,
}

#[derive(Debug, Default, Serialize, Deserialize)]
struct PortalFile {
    #[serde(default)]
    links: Vec<PortalLink>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct QuickRegisterQuota {
    pub count: u32,
    pub limit: u32,
    pub remaining: u32,
}

fn portal_path() -> Result<PathBuf, String> {
    Ok(storage::app_data_dir()?.join(PORTAL_FILE))
}

fn load_portal_file() -> Result<PortalFile, String> {
    let path = portal_path()?;
    if !path.exists() {
        return Ok(PortalFile::default());
    }
    let raw = fs::read_to_string(&path).map_err(|err| format!("读取控制台账户失败: {err}"))?;
    if raw.trim().is_empty() {
        return Ok(PortalFile::default());
    }
    serde_json::from_str::<PortalFile>(&raw).map_err(|err| format!("解析控制台账户失败: {err}"))
}

fn save_portal_file(data: &PortalFile) -> Result<(), String> {
    let path = portal_path()?;
    let text =
        serde_json::to_string_pretty(data).map_err(|err| format!("序列化控制台账户失败: {err}"))?;
    fs::write(&path, text).map_err(|err| format!("写入控制台账户失败: {err}"))?;
    Ok(())
}

fn emit_progress(app: &AppHandle, step: &str, message: &str) {
    let _ = app.emit(
        "portal-register-progress",
        RegisterProgress {
            step: step.to_string(),
            message: message.to_string(),
        },
    );
}

fn random_chars(len: usize, alphabet: &[u8]) -> String {
    let seed = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map(|d| d.as_nanos() as u64)
        .unwrap_or(0)
        ^ ((std::process::id() as u64) << 16);
    let mut x = seed.wrapping_mul(0x9e3779b97f4a7c15);
    let mut out = String::with_capacity(len);
    for _ in 0..len {
        x ^= x << 13;
        x ^= x >> 7;
        x ^= x << 17;
        out.push(alphabet[(x as usize) % alphabet.len()] as char);
    }
    out
}

fn gen_email() -> String {
    format!(
        "f2f{}@auto.webrpc",
        random_chars(
            12,
            b"abcdefghijklmnopqrstuvwxyz0123456789",
        )
    )
}

fn gen_password() -> String {
    random_chars(
        16,
        b"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
    )
}

fn api_error(json: &Value) -> String {
    json.get("errorMsg")
        .or_else(|| json.get("error_msg"))
        .and_then(|v| v.as_str())
        .unwrap_or("request-failed")
        .to_string()
}

fn post_json(body: &Value, session_token: Option<&str>) -> Result<Value, String> {
    let agent = ureq::AgentBuilder::new()
        .timeout_connect(Duration::from_secs(10))
        .timeout_read(Duration::from_secs(15))
        .build();

    let url = match body.get("__url") {
        Some(Value::String(url)) => url.clone(),
        _ => return Err("missing-url".into()),
    };
    let mut payload = body.clone();
    if let Some(map) = payload.as_object_mut() {
        map.remove("__url");
    }

    let mut req = agent
        .post(&url)
        .set("Content-Type", "application/json; charset=utf-8");
    if let Some(token) = session_token {
        req = req.set("token", token);
    }

    let resp = req
        .send_json(payload)
        .map_err(|err| format!("network-error: {err}"))?;
    let status = resp.status();
    let json: Value = resp
        .into_json()
        .map_err(|err| format!("parse-error: {err}"))?;
    if status >= 400 {
        return Err(api_error(&json));
    }
    if json.get("status").and_then(|v| v.as_i64()) != Some(200) {
        return Err(api_error(&json));
    }
    Ok(json)
}

fn portal_register(email: &str, password: &str) -> Result<(), String> {
    let body = serde_json::json!({
        "__url": format!("{API_BASE}/register"),
        "email": email,
        "password": password,
    });
    post_json(&body, None)?;
    Ok(())
}

fn portal_send_email_code(email: &str, scene: &str) -> Result<(), String> {
    let body = serde_json::json!({
        "__url": format!("{API_BASE}/sendEmailCode"),
        "email": email,
        "scene": scene,
    });
    post_json(&body, None)?;
    Ok(())
}

/// 邮箱验证码注册；成功时尽量带上会话 token（后端自动登录）。
fn portal_register_with_code(email: &str, password: &str, code: &str) -> Result<Option<String>, String> {
    let body = serde_json::json!({
        "__url": format!("{API_BASE}/registerWithCode"),
        "email": email,
        "password": password,
        "code": code,
    });
    let json = post_json(&body, None)?;
    Ok(json
        .get("data")
        .and_then(|d| d.get("token"))
        .and_then(|v| v.as_str())
        .map(|s| s.trim().to_string())
        .filter(|s| !s.is_empty()))
}

fn portal_login(email: &str, password: &str) -> Result<String, String> {
    let body = serde_json::json!({
        "__url": format!("{API_BASE}/login"),
        "email": email,
        "password": password,
    });
    let json = post_json(&body, None)?;
    json.get("data")
        .and_then(|d| d.get("token"))
        .and_then(|v| v.as_str())
        .map(|s| s.to_string())
        .ok_or_else(|| "login-token-missing".into())
}

#[derive(Debug, Clone)]
struct DeviceTokenRow {
    token: String,
    password: String,
    expire_time_ms: i64,
}

fn fetch_device_tokens(session_token: &str) -> Result<Vec<DeviceTokenRow>, String> {
    let body = serde_json::json!({
        "__url": format!("{API_BASE}/myTokens"),
        "page": 1,
        "pageSize": 20,
        "keyword": "",
        "searchMode": "orderNo",
    });
    let json = post_json(&body, Some(session_token))?;
    let list = json
        .get("data")
        .and_then(|d| d.get("list"))
        .and_then(|v| v.as_array())
        .cloned()
        .unwrap_or_default();

    let mut rows = Vec::new();
    for item in list {
        let token = item
            .get("token")
            .and_then(|v| v.as_str())
            .unwrap_or("")
            .trim()
            .to_string();
        let password = item
            .get("password")
            .and_then(|v| v.as_str())
            .unwrap_or("")
            .trim()
            .to_string();
        let expire_time_ms = item
            .get("expireTime")
            .and_then(|v| v.as_i64())
            .unwrap_or(0);
        if !token.is_empty() && !password.is_empty() {
            rows.push(DeviceTokenRow {
                token,
                password,
                expire_time_ms,
            });
        }
    }
    Ok(rows)
}

fn wait_for_tokens(session_token: &str, deadline: Instant) -> Result<Vec<DeviceTokenRow>, String> {
    loop {
        let rows = fetch_device_tokens(session_token)?;
        if !rows.is_empty() {
            return Ok(rows);
        }
        if Instant::now() >= deadline {
            return Err("tokens-not-ready".into());
        }
        let remaining = deadline.saturating_duration_since(Instant::now());
        thread::sleep(remaining.min(Duration::from_secs(2)));
    }
}

fn upsert_portal_link(link: PortalLink) -> Result<(), String> {
    let mut data = load_portal_file()?;
    data.links
        .retain(|item| item.device_token != link.device_token);
    data.links.insert(0, link);
    save_portal_file(&data)
}

fn find_portal_link(device_token: &str) -> Result<Option<PortalLink>, String> {
    let token = device_token.trim();
    Ok(load_portal_file()?
        .links
        .into_iter()
        .find(|item| item.device_token == token))
}

fn create_console_sso_link(email: &str, password: &str, redirect: &str) -> Result<String, String> {
    let body = serde_json::json!({
        "__url": format!("{API_BASE}/createConsoleSsoLink"),
        "email": email,
        "password": password,
        "redirect": redirect,
    });
    let json = post_json(&body, None)?;
    if let Some(open_url) = json
        .get("data")
        .and_then(|d| d.get("openUrl"))
        .and_then(|v| v.as_str())
    {
        return Ok(open_url.to_string());
    }
    // Fallback when older servers omit openUrl: prefer token page for renew/manage.
    let base = if redirect == "token" {
        "https://www.webrpc.cn/token.html"
    } else {
        CONSOLE_URL
    };
    json.get("data")
        .and_then(|d| d.get("ssoToken"))
        .and_then(|v| v.as_str())
        .map(|sso| format!("{base}?sso={sso}"))
        .ok_or_else(|| "sso-link-missing".into())
}

#[tauri::command]
pub fn portal_open_console(app: AppHandle, device_token: String) -> Result<(), String> {
    let link = find_portal_link(device_token.trim())?
        .filter(|item| item.auto_registered)
        .ok_or_else(|| "portal-link-not-found".to_string())?;

    let open_url = create_console_sso_link(&link.email, &link.portal_password, "token")?;
    app.opener()
        .open_url(open_url, None::<&str>)
        .map_err(|err| format!("open-browser-failed: {err}"))
}

fn refresh_expire_for_device(device_token: &str) -> Result<i64, String> {
    let link = find_portal_link(device_token)?
        .filter(|item| item.auto_registered)
        .ok_or_else(|| "portal-link-not-found".to_string())?;

    let session = portal_login(&link.email, &link.portal_password)?;
    let rows = fetch_device_tokens(&session)?;
    let row = rows
        .iter()
        .find(|item| item.token == device_token)
        .ok_or_else(|| "device-token-not-found".to_string())?;

    let mut data = load_portal_file()?;
    if let Some(item) = data
        .links
        .iter_mut()
        .find(|item| item.device_token == device_token)
    {
        item.token_expire_ms = row.expire_time_ms;
    }
    save_portal_file(&data)?;
    Ok(row.expire_time_ms)
}

#[tauri::command]
pub fn portal_quick_register_quota() -> Result<QuickRegisterQuota, String> {
    // 兼容旧前端：不再限制本机注册次数。
    Ok(QuickRegisterQuota {
        count: 0,
        limit: 0,
        remaining: u32::MAX,
    })
}

#[tauri::command]
pub fn portal_send_register_code(email: String) -> Result<(), String> {
    let email = email.trim().to_lowercase();
    if email.is_empty() || !email.contains('@') {
        return Err("invalid-email".into());
    }
    if email.len() > 128 {
        return Err("invalid-email".into());
    }
    portal_send_email_code(&email, "register")
}

#[tauri::command]
pub fn portal_link_get(device_token: String) -> Result<Option<PortalLink>, String> {
    find_portal_link(device_token.trim())
}

#[tauri::command]
pub fn portal_link_save(link: PortalLink) -> Result<(), String> {
    upsert_portal_link(link)
}

#[tauri::command]
pub fn portal_refresh_expiry(device_token: String) -> Result<i64, String> {
    refresh_expire_for_device(device_token.trim())
}

#[tauri::command]
pub fn webrpc_register_with_code(
    app: AppHandle,
    email: String,
    password: String,
    code: String,
) -> Result<AutoRegisterResult, String> {
    let email = email.trim().to_lowercase();
    let password = password;
    let code = code.trim().to_string();
    if email.is_empty() || !email.contains('@') {
        return Err("invalid-email".into());
    }
    if password.len() < 8 || password.len() > 128 {
        return Err("invalid-password".into());
    }
    if code.is_empty() {
        return Err("invalid-code".into());
    }

    let (tx, rx) = mpsc::channel();
    let app_worker = app.clone();
    thread::spawn(move || {
        let result = register_with_code_inner(&app_worker, &email, &password, &code);
        let _ = tx.send(result);
    });
    match rx.recv_timeout(REGISTER_TOTAL_TIMEOUT) {
        Ok(result) => result,
        Err(_) => Err("register-timeout".into()),
    }
}

/// 旧版无验证码一键注册（保留命令兼容；新 UI 不再调用）。
#[tauri::command]
pub fn webrpc_auto_register(app: AppHandle) -> Result<AutoRegisterResult, String> {
    let (tx, rx) = mpsc::channel();
    let app_worker = app.clone();
    thread::spawn(move || {
        let result = auto_register_inner(&app_worker);
        let _ = tx.send(result);
    });
    match rx.recv_timeout(REGISTER_TOTAL_TIMEOUT) {
        Ok(result) => result,
        Err(_) => Err("register-timeout".into()),
    }
}

fn register_with_code_inner(
    app: &AppHandle,
    email: &str,
    password: &str,
    code: &str,
) -> Result<AutoRegisterResult, String> {
    let deadline = Instant::now() + REGISTER_TOTAL_TIMEOUT;

    emit_progress(app, "register", "creating-account");
    let maybe_session = portal_register_with_code(email, password, code)?;

    emit_progress(app, "login", "signing-in");
    let session_token = match maybe_session {
        Some(token) => token,
        None => portal_login(email, password)?,
    };

    emit_progress(app, "tokens", "claiming-tokens");
    let rows = wait_for_tokens(&session_token, deadline)?;
    let first = rows
        .first()
        .ok_or_else(|| "tokens-not-ready".to_string())?;

    let result = AutoRegisterResult {
        email: email.to_string(),
        portal_password: password.to_string(),
        device_token: first.token.clone(),
        device_password: first.password.clone(),
        expire_time_ms: first.expire_time_ms,
    };

    upsert_portal_link(PortalLink {
        device_token: result.device_token.clone(),
        email: email.to_string(),
        portal_password: password.to_string(),
        token_expire_ms: result.expire_time_ms,
        auto_registered: true,
    })?;

    emit_progress(app, "done", "complete");
    Ok(result)
}

fn auto_register_inner(app: &AppHandle) -> Result<AutoRegisterResult, String> {
    let deadline = Instant::now() + REGISTER_TOTAL_TIMEOUT;
    let email = gen_email();
    let portal_password = gen_password();

    emit_progress(app, "register", "creating-account");
    portal_register(&email, &portal_password)?;

    emit_progress(app, "login", "signing-in");
    let session_token = portal_login(&email, &portal_password)?;

    emit_progress(app, "tokens", "claiming-tokens");
    let rows = wait_for_tokens(&session_token, deadline)?;
    let first = rows
        .first()
        .ok_or_else(|| "tokens-not-ready".to_string())?;

    let result = AutoRegisterResult {
        email: email.clone(),
        portal_password: portal_password.clone(),
        device_token: first.token.clone(),
        device_password: first.password.clone(),
        expire_time_ms: first.expire_time_ms,
    };

    upsert_portal_link(PortalLink {
        device_token: result.device_token.clone(),
        email,
        portal_password,
        token_expire_ms: result.expire_time_ms,
        auto_registered: true,
    })?;

    emit_progress(app, "done", "complete");
    Ok(result)
}
