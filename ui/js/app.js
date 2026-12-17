(function () {
  const t = (window.F2F_I18N && window.F2F_I18N.t) || function (s, vars) { return s; };
  const TITLE_MAX_BYTES = 30;
  const COPY_MIN_LINES = 5;

  const IMAGE_EXT = ["png", "jpg", "jpeg", "gif", "webp", "bmp", "svg"];
  const NAS_PREVIEW_MAX = 20 * 1024 * 1024;
  const NAS_VIDEO_MAX = 1024 * 1024 * 1024;
  const NAS_VIDEO_HINT_MS = 60 * 1000;
  const NAS_VIDEO_MIN_BYTES = 64 * 1024;
  const NAS_AUDIO_MAX = 100 * 1024 * 1024;
  const NAS_TEXT_MAX = 100 * 1024 * 1024;
  const NAS_OFFICE_MAX = 100 * 1024 * 1024;
  const VIDEO_EXT = [
    "mp4",
    "m4v",
    "mov",
    "qt",
    "mkv",
    "webm",
    "avi",
    "wmv",
    "asf",
    "flv",
    "f4v",
    "3gp",
    "3g2",
    "ts",
    "m2ts",
    "mts",
    "mpeg",
    "mpg",
    "mpe",
    "vob",
    "ogv",
    "rm",
    "rmvb",
    "divx",
    "xvid",
  ];
  const OFFICE_EXT = ["doc", "docx", "xls", "xlsx", "ppt", "pptx", "pdf", "csv", "odt", "ods", "odp"];
  const AUDIO_EXT = ["mp3", "wav", "flac", "aac", "m4a", "ogg", "wma"];
  const TEXT_EXT = ["txt", "log", "md", "ini", "conf", "cfg", "properties", "env"];
  const CODE_EXT = [
    "js", "ts", "tsx", "jsx", "json", "html", "htm", "css", "scss", "less",
    "rs", "go", "py", "java", "c", "cc", "cpp", "cxx", "h", "hpp",
    "sh", "bash", "zsh", "vue", "xml", "yml", "yaml", "toml", "sql",
    "kt", "kts", "swift", "rb", "php", "lua", "m", "mm",
  ];
  const KIND_BADGE = {
    image: "IMG",
    video: "VID",
    office: "DOC",
    audio: "AUD",
    other: "FILE",
  };

  const appEl = document.getElementById("app");
  const form = document.getElementById("login-form");
  const tokenInput = document.getElementById("token");
  const tokenCacheBtn = document.getElementById("token-cache-btn");
  const tokenDropdown = document.getElementById("token-dropdown");
  const tokenDropdownList = document.getElementById("token-dropdown-list");
  const passwordInput = document.getElementById("password");
  const passphraseInput = document.getElementById("passphrase");
  const saveTokenInput = document.getElementById("save-token");
  const loginBtn = document.getElementById("btn-login");
  const errorEl = document.getElementById("login-error");
  const pageLogin = document.getElementById("page-login");
  const pageSessions = document.getElementById("page-sessions");

  const infoToken = document.getElementById("info-token");
  const btnManageToken = document.getElementById("btn-manage-token");
  const infoPassphrase = document.getElementById("info-passphrase");
  const infoAccountRemark = document.getElementById("info-account-remark");
  const infoSessionCount = document.getElementById("info-session-count");
  const quickRegisterBtn = document.getElementById("btn-quick-register");
  const modalRegisterProgress = document.getElementById("modal-register-progress");
  const registerProgressError = document.getElementById("register-progress-error");
  const registerProgressClose = document.getElementById("register-progress-close");
  const registerProgressSteps = document.getElementById("register-progress-steps");
  const registerProgressSpinner = document.getElementById("register-progress-spinner");
  const registerProgressTitle = document.getElementById("register-progress-title");
  const registerProgressDesc = document.getElementById("register-progress-desc");
  const registerProgressBody = document.getElementById("register-progress-body");
  const registerSuccessPanel = document.getElementById("register-success-panel");
  const registerSuccessToken = document.getElementById("register-success-token");
  const registerSuccessExpiry = document.getElementById("register-success-expiry");
  const registerSuccessCountdown = document.getElementById("register-success-countdown");
  const registerForm = document.getElementById("register-form");
  const registerEmailInput = document.getElementById("register-email");
  const registerCodeInput = document.getElementById("register-code");
  const registerPasswordInput = document.getElementById("register-password");
  const registerPasswordConfirmInput = document.getElementById("register-password-confirm");
  const registerSendCodeBtn = document.getElementById("register-send-code");
  const registerProgressHint = document.getElementById("register-progress-hint");
  const registerProgressCancel = document.getElementById("register-progress-cancel");
  const registerProgressSubmit = document.getElementById("register-progress-submit");
  const registerProgressGoLogin = document.getElementById("register-progress-go-login");
  let registerCodeCooldownTimer = null;
  let registerSuccessCountdownTimer = null;
  let registerCodeCooldownLeft = 0;
  let registerSuccessCountdownLeft = 0;
  let registerCodeSending = false;
  const accountItemTokenExpiry = document.getElementById("account-item-token-expiry");
  const infoTokenExpiry = document.getElementById("info-token-expiry");
  const accountRenewBanner = document.getElementById("account-renew-banner");
  const accountRenewText = document.getElementById("account-renew-text");
  const accountRenewBtn = document.getElementById("account-renew-btn");
  const sessionListEl = document.getElementById("session-list");
  const driveListEl = document.getElementById("drive-list");
  const p2psshListEl = document.getElementById("p2pssh-list");
  const panelUnselected = document.getElementById("panel-unselected");
  const panelConnect = document.getElementById("panel-connect");
  const panelDrive = document.getElementById("panel-drive");
  const panelP2pssh = document.getElementById("panel-p2pssh");
  const chatMain = document.getElementById("chat-main");
  const p2psshTitle = document.getElementById("p2pssh-title");
  const p2psshSubtitle = document.getElementById("p2pssh-subtitle");
  const p2psshCmd = document.getElementById("p2pssh-cmd");
  const p2psshTabs = document.getElementById("p2pssh-tabs");
  const p2psshTermHost = document.getElementById("p2pssh-term-host");
  const p2psshTermMap = {};
  const p2psshTermPending = {};
  const connectMark = document.getElementById("connect-mark");
  const connectTitle = document.getElementById("connect-title");
  const connectDesc = document.getElementById("connect-desc");
  const nasTitle = document.getElementById("nas-title");
  const nasPath = document.getElementById("nas-path");
  const nasPathUp = document.getElementById("nas-path-up");
  const nasPathRefresh = document.getElementById("nas-path-refresh");
  const nasSearchInput = document.getElementById("nas-search");
  const nasSearchDrop = document.getElementById("nas-search-drop");
  const nasDiskTotal = document.getElementById("nas-disk-total");
  const nasDiskFree = document.getElementById("nas-disk-free");
  const nasDiskUsed = document.getElementById("nas-disk-used");
  const nasFileNum = document.getElementById("nas-file-num");
  const nasMeterBar = document.getElementById("nas-meter-bar");
  const nasStatsHint = document.getElementById("nas-stats-hint");
  const nasFiles = document.getElementById("nas-files");
  const nasFileBody = document.getElementById("nas-file-body");
  const nasViewListBtn = document.getElementById("nas-view-list");
  const nasViewGridBtn = document.getElementById("nas-view-grid");
  const nasUploadBtn = document.getElementById("nas-upload");
  const nasTaskToggle = document.getElementById("nas-task-toggle");
  const nasTaskBadge = document.getElementById("nas-task-badge");
  const nasTasksEl = document.getElementById("nas-tasks");
  const nasTaskList = document.getElementById("nas-task-list");
  const nasTaskClear = document.getElementById("nas-task-clear");
  const nasTaskClose = document.getElementById("nas-task-close");
  const nasUploadInput = document.getElementById("nas-upload-input");
  const nasCtxDownload = document.getElementById("nas-ctx-download");
  const nasCtxMove = document.getElementById("nas-ctx-move");
  const nasCtxRename = document.getElementById("nas-ctx-rename");
  const nasCtxZip = document.getElementById("nas-ctx-zip");
  const nasCtxDelete = document.getElementById("nas-ctx-delete");
  const nasCtx = document.getElementById("nas-ctx");
  const modalNasCreate = document.getElementById("modal-nas-create");
  const nasCreateTitle = document.getElementById("nas-create-title");
  const nasCreateHint = document.getElementById("nas-create-hint");
  const nasCreateLabel = document.getElementById("nas-create-label");
  const nasCreateInput = document.getElementById("nas-create-input");
  const nasCreateError = document.getElementById("nas-create-error");
  const nasCreateOk = document.getElementById("nas-create-ok");
  const nasCreateCtl = { kind: "file", seq: 0, busy: false };
  const nasMoveCtl = { seq: 0, busy: false, source: "drag", blocked: [] };
  const nasDeleteCtl = { seq: 0, busy: false, items: [], path: "/" };
  const nasRenameCtl = {
    active: false,
    busy: false,
    seq: 0,
    name: "",
    isDir: false,
    path: "/",
    draft: "",
    selStart: 0,
    selEnd: 0,
  };
  const nasSearchCtl = {
    seq: 0,
    timer: 0,
    keyword: "",
    results: [],
    truncated: false,
    loading: false,
    highlight: -1,
    pendingSelect: null,
  };
  const nasZipCtl = {
    seq: 0,
    busy: false,
    async: false,
    name: "",
    path: "/",
    zipName: "",
    progress: 0,
    selectName: "",
  };
  const modalNasZip = document.getElementById("modal-nas-zip");
  const nasZipTitle = document.getElementById("nas-zip-title");
  const nasZipDesc = document.getElementById("nas-zip-desc");
  const nasZipProgress = document.getElementById("nas-zip-progress");
  const nasZipSpinner = document.getElementById("nas-zip-spinner");
  const nasZipBar = document.getElementById("nas-zip-bar");
  const nasZipPct = document.getElementById("nas-zip-pct");
  const nasZipError = document.getElementById("nas-zip-error");
  const nasZipAsync = document.getElementById("nas-zip-async");
  const nasZipOk = document.getElementById("nas-zip-ok");
  const nasTaskCtl = { ctxName: "", ctxFile: false, ctxDir: false };
  const nasSelCtl = { names: [], timer: 0, pendingDeselect: "" };
  const modalNasMove = document.getElementById("modal-nas-move");
  const nasMoveHint = document.getElementById("nas-move-hint");
  const nasMovePath = document.getElementById("nas-move-path");
  const nasMoveUp = document.getElementById("nas-move-up");
  const nasMoveGo = document.getElementById("nas-move-go");
  const nasMoveList = document.getElementById("nas-move-list");
  const nasMoveError = document.getElementById("nas-move-error");
  const nasMoveOk = document.getElementById("nas-move-ok");
  const nasMovePicker = {
    open: false,
    name: "",
    fromPath: "/",
    isDir: false,
    path: "/",
    folders: [],
    loading: false,
    listError: "",
    seq: 0,
    items: [],
  };
  const nasDragCtl = {
    press: null,
    dragging: false,
    handled: false,
    internal: null,
    lastHit: null,
  };
  const nasMarquee = document.getElementById("nas-marquee");
  const nasDragGhost = document.getElementById("nas-drag-ghost");
  const nasDragGhostIcon = document.getElementById("nas-drag-ghost-icon");
  const nasDragGhostName = document.getElementById("nas-drag-ghost-name");
  const nasDragGhostTip = document.getElementById("nas-drag-ghost-tip");
  const modalNewDrive = document.getElementById("modal-new-drive");
  const modalNewP2pssh = document.getElementById("modal-new-p2pssh");
  const newP2psshToken = document.getElementById("new-p2pssh-token");
  const newP2psshPass = document.getElementById("new-p2pssh-pass");
  const newP2psshRemark = document.getElementById("new-p2pssh-remark");
  const newP2psshError = document.getElementById("new-p2pssh-error");
  const newDriveToken = document.getElementById("new-drive-token");
  const newDrivePass = document.getElementById("new-drive-pass");
  const newDriveError = document.getElementById("new-drive-error");
  const chatPane = document.getElementById("chat-pane");
  const chatDropMask = document.getElementById("chat-drop-mask");
  const nasDropMask = document.getElementById("nas-drop-mask");
  const nasDropHint = document.getElementById("nas-drop-hint");
  const connectPeer = document.getElementById("connect-peer");
  const connectPeerPass = document.getElementById("connect-peer-pass");
  const connectBtn = document.getElementById("btn-connect");
  const connectError = document.getElementById("connect-error");
  const connectDriveQr = document.getElementById("connect-drive-qr");
  const btnConnectDriveQr = document.getElementById("btn-connect-drive-qr");
  const connectDriveQrBox = document.getElementById("connect-drive-qr-box");
  const btnAccountQr = document.getElementById("btn-account-qr");
  const accountQrBox = document.getElementById("account-qr-box");
  const btnNasQr = document.getElementById("btn-nas-qr");
  const chatTitle = document.getElementById("chat-title");
  const chatSubtitle = document.getElementById("chat-subtitle");
  const chatStatusDot = document.getElementById("chat-status-dot");
  const chatConnLabel = document.getElementById("chat-conn-label");
  const chatLog = document.getElementById("chat-log");
  const composer = document.getElementById("composer");
  const composerInput = document.getElementById("composer-input");
  const fileInput = document.getElementById("file-input");
  const pendingFileEl = document.getElementById("pending-file");
  const pendingFileName = document.getElementById("pending-file-name");
  const modalRoot = document.getElementById("modal-root");
  const modalNew = document.getElementById("modal-new-session");
  const modalRemark = document.getElementById("modal-remark");
  const modalConfirm = document.getElementById("modal-confirm");
  const modalPeerQr = document.getElementById("modal-peer-qr");
  const peerQrTitle = document.getElementById("peer-qr-title");
  const peerQrLead = document.getElementById("peer-qr-lead");
  const peerQrToken = document.getElementById("peer-qr-token");
  const peerQrModalBox = document.getElementById("peer-qr-modal-box");
  const confirmTitle = document.getElementById("confirm-title");
  const confirmDesc = document.getElementById("confirm-desc");
  const confirmFailList = document.getElementById("confirm-fail-list");
  const confirmOkBtn = document.getElementById("btn-confirm-ok");
  const confirmCancelBtn = document.getElementById("btn-confirm-cancel");
  const bubbleMenu = document.getElementById("bubble-menu");
  const newPeerToken = document.getElementById("new-peer-token");
  const newPeerPass = document.getElementById("new-peer-pass");
  const newSessionError = document.getElementById("new-session-error");
  const remarkInput = document.getElementById("remark-input");
  const mediaOverlay = document.getElementById("media-overlay");
  const mediaOverlayImage = document.getElementById("media-overlay-image");
  const mediaOverlayVideo = document.getElementById("media-overlay-video");
  const nasPreview = document.getElementById("nas-preview");
  const nasPreviewImage = document.getElementById("nas-preview-image");
  const nasPreviewStatus = document.getElementById("nas-preview-status");
  const nasPreviewLoading = document.getElementById("nas-preview-loading");
  const nasPreviewSpinner = document.getElementById("nas-preview-spinner");
  const nasPreviewVideo = document.getElementById("nas-preview-video");
  const nasPreviewAudio = document.getElementById("nas-preview-audio");
  const nasOfficeEl = document.getElementById("nas-office");
  const nasOfficeTitle = document.getElementById("nas-office-title");
  const nasOfficePath = document.getElementById("nas-office-path");
  const nasOfficeHint = document.getElementById("nas-office-hint");
  const nasOfficeLoading = document.getElementById("nas-office-loading");
  const nasOfficeStatus = document.getElementById("nas-office-status");
  const nasOfficeGuide = document.getElementById("nas-office-guide");
  const nasOfficeSync = document.getElementById("nas-office-sync");
  const nasOfficeExit = document.getElementById("nas-office-exit");
  const nasOfficeAsk = document.getElementById("nas-office-ask");
  const nasOfficeAskCancel = document.getElementById("nas-office-ask-cancel");
  const nasOfficeAskDiscard = document.getElementById("nas-office-ask-discard");
  const nasOfficeAskSync = document.getElementById("nas-office-ask-sync");
  const nasOfficeDock = document.getElementById("nas-office-dock");
  const nasOfficeDockList = document.getElementById("nas-office-dock-list");
  const NAS_OFFICE_STABLE_MS = 2500;
  let nasOfficeDocs = [];
  let nasOfficeNextId = 1;
  let nasOfficeFocusId = 0;
  let nasOfficeWatchTimer = 0;
  let nasOfficeAskForId = 0;
  const nasEditorEl = document.getElementById("nas-editor");
  const nasEditorTitle = document.getElementById("nas-editor-title");
  const nasEditorPath = document.getElementById("nas-editor-path");
  const nasEditorHint = document.getElementById("nas-editor-hint");
  const nasEditorBody = document.getElementById("nas-editor-body");
  const nasEditorSave = document.getElementById("nas-editor-save");
  const nasEditorExit = document.getElementById("nas-editor-exit");
  const nasEditorAsk = document.getElementById("nas-editor-ask");
  const nasEditorAskCancel = document.getElementById("nas-editor-ask-cancel");
  const nasEditorAskDiscard = document.getElementById("nas-editor-ask-discard");
  const nasEditorAskSave = document.getElementById("nas-editor-ask-save");
  const nasEditorCtl = {
    sessionId: 0,
    name: "",
    path: "",
    localPath: "",
    original: "",
    saveText: "",
    saving: false,
    closeAfterSave: false,
    saveTimer: 0,
  };
  const nasStreamCtl = {
    timer: 0,
    hintTimer: 0,
    seq: 0,
    path: "",
    lastSize: 0,
    playing: false,
    complete: false,
    attached: false,
  };

  const state = {
    user: null,
    sessions: [],
    drives: [],
    p2pssh: [],
    selectedId: null,
    menuSessionId: null,
    remarkSessionId: null,
    remarkTermId: null,
    deleteSessionId: null,
    clearSessionId: null,
    deleteMessageId: null,
    confirmKind: "",
    pendingFile: null,
    nextId: 1,
    ticks: {},
    connectTimer: null,
    savedAccounts: [],
    connectFillId: null,
    sdkSessionCount: 0,
    sessionsReady: false,
    pendingHellos: [],
    pendingTexts: [],
    /** Text frames that arrived before hello bound a chat session (by rpc id). */
    pendingOrphanTexts: [],
    inflightFiles: {},
    sendQueue: [],
    sendActiveId: null,
    screenshotBusy: false,
    desktopFullscreen: false,
    desktopPhase: "idle",
    desktopSwallowUp: false,
    desktopLastClickAt: 0,
    desktopPendingMove: null,
    desktopLastPt: null,
    desktopHeld: { left: false, right: false, middle: false },
    desktopFrameW: 0,
    desktopFrameH: 0,
    desktopPendingJpeg: null,
    desktopPaintScheduled: false,
    desktopMoveTimer: null,
    voiceMuted: false,
    voiceTimer: null,
    voiceStartedAt: 0,
    vcallPhase: "idle",
    vcallSwapped: false,
    vcallMinimized: false,
    vcallMuted: false,
    vcallTimer: null,
    vcallStartedAt: 0,
    portalLink: null,
    portalExpiryMs: 0,
    portalExpiryTimer: null,
    registerPending: null,
  };

  const SIDEBAR_SPLIT_KEY = "file2file.sidebarSplit3";
  const SIDEBAR_SPLIT_KEY_LEGACY = "file2file.sidebarSplit";
  const SIDEBAR_SPLIT_MIN = 88;
  const PORTAL_EXPIRY_WARN_DAYS = 7;
  const PORTAL_EXPIRY_REFRESH_MS = 6 * 60 * 60 * 1000;
  const PORTAL_ORDERS_URL = "https://www.webrpc.cn/#orders";
  const MYWEBDISK_URL = "https://github.com/xiaoming-software/mywebdisk";
  const P2PSSH_SERVER_URL = "https://github.com/xiaoming-software/p2pssh-server";
  const DRIVE_SERVER_HINT_KEY =
    "若尚未部署网盘服务端，请先{link}，在家里的 NAS 或电脑上安装并保持运行。然后输入服务端 webrpc Token；认证口令可留空，连接时仍可修改。";
  const P2PSSH_SERVER_HINT_KEY =
    "若尚未部署 SSH 转发服务端，请先{link}，在目标设备上安装并保持运行。然后输入服务端 webrpc Token；认证口令可留空，连接时仍可修改。";
  const REGISTER_TIMEOUT_MS = 45000;
  const REGISTER_CODE_COOLDOWN_SEC = 60;
  const REGISTER_SUCCESS_COUNTDOWN_SEC = 10;
  /** Fractions of available sidebar height for chat / drive; ssh = remainder. */
  let sidebarSplitRatios = { chat: 0.34, drive: 0.33 };
  let sidebarSplitDragging = null;
  const NAS_VIEW_KEY = "file2file.nasView";
  let nasViewMode = "list";

  function driveServerHintHtml() {
    return t(DRIVE_SERVER_HINT_KEY, {
      link:
        '<a href="' +
        MYWEBDISK_URL +
        '" target="_blank" rel="noopener noreferrer">' +
        t("下载 MyWebDisk") +
        "</a>",
    });
  }

  function p2psshServerHintHtml() {
    return t(P2PSSH_SERVER_HINT_KEY, {
      link:
        '<a href="' +
        P2PSSH_SERVER_URL +
        '" target="_blank" rel="noopener noreferrer">' +
        t("下载 p2pssh-server") +
        "</a>",
    });
  }

  function isTauri() {
    return !!(window.__TAURI__ || window.__TAURI_INTERNALS__);
  }

  function tauriInvoke(cmd, args) {
    try {
      if (
        window.__TAURI_INTERNALS__ &&
        typeof window.__TAURI_INTERNALS__.invoke === "function"
      ) {
        return window.__TAURI_INTERNALS__.invoke(cmd, args || {});
      }
      if (
        window.__TAURI__ &&
        window.__TAURI__.core &&
        typeof window.__TAURI__.core.invoke === "function"
      ) {
        return window.__TAURI__.core.invoke(cmd, args || {});
      }
    } catch (_) {
      /* fall through */
    }
    return Promise.reject(new Error("webrpc-unavailable"));
  }

  function bindSessionSizeListener() {
    try {
      if (window.__TAURI__ && window.__TAURI__.event && window.__TAURI__.event.listen) {
        window.__TAURI__.event.listen("webrpc-session-size", function (event) {
          applySdkSessionCount(Number(event.payload) || 0);
        });
        window.__TAURI__.event.listen("webrpc-peer-hello", function (event) {
          onPeerHello(event.payload || {});
        });
        window.__TAURI__.event.listen("webrpc-peer-text", function (event) {
          onPeerText(event.payload || {});
        });
        window.__TAURI__.event.listen("webrpc-delivery-ack", function (event) {
          onDeliveryAck(event.payload || {});
        });
        window.__TAURI__.event.listen("webrpc-read-receipt", function (event) {
          onReadReceipt(event.payload || {});
        });
        window.__TAURI__.event.listen("webrpc-chat-ping", function (event) {
          onChatPing(event.payload || {});
        });
        window.__TAURI__.event.listen("webrpc-chat-pong", function (event) {
          onChatPong(event.payload || {});
        });
        window.__TAURI__.event.listen("webrpc-file-event", function (event) {
          onFileEvent(event.payload || {});
        });
        window.__TAURI__.event.listen("p2pssh-disconnected", function (event) {
          onP2psshDisconnected(event && event.payload);
        });
        window.__TAURI__.event.listen("p2pssh-term-data", function (event) {
          onP2psshTermData(event && event.payload);
        });
        window.__TAURI__.event.listen("p2pssh-term-exit", function (event) {
          onP2psshTermExit(event && event.payload);
        });
        window.__TAURI__.event.listen("webrpc-session-dead", function (event) {
          onSessionDead(event.payload);
        });
        window.__TAURI__.event.listen("webrpc-nas-info", function (event) {
          onNasInfo(event.payload || {});
        });
        window.__TAURI__.event.listen("webrpc-nas-path", function (event) {
          onNasPath(event.payload || {});
        });
        window.__TAURI__.event.listen("webrpc-nas-thumb", function (event) {
          onNasThumb(event.payload || {});
        });
        window.__TAURI__.event.listen("webrpc-nas-file", function (event) {
          onNasFile(event.payload || {});
        });
        window.__TAURI__.event.listen("webrpc-nas-put", function (event) {
          onNasPut(event.payload || {});
        });
        window.__TAURI__.event.listen("webrpc-nas-create", function (event) {
          onNasCreate(event.payload || {});
        });
        window.__TAURI__.event.listen("webrpc-nas-move", function (event) {
          onNasMove(event.payload || {});
        });
        window.__TAURI__.event.listen("webrpc-nas-delete", function (event) {
          onNasDelete(event.payload || {});
        });
        window.__TAURI__.event.listen("webrpc-nas-rename", function (event) {
          onNasRename(event.payload || {});
        });
        window.__TAURI__.event.listen("webrpc-nas-search", function (event) {
          onNasSearch(event.payload || {});
        });
        window.__TAURI__.event.listen("webrpc-nas-zip", function (event) {
          onNasZip(event.payload || {});
        });
        window.__TAURI__.event.listen("webrpc-nas-task", function (event) {
          onNasTask(event.payload || {});
        });
        window.__TAURI__.event.listen("portal-register-progress", function (event) {
          const payload = event.payload || {};
          if (payload.step) setRegisterStep(payload.step);
        });
        window.__TAURI__.event.listen("screenshot-done", function (event) {
          onScreenshotDone(event.payload);
        });
        window.__TAURI__.event.listen("webrpc-voice-error", function (event) {
          showVoiceError(event.payload || "");
        });
        window.__TAURI__.event.listen("webrpc-voice-state", function (event) {
          onVoiceState(event.payload || {});
        });
        window.__TAURI__.event.listen("webrpc-vcall-error", function (event) {
          showVcallError(event.payload || "");
        });
        window.__TAURI__.event.listen("webrpc-vcall-state", function (event) {
          onVcallState(event.payload || {});
        });
        window.__TAURI__.event.listen("webrpc-vcall-remote-frame", function (event) {
          onVcallRemoteFrame(event.payload || {});
        });
        window.__TAURI__.event.listen("webrpc-vcall-local-frame", function (event) {
          onVcallLocalFrame(event.payload || {});
        });
        window.__TAURI__.event.listen("webrpc-desktop-state", function (event) {
          onDesktopState(event.payload || {});
        });
        window.__TAURI__.event.listen("webrpc-desktop-frame", function (event) {
          onDesktopFrame(event.payload || {});
        });
      }
    } catch (_) {
      /* ignore */
    }
  }

  function applySdkSessionCount(count) {
    if (!state.user) {
      state.sdkSessionCount = 0;
      infoSessionCount.textContent = "0";
      return;
    }
    const n = Number(count);
    state.sdkSessionCount = Number.isFinite(n) ? n : 0;
    infoSessionCount.textContent = String(state.sdkSessionCount);
  }

  function tauriWindow() {
    try {
      return window.__TAURI__.window.getCurrentWindow();
    } catch (_) {
      return null;
    }
  }

  function initTauriShell() {
    if (!isTauri()) return;
    document.documentElement.classList.add("is-tauri");
    if (/Windows/i.test(navigator.userAgent)) {
      document.documentElement.classList.add("is-windows");
    }

    function bindWin(selector, action) {
      document.querySelectorAll(selector).forEach(function (el) {
        el.addEventListener("click", function (event) {
          event.preventDefault();
          event.stopPropagation();
          const win = tauriWindow();
          if (!win) return;
          action(win);
        });
      });
    }

    bindWin(".tl-close, .win-btn-close", function (win) {
      flushOfficeDocsThen(function () {
        win.close();
      });
    });
    bindWin(".tl-min, .titlebar-win-controls .win-btn:nth-child(1)", function (win) {
      win.minimize();
    });
    bindWin(".tl-max, .titlebar-win-controls .win-btn:nth-child(2)", function (win) {
      win.isMaximized().then(function (max) {
        if (max) win.unmaximize();
        else win.maximize();
      });
    });

    document.addEventListener(
      "contextmenu",
      function (event) {
        event.preventDefault();
      },
      true
    );
    document.addEventListener("click", function (event) {
      const link = event.target.closest('a[href^="http"]');
      if (!link || !window.__TAURI__ || !window.__TAURI__.opener) return;
      event.preventDefault();
      window.__TAURI__.opener.openUrl(link.href);
    });
    bindFileDrop();
    document.addEventListener("dragover", function (event) {
      event.preventDefault();
      if (event.dataTransfer) event.dataTransfer.dropEffect = "copy";
    });
    document.addEventListener("drop", function (event) {
      event.preventDefault();
    });
  }

  function bindFileDrop() {
    var lastDropAt = 0;

    function takeDrop(paths, position) {
      var list = normalizeDropPaths(paths);
      if (!list.length) return;
      var now = Date.now();
      if (now - lastDropAt < 400) return;
      lastDropAt = now;
      hideDropMask();
      handleDroppedPaths(list, position);
    }

    function fromPayload(payload, fallbackType) {
      payload = payload || {};
      if (payload.payload && (payload.payload.paths || payload.payload.type)) {
        payload = payload.payload;
      }
      var type = String(payload.type || fallbackType || "").toLowerCase();
      if (type === "enter" || type === "over") {
        if (nasDragCtl.dragging) return;
        if (canDropNasNow() || canDropSendNow()) showDropMask(payload.position);
        else hideDropMask();
        return;
      }
      if (type === "leave" || type === "cancel") {
        hideDropMask();
        return;
      }
      if (type === "drop" || payload.paths) {
        takeDrop(payload.paths, payload.position);
      }
    }

    function listenTauri(name, kind) {
      window.__TAURI__.event.listen(name, function (event) {
        fromPayload(event.payload || {}, kind);
      });
    }

    try {
      if (window.__TAURI__ && window.__TAURI__.window && window.__TAURI__.window.getCurrentWindow) {
        var win = window.__TAURI__.window.getCurrentWindow();
        if (win && typeof win.onDragDropEvent === "function") {
          win.onDragDropEvent(function (event) {
            fromPayload(event && event.payload, "");
          });
        }
      }
    } catch (_) {}
    try {
      if (window.__TAURI__ && window.__TAURI__.webview && window.__TAURI__.webview.getCurrentWebview) {
        var webview = window.__TAURI__.webview.getCurrentWebview();
        if (webview && typeof webview.onDragDropEvent === "function") {
          webview.onDragDropEvent(function (event) {
            fromPayload(event && event.payload, "");
          });
        }
      }
    } catch (_) {}
    try {
      if (window.__TAURI__ && window.__TAURI__.event && window.__TAURI__.event.listen) {
        listenTauri("tauri://drag-enter", "enter");
        listenTauri("tauri://drag-over", "over");
        listenTauri("tauri://drag-leave", "leave");
        listenTauri("tauri://drag-drop", "drop");
      }
    } catch (_) {}

    document.addEventListener("dragenter", function (event) {
      event.preventDefault();
      if (nasDragCtl.dragging) return;
      if (canDropNasNow() || canDropSendNow()) showDropMask({ x: event.clientX, y: event.clientY });
    });
    document.addEventListener("dragleave", function (event) {
      if (event.relatedTarget && document.documentElement.contains(event.relatedTarget)) return;
      if (nasDragCtl.dragging) return;
      hideDropMask();
    });
    document.addEventListener("drop", function (event) {
      event.preventDefault();
      if (nasDragCtl.dragging) return;
      hideDropMask();
      var files = event.dataTransfer && event.dataTransfer.files;
      if (!files || !files.length) return;
      var paths = [];
      for (var i = 0; i < files.length; i++) {
        var path = files[i].path || "";
        if (path) paths.push(path);
      }
      if (paths.length) takeDrop(paths, { x: event.clientX, y: event.clientY });
    });
    bindNasInternalDrag();
  }

  function normalizeDropPaths(raw) {
    if (!raw) return [];
    if (typeof raw === "string") return [raw];
    if (!Array.isArray(raw)) return [];
    return raw
      .map(function (item) {
        if (!item) return "";
        if (typeof item === "string") return item.trim();
        if (typeof item.path === "string") return item.path.trim();
        return String(item).trim();
      })
      .filter(Boolean);
  }

  function canDropSendNow() {
    const session = findSession(state.selectedId);
    return !!(session && session.connected && chatMain && chatMain.classList.contains("is-visible"));
  }

  function canDropNasNow() {
    const drive = selectedDrive();
    return !!(drive && drive.connected && panelDrive && panelDrive.classList.contains("is-visible"));
  }

  function showDropMask(position) {
    if (nasDragCtl.dragging) return;
    if (canDropNasNow()) {
      if (nasDropMask) nasDropMask.hidden = false;
      if (chatDropMask) chatDropMask.hidden = true;
      updateNasDropTarget(position, false);
      return;
    }
    if (canDropSendNow()) {
      if (chatDropMask) chatDropMask.hidden = false;
      if (nasDropMask) nasDropMask.hidden = true;
      clearNasDropTarget();
      return;
    }
    hideDropMask();
  }

  function hideDropMask() {
    if (chatDropMask) chatDropMask.hidden = true;
    if (nasDropMask) nasDropMask.hidden = true;
    clearNasDropTarget();
  }

  function isDragoutDummyPath(path) {
    return /[/\\]file2file_data[/\\]dragout[/\\]/.test(String(path || ""));
  }

  function handleDroppedPaths(paths, position) {
    const list = normalizeDropPaths(paths).filter(function (item) {
      return !isDragoutDummyPath(item);
    });
    if (!list.length) return;

    if (canDropNasNow()) {
      handleNasDroppedPaths(list, position);
      return;
    }

    const session = findSession(state.selectedId);
    if (!session) {
      openInfoPrompt(t("无法发送文件"), t("请先选择并连接一个会话，再拖入文件发送。"));
      return;
    }
    if (!session.connected) {
      openInfoPrompt(t("无法发送文件"), t("会话未连接。请确认对方在线后先连接，再发送。"));
      return;
    }

    tauriInvoke("inspect_paths", { paths: list })
      .then(function (infos) {
        const items = Array.isArray(infos) ? infos : [];
        if (!items.length) return;
        const hasFolder = items.some(function (item) {
          return item && item.kind === "directory";
        });
        if (hasFolder) {
          openInfoPrompt(
            t("无法发送文件夹"),
            t("不支持直接发送文件夹。请打开文件夹，选中其中的文件后再拖入会话。")
          );
          return;
        }
        const files = items.filter(function (item) {
          return item && item.kind === "file";
        });
        if (!files.length) {
          openInfoPrompt(t("无法发送文件"), t("拖入的内容不是可发送的文件，请重新选择后再试。"));
          return;
        }
        sendDroppedFiles(session, files);
      })
      .catch(function () {
        openInfoPrompt(t("无法发送文件"), t("读取拖入的文件失败，请重新选择后再试。"));
      });
  }

  function handleNasDroppedPaths(paths, position) {
    const drive = selectedDrive();
    if (!drive || !drive.connected || !drive.rpcSessionId) {
      openInfoPrompt(t("无法上传文件"), t("请先连接网盘，再拖入文件上传。"));
      return;
    }
    const hit = hitNasDrop(position);
    if (!hit) return;
    tauriInvoke("inspect_paths", { paths: paths })
      .then(function (infos) {
        const items = Array.isArray(infos) ? infos : [];
        if (!items.length) return;
        const hasFolder = items.some(function (item) {
          return item && item.kind === "directory";
        });
        if (hasFolder) {
          openInfoPrompt(t("无法上传文件夹"), t("不支持直接上传文件夹。请打开文件夹后，选中其中的文件再拖入。"));
          return;
        }
        const files = items.filter(function (item) {
          return item && item.kind === "file" && !isDragoutDummyPath(item.path);
        });
        if (!files.length) {
          openInfoPrompt(t("无法上传文件"), t("拖入的内容不是可上传的文件，请重新选择后再试。"));
          return;
        }
        return tauriInvoke("nas_task_upload_many", {
          ownerToken: ownerToken(),
          peerToken: drive.peerToken,
          sessionId: drive.rpcSessionId,
          items: files.map(function (file) {
            return { localPath: file.path, nasPath: hit.dir };
          }),
        }).then(function (tasks) {
          drive.nasTaskPanelOpen = true;
          applyNasTasks(drive, tasks, false);
        });
      })
      .catch(function () {
        openInfoPrompt(t("无法上传文件"), t("读取拖入的文件失败，请重新选择后再试。"));
      });
  }

  function sendDroppedFiles(session, files) {
    if (!session || !session.connected || !files || !files.length) return;
    const base = Date.now();
    files.forEach(function (info, index) {
      const msg = fileMsg("me", classifyFile(info.name), info.name, Number(info.size) || 0, base + index, {
        status: "sending",
        transferred: 0,
        elapsedMs: 0,
        speedBps: 0,
        filePath: info.path || "",
      });
      session.messages.push(msg);
      persistChatAppend(session, msg);
      sendFileMessage(session, msg);
    });
    if (state.selectedId === session.id && session.chatsLoaded) renderChat();
  }

  function isScreenshotHotkey(event) {
    if (!event || event.repeat) return false;
    const isA = event.code === "KeyA" || String(event.key || "").toLowerCase() === "a";
    if (!isA) return false;
    const macWechat = event.ctrlKey && event.metaKey && !event.shiftKey && !event.altKey;
    const winWechat = event.altKey && !event.metaKey && !event.ctrlKey && !event.shiftKey;
    return macWechat || winWechat;
  }

  function startScreenshot(hideApp) {
    hideShotMenu();
    if (!isTauri() || state.screenshotBusy) return;
    const session = findSession(state.selectedId);
    if (!session) {
      openInfoPrompt(t("无法截图"), t("请先选择并连接一个会话，再使用截图。"));
      return;
    }
    if (!session.connected) {
      openInfoPrompt(t("无法截图"), t("请先连接当前会话，再使用截图。"));
      return;
    }
    state.screenshotBusy = true;
    tauriInvoke("screenshot_start", { hideApp: !!hideApp, hide_app: !!hideApp })
      .catch(function (err) {
        var msg = "";
        if (typeof err === "string") msg = err;
        else if (err && err.message) msg = String(err.message);
        else msg = String(err || "");
        if (!msg || msg === "[object Object]" || msg === "undefined") {
          msg = t("截图失败，请稍后重试。");
        }
        openInfoPrompt(t("无法截图"), msg);
        tauriInvoke("screenshot_cancel").catch(function () {});
      })
      .then(function () {
        state.screenshotBusy = false;
      });
  }

  function hideShotMenu() {
    const menu = document.getElementById("shot-menu");
    const caret = document.getElementById("btn-shot-caret");
    if (menu) menu.hidden = true;
    if (caret) caret.setAttribute("aria-expanded", "false");
  }

  function toggleShotMenu(event) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    const menu = document.getElementById("shot-menu");
    const caret = document.getElementById("btn-shot-caret");
    if (!menu || !caret || caret.disabled) return;
    const open = menu.hidden;
    menu.hidden = !open;
    caret.setAttribute("aria-expanded", open ? "true" : "false");
  }

  function onScreenshotDone(path) {
    const filePath = String(path || "").trim();
    if (!filePath) return;
    const session = findSession(state.selectedId);
    if (!session || !session.connected) {
      openInfoPrompt(t("无法发送截图"), t("会话未连接。请确认对方在线后先连接，再发送。"));
      return;
    }
    tauriInvoke("file_stat", { path: filePath })
      .then(function (info) {
        if (!info || !info.path) return;
        sendDroppedFiles(session, [info]);
      })
      .catch(function () {
        openInfoPrompt(t("无法发送截图"), t("读取截图失败，请重新截取后再试。"));
      });
  }

  function showVoiceError(err) {
    var msg = "";
    if (typeof err === "string") msg = err;
    else if (err && err.message) msg = String(err.message);
    else msg = String(err || "");
    if (!msg || msg === "[object Object]" || msg === "undefined") {
      msg = t("语音通话失败，请稍后重试。");
    }
    openInfoPrompt(t("无法语音通话"), msg);
  }

  function startVoiceCall() {
    const session = findSession(state.selectedId);
    if (!session) {
      openInfoPrompt(t("无法语音通话"), t("请先选择并连接一个会话。"));
      return;
    }
    if (!session.connected || !session.rpcSessionId) {
      openInfoPrompt(t("无法语音通话"), t("会话未连接。请确认对方在线后先连接，再发送。"));
      return;
    }
    tauriInvoke("voice_invite", {
      sessionId: session.rpcSessionId,
      peerPass: session.peerPass || "",
    }).catch(showVoiceError);
  }

  function voicePeerLabel(sessionId, peerToken) {
    const token = String(peerToken || "").trim();
    let session = findByRpcSessionId(sessionId);
    if (!session && token) {
      session = state.sessions.find(function (item) {
        return item.peerToken === token;
      });
    }
    if (session) {
      const remark = String(session.remark || "").trim();
      if (remark) return remark;
      if (session.peerToken) return session.peerToken;
    }
    return token || t("对方");
  }

  function formatVoiceTimer(startedAt) {
    const start = Number(startedAt) || 0;
    const sec = Math.max(0, Math.floor((Date.now() - start) / 1000));
    const mm = String(Math.floor(sec / 60)).padStart(2, "0");
    const ss = String(sec % 60).padStart(2, "0");
    return mm + ":" + ss;
  }

  function stopVoiceTimer() {
    if (state.voiceTimer) {
      clearInterval(state.voiceTimer);
      state.voiceTimer = null;
    }
  }

  function startVoiceTimer(startedAt) {
    stopVoiceTimer();
    state.voiceStartedAt = Number(startedAt) || Date.now();
    const el = document.getElementById("voice-timer");
    function tick() {
      if (el) el.textContent = formatVoiceTimer(state.voiceStartedAt);
    }
    tick();
    state.voiceTimer = setInterval(tick, 1000);
  }

  function hideVoiceUi() {
    stopVoiceTimer();
    const root = document.getElementById("voice-root");
    if (root) root.hidden = true;
  }

  function onVoiceState(payload) {
    const phase = String((payload && payload.phase) || "idle");
    const root = document.getElementById("voice-root");
    const title = document.getElementById("voice-title");
    const sub = document.getElementById("voice-sub");
    const timer = document.getElementById("voice-timer");
    const accept = document.getElementById("voice-accept");
    const reject = document.getElementById("voice-reject");
    const cancel = document.getElementById("voice-cancel");
    const hangup = document.getElementById("voice-hangup");
    const mute = document.getElementById("voice-mute");
    if (!root) return;
    if (phase === "idle") {
      hideVoiceUi();
      state.voiceMuted = false;
      return;
    }
    const sessionId = Number(payload.sessionId) || 0;
    const name = voicePeerLabel(sessionId, payload.peerToken);
    root.hidden = false;
    root.classList.toggle("is-active", phase === "active");
    state.voiceMuted = !!payload.muted;
    if (mute) {
      mute.classList.toggle("is-on", state.voiceMuted);
      mute.textContent = state.voiceMuted ? t("取消静音") : t("静音");
    }
    if (phase === "outgoing") {
      title.textContent = t("正在呼叫");
      sub.textContent = name;
      timer.hidden = true;
      accept.hidden = true;
      reject.hidden = true;
      cancel.hidden = false;
      hangup.hidden = true;
      mute.hidden = true;
      stopVoiceTimer();
    } else if (phase === "incoming") {
      title.textContent = t("邀请你语音通话");
      sub.textContent = name;
      timer.hidden = true;
      accept.hidden = false;
      reject.hidden = false;
      cancel.hidden = true;
      hangup.hidden = true;
      mute.hidden = true;
      stopVoiceTimer();
    } else {
      title.textContent = t("语音通话中");
      sub.textContent = name;
      timer.hidden = false;
      accept.hidden = true;
      reject.hidden = true;
      cancel.hidden = true;
      hangup.hidden = false;
      mute.hidden = false;
      startVoiceTimer(payload.startedAt);
    }
  }

  function showVcallError(err) {
    var msg = "";
    if (typeof err === "string") msg = err;
    else if (err && err.message) msg = String(err.message);
    else msg = String(err || "");
    if (!msg || msg === "[object Object]" || msg === "undefined") {
      msg = t("视频通话失败，请稍后重试。");
    }
    openInfoPrompt(t("无法视频通话"), msg);
  }

  function hideVoiceCallMenu() {
    const menu = document.getElementById("voice-call-menu");
    const caret = document.getElementById("btn-voice-caret");
    if (menu) menu.hidden = true;
    if (caret) caret.setAttribute("aria-expanded", "false");
  }

  function toggleVoiceCallMenu(event) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    const menu = document.getElementById("voice-call-menu");
    const caret = document.getElementById("btn-voice-caret");
    if (!menu) return;
    const open = menu.hidden;
    hideVoiceCallMenu();
    if (open) {
      menu.hidden = false;
      if (caret) caret.setAttribute("aria-expanded", "true");
    }
  }

  function startVcall() {
    hideVoiceCallMenu();
    const session = findSession(state.selectedId);
    if (!session) {
      openInfoPrompt(t("无法视频通话"), t("请先选择并连接一个会话。"));
      return;
    }
    if (!session.connected || !session.rpcSessionId) {
      openInfoPrompt(t("无法视频通话"), t("会话未连接。请确认对方在线后先连接，再发送。"));
      return;
    }
    tauriInvoke("vcall_invite", {
      sessionId: session.rpcSessionId,
      peerPass: session.peerPass || "",
    }).catch(showVcallError);
  }

  function stopVcallTimer() {
    if (state.vcallTimer) {
      clearInterval(state.vcallTimer);
      state.vcallTimer = null;
    }
  }

  function startVcallTimer(startedAt) {
    stopVcallTimer();
    state.vcallStartedAt = Number(startedAt) || Date.now();
    const el = document.getElementById("vcall-timer");
    function tick() {
      if (el) el.textContent = formatVoiceTimer(state.vcallStartedAt);
    }
    tick();
    state.vcallTimer = setInterval(tick, 1000);
  }

  function hideVcallUi() {
    stopVcallTimer();
    state.vcallPhase = "idle";
    state.vcallSwapped = false;
    state.vcallMinimized = false;
    const root = document.getElementById("vcall-root");
    if (root) {
      root.hidden = true;
      root.classList.remove("is-active", "is-minimized");
    }
    const stage = document.getElementById("vcall-stage");
    if (stage) stage.classList.remove("is-swapped");
    if (stage) stage.hidden = true;
    ["vcall-remote", "vcall-local"].forEach(function (id) {
      const canvas = document.getElementById(id);
      if (!canvas) return;
      canvas.hidden = true;
      const ctx = canvas.getContext && canvas.getContext("2d");
      if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
    });
    const placeholder = document.getElementById("vcall-placeholder");
    if (placeholder) placeholder.hidden = false;
    applyVcallChrome();
  }

  function updateVcallPlaceholder() {
    const placeholder = document.getElementById("vcall-placeholder");
    const remote = document.getElementById("vcall-remote");
    if (!placeholder || !remote) return;
    const remoteIsMain = !state.vcallSwapped;
    placeholder.hidden = !(remoteIsMain && remote.hidden);
  }

  function applyVcallChrome() {
    const root = document.getElementById("vcall-root");
    const stage = document.getElementById("vcall-stage");
    const minimize = document.getElementById("vcall-minimize");
    const restore = document.getElementById("vcall-restore");
    const active = state.vcallPhase === "active";
    if (root) {
      root.classList.toggle("is-active", active);
      root.classList.toggle("is-minimized", active && state.vcallMinimized);
    }
    if (stage) stage.classList.toggle("is-swapped", !!state.vcallSwapped);
    if (minimize) minimize.hidden = !active || state.vcallMinimized;
    if (restore) restore.hidden = !active || !state.vcallMinimized;
    updateVcallPlaceholder();
  }

  function setVcallMainView(view) {
    if (state.vcallPhase !== "active" || state.vcallMinimized) return;
    state.vcallSwapped = view === "local";
    applyVcallChrome();
  }

  function setVcallMinimized(minimized) {
    if (state.vcallPhase !== "active") return;
    state.vcallMinimized = !!minimized;
    applyVcallChrome();
  }

  function drawVcallFrame(canvasId, payload) {
    const canvas = document.getElementById(canvasId);
    if (!canvas || !payload || !payload.jpeg) return;
    const width = Number(payload.width) || 0;
    const height = Number(payload.height) || 0;
    if (!width || !height) return;
    const img = new Image();
    img.onload = function () {
      if (canvas.width !== width) canvas.width = width;
      if (canvas.height !== height) canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (ctx) ctx.drawImage(img, 0, 0, width, height);
      canvas.hidden = false;
      updateVcallPlaceholder();
    };
    img.src = "data:image/jpeg;base64," + payload.jpeg;
  }

  function onVcallRemoteFrame(payload) {
    drawVcallFrame("vcall-remote", payload);
  }

  function onVcallLocalFrame(payload) {
    drawVcallFrame("vcall-local", payload);
  }

  function onVcallState(payload) {
    const phase = String((payload && payload.phase) || "idle");
    state.vcallPhase = phase;
    const root = document.getElementById("vcall-root");
    const title = document.getElementById("vcall-title");
    const sub = document.getElementById("vcall-sub");
    const timer = document.getElementById("vcall-timer");
    const stage = document.getElementById("vcall-stage");
    const accept = document.getElementById("vcall-accept");
    const reject = document.getElementById("vcall-reject");
    const cancel = document.getElementById("vcall-cancel");
    const hangup = document.getElementById("vcall-hangup");
    const mute = document.getElementById("vcall-mute");
    const local = document.getElementById("vcall-local");
    if (!root) return;
    if (phase === "idle") {
      hideVcallUi();
      state.vcallMuted = false;
      return;
    }
    if (phase !== "active") {
      state.vcallSwapped = false;
      state.vcallMinimized = false;
    }
    const sessionId = Number(payload.sessionId) || 0;
    const name = voicePeerLabel(sessionId, payload.peerToken);
    root.hidden = false;
    state.vcallMuted = !!payload.muted;
    if (mute) {
      mute.classList.toggle("is-on", state.vcallMuted);
      mute.textContent = state.vcallMuted ? t("取消静音") : t("静音");
    }
    if (local) local.hidden = !payload.hasCamera;
    if (phase === "outgoing") {
      title.textContent = t("正在呼叫");
      sub.textContent = name;
      if (timer) timer.hidden = true;
      if (stage) stage.hidden = true;
      accept.hidden = true;
      reject.hidden = true;
      cancel.hidden = false;
      hangup.hidden = true;
      mute.hidden = true;
      stopVcallTimer();
      applyVcallChrome();
    } else if (phase === "incoming") {
      title.textContent = t("邀请你视频通话");
      sub.textContent = name;
      if (timer) timer.hidden = true;
      if (stage) stage.hidden = true;
      accept.hidden = false;
      reject.hidden = false;
      cancel.hidden = true;
      hangup.hidden = true;
      mute.hidden = true;
      stopVcallTimer();
      applyVcallChrome();
    } else {
      title.textContent = t("视频通话中");
      sub.textContent = name;
      if (timer) timer.hidden = false;
      if (stage) stage.hidden = false;
      accept.hidden = true;
      reject.hidden = true;
      cancel.hidden = true;
      hangup.hidden = false;
      mute.hidden = false;
      startVcallTimer(payload.startedAt);
      applyVcallChrome();
    }
  }

  function showDesktopError(err) {
    var msg = "";
    if (typeof err === "string") msg = err;
    else if (err && err.message) msg = String(err.message);
    else msg = String(err || "");
    if (!msg || msg === "[object Object]" || msg === "undefined") {
      msg = t("远程控制失败，请稍后重试。");
    }
    openInfoPrompt(t("无法远程控制"), t(msg));
  }

  function startDesktopControl() {
    const session = findSession(state.selectedId);
    if (!session) {
      openInfoPrompt(t("无法远程控制"), t("请先选择并连接一个会话。"));
      return;
    }
    if (isDrive(session)) {
      openInfoPrompt(t("无法远程控制"), t("远程控制只支持电脑会话。"));
      return;
    }
    if (!session.connected || !session.rpcSessionId) {
      openInfoPrompt(t("无法远程控制"), t("会话未连接。请确认对方在线后先连接，再发送。"));
      return;
    }
    tauriInvoke("desktop_invite", { sessionId: session.rpcSessionId }).catch(showDesktopError);
  }

  function formatDesktopStats(payload) {
    const w = Number(payload && payload.width) || 0;
    const h = Number(payload && payload.height) || 0;
    const fps = Number(payload && payload.fps) || 0;
    const kbps = Number(payload && payload.kbps) || 0;
    const kBps = Math.round(kbps / 8);
    const size = w && h ? w + "×" + h : "—";
    return size + " · " + fps + " fps · " + kBps + " KB/s";
  }

  function setDesktopFullscreen(on) {
    state.desktopFullscreen = !!on;
    const root = document.getElementById("desktop-root");
    const btn = document.getElementById("desktop-full");
    if (root) root.classList.toggle("is-full", state.desktopFullscreen);
    if (btn) btn.textContent = state.desktopFullscreen ? t("退出全屏") : t("全屏");
    requestAnimationFrame(layoutDesktopCanvas);
  }

  function onDesktopState(payload) {
    const phase = String((payload && payload.phase) || "idle");
    const root = document.getElementById("desktop-root");
    const title = document.getElementById("desktop-title");
    const sub = document.getElementById("desktop-sub");
    const stats = document.getElementById("desktop-stats");
    const stage = document.getElementById("desktop-stage");
    const frame = document.getElementById("desktop-frame");
    const placeholder = document.getElementById("desktop-placeholder");
    const btn = document.getElementById("btn-desktop");
    const cancel = document.getElementById("desktop-cancel");
    const reject = document.getElementById("desktop-reject");
    const accept = document.getElementById("desktop-accept");
    const hangup = document.getElementById("desktop-stop");
    const full = document.getElementById("desktop-full");
    if (!root) return;
    state.desktopPhase = phase;
    if (phase !== "controlling") {
      state.desktopHeld = { left: false, right: false, middle: false };
      state.desktopSwallowUp = false;
    }
    if (stage) stage.classList.toggle("is-control", phase === "controlling");
    hideDesktopCursor();
    if (phase === "idle") {
      root.hidden = true;
      root.classList.remove("is-ring", "is-live");
      setDesktopFullscreen(false);
      if (frame) {
        frame.hidden = true;
        if (frame.getContext) {
          const ctx = frame.getContext("2d");
          if (ctx) ctx.clearRect(0, 0, frame.width, frame.height);
        }
      }
      state.desktopFrameW = 0;
      state.desktopFrameH = 0;
      state.desktopPendingJpeg = null;
      if (stage) stage.hidden = true;
      if (placeholder) placeholder.hidden = false;
      if (btn) btn.textContent = t("远程控制");
      if (payload && payload.error) showDesktopError(payload.error);
      return;
    }
    const sessionId = Number(payload.sessionId) || 0;
    const name = voicePeerLabel(sessionId, payload.peerToken);
    root.hidden = false;
    root.classList.toggle("is-ring", phase === "outgoing" || phase === "incoming");
    root.classList.toggle("is-live", phase === "controlling" || phase === "controlled");
    if (btn) {
      btn.textContent = phase === "idle" ? t("远程控制") : t("结束控制");
    }
    if (cancel) cancel.hidden = phase !== "outgoing";
    if (reject) reject.hidden = phase !== "incoming";
    if (accept) accept.hidden = phase !== "incoming";
    if (hangup) hangup.hidden = phase !== "controlling" && phase !== "controlled";
    if (full) full.hidden = phase !== "controlling";
    if (phase !== "controlling") setDesktopFullscreen(false);
    if (stats) {
      stats.hidden = phase !== "controlling" && phase !== "controlled";
      stats.textContent = formatDesktopStats(payload);
    }
    if (phase === "outgoing") {
      if (title) title.textContent = t("正在请求远程控制");
      if (sub) sub.textContent = name;
      if (stage) stage.hidden = true;
    } else if (phase === "incoming") {
      if (title) title.textContent = t("请求远程控制你的电脑");
      if (sub) sub.textContent = t("{name} 想查看你的桌面", { name: name });
      if (stage) stage.hidden = true;
    } else if (phase === "controlled") {
      if (title) title.textContent = t("正在被远程控制");
      if (sub) sub.textContent = t("{name} 正在控制你的电脑，你也可以继续使用", { name: name });
      if (stage) stage.hidden = true;
    } else {
      if (title) title.textContent = t("对方桌面");
      if (sub) sub.textContent = name;
      if (stage) stage.hidden = false;
      if (placeholder) placeholder.hidden = !(state.desktopFrameW && state.desktopFrameH);
    }
  }

  function onDesktopFrame(payload) {
    const jpeg = payload && payload.jpeg;
    if (!jpeg) return;
    if (payload.width) state.desktopFrameW = payload.width;
    if (payload.height) state.desktopFrameH = payload.height;
    state.desktopPendingJpeg = jpeg;
    if (state.desktopPaintScheduled) return;
    state.desktopPaintScheduled = true;
    requestAnimationFrame(paintDesktopFrame);
  }

  function jpegBase64ToBlob(b64) {
    const bin = atob(b64);
    const arr = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return new Blob([arr], { type: "image/jpeg" });
  }

  function paintDesktopFrame() {
    state.desktopPaintScheduled = false;
    const jpeg = state.desktopPendingJpeg;
    state.desktopPendingJpeg = null;
    const frame = document.getElementById("desktop-frame");
    const placeholder = document.getElementById("desktop-placeholder");
    const root = document.getElementById("desktop-root");
    const stage = document.getElementById("desktop-stage");
    if (!jpeg || !frame) return;
    if (root) root.hidden = false;
    if (stage) stage.hidden = false;
    frame.hidden = false;
    const blob = jpegBase64ToBlob(jpeg);
    const draw = function (bmp) {
      if (frame.width !== bmp.width) frame.width = bmp.width;
      if (frame.height !== bmp.height) frame.height = bmp.height;
      const ctx = frame.getContext("2d");
      if (ctx) ctx.drawImage(bmp, 0, 0);
      if (bmp.close) bmp.close();
      if (placeholder) placeholder.hidden = true;
      layoutDesktopCanvas();
      if (state.desktopPendingJpeg) {
        state.desktopPaintScheduled = true;
        requestAnimationFrame(paintDesktopFrame);
      }
    };
    if (typeof createImageBitmap === "function") {
      createImageBitmap(blob).then(draw).catch(function () {});
    } else {
      const img = new Image();
      img.onload = function () {
        draw(img);
        URL.revokeObjectURL(img.src);
      };
      img.src = URL.createObjectURL(blob);
    }
  }

  function hideDesktopCursor() {
    const cursor = document.getElementById("desktop-cursor");
    if (cursor) cursor.hidden = true;
  }

  function layoutDesktopCanvas() {
    const frame = document.getElementById("desktop-frame");
    const stage = document.getElementById("desktop-stage");
    const fw = state.desktopFrameW || (frame && frame.width) || 0;
    const fh = state.desktopFrameH || (frame && frame.height) || 0;
    if (!frame || !stage || !fw || !fh) return;
    const rect = stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const scale = Math.min(rect.width / fw, rect.height / fh);
    const dw = Math.max(1, fw * scale);
    const dh = Math.max(1, fh * scale);
    frame.style.width = dw + "px";
    frame.style.height = dh + "px";
    frame.style.marginLeft = (rect.width - dw) / 2 + "px";
    frame.style.marginTop = (rect.height - dh) / 2 + "px";
  }

  function desktopNormFromEvent(event) {
    const frame = document.getElementById("desktop-frame");
    if (!frame) return null;
    const rect = frame.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    if (x < 0 || x > 1 || y < 0 || y > 1) return null;
    return { x: Math.min(1, Math.max(0, x)), y: Math.min(1, Math.max(0, y)) };
  }

  function desktopButtonName(button) {
    if (button === 2) return "right";
    if (button === 1) return "middle";
    return "left";
  }

  function sendDesktopInput(payload) {
    if (state.desktopPhase !== "controlling") return;
    if (payload && payload.x != null && payload.y != null) {
      state.desktopLastPt = { x: payload.x, y: payload.y };
    }
    tauriInvoke("desktop_input", payload).catch(function () {});
  }

  function desktopPointFromEvent(event) {
    return desktopNormFromEvent(event) || state.desktopPendingMove || state.desktopLastPt;
  }

  function flushDesktopButtons(event) {
    const pt = desktopPointFromEvent(event);
    if (!pt) {
      state.desktopHeld = { left: false, right: false, middle: false };
      return;
    }
    ["left", "right", "middle"].forEach(function (btn) {
      if (!state.desktopHeld[btn]) return;
      state.desktopHeld[btn] = false;
      sendDesktopInput({ op: "up", btn: btn, x: pt.x, y: pt.y, dx: 0, dy: 0 });
    });
  }

  function placeDesktopCursor(event) {
    const stage = document.getElementById("desktop-stage");
    const cursor = document.getElementById("desktop-cursor");
    if (!stage || !cursor) return;
    const rect = stage.getBoundingClientRect();
    cursor.hidden = false;
    cursor.style.left = event.clientX - rect.left + "px";
    cursor.style.top = event.clientY - rect.top + "px";
  }

  function onDesktopPointerMove(event) {
    if (state.desktopPhase !== "controlling") return;
    placeDesktopCursor(event);
    const pt = desktopNormFromEvent(event);
    if (!pt) return;
    state.desktopPendingMove = pt;
    if (state.desktopMoveTimer) return;
    state.desktopMoveTimer = setTimeout(function () {
      state.desktopMoveTimer = null;
      const next = state.desktopPendingMove;
      state.desktopPendingMove = null;
      if (!next) return;
      sendDesktopInput({ op: "move", btn: "left", x: next.x, y: next.y, dx: 0, dy: 0 });
    }, 16);
  }

  function onDesktopPointerDown(event) {
    if (state.desktopPhase !== "controlling") return;
    const pt = desktopPointFromEvent(event);
    if (!pt) return;
    event.preventDefault();
    if (event.currentTarget && event.currentTarget.setPointerCapture) {
      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch (_) {}
    }
    const btn = desktopButtonName(event.button);
    const now = Date.now();
    if (btn === "left" && now - (state.desktopLastClickAt || 0) < 350) {
      state.desktopLastClickAt = 0;
      state.desktopSwallowUp = true;
      state.desktopHeld[btn] = false;
      sendDesktopInput({ op: "dblclick", btn: btn, x: pt.x, y: pt.y, dx: 0, dy: 0 });
      return;
    }
    state.desktopLastClickAt = btn === "left" ? now : 0;
    state.desktopSwallowUp = false;
    state.desktopHeld[btn] = true;
    sendDesktopInput({ op: "down", btn: btn, x: pt.x, y: pt.y, dx: 0, dy: 0 });
  }

  function onDesktopPointerUp(event) {
    if (state.desktopPhase !== "controlling") return;
    const btn = desktopButtonName(event.button);
    if (state.desktopSwallowUp) {
      state.desktopSwallowUp = false;
      state.desktopHeld[btn] = false;
      return;
    }
    const pt = desktopPointFromEvent(event);
    state.desktopHeld[btn] = false;
    if (!pt) return;
    sendDesktopInput({
      op: "up",
      btn: btn,
      x: pt.x,
      y: pt.y,
      dx: 0,
      dy: 0,
    });
  }

  function onDesktopPointerLeave(event) {
    flushDesktopButtons(event);
    hideDesktopCursor();
  }

  function onDesktopWheel(event) {
    if (state.desktopPhase !== "controlling") return;
    const pt = desktopNormFromEvent(event);
    if (!pt) return;
    event.preventDefault();
    const dy = event.deltaY === 0 ? 0 : event.deltaY > 0 ? -1 : 1;
    const dx = event.deltaX === 0 ? 0 : event.deltaX > 0 ? -1 : 1;
    sendDesktopInput({ op: "wheel", btn: "middle", x: pt.x, y: pt.y, dx: dx, dy: dy });
  }

  function bindDesktopPointer() {
    const stage = document.getElementById("desktop-stage");
    if (!stage) return;
    stage.addEventListener("pointermove", onDesktopPointerMove);
    stage.addEventListener("pointerdown", onDesktopPointerDown);
    stage.addEventListener("pointerup", onDesktopPointerUp);
    stage.addEventListener("pointercancel", onDesktopPointerUp);
    stage.addEventListener("pointerleave", onDesktopPointerLeave);
    stage.addEventListener("wheel", onDesktopWheel, { passive: false });
    stage.addEventListener("contextmenu", function (event) {
      event.preventDefault();
    });
    stage.addEventListener("dblclick", function (event) {
      event.preventDefault();
    });
  }

  function resizeTauriWindow(width, height) {
    if (!isTauri()) return;
    const win = tauriWindow();
    if (!win || !window.__TAURI__.dpi) return;
    const size = new window.__TAURI__.dpi.LogicalSize(width, height);
    win.setSize(size);
    win.center();
  }

  loadSavedAccounts();
  bindTokenDropdown();
  [tokenInput, passwordInput, passphraseInput].forEach(function (el) {
    if (el) el.addEventListener("input", hideLoginError);
  });
  bindPasswordToggle("toggle-password", passwordInput);
  bindPasswordToggle("toggle-passphrase", passphraseInput);
  bindPasswordToggle("toggle-connect-pass", connectPeerPass);
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    submitLogin();
  });
  if (quickRegisterBtn) {
    if (!isTauri()) quickRegisterBtn.hidden = true;
    quickRegisterBtn.addEventListener("click", openRegisterModal);
  }
  if (registerProgressClose) {
    registerProgressClose.addEventListener("click", closeRegisterProgressModal);
  }
  if (registerProgressCancel) {
    registerProgressCancel.addEventListener("click", closeRegisterProgressModal);
  }
  if (registerProgressSubmit) {
    registerProgressSubmit.addEventListener("click", submitRegisterForm);
  }
  if (registerProgressGoLogin) {
    registerProgressGoLogin.addEventListener("click", goLoginAfterRegister);
  }
  if (registerSendCodeBtn) {
    registerSendCodeBtn.addEventListener("click", sendRegisterCode);
  }
  if (registerForm) {
    registerForm.addEventListener("submit", function (event) {
      event.preventDefault();
      submitRegisterForm();
    });
  }
  if (accountRenewBtn) {
    accountRenewBtn.addEventListener("click", openRenewDialog);
  }
  if (infoTokenExpiry) {
    infoTokenExpiry.addEventListener("click", function () {
      if (
        state.portalLink &&
        state.portalLink.autoRegistered &&
        shouldShowRenewBanner(state.portalExpiryMs)
      ) {
        openRenewDialog();
      }
    });
  }
  bindPortalVisibility();
  try {
    bindWorkspaceEvents();
  } catch (err) {
    console.error("workspace bind failed", err);
  }
  initTauriShell();
  bindSessionSizeListener();
  if (window.F2F_I18N && window.F2F_I18N.onChange) {
    window.F2F_I18N.onChange(function () {
      refreshTranslatedUi();
    });
  }

  function syncPasswordToggleLabel(buttonId, input, showKey, hideKey) {
    const btn = document.getElementById(buttonId);
    if (!btn || !input) return;
    const hidden = input.type === "password";
    btn.textContent = hidden ? t("显示") : t("隐藏");
    btn.setAttribute("aria-label", hidden ? t(showKey) : t(hideKey));
  }

  function refreshTranslatedUi() {
    if (window.F2F_I18N) window.F2F_I18N.applyDom();
    syncPasswordToggleLabel("toggle-password", passwordInput, "显示密码", "隐藏密码");
    syncPasswordToggleLabel("toggle-passphrase", passphraseInput, "显示认证口令", "隐藏认证口令");
    syncPasswordToggleLabel("toggle-connect-pass", connectPeerPass, "显示认证口令", "隐藏认证口令");
    if (loginBtn) setLoggingIn(!!loginBtn.disabled && pageLogin && !pageLogin.hidden);
    renderTokenDropdown();
    if (quickRegisterBtn) quickRegisterBtn.textContent = t("注册");
    refreshRegisterCodeButton();
    refreshRegisterSuccessCountdown();
    if (!state.user) return;
    if (infoPassphrase && state.user) {
      infoPassphrase.textContent = state.user.passphrase ? state.user.passphrase : t("未设置");
    }
    renderAccountRemark();
    const statusEl = document.getElementById("info-login-status");
    if (statusEl) statusEl.textContent = t("已登录");
    updatePortalExpiryUi();
    renderWorkspace();
    renderOfficeDock();
    const focused = focusedOfficeDoc();
    if (focused && nasOfficeEl && !nasOfficeEl.hidden) refreshOfficeOverlay(focused);
  }

  function maskToken(token) {
    const text = String(token || "");
    if (text.length <= 12) return text;
    return text.slice(0, 8) + "…" + text.slice(-4);
  }

  function updateRegisterProgressDesc(step) {
    if (!registerProgressDesc) return;
    if (step === "register") registerProgressDesc.textContent = t("正在创建 webrpc 账户…");
    else if (step === "login") registerProgressDesc.textContent = t("正在登录控制台…");
    else if (step === "tokens") registerProgressDesc.textContent = t("正在领取免费 Token…");
    else if (step === "done") registerProgressDesc.textContent = t("注册成功！Token 已领取并填入登录框，请设置认证口令后登录。");
    else registerProgressDesc.textContent = t("正在创建 webrpc 账户，请稍候…");
  }

  function setRegisterHint(message) {
    if (!registerProgressHint) return;
    if (!message) {
      registerProgressHint.hidden = true;
      registerProgressHint.textContent = "";
      return;
    }
    registerProgressHint.textContent = message;
    registerProgressHint.hidden = false;
  }

  function setRegisterError(message) {
    if (!registerProgressError) return;
    if (!message) {
      registerProgressError.hidden = true;
      registerProgressError.textContent = "";
      return;
    }
    registerProgressError.textContent = message;
    registerProgressError.hidden = false;
  }

  function clearRegisterSuccessTimer() {
    if (registerSuccessCountdownTimer) {
      window.clearInterval(registerSuccessCountdownTimer);
      registerSuccessCountdownTimer = null;
    }
    registerSuccessCountdownLeft = 0;
  }

  function refreshRegisterCodeButton() {
    if (!registerSendCodeBtn) return;
    if (registerCodeCooldownLeft > 0) {
      registerSendCodeBtn.disabled = true;
      registerSendCodeBtn.textContent = t("重新发送（{s}秒）", { s: registerCodeCooldownLeft });
      return;
    }
    registerSendCodeBtn.disabled = registerCodeSending;
    registerSendCodeBtn.textContent = t("发送验证码");
  }

  function refreshRegisterSuccessCountdown() {
    if (!registerSuccessCountdown) return;
    if (registerSuccessCountdownLeft <= 0) {
      registerSuccessCountdown.textContent = "";
      return;
    }
    registerSuccessCountdown.textContent = t("{s} 秒后返回登录", { s: registerSuccessCountdownLeft });
  }

  function startRegisterCodeCooldown() {
    registerCodeCooldownLeft = REGISTER_CODE_COOLDOWN_SEC;
    if (registerCodeCooldownTimer) window.clearInterval(registerCodeCooldownTimer);
    refreshRegisterCodeButton();
    registerCodeCooldownTimer = window.setInterval(function () {
      registerCodeCooldownLeft -= 1;
      if (registerCodeCooldownLeft <= 0) {
        registerCodeCooldownLeft = 0;
        window.clearInterval(registerCodeCooldownTimer);
        registerCodeCooldownTimer = null;
      }
      refreshRegisterCodeButton();
    }, 1000);
  }

  function registerEmailValue() {
    return registerEmailInput ? registerEmailInput.value.trim().toLowerCase() : "";
  }

  function isValidRegisterEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 128;
  }

  function showRegisterFormMode() {
    if (registerForm) registerForm.hidden = false;
    if (registerProgressBody) registerProgressBody.hidden = true;
    if (registerSuccessPanel) registerSuccessPanel.hidden = true;
    if (registerProgressCancel) registerProgressCancel.hidden = false;
    if (registerProgressSubmit) {
      registerProgressSubmit.hidden = false;
      registerProgressSubmit.disabled = false;
    }
    if (registerProgressGoLogin) registerProgressGoLogin.hidden = true;
    if (registerProgressClose) registerProgressClose.hidden = true;
    setRegisterProgressBusy(false);
    if (registerProgressTitle) registerProgressTitle.textContent = t("注册");
    if (registerProgressDesc) {
      registerProgressDesc.hidden = false;
      registerProgressDesc.textContent = t("使用真实邮箱注册 webrpc 账号，领取试用 Token");
    }
    refreshRegisterCodeButton();
  }

  function showRegisterProgressMode() {
    clearRegisterSuccessTimer();
    if (registerForm) registerForm.hidden = true;
    if (registerProgressBody) registerProgressBody.hidden = false;
    if (registerSuccessPanel) registerSuccessPanel.hidden = true;
    if (registerProgressCancel) registerProgressCancel.hidden = true;
    if (registerProgressSubmit) {
      registerProgressSubmit.hidden = true;
      registerProgressSubmit.disabled = true;
    }
    if (registerProgressGoLogin) registerProgressGoLogin.hidden = true;
    if (registerProgressClose) registerProgressClose.hidden = true;
    setRegisterError("");
    setRegisterHint("");
    setRegisterProgressBusy(true);
    if (registerProgressDesc) registerProgressDesc.hidden = false;
    if (registerProgressTitle) registerProgressTitle.textContent = t("正在注册");
    setRegisterStep("register");
  }

  function setRegisterStep(step) {
    if (registerSuccessPanel && !registerSuccessPanel.hidden) return;
    if (registerForm && !registerForm.hidden) return;
    if (!registerProgressSteps) return;
    const order = ["register", "login", "tokens", "done"];
    const idx = order.indexOf(step);
    registerProgressSteps.querySelectorAll("li").forEach(function (li) {
      const s = li.getAttribute("data-step");
      const si = order.indexOf(s);
      if (step === "done") {
        li.classList.add("is-done");
        li.classList.remove("is-active");
        return;
      }
      li.classList.toggle("is-done", si >= 0 && si < idx);
      li.classList.toggle("is-active", s === step);
    });
    updateRegisterProgressDesc(step);
  }

  function openRegisterModal() {
    if (!isTauri() || !modalRoot || !modalRegisterProgress) return;
    if (loginBtn && loginBtn.disabled) return;
    clearRegisterSuccessTimer();
    setRegisterError("");
    setRegisterHint("");
    showRegisterFormMode();
    modalRoot.hidden = false;
    modalRegisterProgress.hidden = false;
  }

  function setRegisterProgressBusy(busy) {
    if (registerProgressSpinner) registerProgressSpinner.hidden = !busy;
  }

  function registerErrorMessage(err) {
    const text = invokeErrorText(err);
    if (text.indexOf("invalid-email") >= 0) return t("请输入有效的邮箱地址");
    if (text.indexOf("invalid-password") >= 0) return t("密码长度应为 8～128 位");
    if (text.indexOf("invalid-code") >= 0) return t("请输入 6 位数字验证码");
    if (text.indexOf("register-limit-reached") >= 0) {
      return t("本机一键注册次数已达上限（2 次）。请前往 webrpc.cn 自行注册。");
    }
    if (text.indexOf("register-timeout") >= 0) return t("注册超时，请稍后重试");
    if (text.indexOf("tokens-not-ready") >= 0) return t("Token 尚未就绪，请稍后重试");
    if (
      text.indexOf("network-error") >= 0 ||
      text.indexOf("parse-error") >= 0 ||
      text.indexOf("missing-url") >= 0
    ) {
      return t("注册失败，请检查网络后重试");
    }
    if (text && text !== "[object Object]") return text;
    return t("注册失败，请检查网络后重试");
  }

  function sendRegisterCode() {
    if (!isTauri() || !registerSendCodeBtn) return;
    if (registerCodeSending || registerCodeCooldownLeft > 0) return;
    const email = registerEmailValue();
    if (!isValidRegisterEmail(email)) {
      setRegisterHint("");
      setRegisterError(t("请输入有效的邮箱地址"));
      if (registerEmailInput) registerEmailInput.focus();
      return;
    }
    setRegisterError("");
    setRegisterHint("");
    registerCodeSending = true;
    refreshRegisterCodeButton();
    tauriInvoke("portal_send_register_code", { email: email })
      .then(function () {
        registerCodeSending = false;
        setRegisterHint(t("验证码已发送，请查收邮箱"));
        startRegisterCodeCooldown();
      })
      .catch(function (err) {
        registerCodeSending = false;
        setRegisterError(registerErrorMessage(err));
        refreshRegisterCodeButton();
      });
  }

  function submitRegisterForm() {
    if (!isTauri() || !registerProgressSubmit || registerProgressSubmit.disabled) return;
    const email = registerEmailValue();
    const code = registerCodeInput ? registerCodeInput.value.trim() : "";
    const password = registerPasswordInput ? registerPasswordInput.value : "";
    const confirmPassword = registerPasswordConfirmInput ? registerPasswordConfirmInput.value : "";
    if (!isValidRegisterEmail(email)) {
      setRegisterHint("");
      setRegisterError(t("请输入有效的邮箱地址"));
      if (registerEmailInput) registerEmailInput.focus();
      return;
    }
    if (!/^\d{6}$/.test(code)) {
      setRegisterHint("");
      setRegisterError(t("请输入 6 位数字验证码"));
      if (registerCodeInput) registerCodeInput.focus();
      return;
    }
    if (password.length < 8 || password.length > 128) {
      setRegisterHint("");
      setRegisterError(t("密码长度应为 8～128 位"));
      if (registerPasswordInput) registerPasswordInput.focus();
      return;
    }
    if (password !== confirmPassword) {
      setRegisterHint("");
      setRegisterError(t("两次输入的密码不一致"));
      if (registerPasswordConfirmInput) registerPasswordConfirmInput.focus();
      return;
    }
    setRegisterError("");
    setRegisterHint("");
    registerProgressSubmit.disabled = true;
    showRegisterProgressMode();
    withRegisterTimeout(
      tauriInvoke("webrpc_register_with_code", {
        email: email,
        password: password,
        code: code,
      })
    )
      .then(function (result) {
        showRegisterSuccess(result);
      })
      .catch(function (err) {
        showRegisterFormMode();
        setRegisterError(registerErrorMessage(err));
      });
  }

  function showRegisterSuccess(result) {
    const deviceToken = (result && result.deviceToken) || "";
    const devicePassword = (result && result.devicePassword) || "";
    const expireTimeMs = Number(result && result.expireTimeMs) || 0;

    if (tokenInput) tokenInput.value = deviceToken;
    if (passwordInput) passwordInput.value = devicePassword;
    if (passphraseInput) passphraseInput.value = "";
    if (saveTokenInput) saveTokenInput.checked = true;
    hideLoginError();

    state.portalLink = {
      autoRegistered: true,
      tokenExpireMs: expireTimeMs,
    };
    state.portalExpiryMs = expireTimeMs;
    state.registerPending = null;

    if (registerCodeInput) registerCodeInput.value = "";
    if (registerPasswordInput) registerPasswordInput.value = "";
    if (registerPasswordConfirmInput) registerPasswordConfirmInput.value = "";

    if (registerForm) registerForm.hidden = true;
    setRegisterStep("done");
    setRegisterProgressBusy(false);
    if (registerProgressBody) registerProgressBody.hidden = true;
    if (registerSuccessPanel) registerSuccessPanel.hidden = false;
    if (registerSuccessToken) registerSuccessToken.textContent = maskToken(deviceToken);
    if (registerSuccessExpiry) {
      registerSuccessExpiry.textContent = expireTimeMs > 0 ? formatDateTime(expireTimeMs) : "—";
    }
    if (registerProgressTitle) registerProgressTitle.textContent = t("注册成功");
    if (registerProgressDesc) registerProgressDesc.hidden = true;
    if (registerProgressCancel) registerProgressCancel.hidden = true;
    if (registerProgressSubmit) registerProgressSubmit.hidden = true;
    if (registerProgressClose) registerProgressClose.hidden = true;
    if (registerProgressGoLogin) registerProgressGoLogin.hidden = false;
    setRegisterError("");
    setRegisterHint("");
    startRegisterSuccessCountdown();
  }

  function startRegisterSuccessCountdown() {
    clearRegisterSuccessTimer();
    registerSuccessCountdownLeft = REGISTER_SUCCESS_COUNTDOWN_SEC;
    refreshRegisterSuccessCountdown();
    registerSuccessCountdownTimer = window.setInterval(function () {
      registerSuccessCountdownLeft -= 1;
      if (registerSuccessCountdownLeft <= 0) {
        closeRegisterProgressModal();
        return;
      }
      refreshRegisterSuccessCountdown();
    }, 1000);
  }

  function goLoginAfterRegister() {
    closeRegisterProgressModal();
  }

  function closeRegisterProgressModal() {
    clearRegisterSuccessTimer();
    refreshRegisterSuccessCountdown();
    setRegisterProgressBusy(false);
    state.registerPending = null;
    if (registerProgressSubmit) registerProgressSubmit.disabled = false;
    if (modalRegisterProgress) modalRegisterProgress.hidden = true;
    if (
      modalRoot &&
      modalNew.hidden &&
      (!modalNewDrive || modalNewDrive.hidden) &&
      (!modalNewP2pssh || modalNewP2pssh.hidden) &&
      modalRemark.hidden &&
      modalConfirm.hidden &&
      (!modalPeerQr || modalPeerQr.hidden) &&
      (!modalNasCreate || modalNasCreate.hidden) &&
      (!modalNasMove || modalNasMove.hidden) &&
      (!modalNasZip || modalNasZip.hidden)
    ) {
      modalRoot.hidden = true;
    }
  }

  function withRegisterTimeout(promise) {
    return new Promise(function (resolve, reject) {
      var timer = window.setTimeout(function () {
        reject(new Error("register-timeout"));
      }, REGISTER_TIMEOUT_MS);
      promise.then(
        function (value) {
          window.clearTimeout(timer);
          resolve(value);
        },
        function (err) {
          window.clearTimeout(timer);
          reject(err);
        }
      );
    });
  }

  function daysUntilExpiry(ms) {
    if (!ms) return Infinity;
    return (ms - Date.now()) / (24 * 60 * 60 * 1000);
  }

  function shouldShowRenewBanner(ms) {
    const days = daysUntilExpiry(ms);
    return days > 0 && days <= PORTAL_EXPIRY_WARN_DAYS;
  }

  function loadPortalLinkForUser() {
    if (!state.user || !state.user.token) return Promise.resolve(null);
    return tauriInvoke("portal_link_get", { deviceToken: state.user.token })
      .then(function (link) {
        if (link && link.autoRegistered) {
          state.portalLink = {
            autoRegistered: true,
            tokenExpireMs: Number(link.tokenExpireMs) || 0,
          };
          state.portalExpiryMs = state.portalLink.tokenExpireMs;
        } else {
          state.portalLink = null;
          state.portalExpiryMs = 0;
        }
        updatePortalExpiryUi();
        return state.portalLink;
      })
      .catch(function () {
        state.portalLink = null;
        state.portalExpiryMs = 0;
        updatePortalExpiryUi();
        return null;
      });
  }

  function refreshPortalExpiry() {
    if (!state.user || !state.portalLink || !state.portalLink.autoRegistered) {
      return Promise.resolve();
    }
    return tauriInvoke("portal_refresh_expiry", { deviceToken: state.user.token })
      .then(function (ms) {
        state.portalExpiryMs = Number(ms) || 0;
        if (state.portalLink) state.portalLink.tokenExpireMs = state.portalExpiryMs;
        updatePortalExpiryUi();
      })
      .catch(function () {});
  }

  function stopPortalExpiryTimer() {
    if (state.portalExpiryTimer) {
      clearInterval(state.portalExpiryTimer);
      state.portalExpiryTimer = null;
    }
  }

  function startPortalExpiryTimer() {
    stopPortalExpiryTimer();
    if (!state.portalLink || !state.portalLink.autoRegistered) return;
    state.portalExpiryTimer = window.setInterval(function () {
      refreshPortalExpiry();
    }, PORTAL_EXPIRY_REFRESH_MS);
  }

  function bindPortalVisibility() {
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden && state.user && state.portalLink && state.portalLink.autoRegistered) {
        refreshPortalExpiry();
      }
    });
  }

  function updatePortalExpiryUi() {
    const show = !!(state.portalLink && state.portalLink.autoRegistered && state.portalExpiryMs > 0);
    if (accountItemTokenExpiry) accountItemTokenExpiry.hidden = !show;
    if (infoTokenExpiry) {
      if (!show) {
        infoTokenExpiry.textContent = "—";
        infoTokenExpiry.classList.remove("is-expiry-warn");
        infoTokenExpiry.style.cursor = "";
      } else {
        infoTokenExpiry.textContent = formatDateTime(state.portalExpiryMs);
        const warn = shouldShowRenewBanner(state.portalExpiryMs);
        infoTokenExpiry.classList.toggle("is-expiry-warn", warn);
        infoTokenExpiry.style.cursor = warn ? "pointer" : "";
      }
    }
    if (accountRenewBanner && accountRenewText) {
      const warn = show && shouldShowRenewBanner(state.portalExpiryMs);
      accountRenewBanner.hidden = !warn;
      if (warn) {
        accountRenewText.textContent = t("您的 Token 将在 {date} 过期（剩余 {days} 天），请及时续费。", {
          date: formatDateTime(state.portalExpiryMs),
          days: String(Math.max(1, Math.ceil(daysUntilExpiry(state.portalExpiryMs)))),
        });
      }
    }
    updatePortalManageButton();
  }

  function updatePortalManageButton() {
    if (!btnManageToken) return;
    const show = !!(state.user && state.portalLink && state.portalLink.autoRegistered);
    btnManageToken.hidden = !show;
  }

  function showPortalConsoleError() {
    state.confirmKind = "info";
    confirmTitle.textContent = t("管理 Token");
    confirmDesc.textContent = t("无法打开控制台，请检查网络后重试");
    confirmOkBtn.textContent = t("关闭");
    confirmOkBtn.className = "btn-primary";
    if (confirmCancelBtn) confirmCancelBtn.hidden = true;
    openModal("confirm");
  }

  function openPortalConsole() {
    if (!isTauri() || !state.user || !state.user.token || !btnManageToken || btnManageToken.disabled) {
      return;
    }
    const oldText = btnManageToken.textContent;
    btnManageToken.disabled = true;
    btnManageToken.textContent = t("正在打开 webrpc 控制台…");
    tauriInvoke("portal_open_console", { deviceToken: state.user.token })
      .catch(function () {
        showPortalConsoleError();
      })
      .finally(function () {
        btnManageToken.disabled = false;
        btnManageToken.textContent = oldText;
      });
  }

  function openPortalOrders() {
    if (state.portalLink && state.portalLink.autoRegistered && state.user && isTauri()) {
      openPortalConsole();
      return;
    }
    if (window.__TAURI__ && window.__TAURI__.opener) {
      window.__TAURI__.opener.openUrl(PORTAL_ORDERS_URL);
      return;
    }
    window.open(PORTAL_ORDERS_URL, "_blank", "noopener,noreferrer");
  }

  function openRenewDialog() {
    state.confirmKind = "renew-token";
    confirmTitle.textContent = t("Token 续费提醒");
    confirmDesc.textContent =
      t("到期时间：{date}", { date: formatDateTime(state.portalExpiryMs) }) +
      "\n" +
      t("是否前往 webrpc 控制台续费？");
    confirmOkBtn.textContent = t("前往续费");
    confirmOkBtn.className = "btn-primary";
    if (confirmCancelBtn) {
      confirmCancelBtn.hidden = false;
      confirmCancelBtn.textContent = t("稍后");
    }
    openModal("confirm");
  }

  function persistAccount(credentials) {
    if (!saveTokenInput.checked) {
      return Promise.resolve();
    }
    return tauriInvoke("saved_accounts_upsert", {
      token: credentials.token,
      password: credentials.password,
      passphrase: credentials.passphrase || "",
    }).then(function (accounts) {
      applySavedAccounts(accounts);
    });
  }

  function loadSavedAccounts() {
    return tauriInvoke("saved_accounts_list")
      .then(applySavedAccounts)
      .catch(function () {
        applySavedAccounts([]);
      });
  }

  function applySavedAccounts(accounts) {
    state.savedAccounts = Array.isArray(accounts) ? accounts : [];
    renderTokenDropdown();
  }

  function bindTokenDropdown() {
    tokenCacheBtn.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();
      if (tokenDropdown.hidden) {
        openTokenDropdown();
      } else {
        closeTokenDropdown();
      }
    });

    tokenDropdownList.addEventListener("click", function (event) {
      const del = event.target.closest("[data-delete-index]");
      if (del) {
        event.preventDefault();
        event.stopPropagation();
        deleteSavedAccount(Number(del.getAttribute("data-delete-index")));
        return;
      }
      const pick = event.target.closest("[data-pick-index]");
      if (!pick) return;
      event.preventDefault();
      fillFromSavedAccount(Number(pick.getAttribute("data-pick-index")));
      closeTokenDropdown();
    });

    document.addEventListener("click", function (event) {
      if (tokenDropdown.hidden) return;
      if (event.target.closest(".token-field")) return;
      closeTokenDropdown();
    });
  }

  function openTokenDropdown() {
    renderTokenDropdown();
    tokenDropdown.hidden = false;
    tokenCacheBtn.setAttribute("aria-expanded", "true");
  }

  function closeTokenDropdown() {
    tokenDropdown.hidden = true;
    tokenCacheBtn.setAttribute("aria-expanded", "false");
  }

  function renderTokenDropdown() {
    const accounts = state.savedAccounts;
    if (!accounts.length) {
      tokenDropdownList.innerHTML =
        '<li class="token-dropdown-empty">' + t("暂无已保存的 Token") + "</li>";
      return;
    }

    tokenDropdownList.innerHTML = accounts
      .map(function (item, index) {
        const tokenText = escapeHtml(item.token || "");
        const remarkText = String(item.remark || "").trim();
        const remarkHtml = remarkText
          ? '<span class="token-dropdown-remark">' + escapeHtml(remarkText) + "</span>"
          : "";
        const title = remarkText ? item.token + " · " + remarkText : item.token || "";
        return (
          '<li class="token-dropdown-item">' +
          '<button type="button" class="token-dropdown-pick" data-pick-index="' +
          index +
          '" title="' +
          escapeHtml(title) +
          '">' +
          '<span class="token-dropdown-token">' +
          tokenText +
          "</span>" +
          remarkHtml +
          "</button>" +
          '<button type="button" class="token-dropdown-del" data-delete-index="' +
          index +
          '">' +
          t("删除") +
          "</button>" +
          "</li>"
        );
      })
      .join("");
  }

  function currentAccountRemark() {
    if (!state.user || !state.user.token) return "";
    const found = state.savedAccounts.find(function (item) {
      return item.token === state.user.token;
    });
    return found && found.remark ? String(found.remark).trim() : "";
  }

  function renderAccountRemark() {
    if (!infoAccountRemark) return;
    const row = infoAccountRemark.closest(".account-item-account-remark");
    const saved = !!(
      state.user &&
      state.savedAccounts.some(function (item) {
        return item.token === state.user.token;
      })
    );
    if (row) row.hidden = !saved;
    if (!saved) return;
    const remark = currentAccountRemark();
    infoAccountRemark.textContent = remark || t("未设置");
    infoAccountRemark.title = remark || t("设置账号备注");
  }

  function openAccountRemark() {
    if (!state.user || !state.user.token) return;
    state.remarkKind = "account";
    state.remarkSessionId = null;
    remarkInput.value = currentAccountRemark();
    const remarkTitle = document.getElementById("remark-title");
    if (remarkTitle) remarkTitle.textContent = t("设置账号备注");
    remarkInput.placeholder = t("例如：办公室 NAS");
    openModal("remark");
  }

  function fillFromSavedAccount(index) {
    const found = state.savedAccounts[index];
    if (!found) return;
    tokenInput.value = found.token || "";
    passwordInput.value = found.password || "";
    passphraseInput.value = found.passphrase || "";
    hideLoginError();
  }

  function deleteSavedAccount(index) {
    const found = state.savedAccounts[index];
    if (!found) return;
    tauriInvoke("saved_accounts_delete", { token: found.token })
      .then(applySavedAccounts)
      .catch(function () {});
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function bindPasswordToggle(buttonId, input) {
    const btn = document.getElementById(buttonId);
    if (!btn || !input) return;
    btn.addEventListener("click", function () {
      const hidden = input.type === "password";
      input.type = hidden ? "text" : "password";
      btn.textContent = hidden ? t("隐藏") : t("显示");
      btn.setAttribute("aria-label", hidden ? t("隐藏") : t("显示"));
    });
  }

  function setLoggingIn(busy) {
    loginBtn.disabled = busy;
    loginBtn.textContent = busy ? t("登录中...") : t("登录");
  }

  function showLoginError(message) {
    errorEl.textContent = message;
    errorEl.hidden = false;
  }

  function hideLoginError() {
    errorEl.hidden = true;
  }

  function withTimeout(promise, ms) {
    return new Promise(function (resolve, reject) {
      var timer = setTimeout(function () {
        reject(new Error("login-timeout"));
      }, ms);
      promise.then(
        function (value) {
          clearTimeout(timer);
          resolve(value);
        },
        function (err) {
          clearTimeout(timer);
          reject(err);
        }
      );
    });
  }

  function authenticate(credentials) {
    return withTimeout(
      tauriInvoke("webrpc_login", {
        token: credentials.token,
        password: credentials.password,
        passphrase: credentials.passphrase || "",
      }),
      18000
    );
  }

  function submitLogin() {
    if (loginBtn.disabled) return;

    const credentials = {
      token: tokenInput.value.trim(),
      password: passwordInput.value.trim(),
      passphrase: passphraseInput.value.trim(),
    };

    if (!credentials.token || !credentials.password) {
      showLoginError(t("Token 和密码不能为空"));
      return;
    }

    closeTokenDropdown();
    hideLoginError();
    setLoggingIn(true);

    authenticate(credentials)
      .then(function () {
        return persistAccount(credentials).catch(function () {});
      })
      .then(function () {
        passwordInput.value = "";
        passphraseInput.value = "";
        enterWorkspace(credentials);
      })
      .catch(function () {
        showLoginError(t("登陆失败,请检查网络或者token与密码是否正确"));
        setLoggingIn(false);
      });
  }

  function enterWorkspace(credentials) {
    state.user = {
      token: credentials.token,
      passphrase: credentials.passphrase,
      loginAt: Date.now(),
    };
    state.sessions = [];
    state.drives = [];
    state.p2pssh = [];
    state.selectedId = null;
    state.pendingFile = null;
    state.connectFillId = null;
    state.sessionsReady = false;
    state.pendingHellos = [];
    state.pendingTexts = [];
    state.pendingOrphanTexts = [];
    state.inflightFiles = {};
    applySdkSessionCount(0);

    pageLogin.classList.remove("is-active");
    pageLogin.hidden = true;
    pageSessions.hidden = false;
    pageSessions.classList.add("is-active");
    appEl.classList.add("is-workspace");
    resizeTauriWindow(1120, 720);
    window.requestAnimationFrame(function () {
      applySidebarSplit();
      window.requestAnimationFrame(applySidebarSplit);
    });

    renderAccount();
    renderWorkspace();
    loadSavedAccounts();
    loadPortalLinkForUser().then(function (link) {
      if (link && link.autoRegistered) {
        startPortalExpiryTimer();
        refreshPortalExpiry();
      }
    });
    Promise.all([loadSavedSessions(), loadSavedDrives(), loadSavedP2pSsh()]).then(function () {
      if (!state.selectedId) {
        const first = state.sessions[0] || state.drives[0] || state.p2pssh[0];
        state.selectedId = first ? first.id : null;
      }
      renderAccount();
      renderWorkspace();
    });
  }

  function logout() {
    stopPortalExpiryTimer();
    state.portalLink = null;
    state.portalExpiryMs = 0;
    if (accountItemTokenExpiry) accountItemTokenExpiry.hidden = true;
    if (accountRenewBanner) accountRenewBanner.hidden = true;
    if (btnManageToken) btnManageToken.hidden = true;
    tauriInvoke("webrpc_logout").catch(function () {});

    stopAllTicks();
    clearConnectTimer();
    revokePreviews(state.sessions);
    state.user = null;
    state.sessions = [];
    state.drives = [];
    state.p2pssh = [];
    disposeAllP2psshTerms();
    state.selectedId = null;
    state.pendingFile = null;
    state.connectFillId = null;
    state.sessionsReady = false;
    state.pendingHellos = [];
    state.pendingTexts = [];
    state.pendingOrphanTexts = [];
    state.inflightFiles = {};
    state.sendQueue = [];
    state.sendActiveId = null;
    hideDropMask();
    closeMediaOverlay();
    closeNasPreview();
    forceCloseNasEditor();
    forceCloseNasOffice();
    hideVoiceUi();
    hideBubbleMenu();
    applySdkSessionCount(0);
    hideMenu();
    closeModal();

    pageSessions.classList.remove("is-active");
    pageSessions.hidden = true;
    pageLogin.hidden = false;
    pageLogin.classList.add("is-active");
    appEl.classList.remove("is-workspace");
    setLoggingIn(false);
    resizeTauriWindow(960, 620);
    closeTokenDropdown();
    loadSavedAccounts();
  }

  function uid() {
    state.nextId += 1;
    return "id-" + Date.now().toString(36) + "-" + state.nextId.toString(36);
  }

  function ownerToken() {
    return state.user && state.user.token ? state.user.token : "";
  }

  function hydrateSession(item, kind) {
    return {
      id: uid(),
      kind: kind || "chat",
      peerToken: item.peerToken || "",
      remark: item.remark || "",
      connected: false,
      connecting: false,
      connectError: "",
      peerPass: item.peerPass || "",
      rpcSessionId: 0,
      peerCapsAck: false,
      peerCapsRead: false,
      peerChatProto: 0,
      unreadCount: 0,
      messages: [],
      chatsLoaded: false,
      chatsLoading: null,
      chatEpoch: 0,
    };
  }

  function hydrateDrive(item) {
    const drive = hydrateSession(item, "drive");
    drive.nasInfo = null;
    drive.nasWatching = false;
    drive.nasPath = "/";
    drive.nasFiles = [];
    drive.nasLoading = false;
    drive.nasListError = "";
    drive.nasListSeq = 0;
    drive.nasTasks = [];
    drive.nasTasksLoaded = false;
    drive.nasTaskPanelOpen = false;
    return drive;
  }

  function isDrive(item) {
    return !!(item && item.kind === "drive");
  }

  function isP2pSsh(item) {
    return !!(item && item.kind === "p2pssh");
  }

  function hydrateP2pSsh(item) {
    return {
      id: item.id || uid(),
      kind: "p2pssh",
      peerToken: item.peerToken || "",
      remark: item.remark || "",
      connected: false,
      connecting: false,
      connectError: "",
      peerPass: item.peerPass || "",
      rpcSessionId: 0,
      localPort: 0,
      sshCommand: "",
      terms: [],
      activeTermId: null,
      termSeq: 0,
    };
  }

  function loadSavedP2pSsh() {
    if (!ownerToken()) {
      state.p2pssh = [];
      return Promise.resolve();
    }
    return tauriInvoke("saved_p2pssh_list", { ownerToken: ownerToken() })
      .then(function (items) {
        state.p2pssh = (Array.isArray(items) ? items : []).map(hydrateP2pSsh);
      })
      .catch(function () {
        state.p2pssh = [];
      });
  }

  function persistP2pSshCreate(item) {
    return tauriInvoke("saved_p2pssh_create", {
      ownerToken: ownerToken(),
      peerToken: item.peerToken,
      peerPass: item.peerPass || "",
      remark: item.remark || "",
    });
  }

  function persistP2pSshUpdate(item) {
    if (!item) return Promise.resolve();
    return tauriInvoke("saved_p2pssh_update", {
      ownerToken: ownerToken(),
      id: item.id,
      peerToken: item.peerToken,
      peerPass: item.peerPass || "",
      remark: item.remark || "",
    }).catch(function (err) {
      if (err && err.message === "webrpc-unavailable") return;
    });
  }

  function persistP2pSshDelete(id) {
    return tauriInvoke("saved_p2pssh_delete", {
      ownerToken: ownerToken(),
      id: id,
    }).catch(function (err) {
      if (err && err.message === "webrpc-unavailable") return;
    });
  }

  function loadSavedSessions() {
    if (!ownerToken()) {
      state.sessions = [];
      return Promise.resolve();
    }
    return tauriInvoke("saved_sessions_list", { ownerToken: ownerToken() })
      .then(function (items) {
        state.sessions = (Array.isArray(items) ? items : []).map(function (item) {
          return hydrateSession(item, "chat");
        });
        state.connectFillId = null;
        state.sessionsReady = true;
        flushPendingHellos();
        flushPendingTexts();
      })
      .catch(function () {
        state.sessions = [];
        state.sessionsReady = true;
        flushPendingHellos();
        flushPendingTexts();
      });
  }

  function loadSavedDrives() {
    if (!ownerToken()) {
      state.drives = [];
      return Promise.resolve();
    }
    return tauriInvoke("saved_drives_list", { ownerToken: ownerToken() })
      .then(function (items) {
        state.drives = (Array.isArray(items) ? items : []).map(hydrateDrive);
      })
      .catch(function () {
        state.drives = [];
      });
  }

  function persistSessionCreate(session) {
    return tauriInvoke("saved_sessions_create", {
      ownerToken: ownerToken(),
      peerToken: session.peerToken,
      peerPass: session.peerPass || "",
      remark: session.remark || "",
    }).catch(function (err) {
      if (err && err.message === "webrpc-unavailable") return;
      return Promise.reject(err);
    });
  }

  function persistSessionUpdate(session) {
    if (!session) return Promise.resolve();
    return tauriInvoke("saved_sessions_update", {
      ownerToken: ownerToken(),
      peerToken: session.peerToken,
      peerPass: session.peerPass || "",
      remark: session.remark || "",
    }).catch(function (err) {
      if (err && err.message === "webrpc-unavailable") return;
    });
  }

  function persistSessionDelete(peerToken) {
    return tauriInvoke("saved_sessions_delete", {
      ownerToken: ownerToken(),
      peerToken: peerToken,
    }).catch(function (err) {
      if (err && err.message === "webrpc-unavailable") return;
    });
  }

  function persistDriveCreate(drive) {
    return tauriInvoke("saved_drives_create", {
      ownerToken: ownerToken(),
      peerToken: drive.peerToken,
      peerPass: drive.peerPass || "",
      remark: drive.remark || "",
    }).catch(function (err) {
      if (err && err.message === "webrpc-unavailable") return;
      return Promise.reject(err);
    });
  }

  function persistDriveUpdate(drive) {
    if (!drive) return Promise.resolve();
    return tauriInvoke("saved_drives_update", {
      ownerToken: ownerToken(),
      peerToken: drive.peerToken,
      peerPass: drive.peerPass || "",
      remark: drive.remark || "",
    }).catch(function (err) {
      if (err && err.message === "webrpc-unavailable") return;
    });
  }

  function persistDriveDelete(peerToken) {
    tauriInvoke("nas_task_wipe", {
      ownerToken: ownerToken(),
      peerToken: peerToken,
    }).catch(function () {});
    return tauriInvoke("saved_drives_delete", {
      ownerToken: ownerToken(),
      peerToken: peerToken,
    }).catch(function (err) {
      if (err && err.message === "webrpc-unavailable") return;
    });
  }

  function persistItemUpdate(item) {
    if (isDrive(item)) return persistDriveUpdate(item);
    if (isP2pSsh(item)) return persistP2pSshUpdate(item);
    return persistSessionUpdate(item);
  }

  function persistableMessage(msg) {
    finalizeCompleteFile(msg);
    return {
      id: msg.id,
      from: msg.from,
      type: msg.type,
      content: msg.content || "",
      title: msg.title || "",
      time: msg.time || 0,
      status: msg.status || "",
      size: msg.size || 0,
      transferred: msg.transferred || 0,
      elapsedMs: msg.elapsedMs || 0,
      speedBps: msg.speedBps || 0,
      filePath: msg.filePath || "",
      seenByMe: msg.from === "me" ? true : !!msg.seenByMe,
      readReceiptPending:
        msg.from === "me" ? false : !!msg.readReceiptPending,
    };
  }

  function isFileTerminal(status) {
    return status === "sent" || status === "received" || status === "failed" || status === "read";
  }

  function isFileSuccess(status) {
    return status === "sent" || status === "received" || status === "read";
  }

  function finalizeCompleteFile(msg) {
    if (!msg || msg.type === "text") return;
    // Wire finished (still 「发送中」) or delivery done — always fill size/speed for UI.
    const wireDone =
      isFileSuccess(msg.status) ||
      (msg.from === "me" &&
        msg.status === "sending" &&
        Number(msg.size) > 0 &&
        Number(msg.transferred) >= Number(msg.size));
    if (!wireDone) return;
    const size = Number(msg.size) || 0;
    if (size > 0 && !(Number(msg.transferred) >= size)) msg.transferred = size;
    const elapsed = Math.max(Number(msg.elapsedMs) || 0, 1);
    if (!(Number(msg.elapsedMs) > 0)) msg.elapsedMs = elapsed;
    if (!(Number(msg.speedBps) > 0) && Number(msg.transferred) > 0) {
      msg.speedBps = Math.round((Number(msg.transferred) / elapsed) * 1000);
    }
  }

  function releaseOutboundFileSlot(msg) {
    if (!msg || msg.from !== "me") return;
    delete state.inflightFiles[msg.id];
    finishQueuedFileSend(msg.id);
  }

  function persistChatAppend(session, msg) {
    if (!session || !ownerToken() || !msg) return Promise.resolve();
    return tauriInvoke("saved_chats_append", {
      ownerToken: ownerToken(),
      peerToken: session.peerToken,
      message: persistableMessage(msg),
    }).catch(function (err) {
      if (err && err.message === "webrpc-unavailable") return;
      throw err;
    });
  }

  function persistChatUpdate(session, msg) {
    if (!session || !ownerToken() || !msg) return;
    tauriInvoke("saved_chats_update", {
      ownerToken: ownerToken(),
      peerToken: session.peerToken,
      message: persistableMessage(msg),
    }).catch(function (err) {
      if (err && err.message === "webrpc-unavailable") return;
    });
  }

  function persistChatClear(session) {
    if (!session || !ownerToken()) return Promise.resolve();
    return tauriInvoke("saved_chats_clear", {
      ownerToken: ownerToken(),
      peerToken: session.peerToken,
    }).catch(function (err) {
      if (err && err.message === "webrpc-unavailable") return;
    });
  }

  function persistChatDelete(peerToken) {
    if (!ownerToken() || !peerToken) return Promise.resolve();
    return tauriInvoke("saved_chats_delete", {
      ownerToken: ownerToken(),
      peerToken: peerToken,
    }).catch(function (err) {
      if (err && err.message === "webrpc-unavailable") return;
    });
  }

  function persistChatDeleteMessage(session, msgId) {
    if (!session || !ownerToken() || !msgId) return Promise.resolve();
    return tauriInvoke("saved_chats_delete_message", {
      ownerToken: ownerToken(),
      peerToken: session.peerToken,
      messageId: msgId,
    });
  }

  function hydrateMessage(item) {
    item = item || {};
    const from = item.from === "me" ? "me" : "peer";
    const msg = {
      id: item.id || uid(),
      from: from,
      type: item.type || "text",
      content: item.content || "",
      title: item.title || "",
      time: Number(item.time) || Date.now(),
      status: item.status || "received",
      size: Number(item.size) || 0,
      transferred: Number(item.transferred) || 0,
      elapsedMs: Number(item.elapsedMs) || 0,
      speedBps: Number(item.speedBps) || 0,
      previewUrl: "",
      filePath: item.filePath || "",
      // Legacy rows without seenByMe: treat as seen (avoid badge storm).
      seenByMe: item.seenByMe != null ? !!item.seenByMe : true,
      readReceiptPending: !!item.readReceiptPending,
    };
    if (from === "me") {
      msg.seenByMe = true;
      msg.readReceiptPending = false;
    }
    finalizeCompleteFile(msg);
    return msg;
  }

  function refreshSessionUnread(session) {
    if (!session) return 0;
    if (session.chatsLoaded && session.messages) {
      session.unreadCount = sessionUnreadCount(session);
    } else if (session.unreadCount == null) {
      session.unreadCount = 0;
    }
    return session.unreadCount || 0;
  }

  function bumpSessionUnread(session, delta) {
    if (!session || isDrive(session) || isP2pSsh(session)) return;
    var n = Number(session.unreadCount) || 0;
    session.unreadCount = Math.max(0, n + (delta || 0));
  }

  function unloadSessionChats(session) {
    if (!session) return;
    // Keep unreadCount across unload so sidebar badge stays accurate.
    refreshSessionUnread(session);
    session.chatEpoch = (session.chatEpoch || 0) + 1;
    session.chatsLoading = null;
    session.chatsLoaded = false;
    revokePreviews([session]);
    (session.messages || []).forEach(function (msg) {
      stopTick(msg.id);
    });
    session.messages = [];
  }

  function loadSessionChats(session) {
    if (!session || session.chatsLoaded) return Promise.resolve();
    if (session.chatsLoading) return session.chatsLoading;
    const epoch = session.chatEpoch || 0;
    session.chatsLoading = tauriInvoke("saved_chats_load", {
      ownerToken: ownerToken(),
      peerToken: session.peerToken,
    })
      .then(function (items) {
        if ((session.chatEpoch || 0) !== epoch) return;
        const fromDisk = (Array.isArray(items) ? items : []).map(hydrateMessage);
        const seen = {};
        fromDisk.forEach(function (msg) {
          seen[msg.id] = true;
        });
        const extras = (session.messages || []).filter(function (msg) {
          return msg && msg.id && !seen[msg.id];
        });
        session.messages = fromDisk.concat(extras);
        session.chatsLoaded = true;
        refreshSessionUnread(session);
      })
      .catch(function (err) {
        if ((session.chatEpoch || 0) !== epoch) return;
        session.chatsLoaded = false;
        console.error("load chats failed", invokeErrorText(err));
      })
      .then(function () {
        if ((session.chatEpoch || 0) === epoch) {
          session.chatsLoading = null;
        }
      });
    return session.chatsLoading;
  }

  function selectSession(id) {
    if (state.selectedId && state.selectedId !== id) {
      const prev = findItem(state.selectedId);
      // Only chat sessions have message caches. Never run chat unload on drive/p2pssh.
      if (prev && prev.kind === "chat") unloadSessionChats(prev);
      clearNasSelection();
    }
    state.selectedId = id;
  }

  function invokeErrorText(err) {
    if (err == null) return "";
    if (typeof err === "string") return err;
    if (typeof err.message === "string" && err.message) return err.message;
    if (typeof err.toString === "function") {
      const text = String(err.toString());
      if (text && text !== "[object Object]") return text;
    }
    return String(err);
  }

  function onPeerHello(payload) {
    if (!state.user) return;
    if (!state.sessionsReady) {
      state.pendingHellos.push(payload);
      return;
    }
    applyPeerHello(payload);
  }

  function flushPendingHellos() {
    const queued = state.pendingHellos.splice(0, state.pendingHellos.length);
    queued.forEach(applyPeerHello);
  }

  function onPeerText(payload) {
    if (!state.user) return;
    if (!state.sessionsReady) {
      state.pendingTexts.push(payload);
      return;
    }
    applyPeerText(payload);
  }

  function flushPendingTexts() {
    const queued = state.pendingTexts.splice(0, state.pendingTexts.length);
    queued.forEach(applyPeerText);
  }

  function applyPeerText(payload) {
    if (!state.user || !payload) return;
    const sessionId = Number(payload.sessionId) || 0;
    if (!sessionId) return;
    let session = state.sessions.find(function (item) {
      return item.rpcSessionId === sessionId;
    });
    if (!session) {
      const peer = String(payload.peerToken || "").trim();
      if (peer) {
        session = state.sessions.find(function (item) {
          return item.peerToken === peer && !isDrive(item) && !isP2pSsh(item);
        });
        if (session) {
          // Inbound text before/without hello: still auto-bind & light up gray row.
          session.rpcSessionId = sessionId;
          session.connected = true;
          session.connecting = false;
          session.connectError = "";
          persistItemUpdate(session);
          ensureChatHeartbeat();
          renderWorkspace();
        }
      }
    }
    if (!session) {
      // Hello not bound yet — queue until applyPeerHello / peerToken bind.
      if (!state.pendingOrphanTexts) state.pendingOrphanTexts = [];
      state.pendingOrphanTexts.push(payload);
      return;
    }
    const text = payload.text == null ? "" : String(payload.text);
    const msgId = String(payload.msgId || "").trim();
    if (msgId && session.chatsLoaded && session.messages) {
      const dup = session.messages.find(function (m) {
        return m.id === msgId;
      });
      if (dup) {
        sendDeliveryAck(session, msgId);
        return;
      }
    }
    // Dedup against disk even when chats not loaded: still ack so sender leaves 发送中.
    const msg = textMsg("peer", text, Date.now(), "received", {
      id: msgId || uid(),
      seenByMe: false,
      readReceiptPending: false,
    });
    const viewing = state.selectedId === session.id && session.connected;
    if (viewing) {
      if (session.chatsLoaded) {
        const exists = session.messages.some(function (m) {
          return m.id === msg.id;
        });
        if (!exists) session.messages.push(msg);
        renderChat();
      } else {
        bumpSessionUnread(session, 1);
        renderSessionList();
      }
    } else if (session.chatsLoaded) {
      const exists = session.messages.some(function (m) {
        return m.id === msg.id;
      });
      if (!exists) session.messages.push(msg);
      bumpSessionUnread(session, 1);
      if (state.selectedId === session.id) renderChat();
      else renderSessionList();
    } else {
      bumpSessionUnread(session, 1);
      renderSessionList();
    }
    // Ack only after disk persist succeeds — sender「未读」= we kept the bubble.
    persistChatAppend(session, msg).then(function () {
      if (msgId) sendDeliveryAck(session, msgId);
    });
  }

  function flushOrphanTextsForSession(session) {
    if (!session || !state.pendingOrphanTexts || !state.pendingOrphanTexts.length) {
      return;
    }
    const sid = Number(session.rpcSessionId) || 0;
    const peer = String(session.peerToken || "").trim();
    const kept = [];
    const take = [];
    state.pendingOrphanTexts.forEach(function (payload) {
      const psid = Number(payload.sessionId) || 0;
      const ppeer = String(payload.peerToken || "").trim();
      if ((sid && psid === sid) || (peer && ppeer && ppeer === peer)) {
        take.push(payload);
      } else {
        kept.push(payload);
      }
    });
    state.pendingOrphanTexts = kept;
    take.forEach(applyPeerText);
  }

  function ackPeerFileIfReceived(session, msg, status, payloadMsgId) {
    if (!session || !msg || msg.from !== "peer") return;
    if (String(status || msg.status || "") !== "received") return;
    var ackId = String(payloadMsgId || "").trim();
    if (!ackId) ackId = String(msg.id || "").trim();
    // Placeholder ids are local-only; never ack those to the peer.
    if (!ackId || ackId.indexOf("file-in-") === 0) return;
    sendDeliveryAck(session, ackId);
  }

  function onFileEvent(payload) {
    if (!state.user || !payload) return;
    const sessionId = Number(payload.sessionId) || 0;
    if (!sessionId) return;
    const session = state.sessions.find(function (item) {
      return item.rpcSessionId === sessionId;
    });
    if (!session) return;
    const from = payload.from === "me" ? "me" : "peer";
    const fileName = String(payload.fileName || "");
    const msgId = String(payload.msgId || "").trim();
    const status = String(payload.status || "");
    if (!session.messages) session.messages = [];
    let msg = null;
    if (msgId && state.inflightFiles[msgId]) {
      msg = state.inflightFiles[msgId].msg;
    }
    if (!msg && msgId) {
      msg = session.messages.find(function (item) {
        return item.id === msgId;
      });
    }
    if (!msg && from === "peer" && fileName) {
      msg = session.messages.find(function (item) {
        return item.id === "file-in-" + fileName;
      });
    }
    if (!msg && fileName) {
      msg = session.messages.find(function (item) {
        return (
          item.title === fileName &&
          item.from === from &&
          item.type !== "text" &&
          (item.status === "sending" || item.status === "receiving")
        );
      });
    }
    if (!msg && fileName && isFileSuccess(status)) {
      msg = session.messages.slice().reverse().find(function (item) {
        return item.title === fileName && item.from === from && item.type !== "text";
      });
    }
    if (!msg) {
      if (from !== "peer" || !fileName) return;
      msg = fileMsg("peer", classifyFile(fileName), fileName, Number(payload.size) || 0, Date.now(), {
        status: status || "receiving",
        transferred: Number(payload.transferred) || 0,
        elapsedMs: Number(payload.elapsedMs) || 0,
        speedBps: Number(payload.speedBps) || 0,
        filePath: payload.filePath || "",
        id: msgId || undefined,
        seenByMe: false,
      });
      if (!msgId) msg.id = "file-in-" + fileName;
      finalizeCompleteFile(msg);
      session.messages.push(msg);
      if (!(state.selectedId === session.id && session.connected)) {
        bumpSessionUnread(session, 1);
      }
      persistChatAppend(session, msg).then(function () {
        ackPeerFileIfReceived(session, msg, status, msgId);
      });
    } else if (!applyFilePayload(msg, payload, status)) {
      // Still release the send slot if wire finished after delivery_ack already landed.
      if (msg && from === "me" && isFileTransferDone(msg, status, payload)) {
        releaseOutboundFileSlot(msg);
      }
      return;
    } else {
      // Promote placeholder id once the peer msgId arrives.
      if (msgId && msg.id && String(msg.id).indexOf("file-in-") === 0 && msg.id !== msgId) {
        msg.id = msgId;
      }
      persistChatUpdate(session, msg);
      ackPeerFileIfReceived(session, msg, status, msgId);
    }
    if (msg && isFileTransferDone(msg, status, payload)) {
      if (from === "me") releaseOutboundFileSlot(msg);
      else delete state.inflightFiles[msg.id];
    }
    if (state.selectedId === session.id && session.chatsLoaded) {
      renderChat();
    }
  }

  function applyFileProgressOnly(msg, payload) {
    if (!msg || !payload) return;
    if (Number(payload.size) > 0) msg.size = Number(payload.size);
    if (payload.transferred != null) {
      const next = Number(payload.transferred) || 0;
      const cur = Number(msg.transferred) || 0;
      if (next >= cur || payload.wireComplete) msg.transferred = next;
    }
    if (Number(payload.elapsedMs) > 0) msg.elapsedMs = Number(payload.elapsedMs);
    if (Number(payload.speedBps) > 0) msg.speedBps = Number(payload.speedBps);
    if (payload.filePath) msg.filePath = payload.filePath;
  }

  function applyFilePayload(msg, payload, status) {
    const incomingTerminal = isFileTerminal(status);
    // Delivery states `sent`/`read` only advance via delivery_ack / read_receipt.
    // Late wire-complete events must still update bytes so UI is not stuck at 0 B.
    if (msg.from === "me" && (msg.status === "sent" || msg.status === "read")) {
      if (status === "failed") {
        msg.status = "failed";
        applyFileProgressOnly(msg, payload);
        return true;
      }
      applyFileProgressOnly(msg, payload);
      finalizeCompleteFile(msg);
      return true;
    }
    if (msg.status === "received" && status !== "received" && status !== "receiving") {
      return false;
    }
    if (msg.status === "failed" && !incomingTerminal && status !== "sending") {
      return false;
    }
    if (Number(payload.size) > 0) msg.size = Number(payload.size);
    if (status === "failed") {
      msg.status = "failed";
      if (Number(payload.transferred) > 0) msg.transferred = Number(payload.transferred);
      if (Number(payload.elapsedMs) > 0) msg.elapsedMs = Number(payload.elapsedMs);
      if (Number(payload.speedBps) > 0) msg.speedBps = Number(payload.speedBps);
    } else {
      if (payload.transferred != null) {
        const next = Number(payload.transferred) || 0;
        const cur = Number(msg.transferred) || 0;
        // Monotonic only — never let mid-flight probes rewind progress to 0.
        if (incomingTerminal || payload.wireComplete || next >= cur) {
          msg.transferred = next;
        }
      }
      if (payload.elapsedMs != null && (Number(payload.elapsedMs) > 0 || payload.wireComplete)) {
        msg.elapsedMs = Number(payload.elapsedMs) || msg.elapsedMs || 0;
      }
      if (payload.speedBps != null && (Number(payload.speedBps) > 0 || payload.wireComplete)) {
        msg.speedBps = Number(payload.speedBps) || 0;
      }
      if (status) {
        // Outbound transport "sent" (legacy) → still waiting for delivery_ack.
        if (msg.from === "me" && status === "sent") {
          msg.status = "sending";
          if (msg.size > 0) msg.transferred = msg.size;
        } else if (!(msg.from === "me" && (msg.status === "sent" || msg.status === "read"))) {
          msg.status = status;
        }
      }
    }
    if (payload.filePath) msg.filePath = payload.filePath;
    if (payload.wireComplete && msg.from === "me" && msg.status === "sending" && msg.size > 0) {
      msg.transferred = msg.size;
    }
    finalizeCompleteFile(msg);
    return true;
  }

  function isFileTransferDone(msg, status, payload) {
    if (!msg) return false;
    if (status === "failed") return true;
    if (msg.from === "me") {
      // Release send queue only when local SendFile finished (wireComplete),
      // never on type4 "bytes == size" probes — those race the still-running job.
      if (payload && payload.wireComplete) return true;
      return false;
    }
    return status === "received" || status === "failed";
  }

  function failSessionTransfers(session) {
    if (!session) return;
    state.sendQueue = state.sendQueue.filter(function (job) {
      if (!job || job.localId !== session.id) return true;
      if (job.msg && job.msg.status === "sending") {
        job.msg.status = "failed";
        persistChatUpdate(session, job.msg);
      }
      return false;
    });
    if (state.sendActiveId) {
      const active = (session.messages || []).find(function (item) {
        return item.id === state.sendActiveId;
      });
      if (active) state.sendActiveId = null;
    }
    session.messages.forEach(function (msg) {
      // Keep text `sending` for outbox flush on reconnect; fail in-flight files only.
      if (msg.type === "text" && msg.from === "me" && msg.status === "sending") return;
      if (msg.status === "sending" || msg.status === "receiving") {
        stopTick(msg.id);
        msg.status = "failed";
        persistChatUpdate(session, msg);
      }
    });
    Object.keys(state.inflightFiles).forEach(function (id) {
      const item = state.inflightFiles[id];
      if (!item || item.localId !== session.id) return;
      delete state.inflightFiles[id];
      if (isFileSuccess(item.msg.status)) return;
      item.msg.status = "failed";
      persistChatUpdate(session, item.msg);
    });
    pumpSendQueue();
  }

  function applyPeerHello(payload) {
    if (!state.user || !payload) return;
    const token = String(payload.token || "").trim();
    const sessionId = Number(payload.sessionId) || 0;
    const permission = String(payload.permission || "").trim();
    if (!token || sessionId <= 0) return;
    if (token === state.user.token) return;

    // Prefer existing chat row for this peer (mobile inbound hello), then rpc id,
    // then an active drive with the same token.
    let session = state.sessions.find(function (item) {
      return (
        item.peerToken === token &&
        !isDrive(item) &&
        !isP2pSsh(item)
      );
    });
    if (!session) {
      session = findByRpcSessionId(sessionId);
    }
    if (!session) {
      session = state.drives.find(function (item) {
        return item.peerToken === token && (item.connecting || item.connected);
      });
    }
    if (!session) {
      session = state.sessions.find(function (item) {
        return item.peerToken === token;
      });
    }
    const existed = !!session;
    if (!session) {
      session = {
        id: uid(),
        kind: "chat",
        peerToken: token,
        remark: "",
        connected: false,
        connecting: false,
        connectError: "",
        peerPass: permission,
        rpcSessionId: 0,
        peerCapsAck: false,
        peerCapsRead: false,
        peerChatProto: 0,
        unreadCount: 0,
        messages: [],
        chatsLoaded: false,
        chatsLoading: null,
        chatEpoch: 0,
      };
      state.sessions.unshift(session);
    }

    // Peer dialed us: always light up this chat row (no manual Connect).
    session.connected = true;
    session.connecting = false;
    session.connectError = "";
    session.rpcSessionId = sessionId;
    session.peerPass = permission;
    var caps = payload.caps;
    if (!Array.isArray(caps) && payload.data && Array.isArray(payload.data.caps)) {
      caps = payload.data.caps;
    }
    session.peerCapsAck =
      typeof ChatProtocol !== "undefined" && ChatProtocol.capsIncludeAck(caps);
    session.peerCapsRead =
      typeof ChatProtocol !== "undefined" && ChatProtocol.capsIncludeRead(caps);
    session.peerChatProto =
      Number(payload.chatProto != null ? payload.chatProto : payload.chat_proto) || 0;
    if (!isDrive(session) && !isP2pSsh(session)) {
      replyChatHelloIfNeeded(session);
      ensureChatHeartbeat();
      flushChatOutbox(session);
      flushReadReceiptOutbox(session);
      // Deliver texts that raced ahead of hello (same rpc / peer token).
      flushOrphanTextsForSession(session);
    }
    if (isDrive(session)) startNasWatch(session);

    if (existed) {
      persistItemUpdate(session);
    } else {
      persistSessionCreate(session).catch(function (err) {
        if (invokeErrorText(err).indexOf("session-exists") >= 0) {
          persistSessionUpdate(session);
        }
      });
    }

    renderWorkspace();
    if (state.selectedId === session.id) {
      renderChat();
    } else if (!isDrive(session) && !isP2pSsh(session)) {
      // Ensure sidebar shows online for the lit-up gray row.
      renderSessionList();
    }
  }

  function onSessionDead(sessionId) {
    const sid = Number(sessionId) || 0;
    if (!sid || !state.user) return;
    const session = findByRpcSessionId(sid);
    if (!session) return;
    session.connected = false;
    session.connecting = false;
    session.nasWatching = false;
    clearChatSessionProtocol(session, sid);
    session.rpcSessionId = 0;
    session.connectError = isDrive(session)
      ? t("网盘已断开连接，请重新连接。")
      : t("对端已断开连接，请重新连接。");
    if (isDrive(session)) {
      closeNasPreview();
      if (nasEditorCtl.sessionId === sid) forceCloseNasEditor();
      closeOfficeDocsForSession(sid);
    }
    failSessionTransfers(session);
    renderWorkspace();
    if (state.selectedId === session.id) {
      state.connectFillId = null;
      renderChat();
    }
  }

  function textMsg(from, content, time, status, extra) {
    extra = extra || {};
    return {
      id: extra.id || uid(),
      from: from,
      type: "text",
      content: content,
      title: "",
      time: time,
      status: status,
      size: 0,
      transferred: 0,
      elapsedMs: 0,
      speedBps: 0,
      previewUrl: "",
      filePath: "",
      seenByMe: extra.seenByMe != null ? !!extra.seenByMe : from === "me",
      readReceiptPending: !!extra.readReceiptPending,
    };
  }

  function fileMsg(from, type, title, size, time, extra) {
    extra = extra || {};
    return {
      id: extra.id || uid(),
      from: from,
      type: type,
      content: "",
      title: title,
      time: time,
      status: extra.status || "sent",
      size: size,
      transferred: extra.transferred != null ? extra.transferred : size,
      elapsedMs: extra.elapsedMs || 0,
      speedBps: extra.speedBps || 0,
      previewUrl: extra.previewUrl || "",
      filePath: extra.filePath || "",
      seenByMe: extra.seenByMe != null ? !!extra.seenByMe : from === "me",
      readReceiptPending: !!extra.readReceiptPending,
    };
  }

  function sessionUnreadCount(session) {
    if (!session) return 0;
    if (session.chatsLoaded && session.messages) {
      var n = 0;
      session.messages.forEach(function (m) {
        if (m && m.from !== "me" && m.seenByMe === false) n += 1;
      });
      session.unreadCount = n;
      return n;
    }
    return Number(session.unreadCount) || 0;
  }

  function sendTypedChat(session, kind, data) {
    if (!session || !session.rpcSessionId) return;
    tauriInvoke("webrpc_send_typed", {
      sessionId: session.rpcSessionId,
      kind: kind,
      data: data || {},
    }).catch(function () {});
  }

  function sendDeliveryAck(session, msgId) {
    if (!msgId || typeof ChatProtocol === "undefined") return;
    sendTypedChat(session, ChatProtocol.DELIVERY_ACK, ChatProtocol.ackPayload(msgId));
  }

  var helloRepliedRpc = {};
  var pendingReadIds = {};
  var pendingReadTimers = {};
  var chatHeartbeatMisses = {};
  var chatHeartbeatTimer = null;

  function clearChatSessionProtocol(session, sid) {
    var rpc = sid != null ? sid : session && session.rpcSessionId;
    if (rpc) delete helloRepliedRpc[rpc];
    if (session) {
      session.peerCapsAck = false;
      session.peerCapsRead = false;
      session.peerChatProto = 0;
      if (session.id) {
        if (pendingReadTimers[session.id]) {
          window.clearTimeout(pendingReadTimers[session.id]);
          delete pendingReadTimers[session.id];
        }
        delete pendingReadIds[session.id];
        delete chatHeartbeatMisses[session.id];
      }
    }
  }

  function replyChatHelloIfNeeded(session) {
    if (!session || !session.rpcSessionId || typeof ChatProtocol === "undefined") return;
    var sid = session.rpcSessionId;
    if (helloRepliedRpc[sid]) return;
    helloRepliedRpc[sid] = true;
    sendTypedChat(session, ChatProtocol.HELLO, {
      sessionId: sid,
      token: (state.user && state.user.token) || "",
      permission: (state.user && state.user.passphrase) || "",
      chatProto: ChatProtocol.CHAT_PROTO,
      caps: ChatProtocol.localCaps(),
    });
  }

  function sendReadReceipt(session, msgIds) {
    if (!session || !msgIds || !msgIds.length) return false;
    if (!session.rpcSessionId || typeof ChatProtocol === "undefined") return false;
    var payload = ChatProtocol.readPayload(msgIds);
    if (!payload.msgIds.length) return false;
    sendTypedChat(session, ChatProtocol.READ_RECEIPT, payload);
    return true;
  }

  function markReadReceiptsSent(session, msgIds) {
    if (!session || !session.messages || !msgIds || !msgIds.length) return;
    var set = {};
    msgIds.forEach(function (id) {
      if (id) set[id] = true;
    });
    session.messages.forEach(function (m) {
      if (!m || m.from === "me" || !set[m.id]) return;
      if (!m.readReceiptPending) return;
      m.readReceiptPending = false;
      persistChatUpdate(session, m);
    });
  }

  function queueReadReceipt(session, msgIds) {
    if (!session || !msgIds || !msgIds.length) return;
    var key = session.id;
    if (!pendingReadIds[key]) pendingReadIds[key] = {};
    msgIds.forEach(function (id) {
      if (id) pendingReadIds[key][id] = true;
    });
    if (pendingReadTimers[key]) window.clearTimeout(pendingReadTimers[key]);
    pendingReadTimers[key] = window.setTimeout(function () {
      pendingReadTimers[key] = null;
      var map = pendingReadIds[key] || {};
      delete pendingReadIds[key];
      var ids = Object.keys(map);
      if (!ids.length) return;
      if (sendReadReceipt(session, ids)) {
        markReadReceiptsSent(session, ids);
      }
      // If offline, readReceiptPending stays true → flushReadReceiptOutbox later.
    }, 50);
  }

  function flushReadReceiptOutbox(session) {
    if (!session || !session.connected || !session.rpcSessionId) return;
    var ids = [];
    function collect(list) {
      (list || []).forEach(function (m) {
        // Re-send for every already-seen peer bubble (not only pending once).
        if (m && m.from !== "me" && m.seenByMe) {
          ids.push(m.id);
        }
      });
    }
    if (session.chatsLoaded) {
      collect(session.messages);
      if (!ids.length) return;
      if (sendReadReceipt(session, ids)) markReadReceiptsSent(session, ids);
      return;
    }
    // Chats not in memory — load then flush pending receipts.
    loadSessionChats(session).then(function () {
      if (!session.connected || !session.rpcSessionId) return;
      ids = [];
      collect(session.messages);
      if (!ids.length) return;
      if (sendReadReceipt(session, ids)) markReadReceiptsSent(session, ids);
      if (state.selectedId !== session.id) {
        // Loaded only for outbox; drop memory but keep unreadCount.
        refreshSessionUnread(session);
        session.chatsLoaded = false;
        session.messages = [];
      }
    });
  }

  function onDeliveryAck(payload) {
    if (!payload) return;
    var sid = Number(payload.sessionId) || 0;
    var msgId = String(payload.msgId || "").trim();
    if (!sid || !msgId) return;
    var session = findByRpcSessionId(sid);
    if (!session || !session.messages) return;
    var msg = session.messages.find(function (m) {
      return m.id === msgId && m.from === "me";
    });
    if (!msg) return;
    if (msg.status === "failed") return;
    // Never downgrade 已读 → 未读 when delivery_ack arrives after read.
    if (msg.status !== "read" && msg.status !== "sent") {
      msg.status = "sent";
    }
    // Peer ACK can arrive before the local wireComplete event; fill bytes and
    // always free the send queue so the next file is not stuck forever.
    if (msg.type !== "text") {
      if (Number(msg.size) > 0) msg.transferred = Number(msg.size);
      finalizeCompleteFile(msg);
      releaseOutboundFileSlot(msg);
    }
    persistChatUpdate(session, msg);
    if (state.selectedId === session.id) renderChat();
  }

  function onReadReceipt(payload) {
    if (!payload) return;
    var sid = Number(payload.sessionId) || 0;
    var session = findByRpcSessionId(sid);
    if (!session || !session.messages) return;
    var ids = Array.isArray(payload.msgIds) ? payload.msgIds : [];
    if (!ids.length && payload.msgId) ids = [payload.msgId];
    var changed = false;
    ids.forEach(function (raw) {
      var id = String(raw || "").trim();
      if (!id) return;
      var msg = session.messages.find(function (m) {
        return m.id === id && m.from === "me";
      });
      if (!msg || msg.status === "failed" || msg.status === "read") return;
      msg.status = "read";
      if (msg.type !== "text") {
        if (Number(msg.size) > 0) msg.transferred = Number(msg.size);
        finalizeCompleteFile(msg);
        releaseOutboundFileSlot(msg);
      }
      persistChatUpdate(session, msg);
      changed = true;
    });
    if (changed && state.selectedId === session.id) renderChat();
  }

  function onChatPing(payload) {
    if (!payload) return;
    var sid = Number(payload.sessionId) || 0;
    var session = findByRpcSessionId(sid);
    if (!session || !session.rpcSessionId || typeof ChatProtocol === "undefined") return;
    sendTypedChat(session, ChatProtocol.PONG, ChatProtocol.pongPayload(payload.t));
  }

  function onChatPong(payload) {
    if (!payload) return;
    var sid = Number(payload.sessionId) || 0;
    var session = findByRpcSessionId(sid);
    if (!session) return;
    chatHeartbeatMisses[session.id] = 0;
  }

  /** Always (re)send type-25 for these peer bubbles — visible / click / re-enter. */
  function confirmPeerMessagesRead(session, msgIds) {
    if (!session || !session.messages || !msgIds || !msgIds.length) return;
    var ids = [];
    var seenChanged = false;
    msgIds.forEach(function (raw) {
      var id = String(raw || "").trim();
      if (!id) return;
      var msg = session.messages.find(function (m) {
        return m.id === id && m.from !== "me";
      });
      if (!msg) return;
      if (!msg.seenByMe) {
        msg.seenByMe = true;
        seenChanged = true;
      }
      msg.readReceiptPending = true;
      persistChatUpdate(session, msg);
      ids.push(id);
    });
    if (!ids.length) return;
    if (seenChanged) {
      refreshSessionUnread(session);
      renderSessionList();
    }
    queueReadReceipt(session, ids);
  }

  function markPeerMessagesSeen(session, msgIds) {
    confirmPeerMessagesRead(session, msgIds);
  }

  /** Near-bottom / re-open chat: re-send read for every peer bubble. */
  function markAllUnseenPeerMessages(session) {
    if (!session || !session.messages) return;
    var ids = [];
    session.messages.forEach(function (m) {
      if (m && m.from !== "me") ids.push(m.id);
    });
    if (ids.length) confirmPeerMessagesRead(session, ids);
  }

  var CHAT_NEAR_BOTTOM_SLOP = 96;
  function isChatNearBottom() {
    if (!chatLog) return true;
    return chatLog.scrollHeight - chatLog.scrollTop - chatLog.clientHeight <= CHAT_NEAR_BOTTOM_SLOP;
  }

  function markSeenIfChatNearBottom() {
    if (!isChatNearBottom()) return;
    var session = findItem(state.selectedId);
    if (!session || isDrive(session) || isP2pSsh(session)) return;
    markAllUnseenPeerMessages(session);
  }

  var chatReadObserver = null;
  function observeChatReadReceipts(session) {
    if (chatReadObserver) {
      try {
        chatReadObserver.disconnect();
      } catch (_) {}
      chatReadObserver = null;
    }
    if (!session || !chatLog || typeof IntersectionObserver === "undefined") return;
    chatReadObserver = new IntersectionObserver(
      function (entries) {
        var ids = [];
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = entry.target.getAttribute("data-msg-id");
          if (id) ids.push(id);
        });
        if (ids.length) markPeerMessagesSeen(session, ids);
      },
      { root: chatLog, threshold: 0.15 }
    );
    chatLog.querySelectorAll(".msg-row:not(.is-me) .msg-bubble[data-msg-id]").forEach(function (el) {
      chatReadObserver.observe(el);
    });
  }

  function flushChatOutbox(session) {
    if (!session || !session.connected || !session.rpcSessionId || !session.messages) return;
    session.messages.forEach(function (msg) {
      if (!msg || msg.from !== "me" || msg.type !== "text") return;
      if (msg.status !== "sending") return;
      sendTextMessage(session, msg);
    });
  }

  function ensureChatHeartbeat() {
    if (chatHeartbeatTimer) return;
    var interval =
      typeof ChatProtocol !== "undefined" ? ChatProtocol.HEARTBEAT_MS : 15000;
    var missLimit =
      typeof ChatProtocol !== "undefined" ? ChatProtocol.HEARTBEAT_MISS_LIMIT : 3;
    chatHeartbeatTimer = window.setInterval(function () {
      state.sessions.forEach(function (session) {
        if (!session || isDrive(session) || isP2pSsh(session)) return;
        if (!session.connected || !session.rpcSessionId) return;
        if (typeof ChatProtocol === "undefined") return;
        sendTypedChat(session, ChatProtocol.PING, ChatProtocol.pingPayload(Date.now()));
        var misses = (chatHeartbeatMisses[session.id] || 0) + 1;
        chatHeartbeatMisses[session.id] = misses;
        if (misses >= missLimit) {
          chatHeartbeatMisses[session.id] = 0;
          var sid = session.rpcSessionId;
          session.connected = false;
          session.connecting = false;
          clearChatSessionProtocol(session, sid);
          session.rpcSessionId = 0;
          session.connectError = t("对端已断开连接，请重新连接。");
          if (sid) {
            tauriInvoke("webrpc_close_session", { sessionId: sid }).catch(function () {});
          }
          failSessionTransfers(session);
          renderWorkspace();
          if (state.selectedId === session.id) {
            state.connectFillId = null;
            renderChat();
          }
        }
      });
    }, interval);
  }

  function normalizeSidebarRatios(chat, drive) {
    const minR = 0.12;
    let c = Number(chat);
    let d = Number(drive);
    if (!(c >= minR) || !(d >= minR)) {
      c = 0.34;
      d = 0.33;
    }
    let s = 1 - c - d;
    if (s < minR) {
      const scale = (1 - minR) / (c + d);
      c *= scale;
      d *= scale;
      s = minR;
    }
    const sum = c + d + s;
    return { chat: c / sum, drive: d / sum };
  }

  function loadSidebarSplit() {
    try {
      const raw = window.localStorage.getItem(SIDEBAR_SPLIT_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          sidebarSplitRatios = normalizeSidebarRatios(parsed.chat, parsed.drive);
          return;
        }
      }
      const legacy = Number(window.localStorage.getItem(SIDEBAR_SPLIT_KEY_LEGACY));
      if (legacy >= 0.18 && legacy <= 0.82) {
        const rest = 1 - legacy;
        sidebarSplitRatios = normalizeSidebarRatios(legacy, rest / 2);
      }
    } catch (_) {}
  }

  function saveSidebarSplit() {
    try {
      window.localStorage.setItem(SIDEBAR_SPLIT_KEY, JSON.stringify(sidebarSplitRatios));
    } catch (_) {}
  }

  function sidebarSplitMetrics() {
    const pane = document.getElementById("session-pane");
    const chat = document.getElementById("session-section-chat");
    const drive = document.getElementById("session-section-drive");
    const ssh = document.getElementById("session-section-p2pssh");
    const split1 = document.getElementById("session-split-chat-drive");
    const split2 = document.getElementById("session-split-drive-ssh");
    if (!pane || !chat || !drive || !ssh) return null;
    const splitH = (split1 ? split1.offsetHeight : 8) + (split2 ? split2.offsetHeight : 8);
    const avail = pane.clientHeight - splitH;
    if (avail < SIDEBAR_SPLIT_MIN * 3) return null;
    return { pane: pane, chat: chat, drive: drive, ssh: ssh, split1: split1, split2: split2, avail: avail };
  }

  function applySidebarSplit() {
    const m = sidebarSplitMetrics();
    if (!m) return;
    const min = SIDEBAR_SPLIT_MIN;
    const avail = m.avail;
    let chatPx = Math.round(sidebarSplitRatios.chat * avail);
    let drivePx = Math.round(sidebarSplitRatios.drive * avail);
    let sshPx = avail - chatPx - drivePx;
    if (chatPx < min) {
      sshPx -= min - chatPx;
      chatPx = min;
    }
    if (drivePx < min) {
      sshPx -= min - drivePx;
      drivePx = min;
    }
    if (sshPx < min) {
      const need = min - sshPx;
      const takeChat = Math.min(need, Math.max(0, chatPx - min));
      chatPx -= takeChat;
      const takeDrive = Math.min(need - takeChat, Math.max(0, drivePx - min));
      drivePx -= takeDrive;
      sshPx = avail - chatPx - drivePx;
    }
    m.chat.style.flex = "0 0 " + chatPx + "px";
    m.drive.style.flex = "0 0 " + drivePx + "px";
    m.ssh.style.flex = "0 0 " + sshPx + "px";
    sidebarSplitRatios = normalizeSidebarRatios(chatPx / avail, drivePx / avail);
  }

  function bindSidebarSplit() {
    const pane = document.getElementById("session-pane");
    const split1 = document.getElementById("session-split-chat-drive");
    const split2 = document.getElementById("session-split-drive-ssh");
    if (!pane || !split1 || !split2) return;
    loadSidebarSplit();
    applySidebarSplit();

    function bindOne(split, kind) {
      split.addEventListener("pointerdown", function (event) {
        if (event.button != null && event.button !== 0) return;
        event.preventDefault();
        sidebarSplitDragging = kind;
        split.classList.add("is-dragging");
        pane.classList.add("is-resizing");
        if (split.setPointerCapture) split.setPointerCapture(event.pointerId);
      });
      split.addEventListener("pointermove", function (event) {
        if (sidebarSplitDragging !== kind) return;
        const m = sidebarSplitMetrics();
        if (!m) return;
        const rect = m.pane.getBoundingClientRect();
        const y = event.clientY - rect.top;
        const min = SIDEBAR_SPLIT_MIN;
        const avail = m.avail;
        const s1 = m.split1 ? m.split1.offsetHeight : 8;
        let chatPx = Math.round(sidebarSplitRatios.chat * avail);
        let drivePx = Math.round(sidebarSplitRatios.drive * avail);
        let sshPx = avail - chatPx - drivePx;
        if (kind === "chat-drive") {
          // Keep SSH height; move boundary between chat and drive.
          chatPx = Math.min(avail - min - sshPx, Math.max(min, Math.round(y)));
          drivePx = avail - chatPx - sshPx;
          if (drivePx < min) {
            chatPx = avail - min - sshPx;
            drivePx = min;
          }
        } else {
          // Keep chat height; move boundary between drive and SSH.
          drivePx = Math.min(
            avail - chatPx - min,
            Math.max(min, Math.round(y - chatPx - s1))
          );
          sshPx = avail - chatPx - drivePx;
        }
        sidebarSplitRatios = normalizeSidebarRatios(chatPx / avail, drivePx / avail);
        applySidebarSplit();
        positionOpenSessionMenu();
      });
      function endSplitDrag() {
        if (sidebarSplitDragging !== kind) return;
        sidebarSplitDragging = null;
        split.classList.remove("is-dragging");
        pane.classList.remove("is-resizing");
        saveSidebarSplit();
      }
      split.addEventListener("pointerup", endSplitDrag);
      split.addEventListener("pointercancel", endSplitDrag);
      split.addEventListener("dblclick", function () {
        sidebarSplitRatios = { chat: 1 / 3, drive: 1 / 3 };
        applySidebarSplit();
        saveSidebarSplit();
      });
    }
    bindOne(split1, "chat-drive");
    bindOne(split2, "drive-ssh");
  }

  function positionOpenSessionMenu() {
    const row = document.querySelector(".session-row.is-menu-open");
    if (!row) return;
    const menu = row.querySelector(".session-dropdown");
    const gear = row.querySelector(".session-gear");
    if (!menu || !gear) return;
    const r = gear.getBoundingClientRect();
    const pad = 8;
    menu.style.left = "auto";
    menu.style.right = Math.max(pad, window.innerWidth - r.right) + "px";
    menu.style.top = r.bottom + 2 + "px";
    menu.style.visibility = "hidden";
    const mh = menu.offsetHeight || 0;
    const mw = menu.offsetWidth || 140;
    let top = r.bottom + 2;
    if (top + mh > window.innerHeight - pad) {
      top = Math.max(pad, r.top - mh - 2);
    }
    let right = Math.max(pad, window.innerWidth - r.right);
    if (window.innerWidth - right - mw < pad) {
      right = Math.max(pad, window.innerWidth - mw - pad);
    }
    menu.style.top = top + "px";
    menu.style.right = right + "px";
    menu.style.visibility = "";
  }

  function loadNasView() {
    try {
      const v = window.localStorage.getItem(NAS_VIEW_KEY);
      if (v === "grid" || v === "list") nasViewMode = v;
    } catch (_) {}
  }

  function saveNasView() {
    try {
      window.localStorage.setItem(NAS_VIEW_KEY, nasViewMode);
    } catch (_) {}
  }

  function bindNasExplorer() {
    loadNasView();
    applyNasView();
    bindNasSearch();
    document.addEventListener(
      "pointerdown",
      function (event) {
        if (!nasRenameCtl.active || nasRenameCtl.busy) return;
        if (event.target.closest(".nas-rename-input")) return;
        if (event.target.closest("#nas-ctx")) return;
        if (event.target.closest("#modal-root")) return;
        submitNasRename();
      },
      true
    );
    function onToggle(event) {
      const btn = event.target.closest("[data-nas-view]");
      if (!btn) return;
      nasViewMode = btn.getAttribute("data-nas-view") === "grid" ? "grid" : "list";
      saveNasView();
      applyNasView();
    }
    if (nasViewListBtn) nasViewListBtn.addEventListener("click", onToggle);
    if (nasViewGridBtn) nasViewGridBtn.addEventListener("click", onToggle);
    if (nasPath) {
      nasPath.addEventListener("click", function (event) {
        const btn = event.target.closest("[data-nas-path]");
        if (!btn) return;
        const session = selectedDrive();
        if (!session || session.nasLoading) return;
        const next = normalizeNasPath(btn.getAttribute("data-nas-path") || "/");
        if (next === normalizeNasPath(session.nasPath) && !session.nasListError) return;
        requestNasPath(session, next);
      });
    }
    if (nasPathUp) {
      nasPathUp.addEventListener("click", function () {
        const session = selectedDrive();
        if (!session || session.nasLoading || nasPathUp.disabled) return;
        const next = parentNasPath(session.nasPath);
        if (next === normalizeNasPath(session.nasPath || "/")) return;
        requestNasPath(session, next);
      });
    }
    if (nasPathRefresh) {
      nasPathRefresh.addEventListener("click", function () {
        const session = selectedDrive();
        if (!session || session.nasLoading) return;
        requestNasPath(session, session.nasPath || "/");
      });
    }
    if (nasFileBody) {
      nasFileBody.addEventListener("dblclick", function (event) {
        if (event.target.closest(".nas-rename-input")) return;
        const el = event.target.closest("[data-nas-name]");
        if (!el) return;
        const session = selectedDrive();
        if (!session || session.nasLoading) return;
        const name = el.getAttribute("data-nas-name") || "";
        if (nasRenameCtl.active && nasRenameCtl.name === name) return;
        cancelNasDeselect();
        if (el.getAttribute("data-nas-dir") === "1") {
          requestNasPath(session, joinNasPath(session.nasPath, name));
          return;
        }
        previewNasFile(session, name);
      });
    }
    if (nasFiles) {
      nasFiles.addEventListener("contextmenu", function (event) {
        event.preventDefault();
        if (event.target.closest(".nas-rename-input")) return;
        const session = selectedDrive();
        if (!session || !session.connected || session.nasLoading) return;
        const row = event.target.closest("[data-nas-name]");
        nasTaskCtl.ctxName = row ? row.getAttribute("data-nas-name") || "" : "";
        nasTaskCtl.ctxDir = !!(row && row.getAttribute("data-nas-dir") === "1");
        nasTaskCtl.ctxFile = !!(row && !nasTaskCtl.ctxDir);
        if (nasTaskCtl.ctxName && !isNasSelected(nasTaskCtl.ctxName)) {
          setNasSelection([nasTaskCtl.ctxName]);
        }
        showNasCtx(event.clientX, event.clientY);
      });
    }
    if (nasCtx) {
      nasCtx.addEventListener("click", function (event) {
        if (event.target.closest("[data-nas-download]")) {
          const name = nasTaskCtl.ctxName;
          hideNasCtx();
          startNasDownload(name);
          return;
        }
        if (event.target.closest("[data-nas-move]")) {
          hideNasCtx();
          openNasMoveModalFromCtx();
          return;
        }
        if (event.target.closest("[data-nas-rename]")) {
          hideNasCtx();
          startNasRenameFromCtx();
          return;
        }
        if (event.target.closest("[data-nas-zip]")) {
          hideNasCtx();
          startNasZipFromCtx();
          return;
        }
        if (event.target.closest("[data-nas-delete]")) {
          hideNasCtx();
          openNasDeleteConfirm();
          return;
        }
        const btn = event.target.closest("[data-nas-create]");
        if (!btn) return;
        const kind = btn.getAttribute("data-nas-create") === "folder" ? "folder" : "file";
        hideNasCtx();
        openNasCreateModal(kind);
      });
    }
    if (nasUploadBtn) nasUploadBtn.addEventListener("click", startNasUpload);
    if (nasTaskToggle) nasTaskToggle.addEventListener("click", toggleNasTaskPanel);
    if (nasTaskClear) nasTaskClear.addEventListener("click", confirmClearNasTasks);
    if (nasTaskClose) nasTaskClose.addEventListener("click", closeNasTaskPanel);
    if (nasTaskList) {
      nasTaskList.addEventListener("click", function (event) {
        const retry = event.target.closest("[data-nas-task-retry]");
        const folder = event.target.closest("[data-nas-task-folder]");
        const del = event.target.closest("[data-nas-task-delete]");
        const row = event.target.closest("[data-task-id]");
        if (!row) return;
        const id = row.getAttribute("data-task-id") || "";
        if (retry) retryNasTask(id);
        else if (folder) openNasTaskFolder(id);
        else if (del) deleteNasTask(id);
      });
    }
    if (nasCreateOk) nasCreateOk.addEventListener("click", submitNasCreate);
    if (nasCreateInput) {
      nasCreateInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
          event.preventDefault();
          submitNasCreate();
        }
      });
      nasCreateInput.addEventListener("input", function () {
        hideNasCreateError();
      });
    }
    bindNasMovePicker();
    if (nasZipAsync) {
      nasZipAsync.addEventListener("click", function () {
        if (!nasZipCtl.busy) return;
        nasZipCtl.async = true;
        closeModal();
      });
    }
    if (nasZipOk) {
      nasZipOk.addEventListener("click", function () {
        nasZipCtl.busy = false;
        nasZipCtl.async = false;
        closeModal();
      });
    }
    function onNasStreamError() {
      if (!nasPreview || nasPreview.hidden) return;
      const session = selectedDrive();
      if (!session || !isNasStreamKind(session.nasPreviewKind)) return;
      nasStreamCtl.attached = false;
      if (nasStreamCtl.complete && !nasStreamCtl.playing) {
        showNasPreview(session, session.nasPreviewName, "", nasStreamFailText(session.nasPreviewKind), false);
      }
    }
    if (nasPreviewVideo) nasPreviewVideo.addEventListener("error", onNasStreamError);
    if (nasPreviewAudio) nasPreviewAudio.addEventListener("error", onNasStreamError);
    bindNasEditor();
    bindNasOffice();
  }

  function hideNasCtx() {
    if (nasCtx) nasCtx.hidden = true;
  }

  function showNasCtx(x, y) {
    if (!nasCtx) return;
    if (nasCtxDownload) nasCtxDownload.hidden = !nasTaskCtl.ctxFile;
    if (nasCtxMove) nasCtxMove.hidden = !nasTaskCtl.ctxName;
    if (nasCtxRename) nasCtxRename.hidden = !nasTaskCtl.ctxName;
    if (nasCtxZip) nasCtxZip.hidden = !nasTaskCtl.ctxDir;
    if (nasCtxDelete) nasCtxDelete.hidden = !nasTaskCtl.ctxName;
    nasCtx.hidden = false;
    nasCtx.classList.remove("is-left");
    const pad = 8;
    const menuW = nasCtx.offsetWidth || 132;
    const menuH = nasCtx.offsetHeight || 40;
    let left = x;
    let top = y;
    if (left + menuW + 128 > window.innerWidth - pad) {
      left = Math.max(pad, window.innerWidth - menuW - pad);
      nasCtx.classList.add("is-left");
    }
    if (top + menuH > window.innerHeight - pad) {
      top = Math.max(pad, window.innerHeight - menuH - pad);
    }
    nasCtx.style.left = left + "px";
    nasCtx.style.top = top + "px";
  }

  function findDriveByRpc(sessionId) {
    const sid = Number(sessionId) || 0;
    if (!sid) return null;
    return state.drives.find(function (item) {
      return item.rpcSessionId === sid;
    }) || null;
  }

  function findDriveByPeer(peerToken) {
    const peer = String(peerToken || "");
    if (!peer) return null;
    return state.drives.find(function (item) {
      return item.peerToken === peer;
    }) || null;
  }

  function driveHasRunningTask(drive) {
    return ((drive && drive.nasTasks) || []).some(function (item) {
      return item && item.status === "running";
    });
  }

  function nasTaskActiveCount(drive) {
    return ((drive && drive.nasTasks) || []).filter(function (item) {
      return item && (item.status === "running" || item.status === "queued");
    }).length;
  }

  function applyNasTasks(drive, tasks, fromEvent) {
    if (!drive) return;
    const prev = drive.nasTasks || [];
    const next = Array.isArray(tasks) ? tasks : [];
    if (fromEvent) {
      const finished = next.find(function (task) {
        if (!task || task.kind !== "upload" || task.status !== "done") return false;
        return prev.some(function (item) {
          return item && item.id === task.id && item.status === "running";
        });
      });
      if (
        finished &&
        drive.connected &&
        normalizeNasPath(drive.nasPath || "/") === normalizeNasPath(finished.nasPath || "/")
      ) {
        requestNasPath(drive, drive.nasPath);
      }
    }
    drive.nasTasks = next;
    drive.nasTasksLoaded = true;
    if (state.selectedId === drive.id) renderNasTaskPanel(drive);
    pumpOfficeDownload();
    pumpOfficeSync();
  }

  function onNasTask(payload) {
    const drive = findDriveByPeer(payload && payload.peerToken);
    if (!drive) return;
    applyNasTasks(drive, payload.tasks, true);
  }

  function ensureNasTasks(drive) {
    if (!drive || !drive.connected || !drive.rpcSessionId || drive.nasTasksLoaded) return;
    bindNasTaskSession(drive);
  }

  function bindNasTaskSession(drive) {
    if (!drive || !drive.rpcSessionId) return;
    tauriInvoke("nas_task_bind", {
      ownerToken: ownerToken(),
      peerToken: drive.peerToken,
      sessionId: drive.rpcSessionId,
    })
      .then(function (tasks) {
        applyNasTasks(drive, tasks, false);
      })
      .catch(function () {
        tauriInvoke("nas_task_list", {
          ownerToken: ownerToken(),
          peerToken: drive.peerToken,
        })
          .then(function (tasks) {
            applyNasTasks(drive, tasks, false);
          })
          .catch(function () {});
      });
  }

  function toggleNasTaskPanel() {
    const drive = selectedDrive();
    if (!drive) return;
    drive.nasTaskPanelOpen = !drive.nasTaskPanelOpen;
    ensureNasTasks(drive);
    renderNasTaskPanel(drive);
  }

  function closeNasTaskPanel() {
    const drive = selectedDrive();
    if (!drive) return;
    drive.nasTaskPanelOpen = false;
    renderNasTaskPanel(drive);
  }

  function renderNasTaskPanel(drive) {
    if (!drive) return;
    const tasks = Array.isArray(drive.nasTasks) ? drive.nasTasks : [];
    const active = nasTaskActiveCount(drive);
    if (nasTaskToggle) nasTaskToggle.classList.toggle("is-active", !!drive.nasTaskPanelOpen);
    if (nasTaskBadge) {
      nasTaskBadge.hidden = active <= 0;
      nasTaskBadge.textContent = String(active);
    }
    if (nasTasksEl) nasTasksEl.hidden = !drive.nasTaskPanelOpen;
    if (nasTaskClear) {
      const clearable = tasks.some(function (item) {
        return item && item.status !== "queued" && item.status !== "running";
      });
      nasTaskClear.disabled = !clearable;
    }
    if (!nasTaskList) return;
    if (!tasks.length) {
      nasTaskList.innerHTML = '<div class="nas-task-empty">' + t("暂无任务") + "</div>";
      return;
    }
    nasTaskList.innerHTML = tasks
      .slice()
      .reverse()
      .map(renderNasTaskItem)
      .join("");
  }

  function nasTaskStatusText(status) {
    if (status === "queued") return t("排队中");
    if (status === "running") return t("进行中");
    if (status === "done") return t("已完成");
    if (status === "interrupted") return t("已中断");
    return t("失败");
  }

  function renderNasTaskItem(task) {
    const down = task.kind === "download";
    const status = String(task.status || "");
    const pct =
      task.size > 0 ? Math.min(100, Math.round((Number(task.transferred) || 0) * 100 / task.size)) : status === "done" ? 100 : 0;
    const statusCls = status === "running" || status === "queued" ? " is-run" : status === "done" ? "" : " is-fail";
    const retry =
      status === "failed" || status === "interrupted"
        ? '<button type="button" data-nas-task-retry>' + t("重试") + "</button>"
        : "";
    const folder = '<button type="button" data-nas-task-folder>' + t("文件夹") + "</button>";
    const running = status === "running";
    const del =
      '<button type="button" class="nas-task-del" data-nas-task-delete' +
      (running ? ' disabled title="' + t("进行中的任务不能删除") + '"' : ' title="' + t("删除此任务") + '"') +
      ' aria-label="' + t("删除此任务") + '">×</button>';
    const elapsed = formatDuration(task.elapsedMs || 0);
    const speed = formatSpeed(task.speedBps || 0);
    const stats =
      status === "queued"
        ? ""
        : t(" · 耗时 {elapsed} · 平均 {speed}", { elapsed: elapsed, speed: speed });
    const err = status !== "done" && task.error ? " · " + String(task.error) : "";
    return (
      '<div class="nas-task' +
      (down ? " is-down" : "") +
      '" data-task-id="' +
      escapeHtml(task.id) +
      '"><div class="nas-task-top"><span class="nas-task-kind' +
      (down ? " is-down" : "") +
      '">' +
      (down ? t("下载") : t("上传")) +
      '</span><span class="nas-task-name" title="' +
      escapeHtml(task.name || "") +
      '">' +
      escapeHtml(task.name || "") +
      '</span><span class="nas-task-status' +
      statusCls +
      '">' +
      nasTaskStatusText(status) +
      "</span>" +
      del +
      "</div><div class=\"nas-task-meta\">" +
      formatSize(task.transferred || 0) +
      " / " +
      formatSize(task.size || 0) +
      stats +
      err +
      '</div><div class="nas-task-bar"><span style="width:' +
      pct +
      '%"></span></div><div class="nas-task-actions">' +
      retry +
      folder +
      "</div></div>"
    );
  }

  function pickLocalFile() {
    try {
      if (window.__TAURI__ && window.__TAURI__.dialog && window.__TAURI__.dialog.open) {
        return window.__TAURI__.dialog.open({ multiple: false, directory: false }).then(function (path) {
          if (Array.isArray(path)) path = path[0];
          return path || "";
        });
      }
    } catch (_) {}
    return new Promise(function (resolve) {
      if (!nasUploadInput) {
        resolve("");
        return;
      }
      nasUploadInput.value = "";
      nasUploadInput.onchange = function () {
        const file = nasUploadInput.files && nasUploadInput.files[0];
        resolve((file && file.path) || "");
      };
      nasUploadInput.click();
    });
  }

  function pickLocalDir() {
    try {
      if (window.__TAURI__ && window.__TAURI__.dialog && window.__TAURI__.dialog.open) {
        return window.__TAURI__.dialog.open({ directory: true, multiple: false }).then(function (path) {
          if (Array.isArray(path)) path = path[0];
          return path || "";
        });
      }
    } catch (_) {}
    return Promise.resolve("");
  }

  function startNasUpload() {
    const drive = selectedDrive();
    if (!drive || !drive.connected || !drive.rpcSessionId) return;
    pickLocalFile().then(function (path) {
      if (!path) return;
      return tauriInvoke("nas_task_upload", {
        ownerToken: ownerToken(),
        peerToken: drive.peerToken,
        sessionId: drive.rpcSessionId,
        localPath: path,
        nasPath: drive.nasPath || "/",
      }).then(function (tasks) {
        drive.nasTaskPanelOpen = true;
        applyNasTasks(drive, tasks, false);
      });
    }).catch(function () {});
  }

  function startNasDownload(name) {
    const drive = selectedDrive();
    if (!drive || !drive.connected || !drive.rpcSessionId || !name) return;
    const file = findNasEntry(drive, name);
    if (!file || file.isDir) return;
    pickLocalDir().then(function (dir) {
      if (!dir) return;
      return tauriInvoke("nas_task_download", {
        ownerToken: ownerToken(),
        peerToken: drive.peerToken,
        sessionId: drive.rpcSessionId,
        fileName: name,
        nasPath: drive.nasPath || "/",
        size: file.size == null || !isFinite(file.size) ? null : Number(file.size),
        destDir: dir,
      }).then(function (tasks) {
        drive.nasTaskPanelOpen = true;
        applyNasTasks(drive, tasks, false);
      });
    }).catch(function () {});
  }

  function pointCandidates(position, event) {
    const out = [];
    if (event && Number.isFinite(event.clientX) && Number.isFinite(event.clientY)) {
      out.push({ x: event.clientX, y: event.clientY });
    }
    if (!position) return out;
    const x = Number(position.x);
    const y = Number(position.y);
    if (!Number.isFinite(x) || !Number.isFinite(y)) return out;
    const dpr = window.devicePixelRatio || 1;
    const title = document.querySelector(".titlebar");
    const th = title ? title.getBoundingClientRect().height : 0;
    out.push({ x: x, y: y });
    out.push({ x: x / dpr, y: y / dpr });
    out.push({ x: x, y: y - th });
    out.push({ x: x / dpr, y: y / dpr - th });
    return out;
  }

  function hitNasDrop(position, event) {
    const drive = selectedDrive();
    if (!drive) return null;
    const points = pointCandidates(position, event);
    for (let i = 0; i < points.length; i += 1) {
      const el = document.elementFromPoint(points[i].x, points[i].y);
      if (!el) continue;
      const folder = el.closest("[data-nas-name]");
      if (
        folder &&
        folder.getAttribute("data-nas-dir") === "1" &&
        folder.closest("#nas-files") &&
        !folder.classList.contains("is-dragging")
      ) {
        const name = folder.getAttribute("data-nas-name") || "";
        return { dir: joinNasPath(drive.nasPath, name), name: name, el: folder };
      }
      const crumb = el.closest("[data-nas-path]");
      if (crumb) {
        const dir = normalizeNasPath(crumb.getAttribute("data-nas-path") || "/");
        const label = crumb.textContent || dir;
        return { dir: dir, name: dir === "/" ? "/" : label, el: crumb };
      }
      if (el.closest("#nas-files")) {
        return { dir: normalizeNasPath(drive.nasPath || "/"), name: "", el: null };
      }
    }
    return null;
  }

  function clearNasDropTarget() {
    document.querySelectorAll(".is-drop-target").forEach(function (el) {
      el.classList.remove("is-drop-target");
    });
  }

  function updateNasDropTarget(position, isMove) {
    clearNasDropTarget();
    const hit = hitNasDrop(position);
    nasDragCtl.lastHit = hit && hit.name ? hit : null;
    const bundle = nasDragCtl.internal;
    const items = bundle && Array.isArray(bundle.items) ? bundle.items : [];
    const valid =
      !!(
        hit &&
        hit.name &&
        hit.el &&
        items.length &&
        items.every(function (item) {
          return canMoveNasTo(item.name, !!item.isDir, bundle.fromPath, hit.dir);
        })
      );
    if (valid) {
      document.querySelectorAll("[data-nas-name][data-nas-dir='1']").forEach(function (el) {
        if (el.getAttribute("data-nas-name") === hit.name) el.classList.add("is-drop-target");
      });
      if (hit.el) hit.el.classList.add("is-drop-target");
    }
    updateNasDragGhost(position, valid ? hit : null);
    if (nasDropMask && !nasDropMask.hidden && nasDropHint && !isMove) {
      nasDropHint.textContent =
        hit && hit.name ? t("松开即可上传到 {name}", { name: hit.name }) : t("松开即可上传到当前目录");
    }
  }

  function cancelNasDeselect() {
    if (nasSelCtl.timer) {
      window.clearTimeout(nasSelCtl.timer);
      nasSelCtl.timer = 0;
    }
    nasSelCtl.pendingDeselect = "";
  }

  function isNasSelected(name) {
    return !!name && nasSelCtl.names.indexOf(name) >= 0;
  }

  function applyNasSelection() {
    if (!nasFileBody) return;
    nasFileBody.querySelectorAll("[data-nas-name]").forEach(function (el) {
      el.classList.toggle("is-selected", isNasSelected(el.getAttribute("data-nas-name") || ""));
    });
  }

  function pruneNasSelection(session) {
    const exist = {};
    ((session && session.nasFiles) || []).forEach(function (item) {
      if (item && item.name) exist[item.name] = true;
    });
    nasSelCtl.names = nasSelCtl.names.filter(function (name) {
      return exist[name];
    });
  }

  function setNasSelection(names) {
    const seen = {};
    nasSelCtl.names = [];
    (names || []).forEach(function (name) {
      if (!name || seen[name]) return;
      seen[name] = true;
      nasSelCtl.names.push(name);
    });
    applyNasSelection();
  }

  function addNasSelection(name) {
    if (!name || isNasSelected(name)) return;
    nasSelCtl.names.push(name);
    applyNasSelection();
  }

  function removeNasSelection(name) {
    nasSelCtl.names = nasSelCtl.names.filter(function (item) {
      return item !== name;
    });
    applyNasSelection();
  }

  function clearNasSelection() {
    cancelNasDeselect();
    if (!nasSelCtl.names.length) {
      applyNasSelection();
      return;
    }
    nasSelCtl.names = [];
    applyNasSelection();
  }

  function scheduleNasDeselect(name) {
    cancelNasDeselect();
    nasSelCtl.pendingDeselect = name;
    nasSelCtl.timer = window.setTimeout(function () {
      if (nasSelCtl.pendingDeselect !== name) return;
      nasSelCtl.pendingDeselect = "";
      nasSelCtl.timer = 0;
      removeNasSelection(name);
    }, 280);
  }

  function selectedNasItems(session) {
    const drive = session || selectedDrive();
    const map = {};
    ((drive && drive.nasFiles) || []).forEach(function (item) {
      if (item && item.name) map[item.name] = item;
    });
    return nasSelCtl.names
      .map(function (name) {
        const file = map[name];
        return { name: name, isDir: !!(file && file.isDir) };
      })
      .filter(function (item) {
        return item.name;
      });
  }

  function visibleNasItemEls() {
    if (!nasFileBody || !nasFiles) return [];
    const grid = nasFiles.getAttribute("data-view") === "grid";
    return Array.prototype.slice.call(
      nasFileBody.querySelectorAll(grid ? ".nas-tile[data-nas-name]" : ".nas-row[data-nas-name]")
    );
  }

  function rectsIntersect(a, b) {
    return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
  }

  function namesInMarquee(box) {
    if (!nasFileBody || !box) return [];
    const pane = nasFileBody.getBoundingClientRect();
    const clip = {
      left: Math.max(box.left, pane.left),
      top: Math.max(box.top, pane.top),
      right: Math.min(box.right, pane.right),
      bottom: Math.min(box.bottom, pane.bottom),
    };
    if (clip.left >= clip.right || clip.top >= clip.bottom) return [];
    return visibleNasItemEls()
      .filter(function (el) {
        return rectsIntersect(clip, el.getBoundingClientRect());
      })
      .map(function (el) {
        return el.getAttribute("data-nas-name") || "";
      })
      .filter(Boolean);
  }

  function hideNasMarquee() {
    if (!nasMarquee) return;
    nasMarquee.hidden = true;
    nasMarquee.style.cssText = "";
    document.body.classList.remove("is-nas-selecting");
  }

  function showNasMarquee(x1, y1, x2, y2) {
    if (!nasMarquee) return;
    const left = Math.min(x1, x2);
    const top = Math.min(y1, y2);
    const width = Math.abs(x2 - x1);
    const height = Math.abs(y2 - y1);
    nasMarquee.hidden = false;
    nasMarquee.style.left = left + "px";
    nasMarquee.style.top = top + "px";
    nasMarquee.style.width = width + "px";
    nasMarquee.style.height = height + "px";
    document.body.classList.add("is-nas-selecting");
    setNasSelection(
      namesInMarquee({
        left: left,
        top: top,
        right: left + width,
        bottom: top + height,
      })
    );
  }

  function nasMoveFailReason(code) {
    const key = String(code || "");
    if (key === "exists") return t("目标位置已存在同名文件或文件夹");
    if (key === "missing") return t("源文件不存在，可能已被删除或移动");
    if (key === "invalid") return t("不能移动到该位置");
    if (key.indexOf("不能") >= 0 || key.indexOf("已在") >= 0) return key;
    return t("移动失败，请稍后重试");
  }

  function setConfirmFailList(fails, reasonFn) {
    if (!confirmFailList) return;
    if (!fails || !fails.length) {
      confirmFailList.hidden = true;
      confirmFailList.innerHTML = "";
      return;
    }
    const format = typeof reasonFn === "function" ? reasonFn : nasMoveFailReason;
    confirmFailList.hidden = false;
    confirmFailList.innerHTML = fails
      .map(function (item) {
        const name = item && item.name ? String(item.name) : t("(未命名)");
        const reason = format(item && (item.error || item.reason));
        return "<li><strong>" + escapeHtml(name) + "</strong>：" + escapeHtml(reason) + "</li>";
      })
      .join("");
  }

  function openNasMoveFailPrompt(fails) {
    const list = (fails || []).filter(function (item) {
      return item && (item.name || item.error);
    });
    if (!list.length) return;
    state.confirmKind = "info";
    if (list.length === 1) {
      confirmTitle.textContent = t("无法移动");
      confirmDesc.textContent =
        "「" + (list[0].name || "") + "」" + nasMoveFailReason(list[0].error);
      setConfirmFailList([]);
    } else {
      confirmTitle.textContent = t("部分项目未能移动");
      confirmDesc.textContent = t("以下项目没有移动成功：");
      setConfirmFailList(list);
    }
    confirmOkBtn.textContent = t("知道了");
    confirmOkBtn.className = "btn-primary";
    if (confirmCancelBtn) confirmCancelBtn.hidden = true;
    openModal("confirm");
  }

  function formatNasMoveFailLines(fails) {
    return (fails || [])
      .map(function (item) {
        return "「" + (item.name || "") + "」：" + nasMoveFailReason(item.error);
      })
      .join("\n");
  }

  function nasMoveBlockReason(name, isDir, fromPath, targetDir) {
    const from = normalizeNasPath(fromPath);
    const to = normalizeNasPath(targetDir);
    const src = joinNasPath(from, name);
    if (to === from) return t("已在该目录，无需移动");
    if (to === src) return t("不能将文件夹移动到自身");
    if (isDir && (to + "/").indexOf(src + "/") === 0) return t("不能将文件夹移动到自身或子目录中");
    return "";
  }

  function canMoveNasTo(name, isDir, fromPath, targetDir) {
    return !nasMoveBlockReason(name, isDir, fromPath, targetDir);
  }

  function partitionNasMove(items, fromPath, targetDir) {
    const valid = [];
    const blocked = [];
    (items || []).forEach(function (item) {
      if (!item || !item.name) return;
      const reason = nasMoveBlockReason(item.name, !!item.isDir, fromPath, targetDir);
      if (reason) blocked.push({ name: item.name, error: reason });
      else valid.push(item);
    });
    return { valid: valid, blocked: blocked };
  }

  function reportNasMoveFail(message, fails) {
    nasMoveCtl.busy = false;
    if (fails && fails.length) {
      if (nasMoveCtl.source === "picker" && nasMovePicker.open) {
        showNasMoveError(formatNasMoveFailLines(fails));
        if (nasMoveOk) nasMoveOk.disabled = false;
        return;
      }
      openNasMoveFailPrompt(fails);
      return;
    }
    if (nasMoveCtl.source === "picker") {
      if (nasMovePicker.open) {
        showNasMoveError(message);
        if (nasMoveOk) nasMoveOk.disabled = false;
      }
      return;
    }
    openInfoPrompt(t("无法移动"), message);
  }

  function moveNasEntries(items, fromPath, targetDir, source, extraFails) {
    const drive = selectedDrive();
    if (!drive || !drive.connected || !drive.rpcSessionId) return;
    const list = (items || []).filter(function (item) {
      return item && item.name;
    });
    const blocked = extraFails || [];
    if (!list.length) {
      if (blocked.length) reportNasMoveFail("", blocked);
      return;
    }
    const from = normalizeNasPath(fromPath);
    const to = normalizeNasPath(targetDir);
    nasMoveCtl.source = source === "picker" ? "picker" : "drag";
    nasMoveCtl.blocked = blocked;
    nasMoveCtl.busy = true;
    nasMoveCtl.seq = (nasMoveCtl.seq || 0) + 1;
    const seq = nasMoveCtl.seq;
    if (nasMoveCtl.source === "picker" && nasMoveOk) nasMoveOk.disabled = true;
    tauriInvoke("nas_move_entry", {
      sessionId: drive.rpcSessionId,
      names: list.map(function (item) {
        return item.name;
      }),
      path: from,
      targetPath: to,
    }).catch(function () {
      if (nasMoveCtl.seq !== seq) return;
      reportNasMoveFail(
        t("移动失败，请稍后重试。"),
        list.map(function (item) {
          return { name: item.name, error: "failed" };
        }).concat(blocked)
      );
    });
    window.setTimeout(function () {
      if (nasMoveCtl.seq !== seq || !nasMoveCtl.busy) return;
      reportNasMoveFail(
        t("移动超时，请稍后重试。"),
        list.map(function (item) {
          return { name: item.name, error: "failed" };
        }).concat(blocked)
      );
    }, 12000);
  }

  function finishNasInternalDrag() {
    document.querySelectorAll(".is-dragging").forEach(function (el) {
      el.classList.remove("is-dragging");
    });
    nasDragCtl.press = null;
    nasDragCtl.dragging = false;
    nasDragCtl.internal = null;
    nasDragCtl.lastHit = null;
    hideNasDragGhost();
    hideNasMarquee();
    document.body.classList.remove("is-nas-dragging");
    hideDropMask();
  }

  function showNasDragGhost(bundle, x, y) {
    if (!nasDragGhost || !bundle) return;
    const items = Array.isArray(bundle.items) ? bundle.items : [];
    const first = items[0] || {};
    const srcIcon =
      (first.el && first.el.querySelector(".nas-icon")) ||
      (bundle.el && bundle.el.querySelector(".nas-icon"));
    if (nasDragGhostIcon) {
      nasDragGhostIcon.className =
        "nas-icon " + (srcIcon ? srcIcon.className.replace("nas-icon", "").trim() : "is-file");
    }
    if (nasDragGhostName) {
      nasDragGhostName.textContent =
        items.length > 1
          ? t("{name} 等 {n} 项", { name: first.name || bundle.name || "", n: items.length })
          : first.name || bundle.name || "";
    }
    nasDragGhost.hidden = false;
    updateNasDragGhost({ x: x, y: y }, null);
  }

  function updateNasDragGhost(position, hit) {
    if (!nasDragGhost || nasDragGhost.hidden) return;
    const x = position && Number.isFinite(position.x) ? position.x : 0;
    const y = position && Number.isFinite(position.y) ? position.y : 0;
    nasDragGhost.style.left = x + 16 + "px";
    nasDragGhost.style.top = y + 16 + "px";
    const valid = !!(hit && hit.name);
    nasDragGhost.classList.toggle("is-ok", valid);
    nasDragGhost.classList.toggle("is-bad", !valid);
    if (nasDragGhostTip) {
      const bundle = nasDragCtl.internal;
      const count = bundle && bundle.items ? bundle.items.length : 1;
      nasDragGhostTip.textContent = valid
        ? count > 1
          ? t("移动 {n} 项到「{name}」", { n: count, name: hit.name })
          : t("移动到「{name}」", { name: hit.name })
        : t("拖到文件夹后松开即可移动");
    }
  }

  function hideNasDragGhost() {
    if (!nasDragGhost) return;
    nasDragGhost.hidden = true;
    nasDragGhost.classList.remove("is-ok", "is-bad");
  }

  function commitNasInternalMove(bundle, position, event) {
    if (!bundle || nasDragCtl.handled) return false;
    const items = Array.isArray(bundle.items) ? bundle.items : [];
    if (!items.length) return false;
    const drive = selectedDrive();
    if (!drive) return false;
    const fromPath = bundle.fromPath || drive.nasPath || "/";
    const hit = hitNasDrop(position, event);
    if (!hit || !hit.name) return false;
    const parts = partitionNasMove(items, fromPath, hit.dir);
    if (!parts.valid.length) return false;
    nasDragCtl.handled = true;
    moveNasEntries(parts.valid, fromPath, hit.dir, "drag", parts.blocked);
    return true;
  }

  function startNasItemDrag(press, x, y) {
    cancelNasDeselect();
    let items;
    if (press.wasSelected) {
      items = selectedNasItems();
    } else {
      setNasSelection([press.name]);
      items = [{ name: press.name, isDir: !!press.isDir, el: press.el }];
    }
    if (!items.length && press.name) {
      items = [{ name: press.name, isDir: !!press.isDir, el: press.el }];
    }
    nasDragCtl.internal = {
      items: items,
      fromPath: press.fromPath,
      el: press.el,
    };
    const names = {};
    items.forEach(function (item) {
      if (item && item.name) names[item.name] = true;
    });
    if (nasFileBody) {
      nasFileBody.querySelectorAll("[data-nas-name]").forEach(function (el) {
        if (names[el.getAttribute("data-nas-name") || ""]) el.classList.add("is-dragging");
      });
    }
    document.body.classList.add("is-nas-dragging");
    showNasDragGhost(nasDragCtl.internal, x, y);
  }

  function bindNasInternalDrag() {
    if (!nasFileBody) return;
    nasFileBody.addEventListener("dragstart", function (event) {
      event.preventDefault();
    });
    nasFileBody.addEventListener("pointerdown", function (event) {
      if (event.target.closest(".nas-rename-input")) return;
      if (event.button !== 0) return;
      const drive = selectedDrive();
      if (!drive || !drive.connected || drive.nasLoading) return;
      const el = event.target.closest("[data-nas-name]");
      nasDragCtl.dragging = false;
      nasDragCtl.handled = false;
      nasDragCtl.lastHit = null;
      nasDragCtl.internal = null;
      if (el && nasFileBody.contains(el)) {
        const name = el.getAttribute("data-nas-name") || "";
        nasDragCtl.press = {
          kind: "item",
          pointerId: event.pointerId,
          name: name,
          isDir: el.getAttribute("data-nas-dir") === "1",
          wasSelected: isNasSelected(name),
          fromPath: drive.nasPath || "/",
          x: event.clientX,
          y: event.clientY,
          el: el,
        };
        return;
      }
      nasDragCtl.press = {
        kind: "marquee",
        pointerId: event.pointerId,
        x: event.clientX,
        y: event.clientY,
      };
    });
    window.addEventListener("pointermove", function (event) {
      const press = nasDragCtl.press;
      if (!press || event.pointerId !== press.pointerId) return;
      if (!event.buttons) return;
      const dx = event.clientX - press.x;
      const dy = event.clientY - press.y;
      if (press.kind === "marquee") {
        if (!nasDragCtl.dragging && dx * dx + dy * dy < 64) return;
        nasDragCtl.dragging = true;
        showNasMarquee(press.x, press.y, event.clientX, event.clientY);
        return;
      }
      if (!nasDragCtl.dragging) {
        if (dx * dx + dy * dy < 64) return;
        nasDragCtl.dragging = true;
        startNasItemDrag(press, event.clientX, event.clientY);
      }
      updateNasDropTarget({ x: event.clientX, y: event.clientY }, true);
    });
    function endPointerDrag(event) {
      const press = nasDragCtl.press;
      if (!press) return;
      if (event && event.pointerId != null && event.pointerId !== press.pointerId) return;
      const dragging = nasDragCtl.dragging;
      const bundle = nasDragCtl.internal;
      const kind = press.kind;
      nasDragCtl.press = null;
      nasDragCtl.dragging = false;
      if (kind === "marquee") {
        if (!dragging) clearNasSelection();
        hideNasMarquee();
        return;
      }
      if (dragging && bundle) {
        commitNasInternalMove(bundle, { x: event.clientX, y: event.clientY }, event);
        finishNasInternalDrag();
        return;
      }
      finishNasInternalDrag();
      if (!press.name) return;
      if (press.wasSelected) scheduleNasDeselect(press.name);
      else addNasSelection(press.name);
    }
    window.addEventListener("pointerup", endPointerDrag);
    window.addEventListener("pointercancel", function (event) {
      const press = nasDragCtl.press;
      if (!press) return;
      if (event && event.pointerId != null && event.pointerId !== press.pointerId) return;
      nasDragCtl.press = null;
      nasDragCtl.dragging = false;
      hideNasMarquee();
      finishNasInternalDrag();
    });
  }

  function retryNasTask(taskId) {
    const drive = selectedDrive();
    if (!drive || !drive.connected || !drive.rpcSessionId || !taskId) return;
    tauriInvoke("nas_task_retry", {
      ownerToken: ownerToken(),
      peerToken: drive.peerToken,
      sessionId: drive.rpcSessionId,
      taskId: taskId,
    })
      .then(function (tasks) {
        applyNasTasks(drive, tasks, false);
      })
      .catch(function () {});
  }

  function deleteNasTask(taskId) {
    const drive = selectedDrive();
    if (!drive || !taskId) return;
    const task = (drive.nasTasks || []).find(function (item) {
      return item && item.id === taskId;
    });
    if (!task || task.status === "running") return;
    tauriInvoke("nas_task_delete", {
      ownerToken: ownerToken(),
      peerToken: drive.peerToken,
      taskId: taskId,
    })
      .then(function (tasks) {
        applyNasTasks(drive, tasks, false);
      })
      .catch(function () {});
  }

  function confirmClearNasTasks() {
    const drive = selectedDrive();
    if (!drive) return;
    const clearable = (drive.nasTasks || []).some(function (item) {
      return item && item.status !== "queued" && item.status !== "running";
    });
    if (!clearable) return;
    openConfirm("clear-nas-tasks", drive.id);
  }

  function clearNasTasks() {
    const drive = selectedDrive();
    if (!drive) return;
    tauriInvoke("nas_task_clear", {
      ownerToken: ownerToken(),
      peerToken: drive.peerToken,
    })
      .then(function (tasks) {
        applyNasTasks(drive, tasks, false);
      })
      .catch(function () {});
  }

  function openNasTaskFolder(taskId) {
    const drive = selectedDrive();
    if (!drive || !taskId) return;
    const task = (drive.nasTasks || []).find(function (item) {
      return item && item.id === taskId;
    });
    if (!task) return;
    if (task.kind === "upload") {
      requestNasPath(drive, task.nasPath || "/");
      return;
    }
    const path = task.localPath || task.destDir || "";
    if (!path) return;
    tauriInvoke("reveal_in_dir", { path: path }).catch(function () {});
  }

  function hideNasCreateError() {
    if (!nasCreateError) return;
    nasCreateError.hidden = true;
    nasCreateError.textContent = "";
  }

  function showNasCreateError(text) {
    if (!nasCreateError) return;
    nasCreateError.hidden = false;
    nasCreateError.textContent = text || t("创建失败");
  }

  function hideNasMoveError() {
    if (!nasMoveError) return;
    nasMoveError.hidden = true;
    nasMoveError.textContent = "";
  }

  function showNasMoveError(text) {
    if (!nasMoveError) return;
    nasMoveError.hidden = false;
    nasMoveError.textContent = text || t("无法移动到该位置");
  }

  function resetNasMovePicker() {
    nasMovePicker.open = false;
    nasMovePicker.loading = false;
    nasMovePicker.listError = "";
    nasMovePicker.items = [];
    nasMovePicker.seq = (nasMovePicker.seq || 0) + 1;
    if (nasMoveOk) nasMoveOk.disabled = false;
    hideNasMoveError();
  }

  function foldersFromNasFiles(list) {
    return (Array.isArray(list) ? list : [])
      .filter(function (item) {
        return item && item.isDir && item.name && String(item.name).charAt(0) !== ".";
      })
      .map(function (item) {
        return { name: String(item.name) };
      });
  }

  function mapNasListEntries(entries) {
    return Array.isArray(entries)
      ? entries
          .filter(function (item) {
            const name = item && item.name ? String(item.name) : "";
            return name && name.charAt(0) !== ".";
          })
          .map(function (item) {
            return {
              name: String(item.name),
              isDir: !!item.isDir,
              size: item.size == null ? null : Number(item.size),
              mtime: item.lastDate ? Number(item.lastDate) : 0,
            };
          })
      : [];
  }

  function renderNasMovePicker() {
    if (!nasMoveList) return;
    if (nasMovePath && document.activeElement !== nasMovePath) {
      nasMovePath.value = nasMovePicker.path || "/";
    }
    if (nasMoveUp) nasMoveUp.disabled = normalizeNasPath(nasMovePicker.path || "/") === "/";
    if (nasMovePicker.loading) {
      nasMoveList.innerHTML = '<div class="nas-move-empty">' + t("正在加载目录…") + "</div>";
      return;
    }
    if (nasMovePicker.listError) {
      nasMoveList.innerHTML =
        '<div class="nas-move-empty">' + escapeHtml(t(nasMovePicker.listError)) + "</div>";
      return;
    }
    const folders = nasMovePicker.folders || [];
    if (!folders.length) {
      nasMoveList.innerHTML =
        '<div class="nas-move-empty">' + t("当前目录没有文件夹，可以直接确定以移动到这里。") + "</div>";
      return;
    }
    nasMoveList.innerHTML = folders
      .map(function (item) {
        const name = item && item.name ? String(item.name) : "";
        return (
          '<button type="button" class="nas-move-item" data-nas-move-dir="' +
          escapeHtml(name) +
          '"><span class="nas-icon is-folder" aria-hidden="true"></span><span>' +
          escapeHtml(name) +
          "</span></button>"
        );
      })
      .join("");
  }

  function requestNasPickerPath(path) {
    const drive = selectedDrive();
    if (!drive || !drive.rpcSessionId || !nasMovePicker.open) return;
    nasMovePicker.path = normalizeNasPath(path);
    nasMovePicker.loading = true;
    nasMovePicker.listError = "";
    nasMovePicker.seq = (nasMovePicker.seq || 0) + 1;
    const seq = nasMovePicker.seq;
    hideNasMoveError();
    if (nasMovePath) nasMovePath.value = nasMovePicker.path;
    renderNasMovePicker();
    tauriInvoke("nas_list_path", {
      sessionId: drive.rpcSessionId,
      path: nasMovePicker.path,
    }).catch(function () {
      if (nasMovePicker.seq !== seq) return;
      nasMovePicker.loading = false;
      nasMovePicker.listError = t("无法加载目录");
      renderNasMovePicker();
    });
    window.setTimeout(function () {
      if (nasMovePicker.seq !== seq || !nasMovePicker.loading) return;
      nasMovePicker.loading = false;
      nasMovePicker.listError = t("目录列表请求超时");
      renderNasMovePicker();
    }, 12000);
  }

  function openNasMoveModalFromCtx() {
    const drive = selectedDrive();
    if (!drive || !nasTaskCtl.ctxName) return;
    let items;
    if (isNasSelected(nasTaskCtl.ctxName)) {
      items = selectedNasItems(drive);
    } else {
      items = [{ name: nasTaskCtl.ctxName, isDir: !!nasTaskCtl.ctxDir }];
    }
    openNasMoveModal(items);
  }

  function openNasMoveModal(items) {
    cancelNasRename();
    const drive = selectedDrive();
    const list = (items || []).filter(function (item) {
      return item && item.name;
    });
    if (!drive || !drive.connected || !list.length) return;
    nasMovePicker.open = true;
    nasMovePicker.items = list;
    nasMovePicker.name = list[0].name;
    nasMovePicker.isDir = !!list[0].isDir;
    nasMovePicker.fromPath = normalizeNasPath(drive.nasPath || "/");
    nasMovePicker.path = nasMovePicker.fromPath;
    nasMovePicker.seq = (nasMovePicker.seq || 0) + 1;
    nasMovePicker.loading = false;
    nasMovePicker.listError = "";
    nasMovePicker.folders = foldersFromNasFiles(drive.nasFiles);
    if (nasMoveHint) {
      nasMoveHint.textContent =
        list.length > 1
          ? t("将已选的 {n} 个项目移动到下面打开的目录。可编辑路径后回车或点「打开」进入，双击文件夹进入子目录。点「确定」后移动到当前打开的目录。", {
              n: list.length,
            })
          : t("将「{name}」移动到下面打开的目录。可编辑路径后回车或点「打开」进入，双击文件夹进入子目录。点「确定」后移动到当前打开的目录。", {
              name: list[0].name,
            });
    }
    hideNasMoveError();
    if (nasMoveOk) nasMoveOk.disabled = false;
    if (nasMovePath) nasMovePath.value = nasMovePicker.path;
    openModal("nas-move");
    if (drive.nasLoading || drive.nasListError) {
      requestNasPickerPath(nasMovePicker.path);
    } else {
      renderNasMovePicker();
    }
    window.setTimeout(function () {
      if (nasMovePath) {
        nasMovePath.focus();
        nasMovePath.select();
      }
    }, 0);
  }

  function submitNasMovePicker() {
    if (nasMoveCtl.busy) return;
    hideNasMoveError();
    const items =
      Array.isArray(nasMovePicker.items) && nasMovePicker.items.length
        ? nasMovePicker.items
        : nasMovePicker.name
          ? [{ name: nasMovePicker.name, isDir: nasMovePicker.isDir }]
          : [];
    if (!items.length) {
      showNasMoveError(t("未选择要移动的项目"));
      return;
    }
    const to = normalizeNasPath(nasMovePath ? nasMovePath.value : nasMovePicker.path);
    nasMovePicker.path = to;
    if (nasMovePath) nasMovePath.value = to;
    const parts = partitionNasMove(items, nasMovePicker.fromPath, to);
    if (!parts.valid.length) {
      showNasMoveError(formatNasMoveFailLines(parts.blocked));
      return;
    }
    moveNasEntries(parts.valid, nasMovePicker.fromPath, to, "picker", parts.blocked);
  }

  function bindNasMovePicker() {
    if (nasMoveOk) nasMoveOk.addEventListener("click", submitNasMovePicker);
    if (nasMoveGo) {
      nasMoveGo.addEventListener("click", function () {
        if (!nasMovePicker.open) return;
        requestNasPickerPath(nasMovePath ? nasMovePath.value : nasMovePicker.path);
      });
    }
    if (nasMoveUp) {
      nasMoveUp.addEventListener("click", function () {
        if (!nasMovePicker.open || nasMoveUp.disabled) return;
        requestNasPickerPath(parentNasPath(nasMovePicker.path));
      });
    }
    if (nasMovePath) {
      nasMovePath.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
          event.preventDefault();
          requestNasPickerPath(nasMovePath.value);
        }
      });
      nasMovePath.addEventListener("input", hideNasMoveError);
    }
    if (nasMoveList) {
      nasMoveList.addEventListener("dblclick", function (event) {
        const btn = event.target.closest("[data-nas-move-dir]");
        if (!btn || !nasMovePicker.open) return;
        const name = btn.getAttribute("data-nas-move-dir") || "";
        if (!name) return;
        requestNasPickerPath(joinNasPath(nasMovePicker.path, name));
      });
    }
  }

  function nasCreateHasExt(name) {
    const i = name.lastIndexOf(".");
    return i > 0 && i < name.length - 1;
  }

  function validateNasCreateName(kind, raw) {
    const name = String(raw || "").trim();
    if (!name) return kind === "folder" ? t("请填写文件夹名") : t("请填写文件名");
    if (/[\\/:*?"<>|\u0000]/.test(name)) return t("名称不能包含特殊字符");
    if (name === "." || name === ".." || name.charAt(0) === ".") return t("名称不能以点开头");
    if (kind === "file") {
      if (!nasCreateHasExt(name)) return t("文件必须填写扩展名，例如 readme.txt");
    } else if (name.indexOf(".") >= 0) {
      return t("文件夹不能包含扩展名，请不要使用点号");
    }
    return "";
  }

  function openNasCreateModal(kind) {
    cancelNasRename();
    nasCreateCtl.kind = kind === "folder" ? "folder" : "file";
    nasCreateCtl.busy = false;
    nasCreateCtl.seq = (nasCreateCtl.seq || 0) + 1;
    if (nasCreateOk) nasCreateOk.disabled = false;
    hideNasCreateError();
    if (nasCreateCtl.kind === "folder") {
      if (nasCreateTitle) nasCreateTitle.textContent = t("新建文件夹");
      if (nasCreateLabel) nasCreateLabel.textContent = t("文件夹名");
      if (nasCreateHint) nasCreateHint.textContent = t("请填写文件夹名，不能包含扩展名（不要使用点号）。");
      if (nasCreateInput) nasCreateInput.placeholder = t("例如 文档");
    } else {
      if (nasCreateTitle) nasCreateTitle.textContent = t("新建文件");
      if (nasCreateLabel) nasCreateLabel.textContent = t("文件名");
      if (nasCreateHint) nasCreateHint.textContent = t("请填写文件名，必须包含扩展名，例如 readme.txt");
      if (nasCreateInput) nasCreateInput.placeholder = t("例如 readme.txt");
    }
    if (nasCreateInput) nasCreateInput.value = "";
    openModal("nas-create");
    window.setTimeout(function () {
      if (nasCreateInput) nasCreateInput.focus();
    }, 0);
  }

  function submitNasCreate() {
    if (nasCreateCtl.busy) return;
    const session = selectedDrive();
    if (!session || !session.rpcSessionId) {
      showNasCreateError(t("请先连接网盘"));
      return;
    }
    const name = nasCreateInput ? nasCreateInput.value.trim() : "";
    const err = validateNasCreateName(nasCreateCtl.kind, name);
    if (err) {
      showNasCreateError(err);
      return;
    }
    nasCreateCtl.busy = true;
    nasCreateCtl.seq = (nasCreateCtl.seq || 0) + 1;
    const seq = nasCreateCtl.seq;
    if (nasCreateOk) nasCreateOk.disabled = true;
    hideNasCreateError();
    tauriInvoke("nas_create_entry", {
      sessionId: session.rpcSessionId,
      name: name,
      path: session.nasPath || "/",
    }).catch(function () {
      if (nasCreateCtl.seq !== seq) return;
      nasCreateCtl.busy = false;
      if (nasCreateOk) nasCreateOk.disabled = false;
      showNasCreateError(t("创建失败"));
    });
    window.setTimeout(function () {
      if (nasCreateCtl.seq !== seq || !nasCreateCtl.busy) return;
      nasCreateCtl.busy = false;
      if (nasCreateOk) nasCreateOk.disabled = false;
      showNasCreateError(t("创建超时"));
    }, 12000);
  }

  function onNasCreate(payload) {
    const sid = Number(payload.sessionId) || 0;
    const drive = state.drives.find(function (item) {
      return item.rpcSessionId === sid;
    });
    if (!drive) return;
    if (nasCreateCtl.busy) {
      nasCreateCtl.busy = false;
      nasCreateCtl.seq = (nasCreateCtl.seq || 0) + 1;
      if (nasCreateOk) nasCreateOk.disabled = false;
    }
    if (!payload.ok) {
      if (modalNasCreate && !modalNasCreate.hidden) {
        const code = String(payload.error || "");
        if (code === "exists") showNasCreateError(t("已存在同名文件或文件夹"));
        else if (code === "invalid") showNasCreateError(t("名称不合法"));
        else showNasCreateError(t("创建失败"));
      }
      return;
    }
    closeModal();
    const dir = normalizeNasPath(payload.path || "/");
    if (normalizeNasPath(drive.nasPath || "/") === dir) {
      requestNasPath(drive, drive.nasPath);
    }
  }

  function onNasMove(payload) {
    const sid = Number(payload.sessionId) || 0;
    const drive = state.drives.find(function (item) {
      return item.rpcSessionId === sid;
    });
    if (!drive) return;
    if (nasMoveCtl.busy) {
      nasMoveCtl.busy = false;
      nasMoveCtl.seq = (nasMoveCtl.seq || 0) + 1;
      if (nasMoveOk) nasMoveOk.disabled = false;
    }
    const results = Array.isArray(payload.results) && payload.results.length
      ? payload.results.map(function (item) {
          return {
            name: item && item.name ? String(item.name) : "",
            ok: !!(item && item.ok),
            error: item && item.error ? String(item.error) : "",
          };
        })
      : [
          {
            name: payload.name ? String(payload.name) : "",
            ok: !!payload.ok,
            error: payload.error ? String(payload.error) : "",
          },
        ];
    const blocked = nasMoveCtl.blocked || [];
    nasMoveCtl.blocked = [];
    const serverFails = results.filter(function (item) {
      return !item.ok;
    });
    const fails = serverFails.concat(blocked);
    const anyOk = results.some(function (item) {
      return item.ok;
    });
    if (fails.length) {
      if (nasMovePicker.open && !anyOk) {
        showNasMoveError(formatNasMoveFailLines(fails));
      } else {
        if (nasMovePicker.open) closeModal();
        openNasMoveFailPrompt(fails);
      }
    } else if (nasMovePicker.open) {
      closeModal();
    }
    if (anyOk) {
      const moved = {};
      results.forEach(function (item) {
        if (item.ok && item.name) moved[item.name] = true;
      });
      nasSelCtl.names = nasSelCtl.names.filter(function (name) {
        return !moved[name];
      });
    }
    const current = normalizeNasPath(drive.nasPath || "/");
    const from = normalizeNasPath(payload.path || "/");
    const to = normalizeNasPath(payload.targetPath || "/");
    if (anyOk && (current === from || current === to)) {
      requestNasPath(drive, drive.nasPath);
    } else {
      applyNasSelection();
    }
  }

  function ctxNasDeleteItems() {
    const drive = selectedDrive();
    if (!drive || !nasTaskCtl.ctxName) return [];
    if (isNasSelected(nasTaskCtl.ctxName)) return selectedNasItems(drive);
    return [{ name: nasTaskCtl.ctxName, isDir: !!nasTaskCtl.ctxDir }];
  }

  function formatNasDeleteDesc(items) {
    const list = items || [];
    if (list.length === 1) {
      return list[0].isDir
        ? t("确定删除文件夹「{name}」？文件夹会连同其中的内容一起删除。删除后无法恢复。", {
            name: list[0].name || "",
          })
        : t("确定删除文件「{name}」？删除后无法恢复。", { name: list[0].name || "" });
    }
    const hasDir = list.some(function (item) {
      return item && item.isDir;
    });
    return (
      t("确定删除已选的 {n} 个项目？{extra}删除后无法恢复。", {
        n: list.length,
        extra: hasDir ? t("其中的文件夹会连同内容一起删除。") : "",
      })
    );
  }

  function nasDeleteFailReason(key) {
    const text = String(key || "");
    if (text === "missing") return t("文件或文件夹不存在");
    if (text === "invalid") return t("不能删除该项");
    if (text === "failed") return t("删除失败，请稍后重试");
    if (text.indexOf("不能") >= 0 || text.indexOf("不存在") >= 0) return text;
    return t("删除失败，请稍后重试");
  }

  function openNasDeleteFailPrompt(fails) {
    const list = (fails || []).filter(function (item) {
      return item && (item.name || item.error);
    });
    if (!list.length) return;
    state.confirmKind = "info";
    if (list.length === 1) {
      confirmTitle.textContent = t("无法删除");
      confirmDesc.textContent =
        "「" + (list[0].name || "") + "」" + nasDeleteFailReason(list[0].error);
      setConfirmFailList([]);
    } else {
      confirmTitle.textContent = t("部分项目未能删除");
      confirmDesc.textContent = t("以下项目没有删除成功：");
      setConfirmFailList(list, nasDeleteFailReason);
    }
    confirmOkBtn.textContent = t("知道了");
    confirmOkBtn.className = "btn-primary";
    if (confirmCancelBtn) confirmCancelBtn.hidden = true;
    openModal("confirm");
  }

  function openNasDeleteConfirm() {
    cancelNasRename();
    const drive = selectedDrive();
    const items = ctxNasDeleteItems().filter(function (item) {
      return item && item.name;
    });
    if (!drive || !drive.connected || !drive.rpcSessionId || !items.length) return;
    nasDeleteCtl.items = items;
    nasDeleteCtl.path = normalizeNasPath(drive.nasPath || "/");
    state.confirmKind = "delete-nas";
    confirmTitle.textContent =
      items.length > 1 ? t("删除项目") : items[0].isDir ? t("删除文件夹") : t("删除文件");
    confirmDesc.textContent = formatNasDeleteDesc(items);
    setConfirmFailList([]);
    confirmOkBtn.textContent = t("删除");
    confirmOkBtn.className = "btn-danger";
    if (confirmCancelBtn) confirmCancelBtn.hidden = false;
    openModal("confirm");
  }

  function confirmNasDelete() {
    const drive = selectedDrive();
    const items = (nasDeleteCtl.items || []).filter(function (item) {
      return item && item.name;
    });
    const from = nasDeleteCtl.path || (drive && drive.nasPath) || "/";
    state.confirmKind = "";
    closeModal();
    if (!drive || !drive.connected || !drive.rpcSessionId || !items.length || nasDeleteCtl.busy) {
      nasDeleteCtl.items = [];
      return;
    }
    nasDeleteCtl.busy = true;
    nasDeleteCtl.seq = (nasDeleteCtl.seq || 0) + 1;
    const seq = nasDeleteCtl.seq;
    tauriInvoke("nas_delete_entry", {
      sessionId: drive.rpcSessionId,
      names: items.map(function (item) {
        return item.name;
      }),
      path: normalizeNasPath(from),
    }).catch(function () {
      if (nasDeleteCtl.seq !== seq) return;
      nasDeleteCtl.busy = false;
      openNasDeleteFailPrompt(
        items.map(function (item) {
          return { name: item.name, error: "failed" };
        })
      );
    });
    window.setTimeout(function () {
      if (nasDeleteCtl.seq !== seq || !nasDeleteCtl.busy) return;
      nasDeleteCtl.busy = false;
      openNasDeleteFailPrompt(
        items.map(function (item) {
          return { name: item.name, error: "failed" };
        })
      );
    }, 60000);
  }

  function onNasDelete(payload) {
    const sid = Number(payload.sessionId) || 0;
    const drive = state.drives.find(function (item) {
      return item.rpcSessionId === sid;
    });
    if (!drive) return;
    if (nasDeleteCtl.busy) {
      nasDeleteCtl.busy = false;
      nasDeleteCtl.seq = (nasDeleteCtl.seq || 0) + 1;
    }
    nasDeleteCtl.items = [];
    const results = Array.isArray(payload.results) && payload.results.length
      ? payload.results.map(function (item) {
          return {
            name: item && item.name ? String(item.name) : "",
            ok: !!(item && item.ok),
            error: item && item.error ? String(item.error) : "",
          };
        })
      : [
          {
            name: payload.name ? String(payload.name) : "",
            ok: !!payload.ok,
            error: payload.error ? String(payload.error) : "",
          },
        ];
    const fails = results.filter(function (item) {
      return !item.ok;
    });
    const anyOk = results.some(function (item) {
      return item.ok;
    });
    if (fails.length) openNasDeleteFailPrompt(fails);
    if (anyOk) {
      const removed = {};
      results.forEach(function (item) {
        if (item.ok && item.name) removed[item.name] = true;
      });
      nasSelCtl.names = nasSelCtl.names.filter(function (name) {
        return !removed[name];
      });
    }
    const current = normalizeNasPath(drive.nasPath || "/");
    const from = normalizeNasPath(payload.path || "/");
    if (anyOk && current === from) {
      requestNasPath(drive, drive.nasPath);
    } else {
      applyNasSelection();
    }
  }

  function visibleNasItemEl(name) {
    const els = visibleNasItemEls();
    for (let i = 0; i < els.length; i += 1) {
      if ((els[i].getAttribute("data-nas-name") || "") === name) return els[i];
    }
    return null;
  }

  function nasRenameTextEl(itemEl) {
    if (!itemEl) return null;
    return itemEl.querySelector(".nas-name-text") || itemEl.querySelector(".nas-tile-name");
  }

  function clearNasRenameDom() {
    document.querySelectorAll(".nas-rename-input").forEach(function (el) {
      el.remove();
    });
    document.querySelectorAll(".is-renaming").forEach(function (el) {
      el.classList.remove("is-renaming");
    });
    document.querySelectorAll(".nas-name-text, .nas-tile-name").forEach(function (el) {
      el.hidden = false;
    });
  }

  function cancelNasRename() {
    nasRenameCtl.active = false;
    nasRenameCtl.busy = false;
    nasRenameCtl.seq = (nasRenameCtl.seq || 0) + 1;
    nasRenameCtl.name = "";
    nasRenameCtl.draft = "";
    clearNasRenameDom();
  }

  function selectNasRenameStem(input, name, isDir) {
    if (!input) return;
    input.focus();
    const text = String(name || "");
    if (isDir) {
      input.select();
      return;
    }
    const i = text.lastIndexOf(".");
    if (i > 0) input.setSelectionRange(0, i);
    else input.select();
  }

  function validateNasRenameName(raw) {
    const name = String(raw || "").trim();
    if (!name) return t("请填写名称");
    if (/[\\/:*?"<>|\u0000]/.test(name)) return t("名称不能包含特殊字符");
    if (name === "." || name === ".." || name.charAt(0) === ".") return t("名称不能以点开头");
    return "";
  }

  function startNasRenameFromCtx() {
    if (!nasTaskCtl.ctxName) return;
    startNasRename(nasTaskCtl.ctxName, !!nasTaskCtl.ctxDir);
  }

  function startNasRename(name, isDir) {
    const drive = selectedDrive();
    if (!drive || !drive.connected || !name) return;
    nasRenameCtl.active = true;
    nasRenameCtl.busy = false;
    nasRenameCtl.name = name;
    nasRenameCtl.isDir = !!isDir;
    nasRenameCtl.path = normalizeNasPath(drive.nasPath || "/");
    nasRenameCtl.draft = name;
    nasRenameCtl.selStart = 0;
    nasRenameCtl.selEnd = String(name || "").length;
    mountNasRenameEditor(true);
  }

  function mountNasRenameEditor(selectStem) {
    if (!nasRenameCtl.active || !nasRenameCtl.name) return;
    const drive = selectedDrive();
    if (!drive || normalizeNasPath(drive.nasPath || "/") !== nasRenameCtl.path) {
      cancelNasRename();
      return;
    }
    if (!findNasEntry(drive, nasRenameCtl.name)) {
      cancelNasRename();
      return;
    }
    const itemEl = visibleNasItemEl(nasRenameCtl.name);
    const textEl = nasRenameTextEl(itemEl);
    if (!itemEl || !textEl) return;
    clearNasRenameDom();
    textEl.hidden = true;
    itemEl.classList.add("is-renaming");
    const input = document.createElement("input");
    input.type = "text";
    input.className = "nas-rename-input";
    input.spellcheck = false;
    input.maxLength = 200;
    input.value = nasRenameCtl.draft || nasRenameCtl.name;
    input.disabled = !!nasRenameCtl.busy;
    textEl.parentNode.insertBefore(input, textEl.nextSibling);
    input.addEventListener("pointerdown", function (event) {
      event.stopPropagation();
    });
    input.addEventListener("click", function (event) {
      event.stopPropagation();
    });
    input.addEventListener("input", function () {
      nasRenameCtl.draft = input.value;
      input.classList.remove("is-error");
    });
    input.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        event.preventDefault();
        event.stopPropagation();
        submitNasRename();
        return;
      }
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        cancelNasRename();
      }
    });
    input.addEventListener("keyup", function () {
      nasRenameCtl.selStart = input.selectionStart;
      nasRenameCtl.selEnd = input.selectionEnd;
    });
    window.setTimeout(function () {
      if (!nasRenameCtl.active) return;
      const live = itemEl.querySelector(".nas-rename-input");
      if (!live || live.disabled) return;
      if (selectStem) selectNasRenameStem(live, nasRenameCtl.name, nasRenameCtl.isDir);
      else {
        live.focus();
        const start = Number.isFinite(nasRenameCtl.selStart) ? nasRenameCtl.selStart : live.value.length;
        const end = Number.isFinite(nasRenameCtl.selEnd) ? nasRenameCtl.selEnd : live.value.length;
        try {
          live.setSelectionRange(start, end);
        } catch (_) {}
      }
    }, 0);
  }

  function restoreNasRenameEditor() {
    if (!nasRenameCtl.active) return;
    mountNasRenameEditor(false);
  }

  function submitNasRename() {
    if (!nasRenameCtl.active || nasRenameCtl.busy) return;
    const drive = selectedDrive();
    const next = String(nasRenameCtl.draft || "").trim();
    const prev = nasRenameCtl.name;
    if (!drive || !drive.connected || !drive.rpcSessionId) {
      cancelNasRename();
      return;
    }
    if (!next || next === prev) {
      cancelNasRename();
      return;
    }
    const err = validateNasRenameName(next);
    const input = document.querySelector(".nas-rename-input");
    if (err) {
      if (input) {
        input.classList.add("is-error");
        input.focus();
        input.select();
      }
      return;
    }
    nasRenameCtl.busy = true;
    nasRenameCtl.seq = (nasRenameCtl.seq || 0) + 1;
    const seq = nasRenameCtl.seq;
    if (input) input.disabled = true;
    tauriInvoke("nas_rename_entry", {
      sessionId: drive.rpcSessionId,
      name: prev,
      newName: next,
      path: nasRenameCtl.path || drive.nasPath || "/",
    }).catch(function () {
      if (nasRenameCtl.seq !== seq) return;
      nasRenameCtl.busy = false;
      mountNasRenameEditor(false);
      const live = document.querySelector(".nas-rename-input");
      if (live) live.classList.add("is-error");
    });
    window.setTimeout(function () {
      if (nasRenameCtl.seq !== seq || !nasRenameCtl.busy) return;
      nasRenameCtl.busy = false;
      mountNasRenameEditor(false);
      const live = document.querySelector(".nas-rename-input");
      if (live) live.classList.add("is-error");
    }, 12000);
  }

  function onNasRename(payload) {
    const sid = Number(payload.sessionId) || 0;
    const drive = state.drives.find(function (item) {
      return item.rpcSessionId === sid;
    });
    if (!drive) return;
    const from = payload.name ? String(payload.name) : "";
    const to = payload.newName ? String(payload.newName) : "";
    const path = normalizeNasPath(payload.path || "/");
    const renaming =
      nasRenameCtl.active &&
      nasRenameCtl.name === from &&
      nasRenameCtl.path === path;
    if (renaming) {
      nasRenameCtl.busy = false;
      nasRenameCtl.seq = (nasRenameCtl.seq || 0) + 1;
    }
    if (!payload.ok) {
      if (renaming) {
        mountNasRenameEditor(false);
        const live = document.querySelector(".nas-rename-input");
        if (live) {
          live.classList.add("is-error");
          live.focus();
          live.select();
        }
      }
      return;
    }
    if (renaming) cancelNasRename();
    nasSelCtl.names = nasSelCtl.names.map(function (name) {
      return name === from ? to : name;
    });
    const current = normalizeNasPath(drive.nasPath || "/");
    if (current === path) requestNasPath(drive, drive.nasPath);
    else applyNasSelection();
  }

  function bindNasSearch() {
    if (!nasSearchInput) return;
    nasSearchInput.addEventListener("input", function () {
      scheduleNasSearch();
    });
    nasSearchInput.addEventListener("focus", function () {
      if (nasSearchCtl.keyword && (nasSearchCtl.results.length || nasSearchCtl.loading)) {
        showNasSearchDrop();
      }
    });
    nasSearchInput.addEventListener("keydown", function (event) {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        moveNasSearchHighlight(1);
        return;
      }
      if (event.key === "ArrowUp") {
        event.preventDefault();
        moveNasSearchHighlight(-1);
        return;
      }
      if (event.key === "Enter") {
        event.preventDefault();
        const items = nasSearchCtl.results || [];
        if (!items.length) return;
        const idx = nasSearchCtl.highlight >= 0 ? nasSearchCtl.highlight : 0;
        openNasSearchHit(items[idx]);
        return;
      }
      if (event.key === "Escape") {
        event.preventDefault();
        hideNasSearchDrop();
        nasSearchInput.blur();
      }
    });
    if (nasSearchDrop) {
      nasSearchDrop.addEventListener("mousedown", function (event) {
        event.preventDefault();
      });
      nasSearchDrop.addEventListener("click", function (event) {
        const btn = event.target.closest("[data-nas-search-idx]");
        if (!btn) return;
        const idx = Number(btn.getAttribute("data-nas-search-idx"));
        const hit = nasSearchCtl.results[idx];
        if (hit) openNasSearchHit(hit);
      });
    }
    document.addEventListener(
      "pointerdown",
      function (event) {
        if (!nasSearchDrop || nasSearchDrop.hidden) return;
        if (event.target.closest(".nas-search")) return;
        hideNasSearchDrop();
      },
      true
    );
  }

  function scheduleNasSearch() {
    const query = nasSearchInput ? String(nasSearchInput.value || "").trim() : "";
    if (nasSearchCtl.timer) {
      window.clearTimeout(nasSearchCtl.timer);
      nasSearchCtl.timer = 0;
    }
    if (!query) {
      nasSearchCtl.keyword = "";
      nasSearchCtl.results = [];
      nasSearchCtl.loading = false;
      nasSearchCtl.seq = (nasSearchCtl.seq || 0) + 1;
      hideNasSearchDrop();
      return;
    }
    nasSearchCtl.timer = window.setTimeout(function () {
      runNasSearch(query);
    }, 250);
  }

  function runNasSearch(query) {
    const drive = selectedDrive();
    if (!drive || !drive.connected || !drive.rpcSessionId) return;
    nasSearchCtl.keyword = query;
    nasSearchCtl.loading = true;
    nasSearchCtl.highlight = -1;
    nasSearchCtl.seq = (nasSearchCtl.seq || 0) + 1;
    const seq = nasSearchCtl.seq;
    renderNasSearchDrop();
    showNasSearchDrop();
    tauriInvoke("nas_search", {
      sessionId: drive.rpcSessionId,
      keyword: query,
    }).catch(function () {
      if (nasSearchCtl.seq !== seq) return;
      nasSearchCtl.loading = false;
      nasSearchCtl.results = [];
      nasSearchCtl.truncated = false;
      renderNasSearchDrop(t("搜索失败"));
    });
    window.setTimeout(function () {
      if (nasSearchCtl.seq !== seq || !nasSearchCtl.loading) return;
      nasSearchCtl.loading = false;
      nasSearchCtl.results = [];
      renderNasSearchDrop(t("搜索超时"));
    }, 32000);
  }

  function onNasSearch(payload) {
    const sid = Number(payload.sessionId) || 0;
    const drive = state.drives.find(function (item) {
      return item.rpcSessionId === sid;
    });
    if (!drive) return;
    const keyword = String(payload.keyword || "").trim();
    const current = nasSearchInput ? String(nasSearchInput.value || "").trim() : "";
    if (keyword !== current) return;
    nasSearchCtl.loading = false;
    nasSearchCtl.keyword = keyword;
    nasSearchCtl.truncated = !!payload.truncated;
    nasSearchCtl.results = Array.isArray(payload.results)
      ? payload.results
          .map(function (item) {
            return {
              name: item && item.name ? String(item.name) : "",
              filePath: normalizeNasPath((item && item.filePath) || "/"),
              isDir: !!(item && item.isDir),
            };
          })
          .filter(function (item) {
            return item.name;
          })
      : [];
    nasSearchCtl.highlight = nasSearchCtl.results.length ? 0 : -1;
    if (!payload.ok) {
      nasSearchCtl.results = [];
      renderNasSearchDrop(t("搜索超时"));
      showNasSearchDrop();
      return;
    }
    renderNasSearchDrop();
    showNasSearchDrop();
  }

  function highlightNasSearchName(name, query) {
    const src = String(name || "");
    const q = String(query || "");
    if (!q) return escapeHtml(src);
    const i = src.toLowerCase().indexOf(q.toLowerCase());
    if (i < 0) return escapeHtml(src);
    return (
      escapeHtml(src.slice(0, i)) +
      "<mark>" +
      escapeHtml(src.slice(i, i + q.length)) +
      "</mark>" +
      escapeHtml(src.slice(i + q.length))
    );
  }

  function renderNasSearchDrop(errorText) {
    if (!nasSearchDrop) return;
    if (errorText) {
      nasSearchDrop.innerHTML = '<div class="nas-search-empty">' + escapeHtml(errorText) + "</div>";
      return;
    }
    if (nasSearchCtl.loading) {
      nasSearchDrop.innerHTML = '<div class="nas-search-empty">' + t("正在搜索…") + "</div>";
      return;
    }
    const items = nasSearchCtl.results || [];
    if (!items.length) {
      nasSearchDrop.innerHTML = '<div class="nas-search-empty">' + t("没有匹配的文件或文件夹") + "</div>";
      return;
    }
    const q = nasSearchCtl.keyword;
    let html = items
      .map(function (item, idx) {
        const kind = nasKindMeta(classifyNasName(item.name, item.isDir));
        const loc = item.isDir ? joinNasPath(item.filePath, item.name) : item.filePath;
        return (
          '<button type="button" class="nas-search-item' +
          (idx === nasSearchCtl.highlight ? " is-on" : "") +
          '" data-nas-search-idx="' +
          idx +
          '"><span class="nas-icon ' +
          kind.cls +
          '"></span><span class="nas-search-meta"><strong>' +
          highlightNasSearchName(item.name, q) +
          "</strong><em>" +
          escapeHtml(loc || "/") +
          "</em></span></button>"
        );
      })
      .join("");
    if (nasSearchCtl.truncated) {
      html += '<div class="nas-search-more">' + t("仅显示部分结果，请再输入更完整的名称") + "</div>";
    }
    nasSearchDrop.innerHTML = html;
  }

  function showNasSearchDrop() {
    if (nasSearchDrop) nasSearchDrop.hidden = false;
  }

  function hideNasSearchDrop() {
    if (nasSearchDrop) nasSearchDrop.hidden = true;
    nasSearchCtl.highlight = -1;
  }

  function moveNasSearchHighlight(delta) {
    const items = nasSearchCtl.results || [];
    if (!items.length) return;
    showNasSearchDrop();
    let next = nasSearchCtl.highlight + delta;
    if (next < 0) next = items.length - 1;
    if (next >= items.length) next = 0;
    nasSearchCtl.highlight = next;
    renderNasSearchDrop();
    if (!nasSearchDrop) return;
    const el = nasSearchDrop.querySelector('[data-nas-search-idx="' + next + '"]');
    if (el && el.scrollIntoView) el.scrollIntoView({ block: "nearest" });
  }

  function openNasSearchHit(hit) {
    const drive = selectedDrive();
    if (!drive || !hit || !hit.name) return;
    hideNasSearchDrop();
    if (hit.isDir) {
      nasSearchCtl.pendingSelect = null;
      requestNasPath(drive, joinNasPath(hit.filePath, hit.name));
      return;
    }
    const parent = normalizeNasPath(hit.filePath);
    nasSearchCtl.pendingSelect = { path: parent, name: hit.name };
    if (normalizeNasPath(drive.nasPath || "/") === parent && !drive.nasLoading) {
      setNasSelection([hit.name]);
      scrollNasSelectionIntoView();
      nasSearchCtl.pendingSelect = null;
      return;
    }
    requestNasPath(drive, parent);
  }

  function applyPendingNasSearchSelect(session) {
    const pending = nasSearchCtl.pendingSelect;
    if (!pending || !pending.name || !session) return;
    if (normalizeNasPath(session.nasPath || "/") !== normalizeNasPath(pending.path)) return;
    if (session.nasLoading) return;
    nasSearchCtl.pendingSelect = null;
    if (!findNasEntry(session, pending.name)) return;
    setNasSelection([pending.name]);
    scrollNasSelectionIntoView();
  }

  function scrollNasSelectionIntoView() {
    const el = visibleNasItemEl(nasSelCtl.names[0] || "");
    if (el && el.scrollIntoView) el.scrollIntoView({ block: "nearest" });
  }

  function nasZipFailReason(code) {
    const key = String(code || "");
    if (key === "exists") return t("已存在同名压缩文件，无法继续压缩");
    if (key === "missing") return t("文件夹不存在");
    if (key === "invalid") return t("不能压缩该项");
    if (key === "failed") return t("压缩失败，请稍后重试");
    if (key.indexOf("已存在") >= 0 || key.indexOf("不能") >= 0) return key;
    return t("压缩失败，请稍后重试");
  }

  function setNasZipProgress(pct) {
    const n = Math.max(0, Math.min(100, Math.round(Number(pct) || 0)));
    nasZipCtl.progress = n;
    if (nasZipBar) nasZipBar.style.width = n + "%";
    if (nasZipPct) nasZipPct.textContent = n + "%";
  }

  function showNasZipBusyUI(name) {
    if (nasZipTitle) nasZipTitle.textContent = t("正在压缩");
    if (nasZipDesc) nasZipDesc.textContent = t("正在压缩「{name}」，请稍候…", { name: name });
    if (nasZipProgress) nasZipProgress.hidden = false;
    if (nasZipSpinner) nasZipSpinner.hidden = false;
    if (nasZipError) {
      nasZipError.hidden = true;
      nasZipError.textContent = "";
    }
    if (nasZipAsync) nasZipAsync.hidden = false;
    if (nasZipOk) nasZipOk.hidden = true;
    setNasZipProgress(nasZipCtl.progress || 0);
  }

  function startNasZipFromCtx() {
    const drive = selectedDrive();
    const name = nasTaskCtl.ctxName;
    if (!drive || !drive.connected || !drive.rpcSessionId || !nasTaskCtl.ctxDir || !name) return;
    if (nasZipCtl.busy) {
      if (nasZipCtl.name === name && nasZipCtl.path === normalizeNasPath(drive.nasPath || "/")) {
        showNasZipBusyUI(name);
        openModal("nas-zip");
        return;
      }
      openInfoPrompt(t("正在压缩"), t("当前已有压缩任务进行中，请等待完成后再试。"));
      return;
    }
    cancelNasRename();
    nasZipCtl.busy = true;
    nasZipCtl.async = false;
    nasZipCtl.name = name;
    nasZipCtl.path = normalizeNasPath(drive.nasPath || "/");
    nasZipCtl.zipName = name + ".zip";
    nasZipCtl.progress = 0;
    nasZipCtl.selectName = "";
    nasZipCtl.seq = (nasZipCtl.seq || 0) + 1;
    showNasZipBusyUI(name);
    openModal("nas-zip");
    tauriInvoke("nas_zip_entry", {
      sessionId: drive.rpcSessionId,
      name: name,
      path: nasZipCtl.path,
    }).catch(function () {
      finishNasZip(false, "failed");
    });
  }

  function finishNasZip(ok, error) {
    const name = nasZipCtl.name;
    const zipName = nasZipCtl.zipName || name + ".zip";
    const path = nasZipCtl.path;
    const wasAsync = nasZipCtl.async;
    const drive = selectedDrive();
    nasZipCtl.busy = false;
    if (ok) {
      setNasZipProgress(100);
      if (nasZipSpinner) nasZipSpinner.hidden = true;
      if (nasZipTitle) nasZipTitle.textContent = t("压缩完成");
      if (nasZipDesc) nasZipDesc.textContent = t("已生成「{name}」。", { name: zipName });
      if (nasZipError) nasZipError.hidden = true;
      if (drive && normalizeNasPath(drive.nasPath || "/") === path) {
        nasZipCtl.selectName = zipName;
        requestNasPath(drive, drive.nasPath);
      }
      if (wasAsync || !modalNasZip || modalNasZip.hidden) {
        openInfoPrompt(t("压缩完成"), t("已生成「{name}」。", { name: zipName }));
        return;
      }
    } else {
      const reason = nasZipFailReason(error);
      if (nasZipSpinner) nasZipSpinner.hidden = true;
      if (nasZipTitle) nasZipTitle.textContent = t("无法压缩");
      if (nasZipDesc) nasZipDesc.textContent = t("「{name}」没有压缩成功。", { name: name });
      if (nasZipError) {
        nasZipError.hidden = false;
        nasZipError.textContent = reason;
      }
      if (wasAsync || !modalNasZip || modalNasZip.hidden) {
        openInfoPrompt(t("无法压缩"), t("「{name}」{reason}", { name: name, reason: reason }));
        return;
      }
    }
    if (nasZipAsync) nasZipAsync.hidden = true;
    if (nasZipOk) nasZipOk.hidden = false;
  }

  function onNasZip(payload) {
    const sid = Number(payload.sessionId) || 0;
    const drive = state.drives.find(function (item) {
      return item.rpcSessionId === sid;
    });
    if (!drive) return;
    const name = payload.name ? String(payload.name) : "";
    const path = normalizeNasPath(payload.path || "/");
    if (!nasZipCtl.busy || nasZipCtl.name !== name || nasZipCtl.path !== path) return;
    if (payload.zipName) nasZipCtl.zipName = String(payload.zipName);
    const done = !!payload.done;
    if (!done) {
      setNasZipProgress(payload.progress);
      return;
    }
    finishNasZip(!!payload.ok, payload.error);
  }

  function applyPendingNasZipSelect(session) {
    const name = nasZipCtl.selectName;
    if (!name || !session) return;
    if (session.nasLoading) return;
    nasZipCtl.selectName = "";
    if (!findNasEntry(session, name)) return;
    setNasSelection([name]);
    scrollNasSelectionIntoView();
  }

  function selectedDrive() {
    const session = findItem(state.selectedId);
    return isDrive(session) ? session : null;
  }

  function normalizeNasPath(raw) {
    const parts = String(raw || "/")
      .replace(/\\/g, "/")
      .split("/");
    const out = [];
    for (let i = 0; i < parts.length; i += 1) {
      const part = parts[i];
      if (!part || part === ".") continue;
      if (part === "..") {
        out.pop();
        continue;
      }
      if (part.charAt(0) === ".") continue;
      out.push(part);
    }
    return out.length ? "/" + out.join("/") : "/";
  }

  function parentNasPath(raw) {
    const cur = normalizeNasPath(raw);
    if (cur === "/") return "/";
    const parts = cur.split("/").filter(Boolean);
    parts.pop();
    return parts.length ? "/" + parts.join("/") : "/";
  }

  function joinNasPath(base, name) {
    const clean = String(name || "").replace(/[\\/]/g, "");
    if (!clean || clean.charAt(0) === "." || clean === "." || clean === "..") {
      return normalizeNasPath(base);
    }
    const root = normalizeNasPath(base);
    return root === "/" ? "/" + clean : root + "/" + clean;
  }

  function requestNasPath(session, path) {
    if (!session || !session.rpcSessionId) return;
    const next = normalizeNasPath(path);
    if (normalizeNasPath(session.nasPath || "/") !== next) clearNasSelection();
    session.nasPath = next;
    session.nasLoading = true;
    session.nasListError = "";
    session.nasListSeq = (session.nasListSeq || 0) + 1;
    scheduleNasListTimeout(session, session.nasListSeq);
    tauriInvoke("nas_list_path", {
      sessionId: session.rpcSessionId,
      path: session.nasPath,
      setWatch: true,
      force: true,
    }).catch(function () {});
    if (state.selectedId === session.id) renderNasExplorer(session);
  }

  function scheduleNasListTimeout(session, seq) {
    window.setTimeout(function () {
      if (!session || session.nasListSeq !== seq || !session.nasLoading) return;
      session.nasLoading = false;
      session.nasListError = t("文件列表请求超时");
      if (state.selectedId === session.id) renderNasExplorer(session);
    }, 12000);
  }

  function applyNasView() {
    if (nasFiles) nasFiles.setAttribute("data-view", nasViewMode);
    if (nasViewListBtn) nasViewListBtn.classList.toggle("is-active", nasViewMode === "list");
    if (nasViewGridBtn) nasViewGridBtn.classList.toggle("is-active", nasViewMode === "grid");
    restoreNasRenameEditor();
  }

  function startNasWatch(session) {
    if (!isDrive(session) || !session.rpcSessionId) return;
    cancelNasRename();
    hideNasSearchDrop();
    clearNasSelection();
    session.nasWatching = true;
    session.nasPath = "/";
    session.nasFiles = [];
    session.nasLoading = true;
    session.nasListError = "";
    session.nasListSeq = (session.nasListSeq || 0) + 1;
    scheduleNasListTimeout(session, session.nasListSeq);
    tauriInvoke("nas_watch_start", { sessionId: session.rpcSessionId }).catch(function () {});
    tauriInvoke("nas_list_path", {
      sessionId: session.rpcSessionId,
      path: "/",
      setWatch: true,
      force: true,
    }).catch(function () {});
    if (state.selectedId === session.id) renderNasExplorer(session);
  }

  function stopNasWatch(session) {
    if (!session) return;
    session.nasWatching = false;
    const sid = session.rpcSessionId || 0;
    if (!sid) return;
    tauriInvoke("nas_watch_stop", { sessionId: sid }).catch(function () {});
  }

  function onNasInfo(payload) {
    const sid = Number(payload.sessionId) || 0;
    if (!sid) return;
    const drive = state.drives.find(function (item) {
      return item.rpcSessionId === sid;
    });
    if (!drive) return;
    drive.nasInfo = {
      diskSize: Number(payload.diskSize) || 0,
      banlenSize: Number(payload.banlenSize) || 0,
      fileNum: Number(payload.fileNum) || 0,
      updatedAt: Date.now(),
    };
    // Only refresh disk stats; never rebuild the file list (avoids thumb flash).
    if (state.selectedId === drive.id) renderNasStats(drive);
  }

  function nasEntryMetaKey(item) {
    if (!item) return "";
    const size =
      item.size == null || !isFinite(item.size) ? "" : String(item.size);
    const mtime = item.mtime ? String(item.mtime) : "";
    return (
      String(item.name || "") +
      "\t" +
      (item.isDir ? "1" : "0") +
      "\t" +
      size +
      "\t" +
      mtime
    );
  }

  function nasEntryStructKey(item) {
    if (!item) return "";
    return String(item.name || "") + "\t" + (item.isDir ? "1" : "0");
  }

  function nasListFingerprint(list, keyFn) {
    const arr = Array.isArray(list) ? list : [];
    return arr.map(keyFn).join("\n");
  }

  function mergeNasThumbs(prevList, nextList) {
    const prev = {};
    (Array.isArray(prevList) ? prevList : []).forEach(function (item) {
      if (item && item.name) prev[item.name] = item;
    });
    return (Array.isArray(nextList) ? nextList : []).map(function (item) {
      const old = prev[item.name];
      if (!old) return item;
      if (old.thumbPath) item.thumbPath = old.thumbPath;
      if (old.thumbFailed) item.thumbFailed = true;
      if (old.kind) item.kind = old.kind;
      return item;
    });
  }

  function patchNasFileMeta(session) {
    if (!nasFileBody || !session) return;
    const list = Array.isArray(session.nasFiles) ? session.nasFiles : [];
    list.forEach(function (file) {
      if (!file || !file.name) return;
      const isDir = !!file.isDir;
      const size =
        isDir || file.size == null || !isFinite(file.size) ? "—" : formatSize(file.size);
      const mtime = file.mtime ? formatDateTime(file.mtime) : "—";
      const rows = nasFileBody.querySelectorAll(".nas-row[data-nas-name]");
      for (let i = 0; i < rows.length; i++) {
        const row = rows[i];
        if (row.getAttribute("data-nas-name") !== file.name) continue;
        const spans = row.querySelectorAll(":scope > span");
        if (spans.length >= 3) {
          spans[1].textContent = size;
          spans[2].textContent = mtime;
        }
      }
    });
  }

  function onNasPath(payload) {
    const sid = Number(payload.sessionId) || 0;
    if (!sid) return;
    const drive = state.drives.find(function (item) {
      return item.rpcSessionId === sid;
    });
    if (!drive) return;
    const eventPath = payload.path ? normalizeNasPath(payload.path) : "";
    const mappedOk = payload.ok !== false;
    const mapped = mappedOk ? mapNasListEntries(payload.entries) : [];
    let usedByPicker = false;
    if (nasMovePicker.open) {
      const match = eventPath ? eventPath === nasMovePicker.path : !!nasMovePicker.loading;
      if (match) {
        usedByPicker = true;
        nasMovePicker.loading = false;
        nasMovePicker.listError = mappedOk ? "" : t("目录列表请求超时");
        nasMovePicker.folders = mappedOk
          ? mapped
              .filter(function (item) {
                return item.isDir;
              })
              .map(function (item) {
                return { name: item.name };
              })
          : [];
        renderNasMovePicker();
      }
    }
    const drivePath = normalizeNasPath(drive.nasPath || "/");
    if (eventPath && eventPath !== drivePath) return;
    if (!eventPath && usedByPicker && nasMovePicker.path !== drivePath) return;
    const wasLoading = !!drive.nasLoading;
    drive.nasLoading = false;
    if (!mappedOk) {
      drive.nasListError = t("文件列表请求超时");
      if (state.selectedId === drive.id) renderNasExplorer(drive);
      return;
    }
    drive.nasListError = "";
    const prev = Array.isArray(drive.nasFiles) ? drive.nasFiles : [];
    const next = mergeNasThumbs(prev, mapped);
    const sameMeta =
      !wasLoading &&
      nasListFingerprint(prev, nasEntryMetaKey) ===
        nasListFingerprint(next, nasEntryMetaKey);
    if (sameMeta) {
      drive.nasFiles = next;
      return;
    }
    const sameStruct =
      !wasLoading &&
      nasListFingerprint(prev, nasEntryStructKey) ===
        nasListFingerprint(next, nasEntryStructKey);
    drive.nasFiles = next;
    if (state.selectedId !== drive.id) return;
    if (sameStruct) {
      patchNasFileMeta(drive);
      return;
    }
    renderNasExplorer(drive);
  }

  function onNasThumb(payload) {
    const sid = Number(payload.sessionId) || 0;
    if (!sid) return;
    const drive = state.drives.find(function (item) {
      return item.rpcSessionId === sid;
    });
    if (!drive) return;
    const name = String(payload.fileName || "");
    const dir = normalizeNasPath(payload.filePath || "/");
    if (!name) return;
    if (dir !== normalizeNasPath(drive.nasPath || "/")) return;
    const file = findNasEntry(drive, name);
    if (!file || file.isDir) return;
    if (payload.ok && payload.localPath) {
      file.thumbPath = String(payload.localPath);
      file.thumbFailed = false;
    } else {
      file.thumbFailed = true;
      file.thumbPath = "";
    }
    if (state.selectedId === drive.id) {
      applyNasThumbDom(name, file);
    }
  }

  function nasLeadingHtml(file, kind) {
    if (file && file.thumbPath && !file.thumbFailed) {
      const src = convertFileSrc(file.thumbPath);
      if (src) {
        const isVideo = kind.cls === "is-video";
        return (
          '<span class="nas-thumb-wrap' +
          (isVideo ? " is-video" : "") +
          '"><img class="nas-thumb" src="' +
          escapeHtml(src) +
          '" alt="" draggable="false" loading="lazy" />' +
          (isVideo ? '<span class="nas-thumb-play" aria-hidden="true"></span>' : "") +
          "</span>"
        );
      }
    }
    return '<span class="nas-icon ' + kind.cls + '"></span>';
  }

  function applyNasThumbDom(name, file) {
    if (!nasFileBody || !file) return;
    const kind = nasKindMeta(file.kind || classifyNasName(file.name, !!file.isDir));
    const html = nasLeadingHtml(file, kind);
    nasFileBody.querySelectorAll(".nas-row[data-nas-name], .nas-tile[data-nas-name]").forEach(function (el) {
      if (el.getAttribute("data-nas-name") !== name) return;
      const slot = el.querySelector(".nas-leading");
      if (slot) slot.innerHTML = html;
    });
    bindNasThumbErrors();
  }

  function bindNasThumbErrors() {
    if (!nasFileBody) return;
    nasFileBody.querySelectorAll("img.nas-thumb").forEach(function (img) {
      if (img.dataset.thumbBound) return;
      img.dataset.thumbBound = "1";
      img.addEventListener("error", function () {
        const row = img.closest("[data-nas-name]");
        const name = row ? row.getAttribute("data-nas-name") || "" : "";
        const drive = selectedDrive();
        const file = drive && name ? findNasEntry(drive, name) : null;
        if (file) {
          file.thumbFailed = true;
          file.thumbPath = "";
        }
        const kind = nasKindMeta(classifyNasName(name, false));
        nasFileBody
          .querySelectorAll(".nas-row[data-nas-name], .nas-tile[data-nas-name]")
          .forEach(function (el) {
            if (el.getAttribute("data-nas-name") !== name) return;
            const slot = el.querySelector(".nas-leading");
            if (slot) {
              slot.innerHTML = '<span class="nas-icon ' + kind.cls + '"></span>';
            }
          });
      });
    });
  }

  function findNasEntry(session, name) {
    return ((session && session.nasFiles) || []).find(function (item) {
      return item && item.name === name;
    }) || null;
  }

  function previewNasFile(session, name) {
    if (!session || !session.rpcSessionId || !name) return;
    const file = findNasEntry(session, name);
    if (!file || file.isDir) return;
    const kind = classifyNasName(file.name, false);
    if (!prepareNasOpen(kind)) return;
    if (kind === "image") previewNasImage(session, file);
    else if (kind === "video" || kind === "audio") previewNasStream(session, file, kind);
    else if (isNasTextKind(kind)) previewNasText(session, file, kind);
    else if (isNasOfficeKind(kind)) previewNasOffice(session, file, kind);
  }

  function previewNasImage(session, file) {
    const name = file.name;
    if (file.size != null && isFinite(file.size) && file.size >= NAS_PREVIEW_MAX) {
      session.nasPreviewSeq = (session.nasPreviewSeq || 0) + 1;
      session.nasPreviewName = "";
      session.nasPreviewKind = "image";
      showNasPreview(session, name, "", t("图片过大请下载到本地查看"), false);
      return;
    }
    beginNasPreview(session, name, "image");
    const seq = session.nasPreviewSeq;
    showNasPreview(session, name, "", t("正在加载预览…"), true);
    requestNasPreviewFile(session, file, seq, function (result) {
      if (!result || !result.cached || !result.localPath) return;
      openNasPreviewImage(session, name, result.localPath);
    });
    window.setTimeout(function () {
      if (!session || session.nasPreviewSeq !== seq) return;
      if (!nasPreview || nasPreview.hidden) return;
      if (nasPreviewImage && !nasPreviewImage.hidden && nasPreviewImage.getAttribute("src")) return;
      showNasPreview(session, name, "", t("预览超时"), false);
    }, 90000);
  }

  function isNasStreamKind(kind) {
    return kind === "video" || kind === "audio";
  }

  function isNasTextKind(kind) {
    return kind === "text" || kind === "code";
  }

  function isNasOfficeKind(kind) {
    return kind === "doc" || kind === "pdf";
  }

  function previewNasText(session, file, kind) {
    const name = file.name;
    if (file.size != null && isFinite(file.size) && file.size >= NAS_TEXT_MAX) {
      session.nasPreviewSeq = (session.nasPreviewSeq || 0) + 1;
      session.nasPreviewName = "";
      session.nasPreviewKind = kind;
      showNasPreview(session, name, "", t("文件过大无法在线编辑"), false);
      return;
    }
    beginNasPreview(session, name, kind);
    const seq = session.nasPreviewSeq;
    showNasPreview(session, name, "", t("正在加载文件…"), true);
    requestNasPreviewFile(session, file, seq, function (result) {
      if (!result || !result.localPath) {
        showNasPreview(session, name, "", t("无法打开，请稍后重试"), false);
        return;
      }
      if (result.cached) {
        openNasTextFromPath(session, result.localPath);
      }
    });
    window.setTimeout(function () {
      if (!session || session.nasPreviewSeq !== seq) return;
      if (!nasPreview || nasPreview.hidden) return;
      if (nasEditorEl && !nasEditorEl.hidden) return;
      showNasPreview(session, name, "", t("打开超时"), false);
    }, 90000);
  }

  function previewNasOffice(session, file, kind) {
    const name = file.name;
    if (String(name || "").indexOf("~$") === 0) return;
    const officeKind = kind || "doc";
    if (file.size != null && isFinite(file.size) && file.size >= NAS_OFFICE_MAX) {
      session.nasPreviewSeq = (session.nasPreviewSeq || 0) + 1;
      session.nasPreviewName = "";
      session.nasPreviewKind = officeKind;
      showNasPreview(session, name, "", t("文件过大无法在线编辑"), false);
      return;
    }
    if (!prepareNasOpen(officeKind)) return;
    const path = normalizeNasPath(session.nasPath || "/");
    const sid = session.rpcSessionId || 0;
    let doc = findOfficeDoc(sid, path, name);
    if (doc) {
      reopenOfficeDoc(doc);
      return;
    }
    doc = createOfficeDoc({
      sessionId: sid,
      name: name,
      path: path,
      pending: true,
    });
    focusOfficeDoc(doc, true);
    showNasOfficePanelFor(doc, t("正在下载文件…"), true);
    pumpOfficeDownload();
  }

  function prepareNasOpen(kind) {
    if (nasEditorEl && !nasEditorEl.hidden) {
      if (nasEditorDirty()) {
        requestNasEditorExit();
        return false;
      }
      forceCloseNasEditor();
    }
    if (nasOfficeEl && !nasOfficeEl.hidden && !isNasOfficeKind(kind)) {
      hideNasOfficeOverlay();
    }
    return true;
  }

  function nasStreamEl(kind) {
    return kind === "audio" ? nasPreviewAudio : nasPreviewVideo;
  }

  function nasStreamFailText(kind) {
    return kind === "audio" ? t("无法预览该音频") : t("无法预览该视频");
  }

  function previewNasStream(session, file, kind) {
    const name = file.name;
    const max = kind === "audio" ? NAS_AUDIO_MAX : NAS_VIDEO_MAX;
    const tooBig =
      kind === "audio" ? t("音频过大请下载到本地查看") : t("视频过大请下载到本地查看");
    if (file.size != null && isFinite(file.size) && file.size >= max) {
      session.nasPreviewSeq = (session.nasPreviewSeq || 0) + 1;
      session.nasPreviewName = "";
      session.nasPreviewKind = kind;
      showNasPreview(session, name, "", tooBig, false);
      return;
    }
    beginNasPreview(session, name, kind);
    const seq = session.nasPreviewSeq;
    showNasPreview(session, name, "", t("正在加载预览…"), true);
    const remoteDir = session.nasPreviewPath || normalizeNasPath(session.nasPath || "/");
    // mpv primary over HTTP Range proxy; on fail → SendFile local (mpv, then HTML5).
    tauriInvoke("nas_media_stream_url", {
      sessionId: session.rpcSessionId || 0,
      remoteDir: remoteDir,
      fileName: name,
    })
      .then(function (url) {
        if (!session || session.nasPreviewSeq !== seq) return;
        if (url) {
          openNasPreviewWithMpv(session, String(url), function () {
            if (!session || session.nasPreviewSeq !== seq) return;
            previewNasStreamViaSendFile(session, file, seq);
          });
          return;
        }
        previewNasStreamViaSendFile(session, file, seq);
      })
      .catch(function () {
        if (!session || session.nasPreviewSeq !== seq) return;
        previewNasStreamViaSendFile(session, file, seq);
      });
  }

  function clearNasPreviewMediaEls() {
    if (nasPreviewVideo) {
      nasPreviewVideo.pause();
      nasPreviewVideo.removeAttribute("src");
      nasPreviewVideo.load();
      nasPreviewVideo.hidden = true;
    }
    if (nasPreviewAudio) {
      nasPreviewAudio.pause();
      nasPreviewAudio.removeAttribute("src");
      nasPreviewAudio.load();
      nasPreviewAudio.hidden = true;
    }
  }

  function showNasMpvPlaying(session) {
    stopNasStreamPump();
    clearNasPreviewMediaEls();
    nasStreamCtl.playing = true;
    nasStreamCtl.complete = true;
    nasStreamCtl.attached = true;
    showNasPreview(
      session,
      session && session.nasPreviewName,
      "",
      t("已用 mpv 打开播放"),
      false
    );
  }

  /** Try system mpv; call onFail when mpv missing / spawn fails / exits early. */
  function openNasPreviewWithMpv(session, source, onFail) {
    if (!source) {
      if (typeof onFail === "function") onFail();
      return;
    }
    stopNasStreamPump();
    clearNasPreviewMediaEls();
    setNasPreviewLoading(true, t("正在用 mpv 打开…"));
    tauriInvoke("nas_mpv_play", { source: String(source) })
      .then(function () {
        if (!session || !nasPreview || nasPreview.hidden) {
          tauriInvoke("nas_mpv_stop").catch(function () {});
          return;
        }
        showNasMpvPlaying(session);
      })
      .catch(function () {
        if (typeof onFail === "function") onFail();
      });
  }

  function previewNasStreamViaSendFile(session, file, seq) {
    const name = file.name;
    requestNasPreviewFile(session, file, seq, function (result) {
      if (!result || !result.localPath) {
        showNasPreview(session, name, "", t("无法预览，请稍后重试"), false);
        return;
      }
      if (result.cached) {
        openNasPreviewStream(session, result.localPath, true);
        return;
      }
      startNasStreamPump(session, seq, result.localPath);
    });
  }

  function beginNasPreview(session, name, kind) {
    stopNasStreamPump();
    tauriInvoke("nas_mpv_stop").catch(function () {});
    session.nasPreviewSeq = (session.nasPreviewSeq || 0) + 1;
    session.nasPreviewName = name;
    session.nasPreviewKind = kind;
    session.nasPreviewPath = normalizeNasPath(session.nasPath || "/");
  }

  function requestNasPreviewFile(session, file, seq, onResult) {
    const size = file.size == null || !isFinite(file.size) ? null : Number(file.size);
    tauriInvoke("nas_get_file", {
      sessionId: session.rpcSessionId,
      fileName: file.name,
      filePath: session.nasPreviewPath,
      size: size,
    })
      .then(function (result) {
        if (!session || session.nasPreviewSeq !== seq) return;
        if (result && result.busy) {
          showNasPreview(session, file.name, "", t("有文件正在传输，请稍候"), false);
          return;
        }
        onResult(result || null);
      })
      .catch(function () {
        if (!session || session.nasPreviewSeq !== seq) return;
        onResult(null);
      });
  }

  function onNasFile(payload) {
    const sid = Number(payload.sessionId) || 0;
    if (!sid) return;
    const drive = state.drives.find(function (item) {
      return item.rpcSessionId === sid;
    });
    if (!drive) return;
    const name = String(payload.fileName || "");
    const dir = normalizeNasPath(payload.filePath || "/");
    const officeDoc = findOfficeDoc(sid, dir, name);
    if (officeDoc && (officeDoc.pending || !officeDoc.opened)) {
      officeDoc.downloadStarted = false;
      if (!payload.ok || !payload.localPath) {
        officeDoc.pending = false;
        setOfficeDocHint(officeDoc, t("无法打开，请稍后重试"));
        showNasOfficePanelFor(officeDoc, t("无法打开，请稍后重试"), false);
        renderOfficeDock();
        pumpOfficeDownload();
        return;
      }
      openNasOfficeFromPath(officeDoc, payload.localPath);
      pumpOfficeDownload();
      return;
    }
    if (!drive.nasPreviewName) return;
    if (name && name !== drive.nasPreviewName) return;
    if (drive.nasPreviewPath && dir !== drive.nasPreviewPath) return;
    if (isNasStreamKind(drive.nasPreviewKind)) {
      nasStreamCtl.complete = true;
      if (payload.ok && payload.localPath) {
        openNasPreviewStream(drive, payload.localPath, true);
      } else if (!nasStreamCtl.playing) {
        showNasPreview(drive, name || drive.nasPreviewName, "", t("无法预览，请稍后重试"), false);
      }
      return;
    }
    if (!payload.ok || !payload.localPath) {
      showNasPreview(drive, name || drive.nasPreviewName, "", t("无法打开，请稍后重试"), false);
      return;
    }
    if (isNasTextKind(drive.nasPreviewKind)) {
      openNasTextFromPath(drive, payload.localPath);
      return;
    }
    if (isNasOfficeKind(drive.nasPreviewKind)) {
      const fallback = findOfficeDoc(sid, dir, name) || focusedOfficeDoc();
      if (fallback) openNasOfficeFromPath(fallback, payload.localPath);
      return;
    }
    openNasPreviewImage(drive, name || drive.nasPreviewName, payload.localPath);
  }

  function nasPreviewSrc(localPath) {
    const src = convertFileSrc(localPath);
    if (!src) return "";
    return src + (src.indexOf("?") >= 0 ? "&" : "?") + "t=" + Date.now();
  }

  function openNasPreviewImage(session, name, localPath) {
    const src = nasPreviewSrc(localPath);
    if (!src) {
      showNasPreview(session, name, "", t("无法预览，请稍后重试"), false);
      return;
    }
    showNasPreview(session, name, src, "", false, "image");
  }

  function openNasPreviewHtml5(session, localPath, complete) {
    const kind = (session && session.nasPreviewKind) || "video";
    const el = nasStreamEl(kind);
    if (!el) {
      showNasPreview(session, session && session.nasPreviewName, "", t("无法预览，请稍后重试"), false);
      return;
    }
    const src = nasPreviewSrc(localPath);
    if (!src) {
      showNasPreview(session, session && session.nasPreviewName, "", t("无法预览，请稍后重试"), false);
      return;
    }
    nasStreamCtl.path = localPath;
    nasStreamCtl.complete = !!complete;
    const resumeAt = el.currentTime || 0;
    if (!complete && nasStreamCtl.attached) return;
    nasStreamCtl.attached = true;
    el.hidden = true;
    el.src = src;
    el.load();
    function onReady() {
      el.removeEventListener("canplay", onReady);
      nasStreamCtl.playing = true;
      nasStreamCtl.attached = true;
      el.hidden = false;
      if (resumeAt > 0.4) {
        try {
          el.currentTime = resumeAt;
        } catch (_) {}
      }
      el.play().catch(function () {});
      setNasPreviewLoading(false, "");
    }
    el.addEventListener("canplay", onReady, { once: true });
    if (complete) {
      window.setTimeout(function () {
        if (nasStreamCtl.playing) return;
        if (!nasPreview || nasPreview.hidden) return;
        if (!session || !isNasStreamKind(session.nasPreviewKind)) return;
        showNasPreview(session, session.nasPreviewName, "", nasStreamFailText(session.nasPreviewKind), false);
      }, 8000);
    }
  }

  function openNasPreviewStream(session, localPath, complete) {
    // Progressive download: keep HTML5 peek. Finished file: mpv first, then HTML5.
    if (!complete) {
      openNasPreviewHtml5(session, localPath, false);
      return;
    }
    openNasPreviewWithMpv(session, localPath, function () {
      openNasPreviewHtml5(session, localPath, true);
    });
  }

  function startNasStreamPump(session, seq, localPath) {
    stopNasStreamPump();
    nasStreamCtl.seq = seq;
    nasStreamCtl.path = localPath;
    nasStreamCtl.lastSize = 0;
    nasStreamCtl.playing = false;
    nasStreamCtl.complete = false;
    nasStreamCtl.attached = false;
    function tick() {
      if (!session || session.nasPreviewSeq !== seq || !nasPreview || nasPreview.hidden) return;
      if (nasStreamCtl.playing && nasStreamCtl.complete) return;
      tauriInvoke("file_stat", { path: localPath })
        .then(function (stat) {
          if (!session || session.nasPreviewSeq !== seq) return;
          const size = Number(stat && stat.size) || 0;
          const grew = size > nasStreamCtl.lastSize;
          nasStreamCtl.lastSize = size;
          const enough = size >= NAS_VIDEO_MIN_BYTES || (nasStreamCtl.complete && size > 0);
          if (enough && grew && !nasStreamCtl.playing) {
            openNasPreviewStream(session, localPath, nasStreamCtl.complete);
          }
        })
        .catch(function () {});
      nasStreamCtl.timer = window.setTimeout(tick, 800);
    }
    tick();
    nasStreamCtl.hintTimer = window.setTimeout(function () {
      if (!session || session.nasPreviewSeq !== seq) return;
      if (nasStreamCtl.playing) return;
      if (!nasPreview || nasPreview.hidden) return;
      setNasPreviewLoading(true, t("等待下载完成后再打开"));
    }, NAS_VIDEO_HINT_MS);
  }

  function stopNasStreamPump() {
    if (nasStreamCtl.timer) {
      window.clearTimeout(nasStreamCtl.timer);
      nasStreamCtl.timer = 0;
    }
    if (nasStreamCtl.hintTimer) {
      window.clearTimeout(nasStreamCtl.hintTimer);
      nasStreamCtl.hintTimer = 0;
    }
    nasStreamCtl.playing = false;
    nasStreamCtl.complete = false;
    nasStreamCtl.attached = false;
    nasStreamCtl.path = "";
  }

  function setNasPreviewLoading(loading, status) {
    if (nasPreviewSpinner) nasPreviewSpinner.hidden = !loading;
    if (nasPreviewStatus) {
      if (status) {
        nasPreviewStatus.hidden = false;
        nasPreviewStatus.textContent = status;
      } else {
        nasPreviewStatus.hidden = true;
        nasPreviewStatus.textContent = "";
      }
    }
    if (nasPreviewLoading) nasPreviewLoading.hidden = !(loading || status);
  }

  function showNasPreview(session, name, src, status, loading, mediaKind) {
    if (!nasPreview) return;
    closeMediaOverlay();
    const kind = mediaKind || (session && session.nasPreviewKind) || "image";
    if (nasPreviewImage) {
      if (kind === "image" && src) {
        nasPreviewImage.hidden = false;
        nasPreviewImage.alt = name || "";
        nasPreviewImage.src = src;
      } else {
        nasPreviewImage.hidden = true;
        nasPreviewImage.removeAttribute("src");
        nasPreviewImage.alt = "";
      }
    }
    if (nasPreviewVideo) {
      if (kind !== "video") {
        nasPreviewVideo.pause();
        nasPreviewVideo.removeAttribute("src");
        nasPreviewVideo.load();
        nasPreviewVideo.hidden = true;
      } else if (src) {
        nasPreviewVideo.hidden = false;
        nasPreviewVideo.src = src;
      }
    }
    if (nasPreviewAudio) {
      if (kind !== "audio") {
        nasPreviewAudio.pause();
        nasPreviewAudio.removeAttribute("src");
        nasPreviewAudio.load();
        nasPreviewAudio.hidden = true;
      } else if (src) {
        nasPreviewAudio.hidden = false;
        nasPreviewAudio.src = src;
      }
    }
    setNasPreviewLoading(!!loading, status || "");
    nasPreview.hidden = false;
  }

  function closeNasPreview() {
    if (!nasPreview) return;
    nasPreview.hidden = true;
    stopNasStreamPump();
    tauriInvoke("nas_mpv_stop").catch(function () {});
    if (nasPreviewImage) {
      nasPreviewImage.removeAttribute("src");
      nasPreviewImage.alt = "";
      nasPreviewImage.hidden = true;
    }
    clearNasPreviewMediaEls();
    setNasPreviewLoading(false, "");
    const session = selectedDrive();
    if (session) {
      session.nasPreviewSeq = (session.nasPreviewSeq || 0) + 1;
      session.nasPreviewName = "";
      session.nasPreviewKind = "";
      session.nasPreviewPath = "";
    }
  }

  function bindNasEditor() {
    if (nasEditorSave) {
      nasEditorSave.addEventListener("click", function () {
        saveNasEditor(false);
      });
    }
    if (nasEditorExit) {
      nasEditorExit.addEventListener("click", requestNasEditorExit);
    }
    if (nasEditorAskCancel) {
      nasEditorAskCancel.addEventListener("click", hideNasEditorAsk);
    }
    if (nasEditorAskDiscard) {
      nasEditorAskDiscard.addEventListener("click", function () {
        hideNasEditorAsk();
        forceCloseNasEditor();
      });
    }
    if (nasEditorAskSave) {
      nasEditorAskSave.addEventListener("click", function () {
        hideNasEditorAsk();
        saveNasEditor(true);
      });
    }
  }

  function bindNasOffice() {
    if (nasOfficeSync) {
      nasOfficeSync.addEventListener("click", function () {
        const doc = focusedOfficeDoc();
        if (doc) queueOfficeSync(doc, false, true);
      });
    }
    if (nasOfficeExit) {
      nasOfficeExit.addEventListener("click", requestNasOfficeExit);
    }
    if (nasOfficeAskCancel) {
      nasOfficeAskCancel.addEventListener("click", hideNasOfficeAsk);
    }
    if (nasOfficeAskDiscard) {
      nasOfficeAskDiscard.addEventListener("click", function () {
        const doc = findOfficeDocById(nasOfficeAskForId) || focusedOfficeDoc();
        hideNasOfficeAsk();
        if (doc) removeOfficeDoc(doc);
      });
    }
    if (nasOfficeAskSync) {
      nasOfficeAskSync.addEventListener("click", function () {
        const doc = findOfficeDocById(nasOfficeAskForId) || focusedOfficeDoc();
        hideNasOfficeAsk();
        if (doc) queueOfficeSync(doc, true, true);
      });
    }
    if (nasOfficeDockList) {
      nasOfficeDockList.addEventListener("click", function (event) {
        const closeBtn = event.target.closest(".nas-office-chip-close");
        const chip = event.target.closest(".nas-office-chip");
        const id = Number((closeBtn || chip) && (closeBtn || chip).getAttribute("data-id")) || 0;
        const doc = findOfficeDocById(id);
        if (!doc) return;
        if (closeBtn) {
          event.preventDefault();
          event.stopPropagation();
          requestRemoveOfficeDoc(doc);
          return;
        }
        reopenOfficeDoc(doc);
      });
    }
  }

  function findOfficeDocById(id) {
    const nid = Number(id) || 0;
    if (!nid) return null;
    return nasOfficeDocs.find(function (item) {
      return item.id === nid;
    }) || null;
  }

  function findOfficeDoc(sessionId, path, name) {
    const sid = Number(sessionId) || 0;
    const dir = normalizeNasPath(path || "/");
    const fileName = String(name || "");
    if (!sid || !fileName) return null;
    return nasOfficeDocs.find(function (item) {
      return item.sessionId === sid && item.path === dir && item.name === fileName;
    }) || null;
  }

  function focusedOfficeDoc() {
    return findOfficeDocById(nasOfficeFocusId);
  }

  function officeDocDirty(doc) {
    if (!doc || !doc.opened) return false;
    return Number(doc.lastSize) !== Number(doc.origSize) || Number(doc.lastMtime) !== Number(doc.origMtime);
  }

  function officeSessionBusy(sessionId, exceptId) {
    const sid = Number(sessionId) || 0;
    if (!sid) return true;
    if (driveHasRunningTask(findDriveByRpc(sid))) return true;
    return nasOfficeDocs.some(function (item) {
      if (item.id === exceptId) return false;
      if (item.sessionId !== sid) return false;
      return !!(item.saving || (item.pending && item.downloadStarted));
    });
  }

  function createOfficeDoc(init) {
    const doc = {
      id: nasOfficeNextId++,
      sessionId: Number(init && init.sessionId) || 0,
      name: (init && init.name) || "",
      path: normalizeNasPath((init && init.path) || "/"),
      localPath: "",
      origSize: 0,
      origMtime: 0,
      lastSize: 0,
      lastMtime: 0,
      syncSize: 0,
      syncMtime: 0,
      changedAt: 0,
      saving: false,
      queued: false,
      pending: !!(init && init.pending),
      downloadStarted: false,
      closeAfterSave: false,
      opened: false,
      noApp: false,
      saveTimer: 0,
      openTimer: 0,
      hint: "",
    };
    nasOfficeDocs.push(doc);
    ensureOfficeWatch();
    renderOfficeDock();
    return doc;
  }

  function clearOfficeDocTimer(doc, key) {
    if (!doc || !doc[key]) return;
    window.clearTimeout(doc[key]);
    doc[key] = 0;
  }

  function hideNasOfficeAsk() {
    nasOfficeAskForId = 0;
    if (nasOfficeAsk) nasOfficeAsk.hidden = true;
  }

  function showNasOfficeAsk(doc) {
    nasOfficeAskForId = doc && doc.id ? doc.id : 0;
    if (nasOfficeAsk) nasOfficeAsk.hidden = false;
  }

  function setNasOfficeHint(text) {
    if (nasOfficeHint) nasOfficeHint.textContent = text ? t(text) : "";
  }

  function setNasOfficeBusy(busy) {
    if (nasOfficeSync) nasOfficeSync.disabled = !!busy;
  }

  function setNasOfficeLoading(loading, status) {
    if (nasOfficeLoading) nasOfficeLoading.hidden = !loading;
    if (nasOfficeGuide) nasOfficeGuide.hidden = !!loading;
    if (nasOfficeStatus && status) nasOfficeStatus.textContent = status;
    if (!loading && status) setNasOfficeHint(status);
  }

  function setOfficeDocHint(doc, text) {
    if (!doc) return;
    doc.hint = text || "";
    if (focusedOfficeDoc() === doc) setNasOfficeHint(doc.hint);
  }

  function officeDocStatusText(doc) {
    if (!doc) return "";
    if (doc.pending && !doc.localPath) return t("下载中");
    if (doc.saving || doc.queued) return t("同步中");
    if (doc.noApp) return t("未安装办公软件");
    if (officeDocDirty(doc)) return t("有未同步");
    if (doc.opened) return t("已同步");
    if (doc.hint) return doc.hint;
    return t("打开中");
  }

  function renderOfficeDock() {
    const hasDocs = nasOfficeDocs.length > 0;
    document.body.classList.toggle("has-office-dock", hasDocs);
    if (nasOfficeDock) nasOfficeDock.hidden = !hasDocs;
    if (!nasOfficeDockList) return;
    if (!hasDocs) {
      nasOfficeDockList.innerHTML = "";
      return;
    }
    nasOfficeDockList.innerHTML = nasOfficeDocs
      .map(function (doc) {
        const dirty = officeDocDirty(doc);
        const syncing = !!(doc.saving || doc.queued);
        const cls =
          "nas-office-chip" +
          (doc.id === nasOfficeFocusId && nasOfficeEl && !nasOfficeEl.hidden ? " is-active" : "") +
          (syncing ? " is-syncing" : dirty ? " is-dirty" : "");
        return (
          '<div class="' +
          cls +
          '" data-id="' +
          doc.id +
          '"><div class="nas-office-chip-main"><span class="nas-office-chip-name">' +
          escapeHtml(doc.name || t("文稿")) +
          '</span><span class="nas-office-chip-status">' +
          escapeHtml(officeDocStatusText(doc)) +
          '</span></div><button type="button" class="nas-office-chip-close" data-id="' +
          doc.id +
          '" aria-label="' + t("结束编辑") + '">×</button></div>'
        );
      })
      .join("");
  }

  function refreshOfficeOverlay(doc) {
    if (!doc || focusedOfficeDoc() !== doc || !nasOfficeEl || nasOfficeEl.hidden) {
      renderOfficeDock();
      return;
    }
    if (nasOfficeTitle) nasOfficeTitle.textContent = doc.name || t("文稿");
    if (nasOfficePath) {
      const dir = doc.path === "/" ? "" : doc.path;
      nasOfficePath.textContent = dir + "/" + (doc.name || "");
    }
    setNasOfficeBusy(!!doc.saving);
    if (doc.pending && !doc.localPath) {
      setNasOfficeLoading(true, doc.hint || t("正在下载文件…"));
    } else if (doc.saving) {
      setNasOfficeLoading(true, t("正在同步到网盘…"));
    } else {
      setNasOfficeLoading(false, "");
      setNasOfficeHint(doc.hint || (officeDocDirty(doc) ? t("已保存到本地，正在等待自动同步") : t("已同步")));
      if (nasOfficeGuide) {
        nasOfficeGuide.hidden = false;
        nasOfficeGuide.textContent = doc.noApp
          ? t("未检测到 WPS、Office 或 LibreOffice，请先安装办公软件后再打开。")
          : t("已使用系统软件打开。请在办公软件中保存，保存后会自动同步到网盘。");
      }
    }
    renderOfficeDock();
  }

  function hideNasOfficeOverlay() {
    hideNasOfficeAsk();
    if (nasOfficeEl) nasOfficeEl.hidden = true;
    setNasOfficeHint("");
    setNasOfficeBusy(false);
    renderOfficeDock();
  }

  function focusOfficeDoc(doc, showOverlay) {
    if (!doc) return;
    nasOfficeFocusId = doc.id;
    if (showOverlay) showNasOfficePanelFor(doc, doc.hint || "", !!(doc.pending && !doc.localPath));
    else renderOfficeDock();
  }

  function showNasOfficePanelFor(doc, status, loading) {
    if (!nasOfficeEl || !doc) return;
    if (nasPreview) nasPreview.hidden = true;
    stopNasStreamPump();
    nasOfficeFocusId = doc.id;
    if (nasOfficeTitle) nasOfficeTitle.textContent = doc.name || t("文稿");
    if (nasOfficePath) {
      const dir = doc.path === "/" ? "" : doc.path;
      nasOfficePath.textContent = dir + "/" + (doc.name || "");
    }
    hideNasOfficeAsk();
    setNasOfficeBusy(!!doc.saving);
    setNasOfficeLoading(!!loading, status || doc.hint || t("正在加载文件…"));
    if (!loading) setOfficeDocHint(doc, status || doc.hint);
    nasOfficeEl.hidden = false;
    renderOfficeDock();
  }

  function removeOfficeDoc(doc) {
    if (!doc) return;
    clearOfficeDocTimer(doc, "saveTimer");
    clearOfficeDocTimer(doc, "openTimer");
    nasOfficeDocs = nasOfficeDocs.filter(function (item) {
      return item.id !== doc.id;
    });
    if (nasOfficeFocusId === doc.id) {
      nasOfficeFocusId = nasOfficeDocs.length ? nasOfficeDocs[nasOfficeDocs.length - 1].id : 0;
      hideNasOfficeOverlay();
    }
    if (!nasOfficeDocs.length) stopOfficeWatch();
    renderOfficeDock();
  }

  function closeOfficeDocsForSession(sessionId) {
    const sid = Number(sessionId) || 0;
    nasOfficeDocs.filter(function (item) {
      return item.sessionId === sid;
    }).forEach(removeOfficeDoc);
  }

  function closeAllOfficeDocs() {
    nasOfficeDocs.slice().forEach(removeOfficeDoc);
    hideNasOfficeOverlay();
    stopOfficeWatch();
  }

  function forceCloseNasOffice() {
    closeAllOfficeDocs();
  }

  function requestNasOfficeExit() {
    hideNasOfficeOverlay();
  }

  function requestRemoveOfficeDoc(doc) {
    if (!doc) return;
    if (doc.saving) {
      focusOfficeDoc(doc, true);
      setOfficeDocHint(doc, t("正在同步，请稍候再关闭"));
      return;
    }
    if (doc.opened && officeDocDirty(doc)) {
      focusOfficeDoc(doc, true);
      showNasOfficeAsk(doc);
      return;
    }
    removeOfficeDoc(doc);
  }

  function applyOfficeDocStat(doc, stat, asOriginal) {
    if (!doc) return;
    const size = Number(stat && stat.size) || 0;
    const mtime = Number(stat && stat.modifiedMs) || 0;
    if (size !== Number(doc.lastSize) || mtime !== Number(doc.lastMtime)) {
      doc.changedAt = Date.now();
    }
    doc.lastSize = size;
    doc.lastMtime = mtime;
    if (asOriginal) {
      doc.origSize = size;
      doc.origMtime = mtime;
      doc.changedAt = Date.now();
    }
  }

  function ensureOfficeWatch() {
    if (nasOfficeWatchTimer) return;
    function tick() {
      if (!nasOfficeDocs.length) {
        nasOfficeWatchTimer = 0;
        return;
      }
      nasOfficeDocs.forEach(pollOfficeDoc);
      pumpOfficeDownload();
      pumpOfficeSync();
      nasOfficeWatchTimer = window.setTimeout(tick, 1500);
    }
    tick();
  }

  function stopOfficeWatch() {
    if (!nasOfficeWatchTimer) return;
    window.clearTimeout(nasOfficeWatchTimer);
    nasOfficeWatchTimer = 0;
  }

  function pollOfficeDoc(doc) {
    if (!doc || !doc.localPath || doc.noApp) return;
    tauriInvoke("file_stat", { path: doc.localPath })
      .then(function (stat) {
        if (!findOfficeDocById(doc.id)) return;
        applyOfficeDocStat(doc, stat, false);
        if (doc.saving || doc.noApp) return;
        if (officeDocDirty(doc)) {
          const stable = doc.changedAt && Date.now() - doc.changedAt >= NAS_OFFICE_STABLE_MS;
          setOfficeDocHint(doc, stable ? t("已保存到本地，正在自动同步") : t("已保存到本地，等待写入完成"));
          if (stable) queueOfficeSync(doc, false, false);
        } else if (!doc.queued) {
          setOfficeDocHint(doc, t("已同步"));
        }
        refreshOfficeOverlay(doc);
      })
      .catch(function () {});
  }

  function pumpOfficeDownload() {
    nasOfficeDocs.forEach(function (doc) {
      if (!doc.pending || doc.localPath || doc.downloadStarted) return;
      if (officeSessionBusy(doc.sessionId, doc.id)) return;
      startOfficeDownload(doc);
    });
  }

  function startOfficeDownload(doc) {
    if (!doc || doc.downloadStarted || doc.localPath) return;
    const drive = findDriveByRpc(doc.sessionId);
    if (!drive) {
      setOfficeDocHint(doc, t("网盘未连接"));
      refreshOfficeOverlay(doc);
      return;
    }
    doc.downloadStarted = true;
    clearOfficeDocTimer(doc, "openTimer");
    doc.openTimer = window.setTimeout(function () {
      if (!findOfficeDocById(doc.id) || doc.opened || doc.localPath) return;
      doc.downloadStarted = false;
      setOfficeDocHint(doc, t("打开超时"));
      showNasOfficePanelFor(doc, t("打开超时"), false);
      renderOfficeDock();
    }, 90000);
    tauriInvoke("nas_get_file", {
      sessionId: doc.sessionId,
      fileName: doc.name,
      filePath: doc.path,
      size: null,
    })
      .then(function (result) {
        if (!findOfficeDocById(doc.id)) return;
        if (result && result.busy) {
          doc.downloadStarted = false;
          setOfficeDocHint(doc, t("有文件正在传输，请稍候"));
          refreshOfficeOverlay(doc);
          return;
        }
        if (result && result.cached && result.localPath) {
          openNasOfficeFromPath(doc, result.localPath);
        }
      })
      .catch(function () {
        if (!findOfficeDocById(doc.id)) return;
        doc.downloadStarted = false;
        doc.pending = false;
        setOfficeDocHint(doc, t("无法打开，请稍后重试"));
        refreshOfficeOverlay(doc);
      });
  }

  function reopenOfficeDoc(doc) {
    if (!doc) return;
    focusOfficeDoc(doc, true);
    if (doc.opened && doc.localPath) {
      tauriInvoke("office_open_file", { path: doc.localPath }).catch(function () {});
      refreshOfficeOverlay(doc);
      return;
    }
    if (doc.localPath) {
      openNasOfficeFromPath(doc, doc.localPath);
      return;
    }
    showNasOfficePanelFor(doc, doc.hint || t("正在下载文件…"), !!doc.pending);
  }

  function openNasOfficeFromPath(doc, localPath) {
    if (!doc || !localPath) {
      setNasOfficeLoading(false, t("无法打开，请稍后重试"));
      return;
    }
    clearOfficeDocTimer(doc, "openTimer");
    doc.localPath = localPath;
    doc.pending = false;
    doc.downloadStarted = false;
    if (focusedOfficeDoc() === doc) {
      showNasOfficePanelFor(doc, t("正在打开文件…"), true);
    }
    tauriInvoke("file_stat", { path: localPath })
      .then(function (stat) {
        applyOfficeDocStat(doc, stat, true);
        return tauriInvoke("office_open_file", { path: localPath });
      })
      .then(function () {
        if (!findOfficeDocById(doc.id)) return;
        doc.opened = true;
        doc.noApp = false;
        setOfficeDocHint(doc, t("已同步"));
        ensureOfficeWatch();
        refreshOfficeOverlay(doc);
        pumpOfficeDownload();
      })
      .catch(function (err) {
        const msg = String((err && err.message) || err || "");
        doc.opened = false;
        if (msg.indexOf("no-office-app") >= 0) {
          doc.noApp = true;
          setOfficeDocHint(doc, t("请安装办公软件"));
          refreshOfficeOverlay(doc);
          return;
        }
        setOfficeDocHint(doc, t("无法打开，请稍后重试"));
        refreshOfficeOverlay(doc);
      });
  }

  function queueOfficeSync(doc, thenClose, immediate) {
    if (!doc) return;
    hideNasOfficeAsk();
    if (doc.noApp) {
      setOfficeDocHint(doc, t("请安装办公软件"));
      if (thenClose) removeOfficeDoc(doc);
      return;
    }
    if (!doc.opened) {
      setOfficeDocHint(doc, t("文件还在加载"));
      refreshOfficeOverlay(doc);
      return;
    }
    if (!officeDocDirty(doc)) {
      setOfficeDocHint(doc, t("没有修改"));
      if (thenClose) removeOfficeDoc(doc);
      else refreshOfficeOverlay(doc);
      return;
    }
    doc.closeAfterSave = !!thenClose || doc.closeAfterSave;
    doc.queued = true;
    if (immediate) doc.changedAt = Date.now() - NAS_OFFICE_STABLE_MS;
    refreshOfficeOverlay(doc);
    pumpOfficeSync();
  }

  function pumpOfficeSync() {
    const doc = nasOfficeDocs.find(function (item) {
      if (!item.queued || item.saving || !item.opened || item.noApp) return false;
      if (!officeDocDirty(item) && !item.closeAfterSave) {
        item.queued = false;
        return false;
      }
      return !officeSessionBusy(item.sessionId, item.id);
    });
    if (!doc) return;
    startOfficeSync(doc);
  }

  function startOfficeSync(doc) {
    if (!doc || doc.saving) return;
    if (!doc.sessionId || !doc.localPath || !doc.name) {
      doc.queued = false;
      setOfficeDocHint(doc, t("同步失败"));
      refreshOfficeOverlay(doc);
      return;
    }
    doc.saving = true;
    doc.queued = false;
    doc.syncSize = doc.lastSize;
    doc.syncMtime = doc.lastMtime;
    clearOfficeDocTimer(doc, "saveTimer");
    doc.saveTimer = window.setTimeout(function () {
      if (!findOfficeDocById(doc.id) || !doc.saving) return;
      doc.saving = false;
      doc.queued = true;
      setOfficeDocHint(doc, t("同步超时，将重试"));
      refreshOfficeOverlay(doc);
      pumpOfficeSync();
    }, 120000);
    setOfficeDocHint(doc, t("正在同步到网盘…"));
    refreshOfficeOverlay(doc);
    tauriInvoke("office_snapshot_file", { path: doc.localPath })
      .then(function (snapPath) {
        if (!snapPath) throw new Error("snapshot-empty");
        return tauriInvoke("nas_put_file", {
          sessionId: doc.sessionId,
          fileName: doc.name,
          filePath: doc.path,
          localPath: snapPath,
        });
      })
      .catch(function () {
        if (!findOfficeDocById(doc.id)) return;
        clearOfficeDocTimer(doc, "saveTimer");
        doc.saving = false;
        doc.queued = true;
        setOfficeDocHint(doc, t("文件正在写入，稍后自动同步"));
        refreshOfficeOverlay(doc);
        window.setTimeout(pumpOfficeSync, 4000);
      });
  }

  function onNasOfficePut(payload) {
    const sid = Number(payload.sessionId) || 0;
    const name = String(payload.fileName || "");
    const dir = normalizeNasPath(payload.filePath || "/");
    const doc = nasOfficeDocs.find(function (item) {
      return item.saving && item.sessionId === sid && item.name === name && item.path === dir;
    });
    if (!doc) return false;
    clearOfficeDocTimer(doc, "saveTimer");
    doc.saving = false;
    if (!payload.ok) {
      doc.queued = true;
      setOfficeDocHint(doc, t("网盘忙，稍后自动同步"));
      refreshOfficeOverlay(doc);
      window.setTimeout(pumpOfficeSync, 2500);
      return true;
    }
    doc.origSize = doc.syncSize;
    doc.origMtime = doc.syncMtime;
    const drive = findDriveByRpc(doc.sessionId);
    if (drive && normalizeNasPath(drive.nasPath || "/") === dir) {
      requestNasPath(drive, drive.nasPath);
    }
    const finish = function () {
      if (!findOfficeDocById(doc.id)) return;
      if (officeDocDirty(doc)) {
        queueOfficeSync(doc, doc.closeAfterSave, false);
        return;
      }
      setOfficeDocHint(doc, t("已同步"));
      if (doc.closeAfterSave) {
        doc.closeAfterSave = false;
        removeOfficeDoc(doc);
        return;
      }
      refreshOfficeOverlay(doc);
      pumpOfficeSync();
      pumpOfficeDownload();
    };
    if (!doc.localPath) {
      finish();
      return true;
    }
    tauriInvoke("file_stat", { path: doc.localPath })
      .then(function (stat) {
        applyOfficeDocStat(doc, stat, false);
        finish();
      })
      .catch(function () {
        finish();
      });
    return true;
  }

  function flushOfficeDocsThen(done) {
    nasOfficeDocs.forEach(function (doc) {
      if (doc.opened && !doc.noApp && officeDocDirty(doc)) doc.queued = true;
    });
    pumpOfficeSync();
    let n = 0;
    function tick() {
      n += 1;
      const busy = nasOfficeDocs.some(function (doc) {
        return doc.saving;
      });
      const queued = nasOfficeDocs.some(function (doc) {
        return doc.queued && officeDocDirty(doc) && doc.opened;
      });
      if ((!busy && !queued) || n >= 16) {
        if (typeof done === "function") done();
        return;
      }
      if (!busy) pumpOfficeSync();
      window.setTimeout(tick, 500);
    }
    tick();
  }

  function nasEditorDirty() {
    return !!(nasEditorBody && nasEditorBody.value !== nasEditorCtl.original);
  }

  function setNasEditorHint(text) {
    if (!nasEditorHint) return;
    nasEditorHint.textContent = text || "";
  }

  function setNasEditorBusy(busy) {
    if (nasEditorSave) nasEditorSave.disabled = !!busy;
    if (nasEditorExit) nasEditorExit.disabled = !!busy;
    if (nasEditorBody) nasEditorBody.readOnly = !!busy;
  }

  function hideNasEditorAsk() {
    if (nasEditorAsk) nasEditorAsk.hidden = true;
  }

  function showNasEditorAsk() {
    if (nasEditorAsk) nasEditorAsk.hidden = false;
  }

  function clearNasEditorSaveTimer() {
    if (nasEditorCtl.saveTimer) {
      window.clearTimeout(nasEditorCtl.saveTimer);
      nasEditorCtl.saveTimer = 0;
    }
  }

  function resetNasEditorCtl() {
    clearNasEditorSaveTimer();
    nasEditorCtl.sessionId = 0;
    nasEditorCtl.name = "";
    nasEditorCtl.path = "";
    nasEditorCtl.localPath = "";
    nasEditorCtl.original = "";
    nasEditorCtl.saveText = "";
    nasEditorCtl.saving = false;
    nasEditorCtl.closeAfterSave = false;
  }

  function forceCloseNasEditor() {
    hideNasEditorAsk();
    if (nasEditorEl) nasEditorEl.hidden = true;
    if (nasEditorBody) nasEditorBody.value = "";
    setNasEditorHint("");
    setNasEditorBusy(false);
    resetNasEditorCtl();
  }

  function requestNasEditorExit() {
    if (!nasEditorEl || nasEditorEl.hidden) return;
    if (nasEditorCtl.saving) return;
    hideNasEditorAsk();
    if (!nasEditorDirty()) {
      forceCloseNasEditor();
      return;
    }
    showNasEditorAsk();
  }

  function openNasTextFromPath(session, localPath) {
    if (!session || !localPath) {
      showNasPreview(session, session && session.nasPreviewName, "", t("无法打开，请稍后重试"), false);
      return;
    }
    tauriInvoke("nas_read_text", { path: localPath })
      .then(function (text) {
        openNasEditor(session, localPath, text == null ? "" : String(text));
      })
      .catch(function (err) {
        const msg = String((err && err.message) || err || "");
        if (msg.indexOf("too-large") >= 0) {
          showNasPreview(session, session.nasPreviewName, "", t("文件过大无法在线编辑"), false);
          return;
        }
        if (msg.indexOf("not-text") >= 0) {
          showNasPreview(session, session.nasPreviewName, "", t("该文件不是可编辑的文本"), false);
          return;
        }
        showNasPreview(session, session.nasPreviewName, "", t("无法打开，请稍后重试"), false);
      });
  }

  function openNasEditor(session, localPath, text) {
    if (!nasEditorEl || !nasEditorBody || !session) return;
    const name = session.nasPreviewName || "";
    const path = normalizeNasPath(session.nasPreviewPath || session.nasPath || "/");
    closeNasPreview();
    nasEditorCtl.sessionId = session.rpcSessionId || 0;
    nasEditorCtl.name = name;
    nasEditorCtl.path = path;
    nasEditorCtl.localPath = localPath;
    nasEditorCtl.saving = false;
    nasEditorCtl.closeAfterSave = false;
    nasEditorCtl.saveText = "";
    if (nasEditorTitle) nasEditorTitle.textContent = nasEditorCtl.name || t("文本");
    if (nasEditorPath) {
      const dir = nasEditorCtl.path === "/" ? "" : nasEditorCtl.path;
      nasEditorPath.textContent = dir + "/" + (nasEditorCtl.name || "");
    }
    nasEditorBody.value = text;
    nasEditorCtl.original = nasEditorBody.value;
    hideNasEditorAsk();
    setNasEditorHint("");
    setNasEditorBusy(false);
    nasEditorEl.hidden = false;
    nasEditorBody.focus();
  }

  function saveNasEditor(thenClose) {
    if (!nasEditorEl || nasEditorEl.hidden || nasEditorCtl.saving) return;
    hideNasEditorAsk();
    if (!nasEditorDirty()) {
      setNasEditorHint(t("没有修改"));
      if (thenClose) forceCloseNasEditor();
      return;
    }
    if (!nasEditorCtl.sessionId || !nasEditorCtl.localPath || !nasEditorCtl.name) {
      setNasEditorHint(t("保存失败"));
      return;
    }
    if (driveHasRunningTask(findDriveByRpc(nasEditorCtl.sessionId))) {
      setNasEditorHint(t("有传输任务进行中，请稍候再保存"));
      return;
    }
    const text = nasEditorBody ? nasEditorBody.value : "";
    nasEditorCtl.saving = true;
    nasEditorCtl.closeAfterSave = !!thenClose;
    nasEditorCtl.saveText = text;
    setNasEditorBusy(true);
    setNasEditorHint(t("正在保存…"));
    clearNasEditorSaveTimer();
    nasEditorCtl.saveTimer = window.setTimeout(function () {
      if (!nasEditorCtl.saving) return;
      nasEditorCtl.saving = false;
      nasEditorCtl.closeAfterSave = false;
      setNasEditorBusy(false);
      setNasEditorHint(t("保存超时"));
    }, 120000);
    tauriInvoke("nas_write_text", { path: nasEditorCtl.localPath, text: text })
      .then(function () {
        return tauriInvoke("nas_put_file", {
          sessionId: nasEditorCtl.sessionId,
          fileName: nasEditorCtl.name,
          filePath: nasEditorCtl.path,
          localPath: nasEditorCtl.localPath,
        });
      })
      .catch(function () {
        clearNasEditorSaveTimer();
        nasEditorCtl.saving = false;
        nasEditorCtl.closeAfterSave = false;
        setNasEditorBusy(false);
        setNasEditorHint(t("保存失败"));
      });
  }

  function onNasPut(payload) {
    if (onNasOfficePut(payload)) return;
    const sid = Number(payload.sessionId) || 0;
    const name = String(payload.fileName || "");
    const dir = normalizeNasPath(payload.filePath || "/");
    if (!sid || sid !== nasEditorCtl.sessionId) return;
    if (name && nasEditorCtl.name && name !== nasEditorCtl.name) return;
    if (dir !== nasEditorCtl.path) return;
    clearNasEditorSaveTimer();
    nasEditorCtl.saving = false;
    setNasEditorBusy(false);
    if (!payload.ok) {
      nasEditorCtl.closeAfterSave = false;
      setNasEditorHint(t("保存失败"));
      return;
    }
    nasEditorCtl.original = nasEditorCtl.saveText;
    const stillDirty = nasEditorDirty();
    setNasEditorHint(stillDirty ? t("已保存，还有未提交的修改") : t("已保存"));
    const drive = state.drives.find(function (item) {
      return item.rpcSessionId === sid;
    });
    if (drive && normalizeNasPath(drive.nasPath || "/") === dir) {
      requestNasPath(drive, drive.nasPath);
    }
    if (nasEditorCtl.closeAfterSave) {
      nasEditorCtl.closeAfterSave = false;
      if (stillDirty) showNasEditorAsk();
      else forceCloseNasEditor();
    }
  }

  function nasKindMeta(kind) {
    if (kind === "folder") return { label: t("文件夹"), cls: "is-folder" };
    if (kind === "image") return { label: t("图像"), cls: "is-image" };
    if (kind === "video") return { label: t("影片"), cls: "is-video" };
    if (kind === "audio") return { label: t("音频"), cls: "is-audio" };
    if (kind === "pdf") return { label: t("PDF 文稿"), cls: "is-pdf" };
    if (kind === "archive") return { label: t("压缩包"), cls: "is-archive" };
    if (kind === "doc") return { label: t("文稿"), cls: "is-doc" };
    if (kind === "text") return { label: t("文本"), cls: "is-text" };
    if (kind === "code") return { label: t("代码"), cls: "is-code" };
    return { label: t("文稿"), cls: "is-file" };
  }

  function renderNasFiles(session) {
    if (!nasFileBody) return;
    if (session && session.nasLoading) {
      nasFileBody.innerHTML =
        '<div class="nas-empty">' +
        '<div class="nas-empty-icon" aria-hidden="true"></div>' +
        "<h3>" + t("正在加载") + "</h3>" +
        "<p>" + t("正在获取当前目录的文件列表…") + "</p>" +
        "</div>";
      return;
    }
    if (session && session.nasListError) {
      nasFileBody.innerHTML =
        '<div class="nas-empty">' +
        '<div class="nas-empty-icon" aria-hidden="true"></div>' +
        "<h3>" + t("无法加载") + "</h3>" +
        "<p>" +
        escapeHtml(t(session.nasListError)) +
        "</p>" +
        "</div>";
      return;
    }
    const list = session && Array.isArray(session.nasFiles) ? session.nasFiles : [];
    if (!list.length) {
      nasFileBody.innerHTML =
        '<div class="nas-empty">' +
        '<div class="nas-empty-icon" aria-hidden="true"></div>' +
        "<h3>" + t("此文件夹为空") + "</h3>" +
        "<p>" + t("当前目录没有可见的文件或文件夹。") + "</p>" +
        "</div>";
      pruneNasSelection(session);
      applyPendingNasSearchSelect(session);
      return;
    }
    nasFileBody.innerHTML = list
      .map(function (file) {
        const isDir = !!file.isDir;
        const kind = nasKindMeta(file.kind || classifyNasName(file.name, isDir));
        const name = file.name || "";
        const size = isDir || file.size == null || !isFinite(file.size) ? "—" : formatSize(file.size);
        const mtime = file.mtime ? formatDateTime(file.mtime) : "—";
        const attrs =
          ' data-nas-name="' +
          escapeHtml(name) +
          '" data-nas-dir="' +
          (isDir ? "1" : "0") +
          '"';
          const rowClass = isDir
            ? " is-dir"
            : kind.cls === "is-image"
              ? " is-image"
              : kind.cls === "is-video"
                ? " is-video"
                : kind.cls === "is-audio"
                  ? " is-audio"
                  : kind.cls === "is-text"
                    ? " is-text"
                    : kind.cls === "is-code"
                      ? " is-code"
                      : kind.cls === "is-doc"
                        ? " is-doc"
                        : kind.cls === "is-pdf"
                          ? " is-pdf"
                          : "";
        const leading = nasLeadingHtml(file, kind);
        return (
          '<div class="nas-row' +
          rowClass +
          '"' +
          attrs +
          ">" +
          '<div class="nas-row-name"><span class="nas-leading">' +
          leading +
          '</span><span class="nas-name-text" title="' +
          escapeHtml(name) +
          '">' +
          escapeHtml(name) +
          "</span></div>" +
          "<span>" +
          escapeHtml(kind.label) +
          "</span><span>" +
          escapeHtml(size) +
          "</span><span>" +
          escapeHtml(mtime) +
          "</span></div>" +
          '<div class="nas-tile' +
          rowClass +
          '"' +
          attrs +
          '><span class="nas-leading">' +
          leading +
          '</span><span class="nas-tile-name nas-name-text" title="' +
          escapeHtml(name) +
          '">' +
          escapeHtml(name) +
          "</span></div>"
        );
      })
      .join("");
    pruneNasSelection(session);
    applyNasSelection();
    restoreNasRenameEditor();
    applyPendingNasSearchSelect(session);
    applyPendingNasZipSelect(session);
    bindNasThumbErrors();
  }

  function renderNasCrumbs(path) {
    if (!nasPath) return;
    const parts = normalizeNasPath(path).split("/").filter(Boolean);
    let html =
      '<button type="button" class="nas-crumb-item' +
      (parts.length ? "" : " is-current") +
      '" data-nas-path="/" title="/">/</button>';
    let acc = "";
    for (let i = 0; i < parts.length; i += 1) {
      acc += "/" + parts[i];
      const last = i === parts.length - 1;
      html +=
        '<span class="nas-crumb-sep" aria-hidden="true">/</span>' +
        '<button type="button" class="nas-crumb-item' +
        (last ? " is-current" : "") +
        '" data-nas-path="' +
        escapeHtml(acc) +
        '" title="' +
        escapeHtml(acc) +
        '">' +
        escapeHtml(parts[i]) +
        "</button>";
    }
    nasPath.innerHTML = html;
    if (nasPathUp) nasPathUp.disabled = !parts.length;
  }

  function classifyNasName(name, isDir) {
    if (isDir) return "folder";
    const ext = String(name || "")
      .split(".")
      .pop()
      .toLowerCase();
    if (IMAGE_EXT.indexOf(ext) >= 0) return "image";
    if (VIDEO_EXT.indexOf(ext) >= 0) return "video";
    if (AUDIO_EXT.indexOf(ext) >= 0) return "audio";
    if (ext === "pdf") return "pdf";
    if (["zip", "rar", "7z", "tar", "gz", "bz2", "xz"].indexOf(ext) >= 0) return "archive";
    if (OFFICE_EXT.indexOf(ext) >= 0) return "doc";
    if (TEXT_EXT.indexOf(ext) >= 0) return "text";
    if (CODE_EXT.indexOf(ext) >= 0) return "code";
    return "file";
  }

  function renderNasStats(session) {
    if (!session) return;
    const info = session.nasInfo;
    if (!info) {
      if (nasDiskTotal) nasDiskTotal.textContent = "—";
      if (nasDiskFree) nasDiskFree.textContent = "—";
      if (nasDiskUsed) nasDiskUsed.textContent = "—";
      if (nasFileNum) nasFileNum.textContent = "—";
      if (nasMeterBar) nasMeterBar.style.width = "0%";
      if (nasMeterBar && nasMeterBar.parentElement) {
        nasMeterBar.parentElement.classList.remove("is-warn", "is-full");
      }
      if (nasStatsHint) nasStatsHint.textContent = t("正在获取网盘信息…");
      return;
    }
    const total = info.diskSize || 0;
    const free = info.banlenSize || 0;
    const used = total > free ? total - free : 0;
    const pct = total > 0 ? Math.min(100, Math.round((used / total) * 100)) : 0;
    if (nasDiskTotal) nasDiskTotal.textContent = formatSize(total);
    if (nasDiskFree) nasDiskFree.textContent = formatSize(free);
    if (nasDiskUsed) nasDiskUsed.textContent = formatSize(used) + "  (" + pct + "%)";
    if (nasFileNum) nasFileNum.textContent = String(info.fileNum || 0);
    if (nasMeterBar) nasMeterBar.style.width = pct + "%";
    if (nasMeterBar && nasMeterBar.parentElement) {
      nasMeterBar.parentElement.classList.toggle("is-warn", pct >= 80 && pct < 95);
      nasMeterBar.parentElement.classList.toggle("is-full", pct >= 95);
    }
    if (nasStatsHint) {
      nasStatsHint.textContent = t("更新于 {time}", { time: formatClock(info.updatedAt) });
    }
  }

  function renderNasExplorer(session) {
    if (!session) return;
    if (nasTitle) nasTitle.textContent = session.remark || t("网盘连接");
    renderNasCrumbs(session.nasPath || "/");
    applyNasView();
    renderNasStats(session);
    renderNasFiles(session);
    renderNasTaskPanel(session);
    ensureNasTasks(session);
  }

  function bindWorkspaceEvents() {
    document.getElementById("btn-logout").addEventListener("click", logout);
    if (btnManageToken) {
      btnManageToken.addEventListener("click", openPortalConsole);
    }
    if (infoAccountRemark) {
      infoAccountRemark.addEventListener("click", openAccountRemark);
    }
    if (btnAccountQr) {
      btnAccountQr.addEventListener("click", function () {
        if (btnAccountQr.classList.contains("is-disabled")) return;
        openAccountQrModal();
      });
    }
    document.getElementById("btn-new-session").addEventListener("click", function () {
      openModal("new");
    });
    document.getElementById("btn-new-drive").addEventListener("click", function () {
      openModal("new-drive");
    });
    const btnNewP2pssh = document.getElementById("btn-new-p2pssh");
    if (btnNewP2pssh) {
      btnNewP2pssh.addEventListener("click", function () {
        openModal("new-p2pssh");
      });
    }
    bindSidebarSplit();
    bindNasExplorer();
    bindP2psshPanel();
    document.getElementById("btn-create-session").addEventListener("click", createSession);
    document.getElementById("btn-create-drive").addEventListener("click", createDrive);
    const btnCreateP2pssh = document.getElementById("btn-create-p2pssh");
    if (btnCreateP2pssh) btnCreateP2pssh.addEventListener("click", createP2pSsh);
    document.getElementById("btn-save-remark").addEventListener("click", saveRemark);
    confirmOkBtn.addEventListener("click", onConfirmOk);
    connectBtn.addEventListener("click", connectSelected);
    if (btnConnectDriveQr) {
      btnConnectDriveQr.addEventListener("click", function () {
        const session = findItem(state.selectedId);
        if (!session || !isDrive(session)) return;
        openPeerQrModal({
          token: session.peerToken,
          permission: connectPeerPass
            ? connectPeerPass.value.trim()
            : session.peerPass || "",
          title: t("网盘二维码"),
        });
      });
    }
    if (connectPeerPass) {
      connectPeerPass.addEventListener("input", function () {
        const session = findItem(state.selectedId);
        if (session && isDrive(session) && !session.connected) {
          updateConnectDriveQr(session);
        }
      });
    }
    if (btnNasQr) {
      btnNasQr.addEventListener("click", function () {
        const session = findItem(state.selectedId);
        if (!session || !isDrive(session)) return;
        openPeerQrModal({
          token: session.peerToken,
          permission: session.peerPass || "",
          title: t("网盘二维码"),
        });
      });
    }
    document.getElementById("btn-voice").addEventListener("click", startVoiceCall);
    document.getElementById("btn-voice-caret").addEventListener("click", toggleVoiceCallMenu);
    document.getElementById("btn-vcall").addEventListener("click", startVcall);
    document.getElementById("btn-desktop").addEventListener("click", function () {
      const btn = document.getElementById("btn-desktop");
      if (state.desktopPhase && state.desktopPhase !== "idle") {
        tauriInvoke("desktop_hangup").catch(showDesktopError);
        return;
      }
      startDesktopControl();
    });
    document.getElementById("desktop-stop").addEventListener("click", function () {
      tauriInvoke("desktop_hangup").catch(showDesktopError);
    });
    document.getElementById("desktop-cancel").addEventListener("click", function () {
      tauriInvoke("desktop_hangup").catch(showDesktopError);
    });
    document.getElementById("desktop-reject").addEventListener("click", function () {
      tauriInvoke("desktop_reject").catch(showDesktopError);
    });
    document.getElementById("desktop-accept").addEventListener("click", function () {
      tauriInvoke("desktop_accept").catch(showDesktopError);
    });
    document.getElementById("desktop-full").addEventListener("click", function () {
      setDesktopFullscreen(!state.desktopFullscreen);
    });
    bindDesktopPointer();
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && state.desktopFullscreen) {
        event.preventDefault();
        setDesktopFullscreen(false);
      }
    });
    document.getElementById("voice-accept").addEventListener("click", function () {
      tauriInvoke("voice_accept").catch(showVoiceError);
    });
    document.getElementById("voice-reject").addEventListener("click", function () {
      tauriInvoke("voice_reject").catch(showVoiceError);
    });
    document.getElementById("voice-cancel").addEventListener("click", function () {
      tauriInvoke("voice_hangup").catch(showVoiceError);
    });
    document.getElementById("voice-hangup").addEventListener("click", function () {
      tauriInvoke("voice_hangup").catch(showVoiceError);
    });
    document.getElementById("voice-mute").addEventListener("click", function () {
      const next = !state.voiceMuted;
      tauriInvoke("voice_set_mute", { muted: next }).catch(showVoiceError);
    });
    document.getElementById("vcall-accept").addEventListener("click", function () {
      tauriInvoke("vcall_accept").catch(showVcallError);
    });
    document.getElementById("vcall-reject").addEventListener("click", function () {
      tauriInvoke("vcall_reject").catch(showVcallError);
    });
    document.getElementById("vcall-cancel").addEventListener("click", function () {
      tauriInvoke("vcall_hangup").catch(showVcallError);
    });
    document.getElementById("vcall-hangup").addEventListener("click", function () {
      tauriInvoke("vcall_hangup").catch(showVcallError);
    });
    document.getElementById("vcall-mute").addEventListener("click", function () {
      const next = !state.vcallMuted;
      tauriInvoke("vcall_set_mute", { muted: next }).catch(showVcallError);
    });
    document.getElementById("vcall-minimize").addEventListener("click", function (event) {
      event.stopPropagation();
      setVcallMinimized(true);
    });
    document.getElementById("vcall-restore").addEventListener("click", function (event) {
      event.stopPropagation();
      setVcallMinimized(false);
    });
    document.getElementById("vcall-toolbar-info").addEventListener("click", function () {
      if (state.vcallPhase === "active" && state.vcallMinimized) {
        setVcallMinimized(false);
      }
    });
    document.getElementById("vcall-remote").addEventListener("click", function (event) {
      event.stopPropagation();
      setVcallMainView("remote");
    });
    document.getElementById("vcall-local").addEventListener("click", function (event) {
      event.stopPropagation();
      setVcallMainView("local");
    });
    document.getElementById("btn-file").addEventListener("click", pickPendingFile);
    document.getElementById("btn-shot").addEventListener("click", function () {
      startScreenshot(false);
    });
    document.getElementById("btn-shot-caret").addEventListener("click", toggleShotMenu);
    document.getElementById("shot-menu").addEventListener("click", function (event) {
      const item = event.target.closest("[data-shot-hide]");
      if (!item) return;
      startScreenshot(true);
    });
    document.getElementById("pending-file-clear").addEventListener("click", clearPendingFile);
    fileInput.addEventListener("change", onFileChosen);
    composer.addEventListener("submit", function (event) {
      event.preventDefault();
      sendComposer();
    });
    composerInput.addEventListener("keydown", function (event) {
      if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        sendComposer();
      }
    });

    sessionListEl.addEventListener("click", onSessionListClick);
    if (driveListEl) driveListEl.addEventListener("click", onSessionListClick);
    if (p2psshListEl) p2psshListEl.addEventListener("click", onSessionListClick);
    chatLog.addEventListener("click", onChatLogClick);
    chatLog.addEventListener("contextmenu", onChatLogContextMenu);
    chatLog.addEventListener("scroll", function () {
      hideBubbleMenu();
      markSeenIfChatNearBottom();
    });
    if (bubbleMenu) {
      bubbleMenu.addEventListener("click", onBubbleMenuClick);
      bubbleMenu.addEventListener("contextmenu", function (event) {
        event.preventDefault();
      });
    }
    window.addEventListener("resize", function () {
      hideBubbleMenu();
      refreshCopyButtons();
      applySidebarSplit();
      positionOpenSessionMenu();
      layoutDesktopCanvas();
    });
    const sessionPane = document.getElementById("session-pane");
    if (sessionPane) {
      sessionPane.addEventListener(
        "scroll",
        function () {
          if (state.menuSessionId) positionOpenSessionMenu();
        },
        true
      );
    }
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        if (nasSearchDrop && !nasSearchDrop.hidden) {
          event.preventDefault();
          hideNasSearchDrop();
          return;
        }
        if (nasRenameCtl.active) {
          event.preventDefault();
          cancelNasRename();
          return;
        }
        if (nasEditorEl && !nasEditorEl.hidden) {
          event.preventDefault();
          if (nasEditorAsk && !nasEditorAsk.hidden) hideNasEditorAsk();
          else requestNasEditorExit();
          return;
        }
        if (nasOfficeEl && !nasOfficeEl.hidden) {
          event.preventDefault();
          if (nasOfficeAsk && !nasOfficeAsk.hidden) hideNasOfficeAsk();
          else requestNasOfficeExit();
          return;
        }
        hideBubbleMenu();
        hideShotMenu();
        closeMediaOverlay();
        closeNasPreview();
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "f") {
        const drive = selectedDrive();
        if (drive && nasSearchInput) {
          event.preventDefault();
          nasSearchInput.focus();
          nasSearchInput.select();
          return;
        }
      }
      if (isScreenshotHotkey(event)) {
        const session = findSession(state.selectedId);
        if (!session || !session.connected) return;
        event.preventDefault();
        startScreenshot();
      }
    });
    if (mediaOverlay) {
      mediaOverlay.addEventListener("click", function (event) {
        if (event.target.closest("[data-close-media]")) {
          event.preventDefault();
          closeMediaOverlay();
        }
      });
    }
    if (nasPreview) {
      nasPreview.addEventListener("click", function (event) {
        if (event.target.closest("[data-close-nas-preview]")) {
          event.preventDefault();
          closeNasPreview();
        }
      });
    }
    chatLog.addEventListener(
      "error",
      function (event) {
        const img = event.target;
        if (!img || img.tagName !== "IMG" || !img.closest(".file-preview")) return;
        const preview = img.closest(".file-preview");
        if (!preview) return;
        preview.outerHTML =
          '<div class="file-icon is-image">' + KIND_BADGE.image + "</div>";
      },
      true
    );
    document.addEventListener("click", function (event) {
      if (state.menuSessionId) {
        if (!(event.target.closest(".session-dropdown") || event.target.closest(".session-gear"))) {
          hideMenu();
        }
      }
      if (bubbleMenu && !bubbleMenu.hidden && !event.target.closest("#bubble-menu")) {
        hideBubbleMenu();
      }
      if (nasCtx && !nasCtx.hidden && !event.target.closest("#nas-ctx")) {
        hideNasCtx();
      }
      const shotSplit = document.getElementById("shot-split");
      if (shotSplit && !shotSplit.contains(event.target)) {
        hideShotMenu();
      }
    });
    modalRoot.querySelectorAll("[data-close-modal]").forEach(function (el) {
      el.addEventListener("click", closeModal);
    });
    newPeerToken.addEventListener("keydown", function (event) {
      if (event.key === "Enter") createSession();
    });
    newPeerToken.addEventListener("input", function () {
      newSessionError.hidden = true;
    });
    newPeerPass.addEventListener("input", function () {
      newSessionError.hidden = true;
    });
    if (newDriveToken) {
      newDriveToken.addEventListener("keydown", function (event) {
        if (event.key === "Enter") createDrive();
      });
      newDriveToken.addEventListener("input", function () {
        if (newDriveError) newDriveError.hidden = true;
      });
    }
    if (newDrivePass) {
      newDrivePass.addEventListener("input", function () {
        if (newDriveError) newDriveError.hidden = true;
      });
    }
    remarkInput.addEventListener("keydown", function (event) {
      if (event.key === "Enter") saveRemark();
    });
  }

  function onSessionListClick(event) {
    const actionBtn = event.target.closest(".session-dropdown [data-action]");
    if (actionBtn) {
      event.stopPropagation();
      const row = actionBtn.closest(".session-row");
      const id = row && row.getAttribute("data-id");
      handleMenuAction(id, actionBtn.getAttribute("data-action"));
      return;
    }

    const row = event.target.closest(".session-row");
    if (!row) return;
    const id = row.getAttribute("data-id");
    const gear = event.target.closest(".session-gear");
    const qrBtn = event.target.closest(".peer-qr-thumb");

    if (qrBtn) {
      event.stopPropagation();
      const session = findItem(id);
      if (!session || !isDrive(session)) return;
      selectSession(id);
      state.menuSessionId = null;
      renderWorkspace();
      openPeerQrModal({
        token: session.peerToken,
        permission: session.peerPass || "",
        title: t("网盘二维码"),
      });
      return;
    }

    if (gear) {
      event.stopPropagation();
      selectSession(id);
      state.menuSessionId = state.menuSessionId === id ? null : id;
      renderWorkspace();
      return;
    }

    selectSession(id);
    state.menuSessionId = null;
    renderWorkspace();
  }

  function handleMenuAction(id, action) {
    hideMenu();
    if (!id) return;
    const session = findItem(id);
    if (action === "remark") {
      state.remarkKind = "session";
      state.remarkSessionId = id;
      remarkInput.value = session ? session.remark : "";
      const remarkTitle = document.getElementById("remark-title");
      if (remarkTitle) {
        remarkTitle.textContent = isDrive(session)
          ? t("设置网盘备注")
          : isP2pSsh(session)
            ? t("设置 SSH 备注")
            : t("设置会话备注");
      }
      remarkInput.placeholder = isDrive(session)
        ? t("例如：家里 NAS")
        : isP2pSsh(session)
          ? t("例如：家里 Linux")
          : t("例如：小明");
      openModal("remark");
    } else if (action === "close") {
      closeSession(id);
    } else if (action === "clear") {
      if (isDrive(session)) return;
      openConfirm("clear", id);
    } else if (action === "delete") {
      openConfirm(
        isDrive(session) ? "delete-drive" : isP2pSsh(session) ? "delete-p2pssh" : "delete",
        id
      );
    }
  }

  /** Peer / 会话连接二维码：与 App、网盘一致，仅用 token + permission（勿用 password）。 */
  function encodePeerQrPayload(token, permission) {
    return JSON.stringify({
      token: String(token || ""),
      permission: String(permission || ""),
    });
  }

  function clearQrBox(el) {
    if (el) el.innerHTML = "";
  }

  function mountQrBox(el, text, size) {
    if (!el) return false;
    clearQrBox(el);
    const payload = String(text || "");
    if (!payload || typeof QRCode === "undefined") return false;
    try {
      new QRCode(el, {
        text: payload,
        width: size,
        height: size,
        correctLevel: QRCode.CorrectLevel.M,
      });
      return true;
    } catch (err) {
      console.error("QRCode render failed", err);
      return false;
    }
  }

  function openPeerQrModal(opts) {
    opts = opts || {};
    const token = String(opts.token || "").trim();
    const permission = String(opts.permission || "");
    if (!token) return;
    openModal("peer-qr");
    if (peerQrTitle) peerQrTitle.textContent = opts.title || t("连接二维码");
    if (peerQrLead) {
      peerQrLead.textContent = t("用 File2File App 扫码即可填入 Token 与口令");
    }
    if (peerQrToken) peerQrToken.textContent = token;
    mountQrBox(peerQrModalBox, encodePeerQrPayload(token, permission), 220);
  }

  function openAccountQrModal() {
    if (!state.user || !state.user.token) return;
    const pass = String(state.user.passphrase || "").trim();
    if (!pass) return;
    openPeerQrModal({
      token: state.user.token,
      permission: pass,
      title: t("我的二维码"),
    });
  }

  function renderAccountQr() {
    if (!btnAccountQr || !accountQrBox) return;
    const token = state.user && state.user.token;
    const pass = state.user && String(state.user.passphrase || "").trim();
    if (!token || !pass) {
      btnAccountQr.classList.add("is-disabled");
      btnAccountQr.setAttribute("title", t("请先设置认证口令后再生成二维码"));
      btnAccountQr.setAttribute("aria-label", t("请先设置认证口令后再生成二维码"));
      clearQrBox(accountQrBox);
      return;
    }
    btnAccountQr.classList.remove("is-disabled");
    btnAccountQr.setAttribute("title", t("我的二维码"));
    btnAccountQr.setAttribute("aria-label", t("我的二维码"));
    mountQrBox(accountQrBox, encodePeerQrPayload(token, pass), 44);
  }

  function mountDriveListQrs(el) {
    if (!el) return;
    el.querySelectorAll(".peer-qr-thumb").forEach(function (btn) {
      const row = btn.closest(".session-row");
      const id = row && row.getAttribute("data-id");
      const session = findItem(id);
      const box = btn.querySelector(".peer-qr-box");
      if (!session || !box) return;
      mountQrBox(box, encodePeerQrPayload(session.peerToken, session.peerPass || ""), 30);
    });
  }

  function updateConnectDriveQr(session) {
    if (!connectDriveQr || !connectDriveQrBox) return;
    if (!session || !isDrive(session)) {
      connectDriveQr.hidden = true;
      clearQrBox(connectDriveQrBox);
      return;
    }
    connectDriveQr.hidden = false;
    const pass =
      connectPeerPass && state.connectFillId === session.id
        ? connectPeerPass.value.trim()
        : session.peerPass || "";
    mountQrBox(connectDriveQrBox, encodePeerQrPayload(session.peerToken, pass), 120);
  }

  function renderAccount() {
    if (!state.user) return;
    infoToken.textContent = state.user.token;
    infoToken.title = state.user.token;
    infoPassphrase.textContent = state.user.passphrase ? state.user.passphrase : t("未设置");
    infoPassphrase.title = infoPassphrase.textContent;
    renderAccountRemark();
    infoSessionCount.textContent = String(state.sdkSessionCount);
    updatePortalManageButton();
    renderAccountQr();
  }

  function renderWorkspace() {
    renderAccount();
    renderSessionList();
    renderDriveList();
    try {
      renderP2pSshList();
    } catch (err) {
      console.error("renderP2pSshList failed", err);
    }
    try {
      renderChat();
    } catch (err) {
      console.error("renderChat failed", err);
    }
    if (state.menuSessionId) {
      positionOpenSessionMenu();
      window.requestAnimationFrame(positionOpenSessionMenu);
    }
  }

  function renderSessionList() {
    renderPeerList(sessionListEl, state.sessions, {
      empty: t("暂无聊天会话<br />点击「新建会话」连接对端"),
      closeLabel: t("关闭会话"),
      deleteLabel: t("删除会话"),
      showClear: true,
      glyph: "chat",
    });
  }

  function renderDriveList() {
    if (!driveListEl) return;
    renderPeerList(driveListEl, state.drives, {
      empty: t("暂无连接<br />点击「新建连接」连接家里的 NAS"),
      closeLabel: t("关闭连接"),
      deleteLabel: t("删除连接"),
      showClear: false,
      glyph: "drive",
    });
    mountDriveListQrs(driveListEl);
  }

  function renderP2pSshList() {
    if (!p2psshListEl) return;
    renderPeerList(p2psshListEl, state.p2pssh, {
      empty: t("暂无隧道<br />点击「新建隧道」连接远程 SSH"),
      closeLabel: t("关闭隧道"),
      deleteLabel: t("删除隧道"),
      showClear: false,
      glyph: "ssh",
    });
  }

  function renderPeerList(el, items, opts) {
    if (!el) return;
    if (!items.length) {
      el.innerHTML = '<div class="session-list-empty">' + opts.empty + "</div>";
      return;
    }
    el.innerHTML = items
      .map(function (session) {
        const title = session.remark || session.peerToken;
        const sub = session.remark ? session.peerToken : t("未备注");
        const active = session.id === state.selectedId ? " is-active" : "";
        const on = session.connected ? " is-on" : "";
        const online = session.connected ? " is-online" : "";
        const menuOpen = session.id === state.menuSessionId;
        const unread =
          opts.glyph === "chat" && session.id !== state.selectedId
            ? sessionUnreadCount(session)
            : 0;
        const unreadBadge =
          unread > 0
            ? '<span class="session-unread" aria-label="' +
              escapeHtml(t("未读消息")) +
              '">' +
              (unread > 99 ? "99+" : String(unread)) +
              "</span>"
            : "";
        const closeBtn = session.connected
          ? '<button type="button" data-action="close">' + opts.closeLabel + "</button>"
          : "";
        const clearBtn = opts.showClear
          ? '<button type="button" data-action="clear">' + t("清空内容") + "</button>"
          : "";
        const menu = menuOpen
          ? '<div class="session-dropdown">' +
            '<button type="button" data-action="remark">' + t("设置备注") + "</button>" +
            closeBtn +
            clearBtn +
            '<button type="button" class="is-danger" data-action="delete">' +
            opts.deleteLabel +
            "</button>" +
            "</div>"
          : "";
        const glyphClass =
          opts.glyph === "drive" ? "drive-glyph" : opts.glyph === "ssh" ? "ssh-glyph" : "chat-glyph";
        const icon =
          '<span class="peer-item-icon"><span class="' +
          glyphClass +
          '"></span><i class="status-dot' +
          on +
          '"></i></span>';
        const qrBtn =
          opts.glyph === "drive"
            ? '<button type="button" class="peer-qr-thumb" data-action="peer-qr" title="' +
              escapeHtml(t("放大二维码")) +
              '" aria-label="' +
              escapeHtml(t("放大二维码")) +
              '"><span class="peer-qr-box" aria-hidden="true"></span></button>'
            : "";
        return (
          '<div class="session-row' +
          (menuOpen ? " is-menu-open" : "") +
          online +
          '" data-id="' +
          escapeHtml(session.id) +
          '">' +
          '<div class="session-item' +
          active +
          '">' +
          icon +
          '<div class="session-item-body">' +
          '<span class="session-item-title">' +
          '<span class="session-item-title-text">' +
          escapeHtml(title) +
          "</span>" +
          unreadBadge +
          "</span>" +
          '<span class="session-item-sub">' +
          escapeHtml(sub) +
          "</span>" +
          "</div>" +
          qrBtn +
          '<button class="session-gear" type="button" aria-label="' + t("设置") + '">⚙</button>' +
          "</div>" +
          menu +
          "</div>"
        );
      })
      .join("");
  }

  function showPanel(name) {
    if (panelUnselected) panelUnselected.classList.toggle("is-visible", name === "unselected");
    if (panelConnect) panelConnect.classList.toggle("is-visible", name === "connect");
    if (panelDrive) panelDrive.classList.toggle("is-visible", name === "drive");
    if (panelP2pssh) panelP2pssh.classList.toggle("is-visible", name === "p2pssh");
    if (name !== "p2pssh") hideP2psshTabMenu();
    if (chatMain) chatMain.classList.toggle("is-visible", name === "chat");
    if (name !== "p2pssh") {
      try {
        Object.keys(p2psshTermMap).forEach(function (tid) {
          const slot = p2psshTermMap[tid];
          if (slot && slot.term && slot.term.blur) slot.term.blur();
        });
      } catch (_) {}
    }
  }

  function renderChat() {
    const session = findItem(state.selectedId);
    if (!session) {
      showPanel("unselected");
      updateConnectDriveQr(null);
      return;
    }

    if (!session.connected) {
      if (
        !isDrive(session) &&
        !isP2pSsh(session) &&
        (session.chatsLoaded || session.chatsLoading || (session.messages && session.messages.length))
      ) {
        unloadSessionChats(session);
      }
      showPanel("connect");
      if (connectMark) {
        connectMark.classList.toggle("is-drive", isDrive(session));
        connectMark.classList.toggle("is-ssh", isP2pSsh(session));
        connectMark.classList.toggle("is-chat", !isDrive(session) && !isP2pSsh(session));
      }
      if (connectTitle) {
        connectTitle.textContent = isDrive(session)
          ? t("请先连接网盘")
          : isP2pSsh(session)
            ? t("请先连接 P2P SSH")
            : t("请先建立 P2P 连接");
      }
      if (connectDesc) {
        if (isDrive(session)) {
          connectDesc.innerHTML = driveServerHintHtml();
        } else if (isP2pSsh(session)) {
          connectDesc.innerHTML = p2psshServerHintHtml();
        } else {
          connectDesc.textContent = t(
            "当前会话尚未与对端连通，连接成功后即可收发消息和文件。"
          );
        }
      }
      const name = session.remark || session.peerToken;
      connectPeer.textContent =
        (isDrive(session) ? t("网盘 Token：") : isP2pSsh(session) ? t("SSH Token：") : t("对方 Token：")) +
        session.peerToken;
      if (state.connectFillId !== session.id) {
        state.connectFillId = session.id;
        connectPeerPass.type = "password";
        connectPeerPass.value = session.peerPass || "";
        const toggle = document.getElementById("toggle-connect-pass");
        if (toggle) {
          toggle.textContent = t("显示");
          toggle.setAttribute("aria-label", t("显示认证口令"));
        }
      }
      connectPeerPass.disabled = !!session.connecting;
      connectBtn.disabled = !!session.connecting;
      connectBtn.textContent = session.connecting ? t("连接中...") : t("连接");
      if (session.connectError) {
        connectError.hidden = false;
        connectError.textContent = t(session.connectError);
      } else {
        connectError.hidden = true;
      }
      connectPeer.setAttribute("title", name);
      updateConnectDriveQr(session);
      return;
    }

    if (isDrive(session)) {
      showPanel("drive");
      if (!session.nasWatching) startNasWatch(session);
      renderNasExplorer(session);
      return;
    }

    if (isP2pSsh(session)) {
      showPanel("p2pssh");
      renderP2pSshPanel(session);
      return;
    }

    showPanel("chat");
    chatTitle.textContent = session.remark || session.peerToken;
    chatSubtitle.textContent = session.remark ? session.peerToken : t("未备注");
    chatStatusDot.classList.add("is-on");
    chatConnLabel.textContent = t("已连接");
    chatConnLabel.classList.add("is-on");
    composerInput.disabled = false;
    document.getElementById("btn-file").disabled = false;
    document.getElementById("btn-shot").disabled = false;
    document.getElementById("btn-shot-caret").disabled = false;
    document.getElementById("btn-voice").disabled = false;
    const voiceCaret = document.getElementById("btn-voice-caret");
    if (voiceCaret) voiceCaret.disabled = false;
    const btnDesktop = document.getElementById("btn-desktop");
    if (btnDesktop) btnDesktop.disabled = false;
    document.getElementById("btn-send").disabled = false;
    composerInput.placeholder = t("输入消息，Enter 发送，Shift+Enter 换行");
    if (!session.chatsLoaded) {
      chatLog.innerHTML = "";
      loadSessionChats(session).then(function () {
        if (state.selectedId === session.id && session.connected && session.chatsLoaded) {
          renderChat();
        }
      });
      renderPendingFile();
      return;
    }
    chatLog.innerHTML = session.messages.map(renderMessage).join("");
    chatLog.scrollTop = chatLog.scrollHeight;
    renderPendingFile();
    hideBubbleMenu();
    window.requestAnimationFrame(function () {
      refreshCopyButtons();
      refreshFolderButtons();
      observeChatReadReceipts(session);
      markAllUnseenPeerMessages(session);
      flushReadReceiptOutbox(session);
    });
  }

  function renderMessage(msg) {
    const mine = msg.from === "me";
    const rowClass = "msg-row" + (mine ? " is-me" : "");
    const inner = msg.type === "text" ? renderTextInner(msg) : renderFileInner(msg);
    const bubbleClass =
      "msg-bubble" +
      (msg.type === "text" ? " is-text" : " is-file") +
      (mine && msg.status === "failed" ? " has-resend" : "");
    const bubbleAttrs = ' data-msg-id="' + escapeHtml(msg.id) + '"';
    return (
      '<div class="' +
      rowClass +
      '"><div class="msg-body"><div class="' +
      bubbleClass +
      '"' +
      bubbleAttrs +
      ">" +
      inner +
      "</div>" +
      renderMeta(msg, mine) +
      "</div></div>"
    );
  }

  function renderTextInner(msg) {
    return (
      '<button type="button" class="msg-copy" data-copy-msg="' +
      escapeHtml(msg.id) +
      '" aria-label="' + t("复制全文") + '">' + t("复制") + "</button>" +
      '<button type="button" class="msg-resend" data-resend-msg="' +
      escapeHtml(msg.id) +
      '" aria-label="' + t("重新发送") + '">' + t("重发") + "</button>" +
      '<div class="msg-text">' +
      escapeHtml(msg.content) +
      "</div>"
    );
  }

  function visualLineCount(el) {
    const style = window.getComputedStyle(el);
    let lineHeight = parseFloat(style.lineHeight);
    if (!lineHeight || Number.isNaN(lineHeight)) {
      lineHeight = parseFloat(style.fontSize) * 1.55;
    }
    const height = el.getBoundingClientRect().height;
    if (height <= 0 || lineHeight <= 0) return 0;
    return Math.round(height / lineHeight);
  }

  function refreshCopyButtons() {
    if (!chatLog) return;
    chatLog.querySelectorAll(".msg-bubble.is-text").forEach(function (bubble) {
      const textEl = bubble.querySelector(".msg-text");
      bubble.classList.toggle("has-copy", !!(textEl && visualLineCount(textEl) >= COPY_MIN_LINES));
    });
  }

  function onChatLogContextMenu(event) {
    const bubble = event.target.closest(".msg-bubble");
    if (!bubble || !chatLog.contains(bubble)) return;
    event.preventDefault();
    event.stopPropagation();
    const msgId = bubble.getAttribute("data-msg-id");
    if (!msgId) return;
    showBubbleMenu(msgId, event.clientX, event.clientY);
  }

  function showBubbleMenu(msgId, x, y) {
    if (!bubbleMenu) return;
    state.deleteMessageId = msgId;
    bubbleMenu.hidden = false;
    const pad = 8;
    const rect = bubbleMenu.getBoundingClientRect();
    const width = rect.width || 120;
    const height = rect.height || 40;
    let left = x;
    let top = y;
    if (left + width + pad > window.innerWidth) left = Math.max(pad, window.innerWidth - width - pad);
    if (top + height + pad > window.innerHeight) top = Math.max(pad, window.innerHeight - height - pad);
    bubbleMenu.style.left = left + "px";
    bubbleMenu.style.top = top + "px";
  }

  function hideBubbleMenu() {
    if (!bubbleMenu || bubbleMenu.hidden) return;
    bubbleMenu.hidden = true;
  }

  function onBubbleMenuClick(event) {
    const btn = event.target.closest("[data-bubble-action]");
    if (!btn) return;
    event.preventDefault();
    event.stopPropagation();
    const msgId = state.deleteMessageId;
    hideBubbleMenu();
    if (btn.getAttribute("data-bubble-action") === "delete") {
      requestDeleteMessage(msgId);
    }
  }

  function requestDeleteMessage(msgId) {
    const msg = findChatMessage(msgId);
    if (!msg) return;
    if (msg.status === "sending" || msg.status === "receiving") {
      openBusyDeletePrompt(msg);
      return;
    }
    openDeleteMessageConfirm(msg);
  }

  function openInfoPrompt(title, desc) {
    state.confirmKind = "info";
    confirmTitle.textContent = title;
    confirmDesc.textContent = desc;
    setConfirmFailList([]);
    confirmOkBtn.textContent = t("知道了");
    confirmOkBtn.className = "btn-primary";
    if (confirmCancelBtn) confirmCancelBtn.hidden = true;
    openModal("confirm");
  }

  function openBusyDeletePrompt(msg) {
    state.confirmKind = "busy-message";
    state.deleteMessageId = msg.id;
    confirmTitle.textContent = t("无法删除");
    confirmDesc.textContent =
      msg.type === "text"
        ? t("消息正在发送中，请稍后再删除。")
        : msg.from === "me"
          ? t("文件正在发送中，请等待发送完成后再删除这条记录。")
          : t("文件正在接收中，请等待接收完成后再删除这条记录。");
    confirmOkBtn.textContent = t("知道了");
    confirmOkBtn.className = "btn-primary";
    if (confirmCancelBtn) confirmCancelBtn.hidden = true;
    openModal("confirm");
  }

  function openDeleteMessageConfirm(msg) {
    state.confirmKind = "delete-message";
    state.deleteMessageId = msg.id;
    confirmTitle.textContent = t("删除这条消息");
    if (msg.type === "text") {
      confirmDesc.textContent = t("确定删除这条消息吗？删除后无法从会话中恢复。");
    } else if (msg.from === "me") {
      confirmDesc.textContent =
        t("确定删除这条发送记录吗？只会从会话中移除这条气泡，不会删除你电脑上的原始文件。");
    } else {
      confirmDesc.textContent =
        t("确定删除这条接收记录吗？会话中的气泡和本地缓存文件都会被删除，删除后无法恢复。");
    }
    confirmOkBtn.textContent = t("删除");
    confirmOkBtn.className = "btn-danger";
    if (confirmCancelBtn) confirmCancelBtn.hidden = false;
    openModal("confirm");
  }

  function onChatLogClick(event) {
    const folderBtn = event.target.closest(".msg-folder");
    if (folderBtn) {
      event.preventDefault();
      event.stopPropagation();
      revealMessageFile(folderBtn.getAttribute("data-folder-msg"));
      return;
    }
    const resendBtn = event.target.closest(".msg-resend");
    if (resendBtn) {
      event.preventDefault();
      resendMessage(resendBtn.getAttribute("data-resend-msg"));
      return;
    }
    const copyBtn = event.target.closest(".msg-copy");
    if (copyBtn) {
      event.preventDefault();
      copyMessageText(copyBtn.getAttribute("data-copy-msg"), copyBtn);
      return;
    }
    const preview = event.target.closest("[data-open-media]");
    if (preview) {
      event.preventDefault();
      openMediaOverlay(preview.getAttribute("data-open-media"));
    }
    // Clicking a peer bubble (text / file / image) re-sends type-25.
    const bubble = event.target.closest(".msg-bubble");
    if (bubble && chatLog.contains(bubble)) {
      const row = bubble.closest(".msg-row");
      if (row && !row.classList.contains("is-me")) {
        const session = findSession(state.selectedId);
        const msgId = bubble.getAttribute("data-msg-id");
        if (session && msgId) confirmPeerMessagesRead(session, [msgId]);
      }
    }
  }

  function resendMessage(msgId) {
    const session = findSession(state.selectedId);
    if (!session || !session.connected) return;
    const msg = session.messages.find(function (item) {
      return item.id === msgId && item.from === "me";
    });
    if (!msg || msg.status !== "failed") return;
    msg.status = "sending";
    msg.transferred = 0;
    msg.elapsedMs = 0;
    msg.speedBps = 0;
    persistChatUpdate(session, msg);
    renderChat();
    if (msg.type === "text") {
      sendTextMessage(session, msg);
      return;
    }
    sendFileMessage(session, msg);
  }

  function sendTextMessage(session, msg) {
    const localId = session.id;
    const rpcId = session.rpcSessionId || 0;
    return tauriInvoke("webrpc_send_data", {
      sessionId: rpcId,
      text: msg.content || "",
      msgId: msg.id || "",
    })
      .then(function (ok) {
        if (!ok) {
          msg.status = "failed";
        }
        // Strict delivery: keep `sending` until type-20 delivery_ack →「未读」.
        persistChatUpdate(session, msg);
        if (state.selectedId === localId && session.chatsLoaded) renderChat();
      })
      .catch(function () {
        msg.status = "failed";
        persistChatUpdate(session, msg);
        if (state.selectedId === localId && session.chatsLoaded) renderChat();
      });
  }

  function copyMessageText(msgId, btn) {
    const session = findSession(state.selectedId);
    if (!session) return;
    const msg = session.messages.find(function (item) {
      return item.id === msgId && item.type === "text";
    });
    if (!msg) return;
    copyText(msg.content || "").then(function () {
      btn.textContent = t("已复制");
      btn.classList.add("is-done");
      window.setTimeout(function () {
        if (!btn.isConnected) return;
        btn.textContent = t("复制");
        btn.classList.remove("is-done");
      }, 1200);
    }).catch(function () {});
  }

  function copyText(text) {
    const value = text == null ? "" : String(text);
    if (isTauri()) {
      return tauriInvoke("clipboard_write_text", { text: value }).catch(function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          return navigator.clipboard.writeText(value).catch(function () {
            return copyTextFallback(value);
          });
        }
        return copyTextFallback(value);
      });
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(value).catch(function () {
        return copyTextFallback(value);
      });
    }
    return copyTextFallback(value);
  }

  function readClipboardText() {
    if (isTauri()) {
      return tauriInvoke("clipboard_read_text").catch(function () {
        if (navigator.clipboard && navigator.clipboard.readText) {
          return navigator.clipboard.readText();
        }
        return Promise.reject(new Error("clipboard-unavailable"));
      });
    }
    if (navigator.clipboard && navigator.clipboard.readText) {
      return navigator.clipboard.readText();
    }
    return Promise.reject(new Error("clipboard-unavailable"));
  }

  function isAppleDesktop() {
    const platform = String(navigator.platform || "");
    const ua = String(navigator.userAgent || "");
    return /Mac|iPhone|iPad|iPod/i.test(platform) || /Mac OS X/i.test(ua);
  }

  function copyTextFallback(text) {
    return new Promise(function (resolve, reject) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      try {
        if (document.execCommand("copy")) resolve();
        else reject(new Error("copy-failed"));
      } catch (err) {
        reject(err);
      }
      document.body.removeChild(ta);
    });
  }

  function renderFileInner(msg) {
    const badge = KIND_BADGE[msg.type] || "FILE";
    const previewSrc = imagePreviewSrc(msg);
    const openable = canOpenLocalFile(msg);
    const folderBtn =
      '<button type="button" class="msg-folder" data-folder-msg="' +
      escapeHtml(msg.id) +
      '" aria-label="' + t("打开所在目录") + '">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M10 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z"></path></svg>' +
      "</button>";
    let visual;
    if (msg.type === "image" && previewSrc) {
      visual =
        '<button type="button" class="file-preview" data-open-media="' +
        escapeHtml(msg.id) +
        '"' +
        (openable ? "" : " disabled") +
        ' aria-label="' + t("查看图片") + '">' +
        '<img alt="" src="' +
        escapeHtml(previewSrc) +
        '" />' +
        "</button>";
    } else if (msg.type === "video") {
      visual =
        '<div class="file-icon is-video"' +
        (openable ? ' data-open-media="' + escapeHtml(msg.id) + '"' : "") +
        '><span class="video-glyph"></span></div>';
    } else {
      visual =
        '<div class="file-icon is-' +
        escapeHtml(msg.type) +
        '">' +
        badge +
        "</div>";
    }
    const transferring = msg.status === "sending" || msg.status === "receiving";
    const bytesDone = msg.size > 0 && msg.transferred >= msg.size;
    const showBar = transferring && !bytesDone;
    const percent = msg.size ? Math.min(100, Math.round((msg.transferred / msg.size) * 100)) : 0;
    // Option A: card only shows byte progress; 发送中/未读/已读 live in msg-meta.
    const xfer =
      '<div class="file-xfer">' +
      formatSize(msg.transferred) +
      " / " +
      formatSize(msg.size) +
      "<br />" + t("耗时") + " " +
      formatDuration(msg.elapsedMs) +
      t(" · 平均 {speed}", { speed: formatSpeed(msg.speedBps) }) +
      "</div>";
    const bar = showBar
      ? '<div class="xfer-bar"><span style="width:' + percent + '%"></span></div>'
      : "";
    const cardClass =
      "file-card" +
      (msg.type === "image" && previewSrc ? " is-image" : "") +
      (openable ? " is-openable" : "");
    return (
      folderBtn +
      '<button type="button" class="msg-resend" data-resend-msg="' +
      escapeHtml(msg.id) +
      '" aria-label="' + escapeHtml(t("重新发送")) + '">' + t("重发") + "</button>" +
      '<div class="' +
      cardClass +
      '">' +
      visual +
      '<div class="file-info">' +
      '<div class="file-title" title="' +
      escapeHtml(msg.title) +
      '">' +
      escapeHtml(truncateBytes(msg.title, TITLE_MAX_BYTES)) +
      "</div>" +
      '<div class="file-size">' +
      formatSize(msg.size) +
      "</div>" +
      xfer +
      bar +
      "</div></div>"
    );
  }

  function renderMeta(msg, mine) {
    const time = '<span>' + formatClock(msg.time) + "</span>";
    if (!mine && msg.type === "text") {
      return '<div class="msg-meta">' + time + "</div>";
    }
    const status = statusLabel(msg);
    return '<div class="msg-meta">' + time + status + "</div>";
  }

  function statusLabel(msg) {
    function span(cls, key) {
      return '<span class="msg-status ' + cls + '">' + t(key) + "</span>";
    }
    const session = findItem(state.selectedId);
    const peerCapsRead = !!(session && session.peerCapsRead);
    if (msg.type !== "text") {
      if (msg.from === "me") {
        if (msg.status === "read") return span("is-sent", "已读");
        if (msg.status === "sent") return span("is-busy", "未读");
        if (msg.status === "failed") return span("is-failed", "发送失败");
        if (msg.status === "sending") return span("is-busy", "发送中");
      } else {
        if (msg.status === "received") return span("is-sent", "接收成功");
        if (msg.status === "receiving") return span("is-busy", "接收中");
        if (msg.status === "failed") return span("is-failed", "接收失败");
      }
      return "";
    }
    if (msg.from === "me") {
      // Once status is read, always show 已读 (persisted); peerCapsRead only
      // gates whether we expect receipts for `sent` messages.
      if (msg.status === "read") return span("is-sent", "已读");
      if (msg.status === "sent") return span("is-busy", "未读");
      if (msg.status === "failed") return span("is-failed", "发送失败");
      if (msg.status === "sending") return span("is-busy", "发送中");
      return span("is-busy", peerCapsRead ? "未读" : "未读");
    }
    if (msg.status === "received") return "";
    if (msg.status === "failed") return span("is-failed", "接收失败");
    if (msg.status === "receiving") return span("is-busy", "接收中");
    return "";
  }

  function hideMenu() {
    if (!state.menuSessionId) return;
    state.menuSessionId = null;
    renderSessionList();
    renderDriveList();
    renderP2pSshList();
  }

  function clearConnectTimer() {
    if (state.connectTimer) {
      window.clearTimeout(state.connectTimer);
      state.connectTimer = null;
    }
  }

  function connectSelected() {
    const session = findItem(state.selectedId);
    if (!session || session.connected || session.connecting) return;
    session.peerPass = connectPeerPass.value.trim();
    session.connectError = "";
    session.connecting = true;
    renderWorkspace();

    const localId = session.id;
    if (isP2pSsh(session)) {
      const failText = t(
        "连接失败。请确认 p2pssh-server Token 是否在线，以及当前网络是否可达。"
      );
      tauriInvoke("p2pssh_connect", {
        ownerToken: ownerToken(),
        id: session.id,
        peerPass: session.peerPass || "",
      })
        .then(function (info) {
          const current = findItem(localId);
          if (!current || !current.connecting) {
            if (info && info.id) {
              tauriInvoke("p2pssh_disconnect", { id: info.id }).catch(function () {});
            }
            return;
          }
          if (!info || !info.localPort) {
            current.connecting = false;
            current.connected = false;
            current.rpcSessionId = 0;
            current.connectError = failText;
            renderWorkspace();
            return;
          }
          current.connecting = false;
          current.connected = true;
          current.rpcSessionId = Number(info.webrpcSessionId) || 0;
          current.localPort = Number(info.localPort) || 0;
          current.sshCommand = info.sshCommand || ("ssh -p " + current.localPort + " user@127.0.0.1");
          current.connectError = "";
          persistItemUpdate(current);
          renderWorkspace();
        })
        .catch(function (err) {
          const current = findItem(localId);
          if (!current) return;
          current.connecting = false;
          current.connected = false;
          current.rpcSessionId = 0;
          current.localPort = 0;
          current.sshCommand = "";
          current.connectError =
            invokeErrorText(err).indexOf("handshake-send-failed") >= 0
              ? t("会话通信异常，通知消息未能送达，连接已关闭。请检查网络后重试。")
              : failText;
          renderWorkspace();
        });
      return;
    }

    const failText = isDrive(session)
      ? t("连接失败。请确认网盘 Token 是否在线，以及当前网络是否可达。")
      : t("连接失败。请确认对方 Token 是否在线，以及当前网络是否可达。");
    tauriInvoke("webrpc_open_session", {
      peerToken: session.peerToken,
      passphrase: session.peerPass || "",
    })
      .then(function (sessionId) {
        const sid = Number(sessionId) || 0;
        const current = findItem(localId);
        if (!current || !current.connecting) {
          if (sid) {
            tauriInvoke("webrpc_close_session", { sessionId: sid }).catch(function () {});
          }
          return;
        }
        if (sid <= 0) {
          current.connecting = false;
          current.connected = false;
          current.rpcSessionId = 0;
          current.connectError = failText;
          renderWorkspace();
          return;
        }
        current.connecting = false;
        current.connected = true;
        current.rpcSessionId = sid;
        current.connectError = "";
        current.peerCapsAck = false;
        current.peerCapsRead = false;
        current.peerChatProto = 0;
        // Rust already sent hello with caps; don't reply again on peer hello.
        if (sid) helloRepliedRpc[sid] = true;
        persistItemUpdate(current);
        if (isDrive(current)) {
          startNasWatch(current);
          bindNasTaskSession(current);
        } else if (!isP2pSsh(current)) {
          ensureChatHeartbeat();
          flushChatOutbox(current);
          flushReadReceiptOutbox(current);
        }
        renderWorkspace();
      })
      .catch(function (err) {
        const current = findItem(localId);
        if (!current) return;
        current.connecting = false;
        current.connected = false;
        current.rpcSessionId = 0;
        current.connectError =
          invokeErrorText(err).indexOf("handshake-send-failed") >= 0
            ? t("会话通信异常，通知消息未能送达，连接已关闭。请检查网络后重试。")
            : failText;
        renderWorkspace();
      });
  }

  function releaseRpcSession(session) {
    if (isDrive(session)) session.nasWatching = false;
    if (isP2pSsh(session)) {
      disposeP2psshTermsForEntry(session);
      session.connected = false;
      session.localPort = 0;
      session.sshCommand = "";
      const id = session.id;
      session.rpcSessionId = 0;
      return tauriInvoke("p2pssh_disconnect", { id: id }).catch(function () {});
    }
    const sid = session && session.rpcSessionId ? session.rpcSessionId : 0;
    clearChatSessionProtocol(session, sid);
    if (session) session.rpcSessionId = 0;
    if (!sid) return Promise.resolve();
    return tauriInvoke("webrpc_close_session", { sessionId: sid }).catch(function () {});
  }

  function openModal(name) {
    if (nasZipCtl.busy && !nasZipCtl.async && name !== "nas-zip") return;
    modalRoot.hidden = false;
    modalNew.hidden = name !== "new";
    if (modalNewDrive) modalNewDrive.hidden = name !== "new-drive";
    if (modalNewP2pssh) modalNewP2pssh.hidden = name !== "new-p2pssh";
    modalRemark.hidden = name !== "remark";
    modalConfirm.hidden = name !== "confirm";
    if (modalPeerQr) modalPeerQr.hidden = name !== "peer-qr";
    if (modalNasCreate) modalNasCreate.hidden = name !== "nas-create";
    if (modalNasMove) modalNasMove.hidden = name !== "nas-move";
    if (modalNasZip) modalNasZip.hidden = name !== "nas-zip";
    if (name !== "nas-move") resetNasMovePicker();
    if (name !== "peer-qr") clearQrBox(peerQrModalBox);
    newSessionError.hidden = true;
    if (newDriveError) newDriveError.hidden = true;
    if (newP2psshError) newP2psshError.hidden = true;
    if (name === "new") {
      newPeerToken.value = "";
      newPeerPass.value = "";
      window.setTimeout(function () {
        newPeerToken.focus();
      }, 0);
    }
    if (name === "new-drive" && newDriveToken) {
      newDriveToken.value = "";
      if (newDrivePass) newDrivePass.value = "";
      window.setTimeout(function () {
        newDriveToken.focus();
      }, 0);
    }
    if (name === "new-p2pssh" && newP2psshToken) {
      newP2psshToken.value = "";
      if (newP2psshPass) newP2psshPass.value = "";
      if (newP2psshRemark) newP2psshRemark.value = "";
      window.setTimeout(function () {
        newP2psshToken.focus();
      }, 0);
    }
    if (name === "remark") {
      window.setTimeout(function () {
        remarkInput.focus();
        remarkInput.select();
      }, 0);
    }
  }

  function openConfirm(kind, sessionId) {
    state.confirmKind = kind;
    setConfirmFailList([]);
    confirmOkBtn.className = "btn-danger";
    if (confirmCancelBtn) confirmCancelBtn.hidden = false;
    if (kind === "clear") {
      state.clearSessionId = sessionId;
      confirmTitle.textContent = t("清空内容");
      confirmDesc.textContent =
        t("将清空本会话在本地的聊天记录（含文本和文件预览）。不会断开连接，也不会删除会话、备注或 Token。");
      confirmOkBtn.textContent = t("清空");
    } else if (kind === "clear-nas-tasks") {
      confirmTitle.textContent = t("清除任务记录");
      confirmDesc.textContent =
        t("将清除已完成、失败和已中断的任务记录。进行中和排队中的任务不会被清除。");
      confirmOkBtn.textContent = t("清除");
    } else if (kind === "delete-drive") {
      state.deleteSessionId = sessionId;
      confirmTitle.textContent = t("删除连接");
      confirmDesc.textContent = t("删除后将从「网盘连接」列表和本地缓存中移除。不会影响聊天会话。");
      confirmOkBtn.textContent = t("删除");
    } else if (kind === "delete-p2pssh") {
      state.deleteSessionId = sessionId;
      confirmTitle.textContent = t("删除隧道");
      confirmDesc.textContent = t("删除后将从「P2P SSH」列表和本地缓存中移除。");
      confirmOkBtn.textContent = t("删除");
    } else {
      state.deleteSessionId = sessionId;
      confirmTitle.textContent = t("删除会话");
      confirmDesc.textContent = t("删除后将从列表和本地缓存中移除。");
      confirmOkBtn.textContent = t("删除");
    }
    openModal("confirm");
  }

  function closeModal() {
    if (nasZipCtl.busy && !nasZipCtl.async) return;
    modalRoot.hidden = true;
    modalNew.hidden = true;
    if (modalNewDrive) modalNewDrive.hidden = true;
    if (modalNewP2pssh) modalNewP2pssh.hidden = true;
    modalRemark.hidden = true;
    modalConfirm.hidden = true;
    if (modalPeerQr) modalPeerQr.hidden = true;
    clearQrBox(peerQrModalBox);
    if (modalNasCreate) modalNasCreate.hidden = true;
    if (modalNasMove) modalNasMove.hidden = true;
    if (modalNasZip) modalNasZip.hidden = true;
    resetNasMovePicker();
  }

  function onConfirmOk() {
    if (state.confirmKind === "renew-token") {
      state.confirmKind = "";
      closeModal();
      openPortalOrders();
      return;
    }
    if (state.confirmKind === "busy-message" || state.confirmKind === "info") {
      state.confirmKind = "";
      state.deleteMessageId = null;
      closeModal();
      return;
    }
    if (state.confirmKind === "delete-message") {
      confirmDeleteMessage();
      return;
    }
    if (state.confirmKind === "clear") {
      confirmClear();
      return;
    }
    if (state.confirmKind === "clear-nas-tasks") {
      state.confirmKind = "";
      closeModal();
      clearNasTasks();
      return;
    }
    if (state.confirmKind === "delete-nas") {
      confirmNasDelete();
      return;
    }
    confirmDelete();
  }

  function confirmDeleteMessage() {
    const session = findSession(state.selectedId);
    const msgId = state.deleteMessageId;
    const msg = findChatMessage(msgId);
    state.confirmKind = "";
    closeModal();
    if (!session || !msg) {
      state.deleteMessageId = null;
      return;
    }
    if (msg.status === "sending" || msg.status === "receiving") {
      openBusyDeletePrompt(msg);
      return;
    }
    persistChatDeleteMessage(session, msg.id)
      .then(function () {
        if (mediaOverlay && !mediaOverlay.hidden) closeMediaOverlay();
        stopTick(msg.id);
        if (msg.previewUrl && msg.previewUrl.indexOf("blob:") === 0) {
          URL.revokeObjectURL(msg.previewUrl);
        }
        delete state.inflightFiles[msg.id];
        session.messages = (session.messages || []).filter(function (item) {
          return item.id !== msg.id;
        });
        state.deleteMessageId = null;
        if (state.selectedId === session.id && session.chatsLoaded) renderChat();
      })
      .catch(function (err) {
        const text = invokeErrorText(err);
        state.deleteMessageId = null;
        if (text.indexOf("transfer-in-progress") >= 0) {
          openBusyDeletePrompt(msg);
          return;
        }
        if (state.selectedId === session.id && session.chatsLoaded) renderChat();
      });
  }

  function confirmClear() {
    const id = state.clearSessionId || state.selectedId;
    const session = findSession(id);
    state.clearSessionId = null;
    state.confirmKind = "";
    closeModal();
    if (!session) return;
    session.messages.forEach(function (msg) {
      stopTick(msg.id);
      if (msg.previewUrl && msg.previewUrl.indexOf("blob:") === 0) {
        URL.revokeObjectURL(msg.previewUrl);
      }
    });
    session.messages = [];
    persistChatClear(session);
    renderWorkspace();
  }

  function createSession() {
    const token = newPeerToken.value.trim();
    const pass = newPeerPass.value.trim();
    if (!token) {
      newSessionError.textContent = t("请输入对方 Token");
      newSessionError.hidden = false;
      return;
    }
    if (
      state.sessions.some(function (item) {
        return item.peerToken === token;
      })
    ) {
      newSessionError.textContent = t("该会话已存在");
      newSessionError.hidden = false;
      return;
    }

    const session = {
      id: uid(),
      kind: "chat",
      peerToken: token,
      remark: "",
      connected: false,
      connecting: false,
      connectError: "",
      peerPass: pass,
      rpcSessionId: 0,
      messages: [],
      chatsLoaded: false,
      chatsLoading: null,
      chatEpoch: 0,
    };

    persistSessionCreate(session)
      .then(function () {
        state.sessions.unshift(session);
        selectSession(session.id);
        state.connectFillId = null;
        closeModal();
        renderWorkspace();
      })
      .catch(function (err) {
        const text = String((err && err.message) || err || "");
        newSessionError.textContent =
          text.indexOf("session-exists") >= 0 ? t("该会话已存在") : t("保存会话失败");
        newSessionError.hidden = false;
      });
  }

  function createP2pSsh() {
    if (!newP2psshToken || !newP2psshError) return;
    const token = newP2psshToken.value.trim();
    const pass = newP2psshPass ? newP2psshPass.value.trim() : "";
    const remark = newP2psshRemark ? newP2psshRemark.value.trim() : "";
    if (!token) {
      newP2psshError.textContent = t("请输入服务端 Token");
      newP2psshError.hidden = false;
      return;
    }
    if (
      state.p2pssh.some(function (item) {
        return item.peerToken === token;
      })
    ) {
      newP2psshError.textContent = t("该 P2P SSH 已存在");
      newP2psshError.hidden = false;
      return;
    }
    const draft = hydrateP2pSsh({
      peerToken: token,
      peerPass: pass,
      remark: remark,
    });
    persistP2pSshCreate(draft)
      .then(function (items) {
        const list = (Array.isArray(items) ? items : []).map(hydrateP2pSsh);
        state.p2pssh = list;
        const created =
          list.find(function (item) {
            return item.peerToken === token;
          }) || list[0];
        if (created) selectSession(created.id);
        state.connectFillId = null;
        closeModal();
        renderWorkspace();
      })
      .catch(function (err) {
        const text = String((err && err.message) || err || "");
        newP2psshError.textContent =
          text.indexOf("p2pssh-exists") >= 0 ? t("该 P2P SSH 已存在") : t("保存 P2P SSH 失败");
        newP2psshError.hidden = false;
      });
  }

  function createDrive() {
    if (!newDriveToken || !newDriveError) return;
    const token = newDriveToken.value.trim();
    const pass = newDrivePass ? newDrivePass.value.trim() : "";
    if (!token) {
      newDriveError.textContent = t("请输入网盘 Token");
      newDriveError.hidden = false;
      return;
    }
    if (
      state.drives.some(function (item) {
        return item.peerToken === token;
      })
    ) {
      newDriveError.textContent = t("该网盘已存在");
      newDriveError.hidden = false;
      return;
    }

    const drive = hydrateDrive({
      peerToken: token,
      peerPass: pass,
      remark: "",
    });

    persistDriveCreate(drive)
      .then(function () {
        state.drives.unshift(drive);
        selectSession(drive.id);
        state.connectFillId = null;
        closeModal();
        renderWorkspace();
      })
      .catch(function (err) {
        const text = String((err && err.message) || err || "");
        newDriveError.textContent =
          text.indexOf("drive-exists") >= 0 ? t("该网盘已存在") : t("保存网盘失败");
        newDriveError.hidden = false;
      });
  }

  function saveRemark() {
    if (state.remarkKind === "p2pssh-term") {
      const entry = findP2pSsh(state.remarkSessionId);
      const termId = state.remarkTermId;
      const remark = remarkInput.value.trim();
      state.remarkKind = "";
      state.remarkTermId = null;
      closeModal();
      if (!entry || !termId) return;
      const term = (entry.terms || []).find(function (item) {
        return item.termId === termId;
      });
      if (!term) return;
      term.remark = remark;
      term.title = remark || term.defaultTitle || t("终端");
      renderP2pSshPanel(entry);
      return;
    }
    if (state.remarkKind === "account") {
      const token = state.user && state.user.token ? state.user.token : "";
      const remark = remarkInput.value.trim();
      state.remarkKind = "";
      closeModal();
      if (!token) return;
      tauriInvoke("saved_accounts_update_remark", { token: token, remark: remark })
        .then(applySavedAccounts)
        .catch(function () {})
        .finally(function () {
          renderAccountRemark();
        });
      return;
    }
    const session = findItem(state.remarkSessionId);
    if (session) {
      session.remark = remarkInput.value.trim();
      persistItemUpdate(session);
    }
    state.remarkKind = "";
    closeModal();
    renderWorkspace();
  }

  function closeSession(id) {
    const session = findItem(id);
    if (!session) return;
    releaseRpcSession(session);
    session.connected = false;
    session.connecting = false;
    session.connectError = "";
    failSessionTransfers(session);
    renderWorkspace();
  }

  function confirmDelete() {
    const id = state.deleteSessionId || state.selectedId;
    const item = findItem(id);
    if (!item) {
      state.deleteSessionId = null;
      state.confirmKind = "";
      closeModal();
      return;
    }
    const list = isDrive(item) ? state.drives : isP2pSsh(item) ? state.p2pssh : state.sessions;
    releaseRpcSession(item).then(function () {
      const still = list.findIndex(function (s) {
        return s.id === id;
      });
      if (still >= 0) {
        list.splice(still, 1);
      }
      if (isDrive(item)) {
        persistDriveDelete(item.peerToken);
      } else if (isP2pSsh(item)) {
        persistP2pSshDelete(item.id);
      } else {
        persistSessionDelete(item.peerToken);
        persistChatDelete(item.peerToken);
        revokePreviews([item]);
        (item.messages || []).forEach(function (msg) {
          stopTick(msg.id);
        });
      }
      if (state.selectedId === id) {
        state.connectFillId = null;
        const next = state.sessions[0] || state.drives[0] || state.p2pssh[0];
        selectSession(next ? next.id : null);
      }
      state.deleteSessionId = null;
      state.confirmKind = "";
      closeModal();
      renderWorkspace();
    });
  }

  function pickPendingFile() {
    function applyPicked(path) {
      if (!path) return;
      tauriInvoke("file_stat", { path: path })
        .then(function (info) {
          if (!info || !info.path) return;
          if (state.pendingFile && state.pendingFile.previewUrl) {
            URL.revokeObjectURL(state.pendingFile.previewUrl);
          }
          state.pendingFile = {
            path: info.path,
            name: info.name,
            size: info.size,
            type: classifyFile(info.name),
            previewUrl: "",
          };
          renderPendingFile();
        })
        .catch(function () {});
    }
    try {
      if (window.__TAURI__ && window.__TAURI__.dialog && window.__TAURI__.dialog.open) {
        window.__TAURI__.dialog.open({ multiple: false }).then(function (path) {
          if (Array.isArray(path)) path = path[0];
          applyPicked(path);
        });
        return;
      }
    } catch (_) {}
    fileInput.click();
  }

  function sendFileMessage(session, msg) {
    if (!session || !msg || !msg.filePath) {
      if (msg) {
        msg.status = "failed";
        persistChatUpdate(session, msg);
        if (state.selectedId === session.id && session.chatsLoaded) renderChat();
      }
      return;
    }
    state.sendQueue.push({ localId: session.id, msg: msg });
    pumpSendQueue();
  }

  function pumpSendQueue() {
    if (state.sendActiveId) return;
    while (state.sendQueue.length) {
      const job = state.sendQueue.shift();
      if (!job || !job.msg) continue;
      const session = findSession(job.localId);
      if (!session || !session.connected || job.msg.status === "failed") {
        if (job.msg.status === "sending") {
          job.msg.status = "failed";
          if (session) persistChatUpdate(session, job.msg);
        }
        continue;
      }
      state.sendActiveId = job.msg.id;
      startQueuedFileSend(session, job.msg);
      return;
    }
  }

  function startQueuedFileSend(session, msg) {
    state.inflightFiles[msg.id] = { localId: session.id, msg: msg };
    tauriInvoke("webrpc_send_file", {
      sessionId: session.rpcSessionId || 0,
      path: msg.filePath,
      fileName: msg.title,
      size: msg.size,
      msgId: msg.id,
    }).catch(function () {
      msg.status = "failed";
      persistChatUpdate(session, msg);
      delete state.inflightFiles[msg.id];
      finishQueuedFileSend(msg.id);
      if (state.selectedId === session.id && session.chatsLoaded) renderChat();
    });
  }

  function finishQueuedFileSend(msgId) {
    if (state.sendActiveId !== msgId) return;
    state.sendActiveId = null;
    pumpSendQueue();
  }

  function onFileChosen() {
    const file = fileInput.files && fileInput.files[0];
    fileInput.value = "";
    if (!file) return;
    if (state.pendingFile && state.pendingFile.previewUrl) {
      URL.revokeObjectURL(state.pendingFile.previewUrl);
    }
    const type = classifyFile(file.name);
    state.pendingFile = {
      name: file.name,
      size: file.size,
      type: type,
      previewUrl: type === "image" ? URL.createObjectURL(file) : "",
    };
    renderPendingFile();
  }

  function renderPendingFile() {
    if (!state.pendingFile) {
      pendingFileEl.classList.remove("is-visible");
      pendingFileName.textContent = "";
      return;
    }
    pendingFileEl.classList.add("is-visible");
    pendingFileName.textContent =
      truncateBytes(state.pendingFile.name, TITLE_MAX_BYTES) +
      " · " +
      formatSize(state.pendingFile.size);
  }

  function clearPendingFile() {
    if (state.pendingFile && state.pendingFile.previewUrl) {
      URL.revokeObjectURL(state.pendingFile.previewUrl);
    }
    state.pendingFile = null;
    renderPendingFile();
  }

  function sendComposer() {
    const session = findSession(state.selectedId);
    if (!session) {
      openInfoPrompt(t("无法发送消息"), t("请先选择并连接一个会话。"));
      return;
    }
    if (!session.connected || !session.rpcSessionId) {
      openInfoPrompt(t("无法发送消息"), t("会话未连接。请确认对方在线后先连接，再发送。"));
      return;
    }
    const text = composerInput.value.trim();
    const pending = state.pendingFile;
    if (!text && !pending) return;

    if (text) {
      const sent = textMsg("me", text, Date.now(), "sending");
      session.messages.push(sent);
      persistChatAppend(session, sent);
      sendTextMessage(session, sent);
    }
    if (pending) {
      const msg = fileMsg("me", pending.type, pending.name, pending.size, Date.now(), {
        status: "sending",
        transferred: 0,
        elapsedMs: 0,
        speedBps: 0,
        filePath: pending.path || "",
      });
      session.messages.push(msg);
      persistChatAppend(session, msg);
      sendFileMessage(session, msg);
      state.pendingFile = null;
    }
    composerInput.value = "";
    renderWorkspace();
  }

  function startTransfer(sessionId, msg, outbound) {
    const started = Date.now();
    stopTick(msg.id);
    state.ticks[msg.id] = window.setInterval(function () {
      const session = findSession(sessionId);
      if (!session) {
        stopTick(msg.id);
        return;
      }
      const elapsed = Date.now() - started;
      const chunk = Math.max(32 * 1024, Math.floor(msg.size / 18));
      msg.transferred = Math.min(msg.size, msg.transferred + chunk);
      msg.elapsedMs = elapsed;
      msg.speedBps = elapsed ? Math.round((msg.transferred / elapsed) * 1000) : 0;
      if (msg.transferred >= msg.size) {
        // Outbound stays `sending` until delivery_ack; inbound becomes received.
        if (!outbound) msg.status = "received";
        stopTick(msg.id);
        persistChatUpdate(session, msg);
      }
      if (state.selectedId === sessionId && session.chatsLoaded) {
        renderChat();
        renderAccount();
      } else {
        renderAccount();
      }
    }, 180);
  }

  function resumeActiveTransfers() {
    state.sessions.forEach(function (session) {
      session.messages.forEach(function (msg) {
        if (msg.status === "sending" || msg.status === "receiving") {
          startTransfer(session.id, msg, msg.from === "me");
        }
      });
    });
  }

  function stopTick(id) {
    if (state.ticks[id]) {
      window.clearInterval(state.ticks[id]);
      delete state.ticks[id];
    }
  }

  function stopAllTicks() {
    Object.keys(state.ticks).forEach(stopTick);
  }

  function revokePreviews(sessions) {
    (sessions || []).forEach(function (session) {
      if (!session) return;
      (session.messages || []).forEach(function (msg) {
        if (msg && msg.previewUrl && msg.previewUrl.indexOf("blob:") === 0) {
          URL.revokeObjectURL(msg.previewUrl);
        }
      });
    });
  }


  function b64EncodeUtf8Bytes(bytes) {
    let binary = "";
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(binary);
  }

  function b64DecodeToUint8(b64) {
    const binary = atob(b64 || "");
    const out = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) out[i] = binary.charCodeAt(i);
    return out;
  }

  function disposeP2psshTerm(termId) {
    const slot = p2psshTermMap[termId];
    if (!slot) return;
    try {
      if (slot.term) slot.term.dispose();
    } catch (_) {}
    delete p2psshTermMap[termId];
    delete p2psshTermPending[termId];
  }

  function disposeP2psshTermsForEntry(entry) {
    if (!entry) return;
    (entry.terms || []).forEach(function (term) {
      disposeP2psshTerm(term.termId);
      tauriInvoke("p2pssh_term_close", { termId: term.termId }).catch(function () {});
    });
    entry.terms = [];
    entry.activeTermId = null;
  }

  function disposeAllP2psshTerms() {
    Object.keys(p2psshTermMap).forEach(disposeP2psshTerm);
    (state.p2pssh || []).forEach(function (entry) {
      entry.terms = [];
      entry.activeTermId = null;
    });
  }

  function onP2psshDisconnected(payload) {
    const id = payload && payload.id;
    const entry = findP2pSsh(id);
    if (!entry) return;
    disposeP2psshTermsForEntry(entry);
    entry.connected = false;
    entry.connecting = false;
    entry.rpcSessionId = 0;
    entry.localPort = 0;
    entry.sshCommand = "";
    renderWorkspace();
  }

  function writeP2psshTermBytes(termId, bytes) {
    const slot = p2psshTermMap[termId];
    if (slot && slot.term) {
      try {
        slot.term.write(bytes);
      } catch (_) {}
      return;
    }
    if (!p2psshTermPending[termId]) p2psshTermPending[termId] = [];
    p2psshTermPending[termId].push(bytes);
  }

  function flushP2psshTermPending(termId) {
    const pending = p2psshTermPending[termId];
    if (!pending || !pending.length) return;
    delete p2psshTermPending[termId];
    pending.forEach(function (bytes) {
      writeP2psshTermBytes(termId, bytes);
    });
  }

  function onP2psshTermData(payload) {
    if (!payload || !payload.termId || !payload.data) return;
    writeP2psshTermBytes(payload.termId, b64DecodeToUint8(payload.data));
  }

  function onP2psshTermExit(payload) {
    const termId = payload && payload.termId;
    if (!termId) return;
    let touched = null;
    state.p2pssh.forEach(function (entry) {
      const term = (entry.terms || []).find(function (item) {
        return item.termId === termId;
      });
      if (!term) return;
      term.exited = true;
      touched = entry;
    });
    writeP2psshTermBytes(
      termId,
      new TextEncoder().encode("\r\n\u001b[90m[" + t("SSH 终端已退出") + "]\u001b[0m\r\n")
    );
    if (touched && state.selectedId === touched.id) {
      renderP2pSshPanel(touched);
    }
  }

  function renderP2pSshPanel(entry) {
    if (!entry || !panelP2pssh) return;
    if (p2psshTitle) p2psshTitle.textContent = entry.remark || t("P2P SSH");
    if (p2psshSubtitle) p2psshSubtitle.textContent = entry.peerToken || "—";
    if (p2psshCmd) {
      p2psshCmd.textContent =
        entry.sshCommand ||
        (entry.localPort ? "ssh -p " + entry.localPort + " user@127.0.0.1" : "ssh -p PORT user@127.0.0.1");
    }
    if (!p2psshTabs || !p2psshTermHost) return;
    const terms = entry.terms || [];
    if (!terms.length) {
      p2psshTabs.innerHTML = "";
      p2psshTermHost.innerHTML =
        '<div class="p2pssh-term-empty">' + escapeHtml(t("点击「新建终端」打开系统 ssh")) + "</div>";
      return;
    }
    p2psshTabs.innerHTML = terms
      .map(function (term) {
        const active = term.termId === entry.activeTermId ? " is-active" : "";
        const exited = term.exited ? " is-exited" : "";
        return (
          '<div class="p2pssh-tab' +
          active +
          exited +
          '" data-term-id="' +
          escapeHtml(term.termId) +
          '" role="tab">' +
          '<button type="button" class="p2pssh-tab-close" data-close-term="' +
          escapeHtml(term.termId) +
          '" aria-label="' +
          escapeHtml(t("关闭")) +
          '">\u00d7</button>' +
          '<button type="button" class="p2pssh-tab-label" data-term-id="' +
          escapeHtml(term.termId) +
          '">' +
          escapeHtml(term.title || t("终端")) +
          (term.exited ? " \u00b7 " + t("已结束") : "") +
          "</button>" +
          "</div>"
        );
      })
      .join("");

    const existing = {};
    Array.prototype.forEach.call(p2psshTermHost.querySelectorAll(".p2pssh-term-pane"), function (el) {
      existing[el.getAttribute("data-term-id")] = el;
    });
    const keep = {};
    terms.forEach(function (term) {
      keep[term.termId] = true;
      let pane = existing[term.termId];
      if (!pane) {
        pane = document.createElement("div");
        pane.className = "p2pssh-term-pane";
        pane.setAttribute("data-term-id", term.termId);
        p2psshTermHost.appendChild(pane);
        ensureP2psshXterm(entry, term.termId, pane);
      }
      pane.classList.toggle("is-active", term.termId === entry.activeTermId);
    });
    Object.keys(existing).forEach(function (tid) {
      if (!keep[tid]) {
        existing[tid].remove();
        disposeP2psshTerm(tid);
      }
    });
    const empty = p2psshTermHost.querySelector(".p2pssh-term-empty");
    if (empty) empty.remove();
    const active = p2psshTermMap[entry.activeTermId];
    if (active && active.fit) {
      try {
        active.fit.fit();
      } catch (_) {}
    }
    if (active && active.term && active.term.focus) {
      try {
        active.term.focus();
      } catch (_) {}
    }
  }

  function pasteIntoP2psshTerm(term, entry, termId) {
    if (!term) return Promise.resolve();
    const meta = (entry.terms || []).find(function (item) {
      return item.termId === termId;
    });
    if (meta && meta.exited) return Promise.resolve();
    return readClipboardText()
      .then(function (text) {
        if (text == null || text === "") return;
        try {
          if (typeof term.paste === "function") term.paste(String(text));
          else {
            tauriInvoke("p2pssh_term_write", {
              termId: termId,
              data: b64EncodeUtf8Bytes(new TextEncoder().encode(String(text))),
            }).catch(function () {});
          }
        } catch (_) {}
      })
      .catch(function () {
        showP2psshCopyToast(t("粘贴失败"));
      });
  }

  function copyP2psshTermSelection(term) {
    if (!term || typeof term.getSelection !== "function") {
      return Promise.reject(new Error("no-selection"));
    }
    const sel = term.getSelection();
    if (!sel) return Promise.reject(new Error("no-selection"));
    return copyText(sel).then(function () {
      showP2psshCopyToast(t("已复制"));
    });
  }

  function ensureP2psshTermMenu() {
    let menu = document.getElementById("p2pssh-term-menu");
    if (menu) return menu;
    menu = document.createElement("div");
    menu.id = "p2pssh-term-menu";
    menu.className = "p2pssh-term-menu";
    menu.setAttribute("role", "menu");
    menu.innerHTML =
      '<button type="button" role="menuitem" data-p2pssh-term-menu="copy"></button>' +
      '<button type="button" role="menuitem" data-p2pssh-term-menu="paste"></button>';
    document.body.appendChild(menu);
    menu.addEventListener("click", function (event) {
      const btn = event.target.closest("[data-p2pssh-term-menu]");
      if (!btn) return;
      event.preventDefault();
      event.stopPropagation();
      const action = btn.getAttribute("data-p2pssh-term-menu");
      const termId = menu.getAttribute("data-term-id") || "";
      const slot = termId ? p2psshTermMap[termId] : null;
      const entry = slot ? findP2pSsh(slot.entryId) : findP2pSsh(state.selectedId);
      hideP2psshTermMenu();
      if (!slot || !slot.term || !entry) return;
      if (action === "copy") {
        copyP2psshTermSelection(slot.term).catch(function () {
          showP2psshCopyToast(t("复制失败"));
        });
      } else if (action === "paste") {
        pasteIntoP2psshTerm(slot.term, entry, termId);
      }
    });
    if (!window.__p2psshTermMenuGlobalBound) {
      window.__p2psshTermMenuGlobalBound = true;
      document.addEventListener("click", function (event) {
        const el = document.getElementById("p2pssh-term-menu");
        if (!el || !el.classList.contains("is-open")) return;
        if (event.target.closest("#p2pssh-term-menu")) return;
        hideP2psshTermMenu();
      });
      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") hideP2psshTermMenu();
      });
      window.addEventListener("blur", hideP2psshTermMenu);
      window.addEventListener("resize", hideP2psshTermMenu);
    }
    return menu;
  }

  function hideP2psshTermMenu() {
    const menu = document.getElementById("p2pssh-term-menu");
    if (!menu) return;
    menu.classList.remove("is-open");
    menu.removeAttribute("data-term-id");
  }

  function showP2psshTermMenu(termId, clientX, clientY, hasSelection) {
    const menu = ensureP2psshTermMenu();
    const copyBtn = menu.querySelector('[data-p2pssh-term-menu="copy"]');
    const pasteBtn = menu.querySelector('[data-p2pssh-term-menu="paste"]');
    if (copyBtn) {
      copyBtn.textContent = t("复制");
      copyBtn.disabled = !hasSelection;
    }
    if (pasteBtn) pasteBtn.textContent = t("粘贴");
    menu.setAttribute("data-term-id", termId || "");
    menu.classList.add("is-open");
    const pad = 8;
    const vw = window.innerWidth || 800;
    const vh = window.innerHeight || 600;
    menu.style.left = "0px";
    menu.style.top = "0px";
    const rect = menu.getBoundingClientRect();
    let left = clientX;
    let top = clientY;
    if (left + rect.width + pad > vw) left = Math.max(pad, vw - rect.width - pad);
    if (top + rect.height + pad > vh) top = Math.max(pad, vh - rect.height - pad);
    menu.style.left = left + "px";
    menu.style.top = top + "px";
  }

  function bindP2psshTermClipboard(term, entry, termId, pane) {
    const apple = isAppleDesktop();
    if (typeof term.attachCustomKeyEventHandler === "function") {
      term.attachCustomKeyEventHandler(function (ev) {
        if (!ev || ev.type !== "keydown") return true;
        const key = String(ev.key || "").toLowerCase();
        const mod = apple ? !!ev.metaKey : !!ev.ctrlKey;
        if (!mod && !(key === "insert" && ev.shiftKey && !apple)) return true;
        if (key === "c" && mod) {
          const hasSel = !!(term.hasSelection && term.hasSelection());
          if (apple) {
            if (!hasSel) return true;
            ev.preventDefault();
            copyP2psshTermSelection(term).catch(function () {});
            return false;
          }
          if (ev.shiftKey || hasSel) {
            if (!hasSel) return false;
            ev.preventDefault();
            copyP2psshTermSelection(term).catch(function () {});
            return false;
          }
          return true;
        }
        if (key === "v" && mod) {
          if (apple && ev.ctrlKey && !ev.metaKey) return true;
          ev.preventDefault();
          pasteIntoP2psshTerm(term, entry, termId);
          return false;
        }
        if (key === "insert" && ev.shiftKey && !apple) {
          ev.preventDefault();
          pasteIntoP2psshTerm(term, entry, termId);
          return false;
        }
        return true;
      });
    }
    pane.addEventListener(
      "paste",
      function (event) {
        event.preventDefault();
        event.stopPropagation();
        const clip = event.clipboardData || window.clipboardData;
        const fromEvent = clip && typeof clip.getData === "function" ? clip.getData("text") : "";
        if (fromEvent) {
          try {
            if (typeof term.paste === "function") term.paste(fromEvent);
            else {
              tauriInvoke("p2pssh_term_write", {
                termId: termId,
                data: b64EncodeUtf8Bytes(new TextEncoder().encode(fromEvent)),
              }).catch(function () {});
            }
          } catch (_) {}
          return;
        }
        pasteIntoP2psshTerm(term, entry, termId);
      },
      true
    );
    pane.addEventListener("contextmenu", function (event) {
      event.preventDefault();
      event.stopPropagation();
      const hasSel = !!(term.hasSelection && term.hasSelection() && term.getSelection());
      showP2psshTermMenu(termId, event.clientX, event.clientY, hasSel);
    });
  }

  function ensureP2psshXterm(entry, termId, pane) {
    if (p2psshTermMap[termId]) return;
    const TerminalCtor = window.Terminal;
    const FitAddonNs = window.FitAddon;
    if (!TerminalCtor) {
      pane.innerHTML =
        '<div class="p2pssh-term-empty">' + escapeHtml(t("终端组件未加载，请重新编译应用")) + "</div>";
      return;
    }
    const term = new TerminalCtor({
      convertEol: true,
      cursorBlink: true,
      cursorStyle: "block",
      disableStdin: false,
      rightClickSelectsWord: false,
      fontSize: 12,
      lineHeight: 1.2,
      letterSpacing: 0,
      fontFamily:
        'Menlo, Monaco, "SF Mono", "Cascadia Mono", "Courier New", monospace',
      theme: {
        background: "#000000",
        foreground: "#33ff00",
        cursor: "#33ff00",
        cursorAccent: "#000000",
        selectionBackground: "rgba(51, 255, 0, 0.28)",
        selectionForeground: "#000000",
        black: "#000000",
        red: "#c23621",
        green: "#25bc24",
        yellow: "#adad27",
        blue: "#492ee1",
        magenta: "#d338d3",
        cyan: "#33bbc8",
        white: "#33ff00",
        brightBlack: "#666666",
        brightRed: "#fc391f",
        brightGreen: "#33ff00",
        brightYellow: "#eaec23",
        brightBlue: "#5833ff",
        brightMagenta: "#f935f8",
        brightCyan: "#14f0f0",
        brightWhite: "#66ff33",
      },
    });
    let fit = null;
    if (FitAddonNs && FitAddonNs.FitAddon) {
      fit = new FitAddonNs.FitAddon();
      term.loadAddon(fit);
    }
    term.open(pane);
    p2psshTermMap[termId] = { term: term, fit: fit, entryId: entry.id };
    flushP2psshTermPending(termId);
    term.onData(function (data) {
      const meta = (entry.terms || []).find(function (item) {
        return item.termId === termId;
      });
      if (meta && meta.exited) return;
      tauriInvoke("p2pssh_term_write", {
        termId: termId,
        data: b64EncodeUtf8Bytes(new TextEncoder().encode(data)),
      }).catch(function () {});
    });
    bindP2psshTermClipboard(term, entry, termId, pane);
    pane.addEventListener("mousedown", function () {
      try {
        term.focus();
      } catch (_) {}
    });
    window.requestAnimationFrame(function () {
      if (fit) {
        try {
          fit.fit();
        } catch (_) {}
      }
      try {
        term.focus();
      } catch (_) {}
      tauriInvoke("p2pssh_term_resize", {
        termId: termId,
        cols: term.cols || 80,
        rows: term.rows || 24,
      }).catch(function () {});
    });
  }

  function openP2psshTerminal(entry) {
    if (!entry || !entry.connected) return;
    let cols = 100;
    let rows = 28;
    if (p2psshTermHost && p2psshTermHost.clientWidth > 40 && p2psshTermHost.clientHeight > 40) {
      cols = Math.max(40, Math.floor((p2psshTermHost.clientWidth - 16) / 8));
      rows = Math.max(12, Math.floor((p2psshTermHost.clientHeight - 16) / 17));
    }
    const newTermBtn = document.getElementById("p2pssh-new-term");
    if (newTermBtn) newTermBtn.disabled = true;
    tauriInvoke("p2pssh_term_open", { id: entry.id, cols: cols, rows: rows })
      .then(function (termId) {
        if (!termId) return;
        entry.termSeq = (entry.termSeq || 0) + 1;
        entry.terms = entry.terms || [];
        const defaultTitle = t("终端") + " " + entry.termSeq;
        entry.terms.push({
          termId: termId,
          defaultTitle: defaultTitle,
          title: defaultTitle,
          remark: "",
          exited: false,
        });
        entry.activeTermId = termId;
        renderP2pSshPanel(entry);
      })
      .catch(function (err) {
        openInfoPrompt(t("新建终端失败"), invokeErrorText(err) || t("无法打开终端"));
      })
      .finally(function () {
        if (newTermBtn) newTermBtn.disabled = false;
      });
  }

  function p2psshTermDisplayTitle(term) {
    if (!term) return t("终端");
    const remark = String(term.remark || "").trim();
    if (remark) return remark;
    return term.defaultTitle || term.title || t("终端");
  }

  function p2psshTermTooltip(term) {
    const title = p2psshTermDisplayTitle(term);
    if (term && term.exited) return title + " · " + t("已结束");
    return title;
  }

  let p2psshTabMenuTermId = null;

  function ensureP2psshTabMenu() {
    let menu = document.getElementById("p2pssh-tab-menu");
    if (menu) return menu;
    menu = document.createElement("div");
    menu.id = "p2pssh-tab-menu";
    menu.className = "p2pssh-tab-menu";
    menu.setAttribute("role", "menu");
    menu.innerHTML =
      '<button type="button" role="menuitem" data-p2pssh-menu="remark"></button>' +
      '<div class="p2pssh-tab-menu-sep" aria-hidden="true"></div>' +
      '<button type="button" role="menuitem" data-p2pssh-menu="close-others" class="is-danger"></button>' +
      '<button type="button" role="menuitem" data-p2pssh-menu="close-all" class="is-danger"></button>';
    document.body.appendChild(menu);
    menu.addEventListener("click", function (event) {
      const btn = event.target.closest("[data-p2pssh-menu]");
      if (!btn) return;
      event.preventDefault();
      event.stopPropagation();
      const action = btn.getAttribute("data-p2pssh-menu");
      const termId = p2psshTabMenuTermId;
      hideP2psshTabMenu();
      const entry = findP2pSsh(state.selectedId);
      if (!entry || !termId) return;
      if (action === "remark") openP2psshTermRemark(entry, termId);
      else if (action === "close-all") closeAllP2psshTerminals(entry);
      else if (action === "close-others") closeOtherP2psshTerminals(entry, termId);
    });
    return menu;
  }

  function hideP2psshTabMenu() {
    const menu = document.getElementById("p2pssh-tab-menu");
    if (menu) menu.classList.remove("is-open");
    p2psshTabMenuTermId = null;
  }

  function showP2psshTabMenu(termId, clientX, clientY) {
    const menu = ensureP2psshTabMenu();
    const remarkBtn = menu.querySelector('[data-p2pssh-menu="remark"]');
    const othersBtn = menu.querySelector('[data-p2pssh-menu="close-others"]');
    const allBtn = menu.querySelector('[data-p2pssh-menu="close-all"]');
    if (remarkBtn) remarkBtn.textContent = t("备注");
    if (othersBtn) othersBtn.textContent = t("关闭其他所有");
    if (allBtn) allBtn.textContent = t("关闭所有");
    p2psshTabMenuTermId = termId;
    menu.classList.add("is-open");
    const pad = 8;
    const vw = window.innerWidth || 800;
    const vh = window.innerHeight || 600;
    menu.style.left = "0px";
    menu.style.top = "0px";
    const rect = menu.getBoundingClientRect();
    let left = clientX;
    let top = clientY;
    if (left + rect.width + pad > vw) left = Math.max(pad, vw - rect.width - pad);
    if (top + rect.height + pad > vh) top = Math.max(pad, vh - rect.height - pad);
    menu.style.left = left + "px";
    menu.style.top = top + "px";
  }

  function openP2psshTermRemark(entry, termId) {
    if (!entry || !termId || !remarkInput) return;
    const term = (entry.terms || []).find(function (item) {
      return item.termId === termId;
    });
    if (!term) return;
    state.remarkKind = "p2pssh-term";
    state.remarkSessionId = entry.id;
    state.remarkTermId = termId;
    remarkInput.value = String(term.remark || "").trim();
    const remarkTitle = document.getElementById("remark-title");
    if (remarkTitle) remarkTitle.textContent = t("设置终端备注");
    remarkInput.placeholder = t("例如：编译服务器");
    openModal("remark");
    window.setTimeout(function () {
      try {
        remarkInput.focus();
        remarkInput.select();
      } catch (_) {}
    }, 0);
  }

  function closeAllP2psshTerminals(entry) {
    if (!entry) return;
    const ids = (entry.terms || []).map(function (item) {
      return item.termId;
    });
    ids.forEach(function (termId) {
      tauriInvoke("p2pssh_term_close", { termId: termId }).catch(function () {});
      disposeP2psshTerm(termId);
    });
    entry.terms = [];
    entry.activeTermId = null;
    renderP2pSshPanel(entry);
  }

  function closeOtherP2psshTerminals(entry, keepTermId) {
    if (!entry || !keepTermId) return;
    (entry.terms || []).forEach(function (item) {
      if (item.termId === keepTermId) return;
      tauriInvoke("p2pssh_term_close", { termId: item.termId }).catch(function () {});
      disposeP2psshTerm(item.termId);
    });
    entry.terms = (entry.terms || []).filter(function (item) {
      return item.termId === keepTermId;
    });
    entry.activeTermId = keepTermId;
    renderP2pSshPanel(entry);
  }

    function closeP2psshTerminal(entry, termId) {
    if (!entry || !termId) return;
    tauriInvoke("p2pssh_term_close", { termId: termId }).catch(function () {});
    disposeP2psshTerm(termId);
    entry.terms = (entry.terms || []).filter(function (item) {
      return item.termId !== termId;
    });
    if (entry.activeTermId === termId) {
      entry.activeTermId = entry.terms.length ? entry.terms[entry.terms.length - 1].termId : null;
    }
    renderP2pSshPanel(entry);
  }

  let p2psshCopyToastTimer = 0;

  function showP2psshCopyToast(message) {
    if (!panelP2pssh) return;
    let toast = document.getElementById("p2pssh-copy-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "p2pssh-copy-toast";
      toast.className = "p2pssh-copy-toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      panelP2pssh.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("is-visible");
    if (p2psshCopyToastTimer) window.clearTimeout(p2psshCopyToastTimer);
    p2psshCopyToastTimer = window.setTimeout(function () {
      toast.classList.remove("is-visible");
      p2psshCopyToastTimer = 0;
    }, 3000);
  }

  function copyP2psshCommand() {
    const entry = findP2pSsh(state.selectedId);
    if (!entry || !p2psshCmd) return;
    const text =
      entry.sshCommand ||
      (entry.localPort ? "ssh -p " + entry.localPort + " user@127.0.0.1" : "");
    if (!text) return;
    copyText(text)
      .then(function () {
        p2psshCmd.classList.add("is-copied");
        const prev = p2psshCmd.getAttribute("title") || "";
        p2psshCmd.setAttribute("title", t("已复制"));
        showP2psshCopyToast(t("命令已复制到剪贴板"));
        window.setTimeout(function () {
          p2psshCmd.classList.remove("is-copied");
          p2psshCmd.setAttribute("title", prev || t("点击复制"));
        }, 3000);
      })
      .catch(function () {
        showP2psshCopyToast(t("复制失败"));
      });
  }

  function bindP2psshPanel() {
    const newTermBtn = document.getElementById("p2pssh-new-term");
    const disconnectBtn = document.getElementById("p2pssh-disconnect");
    if (p2psshCmd) {
      p2psshCmd.addEventListener("click", copyP2psshCommand);
      p2psshCmd.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          copyP2psshCommand();
        }
      });
    }
    if (newTermBtn) {
      newTermBtn.addEventListener("click", function () {
        openP2psshTerminal(findP2pSsh(state.selectedId));
      });
    }
    if (disconnectBtn) {
      disconnectBtn.addEventListener("click", function () {
        const entry = findP2pSsh(state.selectedId);
        if (!entry) return;
        releaseRpcSession(entry).then(function () {
          renderWorkspace();
        });
      });
    }
    if (p2psshTabs) {
      p2psshTabs.addEventListener("click", function (event) {
        hideP2psshTabMenu();
        const entry = findP2pSsh(state.selectedId);
        if (!entry) return;
        const closeEl = event.target.closest("[data-close-term]");
        if (closeEl) {
          event.stopPropagation();
          closeP2psshTerminal(entry, closeEl.getAttribute("data-close-term"));
          return;
        }
        const tab = event.target.closest(".p2pssh-tab");
        if (!tab) return;
        entry.activeTermId = tab.getAttribute("data-term-id");
        renderP2pSshPanel(entry);
      });
      p2psshTabs.addEventListener("contextmenu", function (event) {
        const tab = event.target.closest(".p2pssh-tab");
        if (!tab) return;
        event.preventDefault();
        event.stopPropagation();
        const termId = tab.getAttribute("data-term-id");
        if (!termId) return;
        showP2psshTabMenu(termId, event.clientX, event.clientY);
      });
    }
    if (!window.__p2psshTabMenuGlobalBound) {
      window.__p2psshTabMenuGlobalBound = true;
      document.addEventListener("click", function (event) {
        const menu = document.getElementById("p2pssh-tab-menu");
        if (!menu || !menu.classList.contains("is-open")) return;
        if (event.target.closest("#p2pssh-tab-menu")) return;
        hideP2psshTabMenu();
      });
      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") hideP2psshTabMenu();
      });
      window.addEventListener("blur", hideP2psshTabMenu);
      window.addEventListener("resize", hideP2psshTabMenu);
    }
    window.addEventListener("resize", function () {
      const entry = findP2pSsh(state.selectedId);
      if (!entry || !entry.activeTermId) return;
      const slot = p2psshTermMap[entry.activeTermId];
      if (!slot || !slot.fit || !slot.term) return;
      try {
        slot.fit.fit();
        tauriInvoke("p2pssh_term_resize", {
          termId: entry.activeTermId,
          cols: slot.term.cols || 80,
          rows: slot.term.rows || 24,
        }).catch(function () {});
      } catch (_) {}
    });
  }

  function findSession(id) {
    return state.sessions.find(function (s) {
      return s.id === id;
    });
  }

  function findDrive(id) {
    return state.drives.find(function (s) {
      return s.id === id;
    });
  }

  function findP2pSsh(id) {
    return state.p2pssh.find(function (s) {
      return s.id === id;
    });
  }

  function findItem(id) {
    return findSession(id) || findDrive(id) || findP2pSsh(id) || null;
  }

  function findByRpcSessionId(sessionId) {
    const sid = Number(sessionId) || 0;
    if (!sid) return null;
    return (
      state.sessions.find(function (item) {
        return Number(item.rpcSessionId) === sid;
      }) ||
      state.drives.find(function (item) {
        return Number(item.rpcSessionId) === sid;
      }) ||
      state.p2pssh.find(function (item) {
        return Number(item.rpcSessionId) === sid;
      }) ||
      null
    );
  }

  function convertFileSrc(path) {
    if (!path) return "";
    try {
      if (window.__TAURI__ && window.__TAURI__.core && window.__TAURI__.core.convertFileSrc) {
        return window.__TAURI__.core.convertFileSrc(path);
      }
      if (window.__TAURI_INTERNALS__ && typeof window.__TAURI_INTERNALS__.convertFileSrc === "function") {
        return window.__TAURI_INTERNALS__.convertFileSrc(path);
      }
    } catch (_) {}
    return "";
  }

  function isTransferComplete(msg) {
    return !!msg && (msg.status === "sent" || msg.status === "received");
  }

  function imagePreviewSrc(msg) {
    if (!msg || msg.type !== "image" || !msg.filePath) return "";
    if (msg.from === "peer" && msg.status !== "received") return "";
    return convertFileSrc(msg.filePath);
  }

  function canOpenLocalFile(msg) {
    if (!msg || !msg.filePath) return false;
    if (msg.type === "image") return !!imagePreviewSrc(msg);
    if (msg.type === "video") return isTransferComplete(msg);
    return false;
  }

  function findChatMessage(msgId) {
    const session = findSession(state.selectedId);
    if (!session || !msgId) return null;
    return (session.messages || []).find(function (item) {
      return item.id === msgId;
    }) || null;
  }

  function refreshFolderButtons() {
    if (!chatLog) return;
    const session = findSession(state.selectedId);
    if (!session || !session.chatsLoaded) return;
    chatLog.querySelectorAll(".msg-bubble.is-file").forEach(function (bubble) {
      const msg = (session.messages || []).find(function (item) {
        return item.id === bubble.getAttribute("data-msg-id");
      });
      if (!msg || msg.type === "text" || !isTransferComplete(msg) || !msg.filePath) {
        bubble.classList.remove("has-folder");
        return;
      }
      tauriInvoke("file_stat", { path: msg.filePath })
        .then(function () {
          if (!bubble.isConnected) return;
          bubble.classList.add("has-folder");
        })
        .catch(function () {
          if (!bubble.isConnected) return;
          bubble.classList.remove("has-folder");
        });
    });
  }

  function revealMessageFile(msgId) {
    const msg = findChatMessage(msgId);
    if (!msg || !isTransferComplete(msg) || !msg.filePath) return;
    tauriInvoke("file_stat", { path: msg.filePath })
      .then(function () {
        return tauriInvoke("reveal_in_dir", { path: msg.filePath });
      })
      .catch(function () {
        refreshFolderButtons();
      });
  }

  function openMediaOverlay(msgId) {
    const msg = findChatMessage(msgId);
    if (!msg || !canOpenLocalFile(msg)) return;
    const src = convertFileSrc(msg.filePath);
    if (!src || !mediaOverlay) return;
    closeMediaOverlay();
    if (msg.type === "image") {
      mediaOverlayImage.hidden = false;
      mediaOverlayVideo.hidden = true;
      mediaOverlayImage.alt = msg.title || "";
      mediaOverlayImage.src = src;
    } else if (msg.type === "video") {
      mediaOverlayImage.hidden = true;
      mediaOverlayVideo.hidden = false;
      mediaOverlayVideo.src = src;
      mediaOverlayVideo.play().catch(function () {});
    } else {
      return;
    }
    mediaOverlay.hidden = false;
  }

  function closeMediaOverlay() {
    if (!mediaOverlay) return;
    mediaOverlay.hidden = true;
    if (mediaOverlayVideo) {
      mediaOverlayVideo.pause();
      mediaOverlayVideo.removeAttribute("src");
      mediaOverlayVideo.load();
    }
    if (mediaOverlayImage) {
      mediaOverlayImage.removeAttribute("src");
      mediaOverlayImage.alt = "";
    }
  }

  function classifyFile(name) {
    const ext = (name.split(".").pop() || "").toLowerCase();
    if (IMAGE_EXT.indexOf(ext) >= 0) return "image";
    if (VIDEO_EXT.indexOf(ext) >= 0) return "video";
    if (OFFICE_EXT.indexOf(ext) >= 0) return "office";
    if (AUDIO_EXT.indexOf(ext) >= 0) return "audio";
    return "other";
  }

  function truncateBytes(str, maxBytes) {
    const encoder = new TextEncoder();
    let out = "";
    for (const ch of str) {
      const next = out + ch;
      if (encoder.encode(next).length > maxBytes) {
        return out + "…";
      }
      out = next;
    }
    return out;
  }

  function formatSize(bytes) {
    return formatUnit(bytes, false);
  }

  function formatSpeed(bps) {
    return formatUnit(bps, true) + "/s";
  }

  function formatUnit(n, isRate) {
    const value = Number(n) || 0;
    if (value < 1024) return Math.round(value) + " B";
    if (value < 1024 * 1024) return trimNum(value / 1024) + " KB";
    if (value < 1024 * 1024 * 1024) return trimNum(value / (1024 * 1024)) + " MB";
    return trimNum(value / (1024 * 1024 * 1024)) + " GB" + (isRate ? "" : "");
  }

  function trimNum(n) {
    return n >= 10 ? n.toFixed(1) : n.toFixed(2);
  }

  function formatDuration(ms) {
    const total = Math.max(0, Math.round((Number(ms) || 0) / 1000));
    const m = Math.floor(total / 60);
    const s = total % 60;
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }

  function formatClock(ts) {
    const d = new Date(ts);
    return pad(d.getHours()) + ":" + pad(d.getMinutes()) + ":" + pad(d.getSeconds());
  }

  function formatDateTime(ts) {
    const d = new Date(ts);
    return (
      d.getFullYear() +
      "-" +
      pad(d.getMonth() + 1) +
      "-" +
      pad(d.getDate()) +
      " " +
      pad(d.getHours()) +
      ":" +
      pad(d.getMinutes()) +
      ":" +
      pad(d.getSeconds())
    );
  }

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
})();
