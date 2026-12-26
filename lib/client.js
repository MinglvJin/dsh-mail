window.__ModuleLoader__.load({
	id: "@ander_kim/dsh-mail",
	factory: (require) => {
		var module = { exports: {} };
		(function (module, exports) {
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name2 in all)
    __defProp(target, name2, { get: all[name2], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client.js
var client_exports = {};
__export(client_exports, {
  apply: () => apply,
  inject: () => inject,
  name: () => name
});
module.exports = __toCommonJS(client_exports);
var import_react = __toESM(require("react"), 1);
var name = "dsh-mail-client";
var inject = ["slots", "locale", "layout", "connection"];
var PANEL_ID = "dsh-mail";
var NS = "mail";
var RPC_PREFIX = "/api";
var LOCALES = {
  zh: {
    panel: "邮件",
    title: "邮件",
    folders: "文件夹",
    inbox: "收件箱",
    sent: "已发送",
    drafts: "草稿",
    trash: "垃圾箱",
    junk: "垃圾邮件",
    archive: "归档",
    compose: "写邮件",
    reply: "回复",
    replyAll: "全部回复",
    forward: "转发",
    send: "发送",
    sentOk: "已发送",
    saving: "保存中…",
    sending: "发送中…",
    saved: "已保存",
    deleted: "已删除",
    moved: "已移动",
    refresh: "刷新",
    retry: "重试",
    search: "搜索邮件",
    empty: "这里还没有邮件",
    emptyHint: "同步后邮件会出现在这里",
    selectMail: "选择一封邮件以阅读",
    to: "收件人",
    cc: "抄送",
    subject: "主题",
    body: "正文",
    noAccount: "尚未配置邮件账户",
    noAccountHint: "前往设置填写 IMAP/SMTP 服务器与账号，即可开始收发邮件。",
    openSettings: "配置账户",
    settings: "邮件设置",
    account: "账户设置",
    displayName: "显示名称",
    emailAddr: "邮箱地址",
    imapHost: "IMAP 服务器",
    imapPort: "IMAP 端口",
    smtpHost: "SMTP 服务器",
    smtpPort: "SMTP 端口",
    password: "密码",
    login: "登录名",
    encryption: "加密",
    signature: "邮件签名",
    accountColor: "标识色",
    quickFill: "快捷配置",
    save: "保存",
    testConn: "测试连接",
    testing: "测试中…",
    testOk: "连接成功",
    testFail: "连接失败",
    back: "返回",
    loading: "加载中…",
    error: "出错了",
    requestFailed: "请求失败",
    unread: "未读",
    markRead: "标为已读",
    markUnread: "标为未读",
    star: "星标",
    unstar: "取消星标",
    delete: "删除",
    confirmDeleteAccount: "确认删除?",
    moveTo: "移动到…",
    attachments: "附件",
    downloading: "下载中…",
    downloadFailed: "下载失败",
    from: "发件人",
    toPrefix: "致: ",
    date: "时间",
    bcc: "密送",
    discard: "放弃",
    draft: "存草稿",
    htmlOff: "此邮件含 HTML 内容，已按纯文本显示",
    loadImages: "显示远程图片",
    noSubject: "(无主题)",
    unknownSender: "(未知发件人)",
    emptyBody: "(空邮件)",
    close: "关闭",
    all: "全部",
    unreadOnly: "仅未读",
    page: "第",
    pageUnit: "页",
    prev: "上一页",
    next: "下一页",
    accounts: "账户",
    allInboxes: "所有收件箱",
    messages: "封",
    accountsTitle: "账户管理",
    addAccount: "添加账户",
    editAccount: "编辑账户",
    edit: "编辑",
    cancel: "取消",
    setDefault: "设为默认",
    defaultTag: "默认",
    fromAccount: "发件账户",
    passwordOrCode: "密码 / 授权码",
    requiredFields: "邮箱地址与 IMAP 服务器为必填项",
    recipientRequired: "请至少填写一位收件人（收件人 / 抄送 / 密送）",
    settingsTitle: "设置",
    imageWhitelistTitle: "图片白名单",
    alwaysShowImages: "总是加载远程图片（不推荐）",
    whitelistHint: "白名单中的发件人，其邮件里的远程图片会自动加载。支持完整邮箱地址，或以 @ 开头的域名（如 @example.com）。",
    whitelistPlaceholder: "发件人邮箱或 @域名",
    whitelistEmpty: "白名单为空。在阅读邮件时点「信任此发件人」，或在此手动添加。",
    whitelistAdded: "已加入白名单",
    alwaysAllowSender: "信任此发件人（自动显示图片）",
    add: "添加",
    domainTag: "域名",
    addAttachment: "添加附件",
    insertImage: "插入图片",
    image: "图片",
    tooLarge: "超过 25MB 限制，已跳过",
    imagePasted: "已添加粘贴的图片",
    bodyPasteHint: "正文（可直接粘贴图片，或拖拽文件到此处）",
    partialError: "部分账户同步失败",
    sendShortcut: "⌘/Ctrl + Enter 发送",
    loadMore: "加载更多",
    loadingMore: "加载更多中…",
    searchHint: "搜索邮件或 from: / subject:",
    searching: "搜索中…",
    searchResult: "搜索结果",
    searchFallbackHint: "已本地筛选已加载邮件",
    clearSearch: "清除",
    remoteImagesBlocked: "出于隐私保护，已隐藏远程图片",
    noMore: "已加载全部邮件",
    download: "下载",
    ccBcc: "抄送 / 密送",
    allMessages: "全部邮件"
  },
  en: {
    panel: "Mail",
    title: "Mail",
    folders: "Folders",
    inbox: "Inbox",
    sent: "Sent",
    drafts: "Drafts",
    trash: "Trash",
    junk: "Junk",
    archive: "Archive",
    compose: "Compose",
    reply: "Reply",
    replyAll: "Reply all",
    forward: "Forward",
    send: "Send",
    sentOk: "Sent",
    saving: "Saving…",
    sending: "Sending…",
    saved: "Saved",
    deleted: "Deleted",
    moved: "Moved",
    refresh: "Refresh",
    retry: "Retry",
    search: "Search mail",
    empty: "No mail here",
    emptyHint: "Messages appear here after sync",
    selectMail: "Select a message to read",
    to: "To",
    cc: "Cc",
    subject: "Subject",
    body: "Body",
    noAccount: "No mail account configured",
    noAccountHint: "Open settings and fill in your IMAP/SMTP server and credentials to start.",
    openSettings: "Configure account",
    settings: "Mail settings",
    account: "Account",
    displayName: "Display name",
    emailAddr: "Email address",
    imapHost: "IMAP host",
    imapPort: "IMAP port",
    smtpHost: "SMTP host",
    smtpPort: "SMTP port",
    password: "Password",
    login: "Login",
    encryption: "Encryption",
    signature: "Signature",
    accountColor: "Accent color",
    quickFill: "Quick fill",
    save: "Save",
    testConn: "Test connection",
    testing: "Testing…",
    testOk: "Connected",
    testFail: "Connection failed",
    back: "Back",
    loading: "Loading…",
    error: "Error",
    requestFailed: "Request failed",
    unread: "Unread",
    markRead: "Mark read",
    markUnread: "Mark unread",
    star: "Star",
    unstar: "Unstar",
    delete: "Delete",
    confirmDeleteAccount: "Confirm?",
    moveTo: "Move to…",
    attachments: "Attachments",
    downloading: "Downloading…",
    downloadFailed: "Download failed",
    from: "From",
    toPrefix: "To: ",
    date: "Date",
    bcc: "Bcc",
    discard: "Discard",
    draft: "Save draft",
    htmlOff: "This message contains HTML; shown as plain text",
    loadImages: "Show remote images",
    noSubject: "(no subject)",
    unknownSender: "(Unknown sender)",
    emptyBody: "(Empty message)",
    close: "Close",
    all: "All",
    unreadOnly: "Unread",
    page: "Page",
    pageUnit: "",
    prev: "Prev",
    next: "Next",
    accounts: "Accounts",
    allInboxes: "All Inboxes",
    messages: "messages",
    accountsTitle: "Manage Accounts",
    addAccount: "Add Account",
    editAccount: "Edit Account",
    edit: "Edit",
    cancel: "Cancel",
    setDefault: "Set Default",
    defaultTag: "Default",
    fromAccount: "From",
    passwordOrCode: "Password / App code",
    requiredFields: "Email address and IMAP server are required",
    recipientRequired: "At least one recipient (To / Cc / Bcc) is required",
    settingsTitle: "Settings",
    imageWhitelistTitle: "Image Whitelist",
    alwaysShowImages: "Always load remote images (not recommended)",
    whitelistHint: "Remote images load automatically for senders on this list. Use a full email address, or a domain starting with @ (e.g. @example.com).",
    whitelistPlaceholder: "Sender email or @domain",
    whitelistEmpty: 'Whitelist is empty. Click "Trust this sender" while reading, or add one here.',
    whitelistAdded: "Added to whitelist",
    alwaysAllowSender: "Trust this sender (auto-load images)",
    add: "Add",
    domainTag: "domain",
    addAttachment: "Attach file",
    insertImage: "Insert image",
    image: "Image",
    tooLarge: "exceeds the 25MB limit and was skipped",
    imagePasted: "Pasted image added",
    bodyPasteHint: "Body (paste an image directly, or drag a file here)",
    partialError: "Some accounts failed to sync",
    sendShortcut: "⌘/Ctrl + Enter to send",
    loadMore: "Load more",
    loadingMore: "Loading more…",
    searchHint: "Search mail or from: / subject:",
    searching: "Searching…",
    searchResult: "Search results",
    searchFallbackHint: "Filtered loaded messages locally",
    clearSearch: "Clear",
    remoteImagesBlocked: "Remote images are blocked for privacy",
    noMore: "All messages loaded",
    download: "Download",
    ccBcc: "Cc / Bcc",
    allMessages: "All messages"
  }
};
var ACCOUNT_COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899"];
var PAGE_SIZE = 50;
function rpc(connection, endpoint, payload, timeout = 6e4) {
  if (!connection) return Promise.resolve({ ok: false, error: "no connection" });
  return connection.rpc.call(RPC_PREFIX, `dsh-mail/${endpoint}`, payload ?? {}, AbortSignal.timeout(timeout)).then((res) => {
    if (res && res.ok === true) {
      const v = res.value;
      return v && typeof v === "object" ? v : { ok: true };
    }
    const msg = res?.error?.message || res?.error?.code || "";
    return { ok: false, error: msg };
  }).catch((error) => ({ ok: false, error: String(error?.message ?? error) }));
}
function svgIcon(size, children, extraProps = {}) {
  const s = typeof size === "number" ? size : 16;
  return import_react.default.createElement(
    "svg",
    {
      width: s,
      height: s,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1.75,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      style: { display: "block", flexShrink: 0 },
      ...extraProps
    },
    ...Array.isArray(children) ? children : [children]
  );
}
function MailIcon({ size }) {
  return svgIcon(typeof size === "number" ? size : 18, [
    import_react.default.createElement("rect", { key: "r", x: 2.5, y: 4.5, width: 19, height: 15, rx: 2.5 }),
    import_react.default.createElement("path", { key: "p", d: "M3 6.5l8.2 5.7a1.5 1.5 0 0 0 1.6 0L21 6.5" })
  ]);
}
function Icon({ name: name2, size = 15, className, filled }) {
  const props = className ? { className } : {};
  switch (name2) {
    case "compose":
      return svgIcon(size, [
        import_react.default.createElement("path", { key: "1", d: "M12 20h9" }),
        import_react.default.createElement("path", { key: "2", d: "M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" })
      ], props);
    case "settings":
      return svgIcon(size, [
        import_react.default.createElement("circle", { key: "1", cx: 12, cy: 12, r: 3 }),
        import_react.default.createElement("path", { key: "2", d: "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" })
      ], props);
    case "close":
      return svgIcon(size, [
        import_react.default.createElement("path", { key: "1", d: "M18 6 6 18" }),
        import_react.default.createElement("path", { key: "2", d: "m6 6 12 12" })
      ], props);
    case "search":
      return svgIcon(size, [
        import_react.default.createElement("circle", { key: "1", cx: 11, cy: 11, r: 7 }),
        import_react.default.createElement("path", { key: "2", d: "m20 20-3.5-3.5" })
      ], props);
    case "refresh":
      return svgIcon(size, [
        import_react.default.createElement("path", { key: "1", d: "M21 12a9 9 0 1 1-2.64-6.36" }),
        import_react.default.createElement("path", { key: "2", d: "M21 3v6h-6" })
      ], props);
    case "unread":
      return svgIcon(size, [
        import_react.default.createElement("circle", { key: "1", cx: 12, cy: 12, r: 6, fill: filled ? "currentColor" : "none" })
      ], props);
    case "inbox":
      return svgIcon(size, [
        import_react.default.createElement("polyline", { key: "1", points: "22 12 16 12 14 15 10 15 8 12 2 12" }),
        import_react.default.createElement("path", { key: "2", d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" })
      ], props);
    case "sent":
      return svgIcon(size, [
        import_react.default.createElement("path", { key: "1", d: "m22 2-7 20-4-9-9-4Z" }),
        import_react.default.createElement("path", { key: "2", d: "M22 2 11 13" })
      ], props);
    case "drafts":
      return svgIcon(size, [
        import_react.default.createElement("path", { key: "1", d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" }),
        import_react.default.createElement("polyline", { key: "2", points: "14 2 14 8 20 8" }),
        import_react.default.createElement("line", { key: "3", x1: 8, y1: 13, x2: 16, y2: 13 }),
        import_react.default.createElement("line", { key: "4", x1: 8, y1: 17, x2: 13, y2: 17 })
      ], props);
    case "archive":
      return svgIcon(size, [
        import_react.default.createElement("rect", { key: "1", x: 2, y: 4, width: 20, height: 5, rx: 1.5 }),
        import_react.default.createElement("path", { key: "2", d: "M4 9v9a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9" }),
        import_react.default.createElement("path", { key: "3", d: "M10 13h4" })
      ], props);
    case "junk":
      return svgIcon(size, [
        import_react.default.createElement("circle", { key: "1", cx: 12, cy: 12, r: 9 }),
        import_react.default.createElement("line", { key: "2", x1: 12, y1: 8, x2: 12, y2: 12 }),
        import_react.default.createElement("line", { key: "3", x1: 12, y1: 16, x2: 12.01, y2: 16 })
      ], props);
    case "trash":
      return svgIcon(size, [
        import_react.default.createElement("polyline", { key: "1", points: "3 6 5 6 21 6" }),
        import_react.default.createElement("path", { key: "2", d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" })
      ], props);
    case "folder":
      return svgIcon(size, [
        import_react.default.createElement("path", { key: "1", d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" })
      ], props);
    case "layers":
      return svgIcon(size, [
        import_react.default.createElement("polygon", { key: "1", points: "12 2 2 7 12 12 22 7 12 2" }),
        import_react.default.createElement("polyline", { key: "2", points: "2 12 12 17 22 12" }),
        import_react.default.createElement("polyline", { key: "3", points: "2 17 12 22 22 17" })
      ], props);
    case "reply":
      return svgIcon(size, [
        import_react.default.createElement("polyline", { key: "1", points: "9 14 4 9 9 4" }),
        import_react.default.createElement("path", { key: "2", d: "M20 20v-7a4 4 0 0 0-4-4H4" })
      ], props);
    case "replyAll":
      return svgIcon(size, [
        import_react.default.createElement("polyline", { key: "1", points: "7 14 2 9 7 4" }),
        import_react.default.createElement("polyline", { key: "2", points: "12 14 7 9 12 4" }),
        import_react.default.createElement("path", { key: "3", d: "M22 20v-7a4 4 0 0 0-4-4H7" })
      ], props);
    case "forward":
      return svgIcon(size, [
        import_react.default.createElement("polyline", { key: "1", points: "15 14 20 9 15 4" }),
        import_react.default.createElement("path", { key: "2", d: "M4 20v-7a4 4 0 0 1 4-4h12" })
      ], props);
    case "star":
      return svgIcon(size, [
        import_react.default.createElement("polygon", {
          key: "1",
          points: "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2",
          fill: filled ? "currentColor" : "none"
        })
      ], props);
    case "paperclip":
      return svgIcon(size, [
        import_react.default.createElement("path", { key: "1", d: "m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48" })
      ], props);
    case "image":
      return svgIcon(size, [
        import_react.default.createElement("rect", { key: "1", x: 3, y: 3, width: 18, height: 18, rx: 2.5 }),
        import_react.default.createElement("circle", { key: "2", cx: 8.5, cy: 8.5, r: 1.5 }),
        import_react.default.createElement("polyline", { key: "3", points: "21 15 16 10 5 21" })
      ], props);
    case "download":
      return svgIcon(size, [
        import_react.default.createElement("path", { key: "1", d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
        import_react.default.createElement("polyline", { key: "2", points: "7 10 12 15 17 10" }),
        import_react.default.createElement("line", { key: "3", x1: 12, y1: 15, x2: 12, y2: 3 })
      ], props);
    case "file":
      return svgIcon(size, [
        import_react.default.createElement("path", { key: "1", d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" }),
        import_react.default.createElement("polyline", { key: "2", points: "14 2 14 8 20 8" })
      ], props);
    case "check":
      return svgIcon(size, [
        import_react.default.createElement("polyline", { key: "1", points: "20 6 9 17 4 12" })
      ], props);
    case "mailOpen":
      return svgIcon(size, [
        import_react.default.createElement("path", { key: "1", d: "M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0l8 6Z" }),
        import_react.default.createElement("path", { key: "2", d: "m22 10-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10" })
      ], props);
    case "back":
      return svgIcon(size, [
        import_react.default.createElement("path", { key: "1", d: "m15 18-6-6 6-6" })
      ], props);
    case "plus":
      return svgIcon(size, [
        import_react.default.createElement("line", { key: "1", x1: 12, y1: 5, x2: 12, y2: 19 }),
        import_react.default.createElement("line", { key: "2", x1: 5, y1: 12, x2: 19, y2: 12 })
      ], props);
    case "shield":
      return svgIcon(size, [
        import_react.default.createElement("path", { key: "1", d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" })
      ], props);
    case "alert":
      return svgIcon(size, [
        import_react.default.createElement("path", { key: "1", d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" }),
        import_react.default.createElement("line", { key: "2", x1: 12, y1: 9, x2: 12, y2: 13 }),
        import_react.default.createElement("line", { key: "3", x1: 12, y1: 17, x2: 12.01, y2: 17 })
      ], props);
    case "mail":
    default:
      return import_react.default.createElement(MailIcon, { size });
  }
}
var STYLE = `
.dshmail-panel{flex:1;min-width:0;min-height:0;display:flex;flex-direction:column;overflow:hidden}
.dshmail-overlay{
	flex:1;min-height:0;background:var(--dsw-alias-bg-base);
	display:flex;flex-direction:column;box-sizing:border-box;
	font-size:13.5px;color:var(--dsw-alias-label-primary);
	overflow:hidden;-webkit-font-smoothing:antialiased;
	--dm-text-secondary:color-mix(in srgb,var(--dsw-alias-label-primary) 64%,transparent);
	--dm-text-tertiary:color-mix(in srgb,var(--dsw-alias-label-primary) 46%,transparent);
	--dm-brand-soft:color-mix(in srgb,var(--dsw-alias-brand-primary) 12%,transparent);
	--dm-brand-softer:color-mix(in srgb,var(--dsw-alias-brand-primary) 6%,transparent);
	--dm-brand-ring:color-mix(in srgb,var(--dsw-alias-brand-primary) 22%,transparent);
	--dm-error-soft:color-mix(in srgb,var(--dsw-alias-state-error-primary) 11%,transparent);
	--dm-hover:color-mix(in srgb,var(--dsw-alias-label-primary) 5.5%,transparent);
	--dm-active:color-mix(in srgb,var(--dsw-alias-label-primary) 9%,transparent);
	--dm-ease:cubic-bezier(0.2,0,0,1);
}
.dshmail-overlay *,.dshmail-overlay *::before,.dshmail-overlay *::after{box-sizing:border-box}

/* 滚动条 */
.dshmail-overlay ::-webkit-scrollbar{width:6px;height:6px}
.dshmail-overlay ::-webkit-scrollbar-track{background:transparent}
.dshmail-overlay ::-webkit-scrollbar-thumb{background:color-mix(in srgb,var(--dsw-alias-label-primary) 16%,transparent);border-radius:99px}
.dshmail-overlay ::-webkit-scrollbar-thumb:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 28%,transparent)}

/* 顶部工具栏 */
.dshmail-top{
	display:flex;align-items:center;gap:10px;padding:0 16px;height:48px;min-height:48px;
	border-bottom:1px solid var(--dsw-alias-border-l1);
	background:var(--dsw-alias-bg-layer-1);
	user-select:none;
}
.dshmail-top-brand{display:inline-flex;align-items:center;gap:9px}
.dshmail-top-logo{
	width:28px;height:28px;border-radius:8px;
	background:var(--dm-brand-soft);color:var(--dsw-alias-brand-primary);
	display:inline-flex;align-items:center;justify-content:center;
}
.dshmail-top h1{font-size:15px;font-weight:600;letter-spacing:-0.01em;margin:0;flex:none}
.dshmail-top .spacer{flex:1}
.dshmail-top-actions{display:inline-flex;align-items:center;gap:6px}

/* 按钮体系 */
.dshmail-btn{
	height:32px;padding:0 12px;border-radius:9px;
	border:1px solid var(--dsw-alias-border-l1);
	background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);
	font-size:12.5px;font-weight:500;cursor:pointer;
	transition:background 140ms var(--dm-ease),border-color 140ms var(--dm-ease),color 140ms var(--dm-ease),box-shadow 140ms var(--dm-ease),transform 120ms var(--dm-ease);
	display:inline-flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap;
	font-family:inherit;line-height:1;
}
.dshmail-btn:hover:not(:disabled){background:var(--dsw-alias-bg-overlay);border-color:var(--dsw-alias-border-l2)}
.dshmail-btn:active:not(:disabled){transform:scale(0.985)}
.dshmail-btn:focus-visible{outline:none;box-shadow:0 0 0 2.5px var(--dm-brand-ring);border-color:var(--dsw-alias-brand-primary)}
.dshmail-btn:disabled{opacity:.42;cursor:not-allowed}
.dshmail-btn.primary{
	background:var(--dsw-alias-brand-primary);border-color:transparent;color:#fff;
	box-shadow:0 1px 2px rgba(0,0,0,.14);
}
.dshmail-btn.primary:hover:not(:disabled){filter:brightness(1.06);background:var(--dsw-alias-brand-primary);border-color:transparent}
.dshmail-btn.ghost{background:transparent;border-color:transparent;color:var(--dm-text-secondary)}
.dshmail-btn.ghost:hover:not(:disabled){background:var(--dm-hover);color:var(--dsw-alias-label-primary);border-color:transparent}
.dshmail-btn.ghost.active{background:var(--dm-brand-soft);color:var(--dsw-alias-brand-primary)}
.dshmail-btn.danger{border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 40%,transparent);color:var(--dsw-alias-state-error-primary);background:var(--dm-error-soft)}
.dshmail-btn.danger:hover:not(:disabled){background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 18%,transparent);border-color:var(--dsw-alias-state-error-primary)}
.dshmail-btn.ghost-danger{background:transparent;border-color:transparent;color:var(--dm-text-secondary)}
.dshmail-btn.ghost-danger:hover:not(:disabled){background:var(--dm-error-soft);color:var(--dsw-alias-state-error-primary)}
.dshmail-btn.sm{height:28px;padding:0 10px;font-size:12px;border-radius:8px}
.dshmail-btn.xs{height:25px;padding:0 8px;font-size:11.5px;border-radius:7px}
.dshmail-icon-btn{width:32px;height:32px;padding:0}
.dshmail-icon-btn.sm{width:28px;height:28px;padding:0}

/* 三栏主体与拖拽分隔条 */
.dshmail-body{flex:1;display:flex;min-height:0;overflow:hidden}
.dshmail-cols{flex:1;display:grid;min-height:0;min-width:0}
.dshmail-col{min-height:0;min-width:0;display:flex;flex-direction:column;overflow:hidden}
.dshmail-splitter{
	width:5px;cursor:col-resize;background:transparent;position:relative;z-index:2;
	display:flex;align-items:stretch;justify-content:center;
}
.dshmail-splitter::after{
	content:"";width:1px;background:var(--dsw-alias-border-l1);
	transition:width 140ms var(--dm-ease),background 140ms var(--dm-ease);
}
.dshmail-splitter:hover::after,.dshmail-splitter:active::after{
	width:2px;background:var(--dsw-alias-brand-primary);
}

/* 左侧栏（账户 + 文件夹） */
.dshmail-accounts-col{
	background:var(--dsw-alias-bg-layer-1);
	overflow-y:auto;padding:10px 8px 16px;gap:2px;
}
.dshmail-nav-section{
	padding:10px 10px 5px;font-size:11px;font-weight:600;
	letter-spacing:0.04em;text-transform:uppercase;
	color:var(--dm-text-tertiary);user-select:none;
}
.dshmail-nav-section.sep{margin-top:8px;padding-top:12px;border-top:1px solid var(--dsw-alias-border-l1)}
.dshmail-acct-list,.dshmail-folders{display:flex;flex-direction:column;gap:2px}
.dshmail-nav-item{
	position:relative;display:flex;align-items:center;gap:9px;
	padding:7px 10px;border-radius:9px;cursor:pointer;
	color:var(--dsw-alias-label-primary);font-size:13px;font-weight:450;
	transition:background 140ms var(--dm-ease),color 140ms var(--dm-ease);
	user-select:none;min-width:0;border:none;background:transparent;text-align:left;width:100%;font-family:inherit;
}
.dshmail-nav-item:hover{background:var(--dm-hover)}
.dshmail-nav-item:focus-visible{outline:none;box-shadow:0 0 0 2px var(--dm-brand-ring)}
.dshmail-nav-item.on{
	background:var(--dm-brand-soft);color:var(--dsw-alias-brand-primary);font-weight:600;
}
.dshmail-nav-item.on::before{
	content:"";position:absolute;left:0;top:7px;bottom:7px;width:3px;border-radius:0 3px 3px 0;
	background:var(--dsw-alias-brand-primary);
}
.dshmail-nav-icon{
	width:20px;height:20px;display:inline-flex;align-items:center;justify-content:center;
	color:var(--dm-text-secondary);flex:none;transition:color 140ms var(--dm-ease);
}
.dshmail-nav-item.on .dshmail-nav-icon{color:var(--dsw-alias-brand-primary)}
.dshmail-nav-avatar{
	width:22px;height:22px;border-radius:7px;color:#fff;
	display:inline-flex;align-items:center;justify-content:center;
	font-weight:600;font-size:11px;flex:none;letter-spacing:0;
	box-shadow:inset 0 0 0 1px rgba(255,255,255,.16);
}
.dshmail-nav-label{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dshmail-nav-sub{font-size:11px;color:var(--dm-text-tertiary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:block;font-weight:400;margin-top:1px}
.dshmail-nav-text{flex:1;min-width:0;display:flex;flex-direction:column}

/* 中栏：列表区 */
.dshmail-list-col{background:var(--dsw-alias-bg-base)}
.dshmail-listhead{
	padding:0 12px;height:48px;min-height:48px;border-bottom:1px solid var(--dsw-alias-border-l1);
	display:flex;gap:6px;align-items:center;background:var(--dsw-alias-bg-base);
}
.dshmail-search-wrap{
	flex:1;min-width:0;position:relative;display:flex;align-items:center;
}
.dshmail-search-ico{
	position:absolute;left:10px;color:var(--dm-text-tertiary);pointer-events:none;
	display:inline-flex;align-items:center;
}
.dshmail-search{
	width:100%;height:32px;padding:0 28px 0 32px;border-radius:9px;
	border:1px solid var(--dsw-alias-border-l1);
	background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);
	font-size:12.5px;outline:none;font-family:inherit;
	transition:border-color 140ms var(--dm-ease),background 140ms var(--dm-ease),box-shadow 140ms var(--dm-ease);
}
.dshmail-search::placeholder{color:var(--dm-text-tertiary)}
.dshmail-search:focus{
	background:var(--dsw-alias-bg-base);border-color:var(--dsw-alias-brand-primary);
	box-shadow:0 0 0 3px var(--dm-brand-ring);
}
.dshmail-search-clear{
	position:absolute;right:5px;width:22px;height:22px;border-radius:6px;
	border:none;background:transparent;color:var(--dm-text-tertiary);
	cursor:pointer;display:inline-flex;align-items:center;justify-content:center;
	transition:background 120ms var(--dm-ease),color 120ms var(--dm-ease);
}
.dshmail-search-clear:hover{background:var(--dm-hover);color:var(--dsw-alias-label-primary)}
.dshmail-search-banner{
	display:flex;align-items:center;justify-content:space-between;gap:8px;
	padding:6px 12px;font-size:11.5px;color:var(--dm-text-secondary);
	background:var(--dsw-alias-bg-layer-1);border-bottom:1px solid var(--dsw-alias-border-l1);
}
.dshmail-search-banner-text{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dshmail-list{flex:1;overflow-y:auto;min-height:0}
.dshmail-listfoot{
	display:flex;align-items:center;justify-content:space-between;gap:8px;
	padding:8px 12px;border-top:1px solid var(--dsw-alias-border-l1);
	background:var(--dsw-alias-bg-layer-1);font-size:11.5px;color:var(--dm-text-secondary);
	min-height:36px;
}

/* 列表行 */
.dshmail-row{
	padding:11px 14px 11px 22px;border-bottom:1px solid var(--dsw-alias-border-l1);
	cursor:pointer;display:flex;flex-direction:column;gap:4px;position:relative;
	transition:background 130ms var(--dm-ease);
	user-select:none;
}
.dshmail-row.unread{background:var(--dm-brand-softer)}
.dshmail-row:hover{background:var(--dsw-alias-bg-layer-1)}
.dshmail-row.on{background:var(--dm-brand-soft)}
.dshmail-row.on::before{
	content:"";position:absolute;left:0;top:0;bottom:0;width:3px;
	background:var(--dsw-alias-brand-primary);
}
.dshmail-row .l1{display:flex;align-items:center;gap:6px;min-width:0}
.dshmail-row .l2{display:flex;align-items:center;gap:6px;min-width:0}
.dshmail-dot{
	position:absolute;left:8px;top:16px;width:7px;height:7px;border-radius:50%;
	background:var(--dsw-alias-brand-primary);
}
.dshmail-row .from{
	font-size:13.5px;font-weight:500;color:var(--dm-text-secondary);
	overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;min-width:0;
}
.dshmail-row.unread .from{font-weight:650;color:var(--dsw-alias-label-primary)}
.dshmail-row .date{
	font-size:11px;color:var(--dm-text-tertiary);flex:none;
	font-variant-numeric:tabular-nums;
}
.dshmail-row.unread .date{color:var(--dsw-alias-brand-primary);font-weight:500}
.dshmail-row .subj{
	font-size:12.5px;color:var(--dm-text-secondary);
	overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;min-width:0;
}
.dshmail-row.unread .subj{color:var(--dsw-alias-label-primary);font-weight:550}
.dshmail-row-meta{display:inline-flex;align-items:center;gap:5px;flex:none}
.dshmail-row-att{color:var(--dm-text-tertiary);display:inline-flex;align-items:center}
.dshmail-row-acct{
	display:inline-flex;align-items:center;gap:4px;
	font-size:10.5px;font-weight:500;color:var(--dm-text-secondary);
	background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-l1);
	border-radius:99px;padding:1px 6px;flex:none;max-width:96px;
}
.dshmail-row-acct-dot{width:6px;height:6px;border-radius:50%;flex:none}
.dshmail-row-acct-name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dshmail-star-btn{
	background:transparent;border:none;padding:2px;margin:-2px;border-radius:5px;
	color:var(--dm-text-tertiary);cursor:pointer;display:inline-flex;align-items:center;justify-content:center;
	opacity:0;transition:opacity 130ms var(--dm-ease),color 130ms var(--dm-ease),transform 120ms var(--dm-ease);
}
.dshmail-row:hover .dshmail-star-btn,.dshmail-star-btn.on,.dshmail-star-btn:focus-visible{opacity:1}
.dshmail-star-btn:hover{color:var(--dsw-alias-state-warn-primary);transform:scale(1.1)}
.dshmail-star-btn.on{color:var(--dsw-alias-state-warn-primary)}

/* 加载更多与骨架屏 */
.dshmail-loadmore-wrap{padding:12px 14px;display:flex;justify-content:center}
.dshmail-loadmore-btn{
	width:100%;height:34px;border-radius:9px;
	border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);
	color:var(--dm-text-secondary);font-size:12.5px;font-weight:500;cursor:pointer;
	display:inline-flex;align-items:center;justify-content:center;gap:7px;font-family:inherit;
	transition:background 140ms var(--dm-ease),border-color 140ms var(--dm-ease),color 140ms var(--dm-ease);
}
.dshmail-loadmore-btn:hover:not(:disabled){background:var(--dsw-alias-bg-overlay);border-color:var(--dsw-alias-border-l2);color:var(--dsw-alias-label-primary)}
.dshmail-loadmore-btn:disabled{opacity:.55;cursor:wait}
.dshmail-skel-row{padding:12px 14px 12px 22px;border-bottom:1px solid var(--dsw-alias-border-l1);display:flex;flex-direction:column;gap:8px}
.dshmail-skel-bar{
	height:11px;border-radius:6px;
	background:linear-gradient(90deg,var(--dsw-alias-bg-layer-1) 25%,var(--dsw-alias-bg-layer-2) 50%,var(--dsw-alias-bg-layer-1) 75%);
	background-size:200% 100%;animation:dshmail-shimmer 1.4s ease-in-out infinite;
}
.dshmail-spin{animation:dshmail-rotate 0.8s linear infinite}
.dshmail-spinner{
	width:20px;height:20px;border-radius:50%;
	border:2px solid var(--dsw-alias-border-l2);
	border-top-color:var(--dsw-alias-brand-primary);
	animation:dshmail-rotate 0.75s linear infinite;flex:none;
}
.dshmail-spinner.sm{width:13px;height:13px;border-width:1.75px}

/* 右栏：阅读窗格 */
.dshmail-read{background:var(--dsw-alias-bg-base);overflow-y:auto;display:flex;flex-direction:column;min-height:0}
.dshmail-read-toolbar{
	display:flex;align-items:center;gap:4px;padding:0 18px;min-height:48px;
	border-bottom:1px solid var(--dsw-alias-border-l1);
	background:var(--dsw-alias-bg-layer-1);flex-wrap:wrap;
}
.dshmail-btn-group{
	display:inline-flex;align-items:center;gap:2px;
	background:var(--dsw-alias-bg-base);border:1px solid var(--dsw-alias-border-l1);
	border-radius:9px;padding:2px;
}
.dshmail-btn-group .dshmail-btn{height:25px;border:none;border-radius:7px;padding:0 9px;background:transparent;color:var(--dsw-alias-label-primary)}
.dshmail-btn-group .dshmail-btn:hover:not(:disabled){background:var(--dm-hover)}
.dshmail-tool-sep{width:1px;height:18px;background:var(--dsw-alias-border-l1);margin:0 4px}
.dshmail-move-select{
	height:31px;padding:0 24px 0 10px;border-radius:9px;
	border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-base);
	color:var(--dm-text-secondary);font-size:12px;font-family:inherit;cursor:pointer;outline:none;
	transition:border-color 140ms var(--dm-ease),color 140ms var(--dm-ease);
	max-width:144px;
}
.dshmail-move-select:hover,.dshmail-move-select:focus{border-color:var(--dsw-alias-border-l2);color:var(--dsw-alias-label-primary)}
.dshmail-readhead{
	padding:18px 24px 16px;border-bottom:1px solid var(--dsw-alias-border-l1);
	background:var(--dsw-alias-bg-base);
}
.dshmail-readhead .subj{
	font-size:18px;font-weight:650;line-height:1.35;letter-spacing:-0.015em;
	margin:0 0 14px;color:var(--dsw-alias-label-primary);word-break:break-word;
}
.dshmail-sender-card{display:flex;align-items:flex-start;gap:12px}
.dshmail-sender-avatar{
	width:36px;height:36px;border-radius:11px;color:#fff;
	display:flex;align-items:center;justify-content:center;
	font-weight:650;font-size:14px;flex:none;margin-top:1px;
	box-shadow:inset 0 0 0 1px rgba(255,255,255,.16);
}
.dshmail-sender-meta{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px}
.dshmail-sender-top{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}
.dshmail-sender-name{font-size:13.5px;font-weight:600;color:var(--dsw-alias-label-primary)}
.dshmail-sender-addr{font-size:12px;color:var(--dm-text-tertiary);word-break:break-all}
.dshmail-sender-date{margin-left:auto;font-size:11.5px;color:var(--dm-text-tertiary);font-variant-numeric:tabular-nums;white-space:nowrap}
.dshmail-meta-line{font-size:12px;color:var(--dm-text-secondary);line-height:1.45;word-break:break-word}
.dshmail-meta-key{color:var(--dm-text-tertiary);margin-right:4px}

/* 阅读附件卡片 */
.dshmail-read-atts{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px;padding-top:12px;border-top:1px solid var(--dsw-alias-border-l1)}
.dshmail-read-att{
	display:inline-flex;align-items:center;gap:10px;padding:7px 11px;
	border:1px solid var(--dsw-alias-border-l1);border-radius:10px;
	background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);
	font-size:12.5px;cursor:pointer;max-width:260px;text-align:left;font-family:inherit;
	transition:background 140ms var(--dm-ease),border-color 140ms var(--dm-ease),box-shadow 140ms var(--dm-ease);
}
.dshmail-read-att:hover:not(:disabled){
	background:var(--dsw-alias-bg-layer-2);border-color:var(--dsw-alias-border-l2);
	box-shadow:0 2px 6px rgba(0,0,0,.06);
}
.dshmail-read-att:disabled{opacity:.6;cursor:wait}
.dshmail-read-att-ico{
	width:28px;height:28px;border-radius:7px;
	background:var(--dm-brand-soft);color:var(--dsw-alias-brand-primary);
	display:inline-flex;align-items:center;justify-content:center;flex:none;
}
.dshmail-read-att-info{min-width:0;flex:1;display:flex;flex-direction:column;gap:1px}
.dshmail-read-att .fn{font-weight:500;font-size:12.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dshmail-read-att .sz{font-size:11px;color:var(--dm-text-tertiary)}
.dshmail-read-att-dl{color:var(--dm-text-tertiary);flex:none;display:inline-flex;align-items:center;transition:color 140ms var(--dm-ease)}
.dshmail-read-att:hover:not(:disabled) .dshmail-read-att-dl{color:var(--dsw-alias-brand-primary)}

/* 阅读正文 */
.dshmail-readbody{
	padding:20px 24px 28px;flex:1;min-height:0;display:flex;flex-direction:column;
	background:var(--dsw-alias-bg-base);
}
.dshmail-readtext{
	max-width:760px;white-space:pre-wrap;word-break:break-word;
	line-height:1.7;font-size:14px;color:var(--dsw-alias-label-primary);
}
.dshmail-html-wrap{flex:1;display:flex;flex-direction:column;min-height:0;gap:10px}
.dshmail-img-banner{
	display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:10px;
	background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);
	font-size:12px;color:var(--dm-text-secondary);flex-wrap:wrap;
}
.dshmail-img-banner-text{display:inline-flex;align-items:center;gap:7px;flex:1;min-width:160px}
.dshmail-img-banner-actions{display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap}
.dshmail-readbody iframe{
	border:1px solid var(--dsw-alias-border-l1);border-radius:10px;
	width:100%;flex:1;min-height:480px;background:#fff;
}
.dshmail-back-btn{display:none}

/* 空态 */
.dshmail-empty{
	flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;
	gap:10px;text-align:center;padding:32px 24px;color:var(--dm-text-secondary);
}
.dshmail-empty-well{
	width:56px;height:56px;border-radius:16px;
	background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);
	color:var(--dm-text-tertiary);display:flex;align-items:center;justify-content:center;
	margin-bottom:2px;
}
.dshmail-empty-well.brand{background:var(--dm-brand-soft);border-color:transparent;color:var(--dsw-alias-brand-primary)}
.dshmail-empty-well.error{background:var(--dm-error-soft);border-color:transparent;color:var(--dsw-alias-state-error-primary)}
.dshmail-empty-title{font-size:14.5px;font-weight:600;color:var(--dsw-alias-label-primary)}
.dshmail-empty .hint{font-size:12.5px;color:var(--dm-text-tertiary);max-width:340px;line-height:1.55;word-break:break-word}

/* Toast */
.dshmail-toast{
	position:fixed;bottom:24px;left:50%;transform:translateX(-50%);
	background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);
	border:1px solid var(--dsw-alias-border-l2);border-radius:11px;
	padding:9px 16px;font-size:13px;font-weight:500;
	box-shadow:0 10px 30px rgba(0,0,0,.22),0 2px 6px rgba(0,0,0,.08);
	z-index:70;max-width:min(520px,90vw);word-break:break-word;
	display:inline-flex;align-items:center;gap:8px;
	animation:dshmail-toast-in 180ms var(--dm-ease);
}
.dshmail-toast.err{
	border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 55%,transparent);
	color:var(--dsw-alias-state-error-primary);
	background:var(--dsw-alias-bg-layer-1);
}

/* 弹窗（撰写 / 设置） */
.dshmail-modal-mask{
	position:fixed;inset:0;background:rgba(0,0,0,.42);backdrop-filter:blur(4px);
	z-index:65;display:flex;align-items:center;justify-content:center;padding:24px;
	animation:dshmail-fade-in 150ms var(--dm-ease);
}
.dshmail-modal{
	width:660px;max-width:100%;max-height:calc(100vh - 80px);
	background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l2);
	border-radius:14px;box-shadow:0 24px 64px rgba(0,0,0,.32),0 4px 16px rgba(0,0,0,.12);
	display:flex;flex-direction:column;overflow:hidden;
	animation:dshmail-modal-in 170ms var(--dm-ease);
}
.dshmail-modal .head{
	display:flex;align-items:center;gap:9px;padding:14px 18px;
	border-bottom:1px solid var(--dsw-alias-border-l1);
	background:var(--dsw-alias-bg-layer-1);font-weight:600;font-size:14.5px;
}
.dshmail-modal .head .spacer{flex:1}
.dshmail-modal .content{padding:18px;overflow-y:auto;display:flex;flex-direction:column;gap:14px}
.dshmail-field{display:flex;flex-direction:column;gap:5px}
.dshmail-field label{font-size:12px;font-weight:500;color:var(--dm-text-secondary)}
.dshmail-input{
	height:34px;padding:0 11px;border-radius:9px;
	border:1px solid var(--dsw-alias-border-l1);
	background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);
	font-size:13px;outline:none;width:100%;font-family:inherit;
	transition:border-color 140ms var(--dm-ease),box-shadow 140ms var(--dm-ease);
}
.dshmail-input::placeholder{color:var(--dm-text-tertiary)}
.dshmail-input:focus{border-color:var(--dsw-alias-brand-primary);box-shadow:0 0 0 3px var(--dm-brand-ring)}
.dshmail-textarea{
	min-height:210px;padding:12px;border-radius:10px;
	border:1px solid var(--dsw-alias-border-l1);
	background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);
	font-size:13.5px;outline:none;width:100%;resize:vertical;
	font-family:inherit;line-height:1.6;
	transition:border-color 140ms var(--dm-ease),box-shadow 140ms var(--dm-ease),background 140ms var(--dm-ease);
}
.dshmail-textarea::placeholder{color:var(--dm-text-tertiary)}
.dshmail-textarea:focus{border-color:var(--dsw-alias-brand-primary);box-shadow:0 0 0 3px var(--dm-brand-ring)}
.dshmail-textarea.dragover{
	border-color:var(--dsw-alias-brand-primary);border-style:dashed;
	box-shadow:0 0 0 3px var(--dm-brand-ring);background:var(--dm-brand-softer);
}
.dshmail-row2{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.dshmail-actions{
	display:flex;align-items:center;justify-content:flex-end;gap:8px;
	padding:12px 18px;border-top:1px solid var(--dsw-alias-border-l1);
	background:var(--dsw-alias-bg-layer-1);
}
.dshmail-kbd{
	font-size:11.5px;color:var(--dm-text-tertiary);margin-right:auto;
	padding:3px 7px;border-radius:6px;background:var(--dsw-alias-bg-base);border:1px solid var(--dsw-alias-border-l1);
}

/* 撰写附件 chip */
.dshmail-to-row{display:flex;gap:8px;align-items:center}
.dshmail-att-tools{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.dshmail-att-list{display:flex;flex-wrap:wrap;gap:8px}
.dshmail-att-chip{
	display:inline-flex;align-items:center;gap:7px;padding:5px 8px 5px 10px;
	border:1px solid var(--dsw-alias-border-l1);border-radius:9px;
	font-size:12px;background:var(--dsw-alias-bg-base);max-width:280px;
}
.dshmail-att-chip-ico{color:var(--dsw-alias-brand-primary);display:inline-flex;flex:none}
.dshmail-att-chip-name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:500}
.dshmail-att-chip-sz{color:var(--dm-text-tertiary);font-size:11px;flex:none}
.dshmail-att-x{
	width:20px;height:20px;border-radius:6px;border:none;background:transparent;
	color:var(--dm-text-tertiary);cursor:pointer;display:inline-flex;align-items:center;justify-content:center;flex:none;
	transition:background 120ms var(--dm-ease),color 120ms var(--dm-ease);
}
.dshmail-att-x:hover{background:var(--dm-error-soft);color:var(--dsw-alias-state-error-primary)}

/* 设置弹窗内部：账户卡片、编辑器卡片、白名单 */
.dshmail-tabs{
	display:flex;gap:4px;padding:8px 18px 0;border-bottom:1px solid var(--dsw-alias-border-l1);
	background:var(--dsw-alias-bg-layer-1);
}
.dshmail-tab{
	background:none;border:none;border-bottom:2px solid transparent;margin-bottom:-1px;
	padding:8px 14px 10px;color:var(--dm-text-secondary);font-size:13px;font-weight:500;
	cursor:pointer;font-family:inherit;transition:color 140ms var(--dm-ease),border-color 140ms var(--dm-ease);
}
.dshmail-tab:hover{color:var(--dsw-alias-label-primary)}
.dshmail-tab.on{color:var(--dsw-alias-brand-primary);font-weight:600;border-bottom-color:var(--dsw-alias-brand-primary)}
.dshmail-acct-row{
	display:flex;align-items:center;gap:12px;padding:12px 14px;
	border:1px solid var(--dsw-alias-border-l1);border-radius:12px;
	background:var(--dsw-alias-bg-base);
	transition:border-color 140ms var(--dm-ease),box-shadow 140ms var(--dm-ease);
}
.dshmail-acct-row:hover{border-color:var(--dsw-alias-border-l2)}
.dshmail-acct-avatar{
	width:38px;height:38px;border-radius:11px;color:#fff;
	display:flex;align-items:center;justify-content:center;
	font-weight:650;font-size:15px;flex:none;
	box-shadow:inset 0 0 0 1px rgba(255,255,255,.16);
}
.dshmail-acct-info{flex:1;min-width:0}
.dshmail-acct-name{font-weight:600;font-size:13.5px;display:flex;align-items:center;gap:6px;margin-bottom:2px}
.dshmail-acct-mail{font-size:12px;color:var(--dm-text-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dshmail-acct-badge{
	font-size:10.5px;font-weight:600;padding:2px 7px;border-radius:99px;
	background:var(--dm-brand-soft);color:var(--dsw-alias-brand-primary);
}
.dshmail-acct-btns{display:inline-flex;align-items:center;gap:6px;flex:none}
.dshmail-acct-edit{display:flex;flex-direction:column;gap:14px}
.dshmail-form-card{
	padding:14px;border-radius:11px;border:1px solid var(--dsw-alias-border-l1);
	background:var(--dsw-alias-bg-base);display:flex;flex-direction:column;gap:11px;
}
.dshmail-section-title{
	font-weight:650;font-size:11.5px;letter-spacing:0.04em;text-transform:uppercase;
	color:var(--dm-text-tertiary);margin:0;
}
.dshmail-presets{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.dshmail-colors{display:flex;align-items:center;gap:9px;padding:2px 0}
.dshmail-swatch{
	width:22px;height:22px;border-radius:50%;border:2px solid transparent;cursor:pointer;padding:0;
	transition:transform 130ms var(--dm-ease),box-shadow 130ms var(--dm-ease);
}
.dshmail-swatch:hover{transform:scale(1.12)}
.dshmail-swatch.on{border-color:var(--dsw-alias-bg-base);box-shadow:0 0 0 2px var(--dsw-alias-label-primary);transform:scale(1.1)}
.dshmail-toggle-card{
	display:flex;align-items:center;justify-content:space-between;gap:12px;
	padding:12px 14px;border-radius:11px;border:1px solid var(--dsw-alias-border-l1);
	background:var(--dsw-alias-bg-base);cursor:pointer;font-size:13px;font-weight:500;
}
.dshmail-toggle-card input{width:16px;height:16px;accent-color:var(--dsw-alias-brand-primary);cursor:pointer}
.dshmail-wl-hint{font-size:12px;color:var(--dm-text-secondary);line-height:1.6}
.dshmail-wl-empty{
	font-size:12.5px;color:var(--dm-text-tertiary);padding:20px;text-align:center;
	border:1px dashed var(--dsw-alias-border-l2);border-radius:10px;
}
.dshmail-wl-list{display:flex;flex-direction:column;gap:6px}
.dshmail-wl-row{
	display:flex;align-items:center;gap:8px;padding:9px 12px;
	border:1px solid var(--dsw-alias-border-l1);border-radius:10px;background:var(--dsw-alias-bg-base);
}
.dshmail-wl-addr{flex:1;font-size:13px;display:flex;align-items:center;gap:7px;min-width:0;overflow:hidden;text-overflow:ellipsis}
.dshmail-wl-tag{
	font-size:10.5px;font-weight:500;padding:2px 7px;border-radius:99px;
	background:var(--dsw-alias-bg-layer-2);color:var(--dm-text-secondary);flex:none;
}

@keyframes dshmail-rotate{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
@keyframes dshmail-shimmer{0%{background-position:200% 0}100%{background-position:-200% 0}}
@keyframes dshmail-fade-in{from{opacity:0}to{opacity:1}}
@keyframes dshmail-modal-in{from{opacity:0;transform:translateY(8px) scale(0.985)}to{opacity:1;transform:translateY(0) scale(1)}}
@keyframes dshmail-toast-in{from{opacity:0;transform:translate(-50%,10px)}to{opacity:1;transform:translate(-50%,0)}}

@media (prefers-reduced-motion: reduce){
	.dshmail-overlay *,.dshmail-overlay *::before,.dshmail-overlay *::after{
		animation-duration:0.01ms !important;animation-iteration-count:1 !important;transition-duration:0.01ms !important;
	}
}
@media (max-width:900px){
	.dshmail-cols{grid-template-columns:188px 1fr !important}
	.dshmail-splitter{display:none}
	.dshmail-col.dshmail-accounts-col{border-right:1px solid var(--dsw-alias-border-l1)}
	.dshmail-read{display:none}
	.dshmail-cols.reading{grid-template-columns:188px 1fr !important}
	.dshmail-cols.reading .dshmail-list-col{display:none}
	.dshmail-cols.reading .dshmail-read{display:flex}
	.dshmail-cols.reading .dshmail-back-btn{display:inline-flex}
}
@media (max-width:640px){
	.dshmail-cols{grid-template-columns:1fr !important}
	.dshmail-accounts-col{display:none}
	.dshmail-cols.reading{grid-template-columns:1fr !important}
	.dshmail-readhead,.dshmail-readbody{padding-left:16px;padding-right:16px}
	.dshmail-row2{grid-template-columns:1fr}
}
`;
function ensureStyle() {
  if (document.querySelector('style[data-plugin="dsh-mail"]')) return () => {
  };
  const tag = document.createElement("style");
  tag.dataset.plugin = "dsh-mail";
  tag.textContent = STYLE;
  document.head.append(tag);
  return () => tag.remove();
}
var FOLDER_LABEL = {
  inbox: "inbox",
  sent: "sent",
  "sent items": "sent",
  "sent messages": "sent",
  "已发送": "sent",
  drafts: "drafts",
  "草稿箱": "drafts",
  "草稿": "drafts",
  trash: "trash",
  deleted: "trash",
  "deleted items": "trash",
  "已删除": "trash",
  junk: "junk",
  spam: "junk",
  "垃圾邮件": "junk",
  archive: "archive",
  "归档": "archive"
};
var FOLDER_ICON_NAME = {
  inbox: "inbox",
  sent: "sent",
  drafts: "drafts",
  trash: "trash",
  junk: "junk",
  archive: "archive"
};
function folderKind(f) {
  if (!f) return "";
  const k1 = FOLDER_LABEL[String(f.desc || "").toLowerCase()];
  if (k1) return k1;
  return FOLDER_LABEL[String(f.name || "").toLowerCase()] || "";
}
function isSentOrDraftFolder(folderName, folders) {
  const found = (folders || []).find((f) => f.name === folderName);
  const kind = folderKind(found || { name: folderName });
  return kind === "sent" || kind === "drafts";
}
function fmtSize(n) {
  const v = Number(n) || 0;
  if (v < 1024) return `${v} B`;
  if (v < 1048576) return `${(v / 1024).toFixed(1)} KB`;
  return `${(v / 1048576).toFixed(1)} MB`;
}
function parseParty(raw, fallback = "") {
  const s = String(raw || "").trim();
  if (!s) return { name: fallback, email: "", initial: (fallback || "?").charAt(0).toUpperCase() };
  const m = s.match(/^(.+?)\s*<([^<>]+)>$/);
  if (m) {
    const name2 = m[1].replace(/^["']|["']$/g, "").trim();
    const email = m[2].trim();
    const shown = name2 || email;
    return { name: shown, email, initial: shown.charAt(0).toUpperCase() };
  }
  const clean = s.replace(/^<|>$/g, "").trim();
  return { name: clean, email: clean.includes("@") ? clean : "", initial: clean.charAt(0).toUpperCase() };
}
function avatarColorFor(seed) {
  const str = String(seed || "");
  let hash = 0;
  for (let i = 0; i < str.length; i++) hash = (hash << 5) - hash + str.charCodeAt(i) | 0;
  return ACCOUNT_COLORS[Math.abs(hash) % ACCOUNT_COLORS.length];
}
function emptyIcon(t, kind, extra) {
  const iconName = kind === "noaccount" ? "shield" : kind === "select" ? "mailOpen" : kind === "error" ? "alert" : "inbox";
  const wellClass = kind === "noaccount" ? " brand" : kind === "error" ? " error" : "";
  const title = extra?.title || (kind === "noaccount" ? t("noAccount") : kind === "select" ? t("selectMail") : kind === "error" ? t("error") : t("empty"));
  const hint = extra?.hint !== void 0 ? extra.hint : kind === "noaccount" ? t("noAccountHint") : kind === "select" ? "" : t("emptyHint");
  return import_react.default.createElement(
    "div",
    { className: "dshmail-empty" },
    import_react.default.createElement(
      "div",
      { className: `dshmail-empty-well${wellClass}` },
      import_react.default.createElement(Icon, { name: iconName, size: 24 })
    ),
    import_react.default.createElement("div", { className: "dshmail-empty-title" }, title),
    hint ? import_react.default.createElement("div", { className: "hint" }, hint) : null,
    extra?.action || null
  );
}
function ListSkeleton() {
  const widths = [[48, 76], [36, 84], [54, 68], [42, 80], [50, 72], [38, 64]];
  return import_react.default.createElement(
    "div",
    { "aria-busy": "true" },
    widths.map(([w1, w2], i) => import_react.default.createElement(
      "div",
      { key: i, className: "dshmail-skel-row" },
      import_react.default.createElement(
        "div",
        { style: { display: "flex", justifyContent: "space-between", gap: 12 } },
        import_react.default.createElement("div", { className: "dshmail-skel-bar", style: { width: `${w1}%`, height: 12 } }),
        import_react.default.createElement("div", { className: "dshmail-skel-bar", style: { width: 34, height: 10 } })
      ),
      import_react.default.createElement("div", { className: "dshmail-skel-bar", style: { width: `${w2}%`, height: 11 } })
    ))
  );
}
function fmtDate(value) {
  if (!value) return "";
  const d = new Date(value);
  if (isNaN(d.getTime())) return String(value).slice(0, 24);
  const now = /* @__PURE__ */ new Date();
  const sameDay = d.toDateString() === now.toDateString();
  const pad = (n) => String(n).padStart(2, "0");
  if (sameDay) return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
  const sameYear = d.getFullYear() === now.getFullYear();
  if (sameYear) return `${d.getMonth() + 1}/${d.getDate()}`;
  return `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()}`;
}
function fmtFullDate(value) {
  if (!value) return "-";
  const d = new Date(value);
  if (isNaN(d.getTime())) return String(value);
  return d.toLocaleString();
}
function Toast({ toast }) {
  if (!toast) return null;
  return import_react.default.createElement(
    "div",
    { className: `dshmail-toast${toast.error ? " err" : ""}`, role: "status" },
    import_react.default.createElement(Icon, { name: toast.error ? "alert" : "check", size: 15 }),
    import_react.default.createElement("span", null, toast.text)
  );
}
var PROVIDER_PRESETS = [
  { label: "163", imapHost: "imap.163.com", imapPort: 993, imapEnc: "ssl", smtpHost: "smtp.163.com", smtpPort: 465, smtpEnc: "ssl" },
  { label: "126", imapHost: "imap.126.com", imapPort: 993, imapEnc: "ssl", smtpHost: "smtp.126.com", smtpPort: 465, smtpEnc: "ssl" },
  { label: "QQ", imapHost: "imap.qq.com", imapPort: 993, imapEnc: "ssl", smtpHost: "smtp.qq.com", smtpPort: 465, smtpEnc: "ssl" },
  { label: "Gmail", imapHost: "imap.gmail.com", imapPort: 993, imapEnc: "ssl", smtpHost: "smtp.gmail.com", smtpPort: 465, smtpEnc: "ssl" }
];
function blankAccount() {
  return {
    name: "",
    displayName: "",
    email: "",
    color: ACCOUNT_COLORS[0],
    signature: "",
    imap: { host: "", port: 993, encryption: "ssl", mechanism: "", login: "", password: "" },
    smtp: { host: "", port: 587, encryption: "starttls", login: "", password: "" }
  };
}
function AccountEditor({ t, connection, draft, isNew, onSaved, onCancel, showToast }) {
  const [form, setForm] = import_react.default.useState(() => ({
    name: draft?.name || "",
    displayName: draft?.displayName || "",
    email: draft?.email || "",
    color: draft?.color || ACCOUNT_COLORS[0],
    signature: draft?.signature || "",
    imap: {
      host: draft?.imap?.host || "",
      port: draft?.imap?.port || 993,
      encryption: draft?.imap?.encryption || "ssl",
      login: draft?.imap?.login || "",
      password: draft?.imap?.password || ""
    },
    smtp: {
      host: draft?.smtp?.host || "",
      port: draft?.smtp?.port || 587,
      encryption: draft?.smtp?.encryption || "starttls",
      login: draft?.smtp?.login || "",
      password: draft?.smtp?.password || ""
    }
  }));
  const [busy, setBusy] = import_react.default.useState(false);
  const [testing, setTesting] = import_react.default.useState(false);
  const disabled = busy || testing;
  const set = (patch) => setForm((prev) => ({ ...prev, ...patch }));
  const setImap = (patch) => setForm((prev) => ({ ...prev, imap: { ...prev.imap, ...patch } }));
  const setSmtp = (patch) => setForm((prev) => ({ ...prev, smtp: { ...prev.smtp, ...patch } }));
  const field = (label, node) => import_react.default.createElement("div", { className: "dshmail-field" }, import_react.default.createElement("label", null, label), node);
  const input = (value, onChange, type = "text", ph = "") => import_react.default.createElement("input", {
    className: "dshmail-input",
    type,
    value,
    placeholder: ph,
    onChange: (e) => onChange(e.target.value)
  });
  const select = (value, onChange, options) => import_react.default.createElement("select", {
    className: "dshmail-input",
    value,
    onChange: (e) => onChange(e.target.value)
  }, options.map((o) => import_react.default.createElement("option", { key: o, value: o }, o)));
  const applyPreset = (p) => setForm((prev) => ({
    ...prev,
    imap: { ...prev.imap, host: p.imapHost, port: p.imapPort, encryption: p.imapEnc, login: prev.imap.login || prev.email },
    smtp: { ...prev.smtp, host: p.smtpHost, port: p.smtpPort, encryption: p.smtpEnc, login: prev.smtp.login || prev.email }
  }));
  const save = async () => {
    if (!form.email.trim() || !form.imap.host.trim()) {
      showToast(t("requiredFields"), true);
      return;
    }
    setBusy(true);
    const res = await rpc(connection, "account", { account: form, isNew }, 6e4);
    setBusy(false);
    if (!res.ok) {
      showToast(res.error || t("requestFailed"), true);
      return;
    }
    if (res.connected === false) showToast(`${t("testFail")}: ${(res.probeError || "").slice(0, 180)}`, true);
    else showToast(t("saved"));
    onSaved && onSaved(res.accounts);
  };
  const test = async () => {
    if (!form.email.trim() || !form.imap.host.trim()) {
      showToast(t("requiredFields"), true);
      return;
    }
    setTesting(true);
    const res = await rpc(connection, "test", { account: form, originalName: draft?.name || "" }, 45e3);
    setTesting(false);
    if (!res.ok) showToast(`${t("testFail")}: ${(res.error || t("requestFailed")).slice(0, 200)}`, true);
    else showToast(t("testOk"));
  };
  return import_react.default.createElement(
    import_react.default.Fragment,
    null,
    import_react.default.createElement(
      "div",
      { className: "content" },
      import_react.default.createElement(
        "div",
        { className: "dshmail-acct-edit" },
        import_react.default.createElement(
          "div",
          { className: "dshmail-form-card" },
          import_react.default.createElement(
            "div",
            { className: "dshmail-row2" },
            field(t("displayName"), input(form.displayName, (v) => set({ displayName: v }))),
            field(t("emailAddr"), input(form.email, (v) => set({ email: v }), "email", "you@example.com"))
          ),
          import_react.default.createElement(
            "div",
            { className: "dshmail-presets" },
            import_react.default.createElement("span", { style: { fontSize: 12, color: "var(--dm-text-tertiary)" } }, t("quickFill") + ":"),
            PROVIDER_PRESETS.map((p) => import_react.default.createElement("button", {
              key: p.label,
              type: "button",
              className: "dshmail-btn xs",
              onClick: () => applyPreset(p)
            }, p.label))
          ),
          field(t("accountColor"), import_react.default.createElement(
            "div",
            { className: "dshmail-colors" },
            ACCOUNT_COLORS.map((c) => import_react.default.createElement("button", {
              key: c,
              type: "button",
              className: `dshmail-swatch${form.color === c ? " on" : ""}`,
              style: { background: c },
              onClick: () => set({ color: c }),
              "aria-label": c
            }))
          ))
        ),
        import_react.default.createElement(
          "div",
          { className: "dshmail-form-card" },
          import_react.default.createElement("div", { className: "dshmail-section-title" }, "IMAP"),
          import_react.default.createElement(
            "div",
            { className: "dshmail-row2" },
            field(t("imapHost"), input(form.imap.host, (v) => setImap({ host: v }), "text", "imap.163.com")),
            field(t("imapPort"), input(form.imap.port, (v) => setImap({ port: Number(v) || "" }), "number"))
          ),
          import_react.default.createElement(
            "div",
            { className: "dshmail-row2" },
            field(t("encryption"), select(form.imap.encryption, (v) => setImap({ encryption: v }), ["ssl", "starttls", "none"])),
            field(t("login"), input(form.imap.login, (v) => setImap({ login: v })))
          ),
          field(t("passwordOrCode"), input(form.imap.password, (v) => setImap({ password: v }), "password"))
        ),
        import_react.default.createElement(
          "div",
          { className: "dshmail-form-card" },
          import_react.default.createElement("div", { className: "dshmail-section-title" }, "SMTP"),
          import_react.default.createElement(
            "div",
            { className: "dshmail-row2" },
            field(t("smtpHost"), input(form.smtp.host, (v) => setSmtp({ host: v }), "text", "smtp.163.com")),
            field(t("smtpPort"), input(form.smtp.port, (v) => setSmtp({ port: Number(v) || "" }), "number"))
          ),
          import_react.default.createElement(
            "div",
            { className: "dshmail-row2" },
            field(t("encryption"), select(form.smtp.encryption, (v) => setSmtp({ encryption: v }), ["starttls", "ssl", "none"])),
            field(t("login"), input(form.smtp.login, (v) => setSmtp({ login: v })))
          ),
          field(t("passwordOrCode"), input(form.smtp.password, (v) => setSmtp({ password: v }), "password"))
        ),
        field(t("signature"), import_react.default.createElement("textarea", {
          className: "dshmail-textarea",
          style: { minHeight: 74 },
          value: form.signature,
          onChange: (e) => set({ signature: e.target.value })
        }))
      )
    ),
    import_react.default.createElement(
      "div",
      { className: "dshmail-actions" },
      import_react.default.createElement("button", { className: "dshmail-btn", onClick: onCancel, disabled }, t("cancel")),
      import_react.default.createElement(
        "button",
        { className: "dshmail-btn", onClick: test, disabled },
        testing ? import_react.default.createElement("span", { className: "dshmail-spinner sm" }) : null,
        testing ? t("testing") : t("testConn")
      ),
      import_react.default.createElement(
        "button",
        { className: "dshmail-btn primary", onClick: save, disabled },
        busy ? import_react.default.createElement("span", { className: "dshmail-spinner sm" }) : null,
        busy ? t("saving") : t("save")
      )
    )
  );
}
function SettingsModal({ t, connection, accounts, whitelist, onClose, showToast, onAccountsChange, onWhitelistChange }) {
  const [list, setList] = import_react.default.useState(accounts || []);
  const [editing, setEditing] = import_react.default.useState(null);
  const [wl, setWl] = import_react.default.useState(whitelist || { alwaysShowImages: false, senders: [] });
  const [newSender, setNewSender] = import_react.default.useState("");
  const [tab, setTab] = import_react.default.useState("accounts");
  const [confirmDel, setConfirmDel] = import_react.default.useState(null);
  import_react.default.useEffect(() => {
    setList(accounts || []);
  }, [accounts]);
  import_react.default.useEffect(() => {
    setWl(whitelist || { alwaysShowImages: false, senders: [] });
  }, [whitelist]);
  import_react.default.useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        if (editing) setEditing(null);
        else onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [editing, onClose]);
  const syncWl = (next) => {
    if (!next) return;
    setWl(next);
    onWhitelistChange && onWhitelistChange(next);
  };
  const addWl = async () => {
    const v = newSender.trim();
    if (!v) return;
    const res = await rpc(connection, "whitelist-add", { sender: v }, 2e4);
    if (!res.ok) {
      showToast(res.error || t("requestFailed"), true);
      return;
    }
    syncWl(res.whitelist);
    setNewSender("");
    showToast(t("whitelistAdded"));
  };
  const removeWl = async (sender) => {
    const res = await rpc(connection, "whitelist-remove", { sender }, 2e4);
    if (!res.ok) {
      showToast(res.error || t("requestFailed"), true);
      return;
    }
    syncWl(res.whitelist);
  };
  const toggleAlways = async () => {
    const res = await rpc(connection, "whitelist-always", { always: !wl.alwaysShowImages }, 2e4);
    if (!res.ok) {
      showToast(res.error || t("requestFailed"), true);
      return;
    }
    syncWl(res.whitelist);
  };
  const applyAccounts = (next) => {
    if (Array.isArray(next)) setList(next);
    onAccountsChange && onAccountsChange(next);
  };
  const remove = async (accName) => {
    if (confirmDel !== accName) {
      setConfirmDel(accName);
      return;
    }
    setConfirmDel(null);
    const res = await rpc(connection, "account-remove", { name: accName }, 3e4);
    if (!res.ok) {
      showToast(res.error || t("requestFailed"), true);
      return;
    }
    showToast(t("deleted"));
    applyAccounts(res.accounts);
  };
  const makeDefault = async (accName) => {
    const res = await rpc(connection, "account-default", { name: accName }, 3e4);
    if (!res.ok) {
      showToast(res.error || t("requestFailed"), true);
      return;
    }
    applyAccounts(res.accounts);
  };
  const header = (title) => import_react.default.createElement(
    "div",
    { className: "head" },
    import_react.default.createElement("span", { style: { display: "inline-flex", color: "var(--dsw-alias-brand-primary)" } }, import_react.default.createElement(Icon, { name: "settings", size: 16 })),
    import_react.default.createElement("span", null, title),
    import_react.default.createElement("div", { className: "spacer" }),
    import_react.default.createElement(
      "button",
      { className: "dshmail-btn ghost dshmail-icon-btn sm", onClick: onClose, title: t("close"), "aria-label": t("close") },
      import_react.default.createElement(Icon, { name: "close", size: 15 })
    )
  );
  if (editing) {
    const isNew = editing === "new";
    const draft = isNew ? blankAccount() : editing;
    return import_react.default.createElement(
      "div",
      { className: "dshmail-modal-mask", onClick: (e) => {
        if (e.target === e.currentTarget) setEditing(null);
      } },
      import_react.default.createElement(
        "div",
        { className: "dshmail-modal" },
        header(isNew ? t("addAccount") : t("editAccount")),
        import_react.default.createElement(AccountEditor, {
          t,
          connection,
          draft,
          isNew,
          showToast,
          onCancel: () => setEditing(null),
          onSaved: (next) => {
            applyAccounts(next);
            setEditing(null);
          }
        })
      )
    );
  }
  return import_react.default.createElement(
    "div",
    { className: "dshmail-modal-mask", onClick: (e) => {
      if (e.target === e.currentTarget) onClose();
    } },
    import_react.default.createElement(
      "div",
      { className: "dshmail-modal" },
      header(t("settingsTitle")),
      import_react.default.createElement(
        "div",
        { className: "dshmail-tabs" },
        import_react.default.createElement("button", { className: `dshmail-tab${tab === "accounts" ? " on" : ""}`, onClick: () => setTab("accounts") }, t("accountsTitle")),
        import_react.default.createElement("button", { className: `dshmail-tab${tab === "images" ? " on" : ""}`, onClick: () => setTab("images") }, t("imageWhitelistTitle"))
      ),
      tab === "images" ? import_react.default.createElement(
        "div",
        { className: "content" },
        import_react.default.createElement(
          "label",
          { className: "dshmail-toggle-card" },
          import_react.default.createElement("span", null, t("alwaysShowImages")),
          import_react.default.createElement("input", { type: "checkbox", checked: wl.alwaysShowImages, onChange: toggleAlways })
        ),
        import_react.default.createElement("div", { className: "dshmail-wl-hint" }, t("whitelistHint")),
        import_react.default.createElement(
          "div",
          { style: { display: "flex", gap: 8 } },
          import_react.default.createElement("input", {
            className: "dshmail-input",
            style: { flex: 1 },
            placeholder: t("whitelistPlaceholder"),
            value: newSender,
            onChange: (e) => setNewSender(e.target.value),
            onKeyDown: (e) => {
              if (e.key === "Enter") addWl();
            }
          }),
          import_react.default.createElement(
            "button",
            { className: "dshmail-btn primary", onClick: addWl },
            import_react.default.createElement(Icon, { name: "plus", size: 14 }),
            t("add")
          )
        ),
        (wl.senders || []).length === 0 ? import_react.default.createElement("div", { className: "dshmail-wl-empty" }, t("whitelistEmpty")) : import_react.default.createElement(
          "div",
          { className: "dshmail-wl-list" },
          wl.senders.map((s) => import_react.default.createElement(
            "div",
            { key: s, className: "dshmail-wl-row" },
            import_react.default.createElement(
              "span",
              { className: "dshmail-wl-addr" },
              import_react.default.createElement("span", { style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }, s),
              s.startsWith("@") ? import_react.default.createElement("span", { className: "dshmail-wl-tag" }, t("domainTag")) : null
            ),
            import_react.default.createElement("button", { className: "dshmail-btn ghost-danger xs", onClick: () => removeWl(s) }, t("delete"))
          ))
        )
      ) : import_react.default.createElement(
        "div",
        { className: "content" },
        list.length === 0 ? emptyIcon(t, "noaccount") : list.map((acc) => import_react.default.createElement(
          "div",
          { key: acc.name, className: "dshmail-acct-row" },
          import_react.default.createElement("div", { className: "dshmail-acct-avatar", style: { background: acc.color || "var(--dsw-alias-brand-primary)" } }, (acc.displayName || acc.email || "?").trim().charAt(0).toUpperCase()),
          import_react.default.createElement(
            "div",
            { className: "dshmail-acct-info" },
            import_react.default.createElement(
              "div",
              { className: "dshmail-acct-name" },
              acc.displayName || acc.email,
              acc.isDefault ? import_react.default.createElement("span", { className: "dshmail-acct-badge" }, t("defaultTag")) : null
            ),
            import_react.default.createElement("div", { className: "dshmail-acct-mail" }, acc.email)
          ),
          import_react.default.createElement(
            "div",
            { className: "dshmail-acct-btns" },
            !acc.isDefault ? import_react.default.createElement("button", { className: "dshmail-btn xs", onClick: () => makeDefault(acc.name) }, t("setDefault")) : null,
            import_react.default.createElement("button", { className: "dshmail-btn xs", onClick: () => {
              setConfirmDel(null);
              setEditing(acc);
            } }, t("edit")),
            list.length > 1 ? import_react.default.createElement("button", {
              className: `dshmail-btn xs${confirmDel === acc.name ? " danger" : " ghost-danger"}`,
              onClick: () => remove(acc.name),
              onBlur: () => {
                if (confirmDel === acc.name) setConfirmDel(null);
              }
            }, confirmDel === acc.name ? t("confirmDeleteAccount") : t("delete")) : null
          )
        ))
      ),
      import_react.default.createElement(
        "div",
        { className: "dshmail-actions" },
        import_react.default.createElement("button", { className: "dshmail-btn", onClick: onClose }, t("close")),
        tab === "accounts" ? import_react.default.createElement(
          "button",
          { className: "dshmail-btn primary", onClick: () => setEditing("new") },
          import_react.default.createElement(Icon, { name: "plus", size: 14 }),
          t("addAccount")
        ) : null
      )
    )
  );
}
function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const s = String(reader.result || "");
      resolve(s.slice(s.indexOf(",") + 1));
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}
function ComposeModal({ t, connection, initial, onClose, showToast, onSent }) {
  const accts = initial?.accounts || [];
  const defaultAcct = accts.find((a) => a.isDefault) || accts[0];
  const [form, setForm] = import_react.default.useState({
    to: initial?.to || "",
    cc: initial?.cc || "",
    bcc: initial?.bcc || "",
    subject: initial?.subject || "",
    body: initial?.body || "",
    account: initial?.account || defaultAcct?.name || ""
  });
  const [busy, setBusy] = import_react.default.useState(false);
  const [showCc, setShowCc] = import_react.default.useState(Boolean(initial?.cc || initial?.bcc));
  const [attachments, setAttachments] = import_react.default.useState([]);
  const fileInputRef = import_react.default.useRef(null);
  const imageInputRef = import_react.default.useRef(null);
  const set = (patch) => setForm((prev) => ({ ...prev, ...patch }));
  const MAX = 25 * 1024 * 1024;
  const [dragOver, setDragOver] = import_react.default.useState(false);
  import_react.default.useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape" && !busy) onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [busy, onClose]);
  const addFiles = async (files, inline) => {
    for (const f of files) {
      if (f.size > MAX) {
        showToast(`${f.name || t("image")} ${t("tooLarge")}`, true);
        continue;
      }
      try {
        const contentBase64 = await readFileAsBase64(f);
        const isImg = /^image\//.test(f.type || "");
        const asInline = inline === true ? true : inline === false ? false : isImg;
        const uid = `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
        const ext = f.type === "image/jpeg" ? ".jpg" : f.type === "image/webp" ? ".webp" : f.type === "image/gif" ? ".gif" : ".png";
        const fname = f.name && f.name !== "image.png" ? f.name : `image-${uid}${isImg ? ext : ""}`;
        const item = {
          id: uid,
          filename: fname,
          contentType: f.type || (asInline ? "image/png" : "application/octet-stream"),
          contentBase64,
          inline: asInline,
          cid: asInline ? `img${uid}@dsh-mail` : void 0,
          size: f.size
        };
        setAttachments((prev) => [...prev, item]);
        if (asInline) {
          setForm((prev) => ({
            ...prev,
            body: prev.body + (prev.body && !prev.body.endsWith("\n") ? "\n" : "") + `[${t("image")}: ${fname}]
`
          }));
        }
      } catch (err) {
        showToast(String(err?.message ?? err), true);
      }
    }
  };
  const onPick = async (e, inline) => {
    const files = Array.from(e.target.files || []);
    e.target.value = "";
    await addFiles(files, inline);
  };
  const onPaste = async (e) => {
    const items = e.clipboardData && e.clipboardData.items;
    if (!items) return;
    const imgs = [];
    for (const it of items) {
      if (it.kind === "file" && /^image\//.test(it.type)) {
        const f = it.getAsFile();
        if (f) imgs.push(f);
      }
    }
    if (imgs.length > 0) {
      e.preventDefault();
      await addFiles(imgs, true);
      showToast(t("imagePasted"));
    }
  };
  const onDrop = async (e) => {
    e.preventDefault();
    setDragOver(false);
    const files = Array.from(e.dataTransfer && e.dataTransfer.files || []);
    if (files.length) await addFiles(files, null);
  };
  const removeAtt = (id) => {
    const target = attachments.find((a) => a.id === id);
    setAttachments((prev) => prev.filter((a) => a.id !== id));
    if (target && target.inline) {
      const markerZh = `[图片: ${target.filename}]`;
      const markerEn = `[Image: ${target.filename}]`;
      setForm((prev) => ({
        ...prev,
        body: prev.body.split(/\r?\n/).filter((line) => line !== markerZh && line !== markerEn).join("\n")
      }));
    }
  };
  const buildAtt = () => attachments.map((a) => ({
    filename: a.filename,
    contentType: a.contentType,
    contentBase64: a.contentBase64,
    inline: a.inline,
    cid: a.cid
  }));
  const send = async () => {
    if (!form.to.trim() && !form.cc.trim() && !form.bcc.trim()) {
      showToast(t("recipientRequired"), true);
      return;
    }
    setBusy(true);
    const activeAcc = accts.find((a) => a.name === form.account) || defaultAcct;
    const sig = activeAcc?.signature || "";
    const finalBody = sig ? `${form.body}

-- 
${sig}` : form.body;
    const res = await rpc(connection, "send", {
      to: form.to,
      cc: form.cc,
      bcc: form.bcc,
      subject: form.subject,
      body: finalBody,
      inReplyTo: initial?.inReplyTo,
      references: initial?.references,
      account: form.account,
      attachments: buildAtt()
    }, 18e4);
    setBusy(false);
    if (!res.ok) {
      showToast(res.error || t("requestFailed"), true);
      return;
    }
    showToast(t("sentOk") + " ✓");
    onSent && onSent();
    onClose();
  };
  const draft = async () => {
    setBusy(true);
    const res = await rpc(connection, "draft", {
      to: form.to,
      cc: form.cc,
      bcc: form.bcc,
      subject: form.subject,
      body: form.body,
      account: form.account,
      attachments: buildAtt()
    }, 9e4);
    setBusy(false);
    showToast(res.ok ? t("saved") : res.error || t("requestFailed"), !res.ok);
    if (res.ok) onClose();
  };
  const onBodyKeyDown = (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter" && !busy) {
      e.preventDefault();
      send();
    }
  };
  const field = (label, node) => import_react.default.createElement("div", { className: "dshmail-field" }, import_react.default.createElement("label", null, label), node);
  const input = (value, onChange, ph = "") => import_react.default.createElement("input", { className: "dshmail-input", value, placeholder: ph, onChange: (e) => onChange(e.target.value) });
  return import_react.default.createElement(
    "div",
    { className: "dshmail-modal-mask", onClick: (e) => {
      if (e.target === e.currentTarget && !busy) onClose();
    } },
    import_react.default.createElement(
      "div",
      { className: "dshmail-modal" },
      import_react.default.createElement(
        "div",
        { className: "head" },
        import_react.default.createElement("span", { style: { display: "inline-flex", color: "var(--dsw-alias-brand-primary)" } }, import_react.default.createElement(Icon, { name: "compose", size: 16 })),
        import_react.default.createElement("span", null, initial?.title || t("compose")),
        import_react.default.createElement("div", { className: "spacer" }),
        import_react.default.createElement(
          "button",
          { className: "dshmail-btn ghost dshmail-icon-btn sm", onClick: onClose, disabled: busy, title: t("close"), "aria-label": t("close") },
          import_react.default.createElement(Icon, { name: "close", size: 15 })
        )
      ),
      import_react.default.createElement(
        "div",
        { className: "content" },
        accts.length > 1 ? field(t("fromAccount"), import_react.default.createElement(
          "select",
          { className: "dshmail-input", value: form.account, onChange: (e) => set({ account: e.target.value }) },
          accts.map((a) => import_react.default.createElement("option", { key: a.name, value: a.name }, a.displayName ? `${a.displayName} <${a.email}>` : a.email))
        )) : null,
        field(t("to"), import_react.default.createElement(
          "div",
          { className: "dshmail-to-row" },
          import_react.default.createElement("input", { className: "dshmail-input", style: { flex: 1 }, value: form.to, placeholder: "a@b.com, c@d.com", onChange: (e) => set({ to: e.target.value }) }),
          !showCc ? import_react.default.createElement("button", { type: "button", className: "dshmail-btn sm", onClick: () => setShowCc(true) }, t("ccBcc")) : null
        )),
        showCc ? import_react.default.createElement(
          "div",
          { className: "dshmail-row2" },
          field(t("cc"), input(form.cc, (v) => set({ cc: v }))),
          field(t("bcc"), input(form.bcc, (v) => set({ bcc: v })))
        ) : null,
        field(t("subject"), input(form.subject, (v) => set({ subject: v }))),
        import_react.default.createElement("textarea", {
          className: `dshmail-textarea${dragOver ? " dragover" : ""}`,
          value: form.body,
          placeholder: t("bodyPasteHint"),
          onChange: (e) => set({ body: e.target.value }),
          onKeyDown: onBodyKeyDown,
          onPaste,
          onDragOver: (e) => {
            e.preventDefault();
            setDragOver(true);
          },
          onDragLeave: () => setDragOver(false),
          onDrop
        }),
        import_react.default.createElement(
          "div",
          { className: "dshmail-att-tools" },
          import_react.default.createElement("input", { ref: fileInputRef, type: "file", multiple: true, style: { display: "none" }, onChange: (e) => onPick(e, false) }),
          import_react.default.createElement("input", { ref: imageInputRef, type: "file", accept: "image/*", multiple: true, style: { display: "none" }, onChange: (e) => onPick(e, true) }),
          import_react.default.createElement(
            "button",
            { type: "button", className: "dshmail-btn sm", onClick: () => fileInputRef.current && fileInputRef.current.click() },
            import_react.default.createElement(Icon, { name: "paperclip", size: 14 }),
            t("addAttachment")
          ),
          import_react.default.createElement(
            "button",
            { type: "button", className: "dshmail-btn sm", onClick: () => imageInputRef.current && imageInputRef.current.click() },
            import_react.default.createElement(Icon, { name: "image", size: 14 }),
            t("insertImage")
          )
        ),
        attachments.length > 0 ? import_react.default.createElement(
          "div",
          { className: "dshmail-att-list" },
          attachments.map((a) => import_react.default.createElement(
            "div",
            { key: a.id, className: "dshmail-att-chip" },
            import_react.default.createElement("span", { className: "dshmail-att-chip-ico" }, import_react.default.createElement(Icon, { name: a.inline ? "image" : "paperclip", size: 13 })),
            import_react.default.createElement("span", { className: "dshmail-att-chip-name", title: a.filename }, a.filename),
            import_react.default.createElement("span", { className: "dshmail-att-chip-sz" }, fmtSize(a.size || 0)),
            import_react.default.createElement(
              "button",
              { type: "button", className: "dshmail-att-x", onClick: () => removeAtt(a.id), title: t("delete"), "aria-label": t("delete") },
              import_react.default.createElement(Icon, { name: "close", size: 12 })
            )
          ))
        ) : null
      ),
      import_react.default.createElement(
        "div",
        { className: "dshmail-actions" },
        import_react.default.createElement("span", { className: "dshmail-kbd" }, t("sendShortcut")),
        import_react.default.createElement("button", { className: "dshmail-btn", onClick: draft, disabled: busy }, t("draft")),
        import_react.default.createElement(
          "button",
          { className: "dshmail-btn primary", onClick: send, disabled: busy },
          busy ? import_react.default.createElement("span", { className: "dshmail-spinner sm" }) : import_react.default.createElement(Icon, { name: "sent", size: 14 }),
          busy ? t("sending") : t("send")
        )
      )
    )
  );
}
function MailApp({ t, connection, onClose }) {
  const [status, setStatus] = import_react.default.useState({ loading: true, hasAccount: false, accounts: [], whitelist: { alwaysShowImages: false, senders: [] } });
  const [scope, setScope] = import_react.default.useState(null);
  const [foldersByAccount, setFoldersByAccount] = import_react.default.useState({});
  const [folder, setFolder] = import_react.default.useState("INBOX");
  const [page, setPage] = import_react.default.useState(1);
  const [items, setItems] = import_react.default.useState([]);
  const [hasMore, setHasMore] = import_react.default.useState(false);
  const [listLoading, setListLoading] = import_react.default.useState(false);
  const [loadingMore, setLoadingMore] = import_react.default.useState(false);
  const [listError, setListError] = import_react.default.useState(null);
  const [refreshTick, setRefreshTick] = import_react.default.useState(0);
  const [query, setQuery] = import_react.default.useState("");
  const [committedQuery, setCommittedQuery] = import_react.default.useState("");
  const [searchMeta, setSearchMeta] = import_react.default.useState({ serverSearch: false, searchFallback: false });
  const [unreadOnly, setUnreadOnly] = import_react.default.useState(false);
  const [selected, setSelected] = import_react.default.useState(null);
  const [message, setMessage] = import_react.default.useState(null);
  const [readLoading, setReadLoading] = import_react.default.useState(false);
  const [downloadingIdx, setDownloadingIdx] = import_react.default.useState(null);
  const [compose, setCompose] = import_react.default.useState(null);
  const [settingsOpen, setSettingsOpen] = import_react.default.useState(false);
  const [toast, setToast] = import_react.default.useState(null);
  const [showImages, setShowImages] = import_react.default.useState(false);
  const toastTimer = import_react.default.useRef(null);
  const searchTimer = import_react.default.useRef(null);
  const listReqRef = import_react.default.useRef(0);
  const readReqRef = import_react.default.useRef(0);
  const dragCleanupRef = import_react.default.useRef(null);
  const allHasMoreRef = import_react.default.useRef({});
  import_react.default.useEffect(() => {
    clearTimeout(searchTimer.current);
    const trimmed = query.trim();
    if (trimmed === committedQuery) return void 0;
    searchTimer.current = setTimeout(() => {
      setPage(1);
      setCommittedQuery(trimmed);
    }, 380);
    return () => clearTimeout(searchTimer.current);
  }, [query, committedQuery]);
  const [col1, setCol1] = import_react.default.useState(() => {
    try {
      return Number(localStorage.getItem("dshmail.col1")) || 220;
    } catch {
      return 220;
    }
  });
  const [col2, setCol2] = import_react.default.useState(() => {
    try {
      return Number(localStorage.getItem("dshmail.col2")) || 340;
    } catch {
      return 340;
    }
  });
  const dragRef = import_react.default.useRef(null);
  const onSplitDown = (which, e) => {
    e.preventDefault();
    if (dragCleanupRef.current) dragCleanupRef.current();
    dragRef.current = { which, startX: e.clientX, start1: col1, start2: col2 };
    const onMove = (ev) => {
      const d = dragRef.current;
      if (!d) return;
      const dx = ev.clientX - d.startX;
      if (d.which === 1) {
        const w = Math.max(160, Math.min(420, d.start1 + dx));
        setCol1(w);
        try {
          localStorage.setItem("dshmail.col1", String(w));
        } catch {
        }
      } else {
        const w = Math.max(240, Math.min(600, d.start2 + dx));
        setCol2(w);
        try {
          localStorage.setItem("dshmail.col2", String(w));
        } catch {
        }
      }
    };
    const cleanup = () => {
      dragRef.current = null;
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseup", cleanup);
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
      dragCleanupRef.current = null;
    };
    dragCleanupRef.current = cleanup;
    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseup", cleanup);
    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";
  };
  import_react.default.useEffect(() => () => {
    clearTimeout(toastTimer.current);
    clearTimeout(searchTimer.current);
    if (dragCleanupRef.current) dragCleanupRef.current();
  }, []);
  const showToast = import_react.default.useCallback((text, error) => {
    setToast({ text, error });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 3600);
  }, []);
  const accounts = status.accounts || [];
  const accountsRef = import_react.default.useRef(accounts);
  accountsRef.current = accounts;
  const accountsKey = accounts.map((a) => a.name).join(",");
  const curAccount = accounts.find((a) => a.name === scope) || null;
  const loadFolders = import_react.default.useCallback(async (accountName) => {
    const res = await rpc(connection, "folders", { account: accountName }, 35e3);
    if (res.ok) setFoldersByAccount((prev) => ({ ...prev, [accountName]: res.folders || [] }));
  }, [connection]);
  const refreshStatus = import_react.default.useCallback(async () => {
    const res = await rpc(connection, "status", {}, 2e4);
    if (res.ok) {
      const accs = res.accounts || [];
      setStatus({
        loading: false,
        hasAccount: res.hasAccount,
        accounts: accs,
        whitelist: res.whitelist || { alwaysShowImages: false, senders: [] }
      });
      setScope((prev) => {
        if (prev && (prev === "all" || accs.some((a) => a.name === prev))) return prev;
        return accs.length > 1 ? "all" : accs[0]?.name || "all";
      });
      for (const a of accs) loadFolders(a.name);
    } else {
      setStatus({ loading: false, hasAccount: false, accounts: [], whitelist: { alwaysShowImages: false, senders: [] }, error: res.error });
    }
  }, [connection, loadFolders]);
  import_react.default.useEffect(() => {
    refreshStatus();
  }, [refreshStatus]);
  import_react.default.useEffect(() => {
    if (!status.hasAccount || !scope) return;
    const reqId = ++listReqRef.current;
    const activeAccounts = accountsRef.current;
    const targetFolder = scope === "all" ? "INBOX" : folder;
    const isAppend = page > 1;
    if (isAppend) {
      setLoadingMore(true);
    } else {
      setListLoading(true);
      setListError(null);
      allHasMoreRef.current = {};
    }
    const dedupeMerge = (prevList, nextList, sortByDate) => {
      const seen = /* @__PURE__ */ new Set();
      const out = [];
      for (const item of prevList) {
        const k = `${item.account}:${item.folder}:${item.id}`;
        if (!seen.has(k)) {
          seen.add(k);
          out.push(item);
        }
      }
      for (const item of nextList) {
        const k = `${item.account}:${item.folder}:${item.id}`;
        if (!seen.has(k)) {
          seen.add(k);
          out.push(item);
        }
      }
      if (sortByDate) {
        out.sort((x, y) => (new Date(y.date).getTime() || 0) - (new Date(x.date).getTime() || 0));
      }
      return out;
    };
    (async () => {
      if (scope === "all") {
        const targetAccounts = isAppend ? activeAccounts.filter((a) => allHasMoreRef.current[a.name] !== false) : activeAccounts;
        if (targetAccounts.length === 0) {
          setLoadingMore(false);
          setHasMore(false);
          return;
        }
        const failedNames = [];
        let anyServerSearch = false;
        let anyFallback = false;
        const nextMoreMap = isAppend ? { ...allHasMoreRef.current } : {};
        const results = await Promise.all(targetAccounts.map(
          (a) => rpc(connection, "list", {
            folder: "INBOX",
            page,
            pageSize: PAGE_SIZE,
            query: committedQuery || void 0,
            unreadOnly: unreadOnly || void 0,
            account: a.name
          }, 6e4).then((r) => {
            if (!r.ok) {
              failedNames.push(a.displayName || a.email || a.name);
              nextMoreMap[a.name] = false;
              return [];
            }
            if (r.serverSearch) anyServerSearch = true;
            if (r.searchFallback) anyFallback = true;
            const fetched = r.items || [];
            nextMoreMap[a.name] = r.hasMore !== void 0 ? Boolean(r.hasMore) : fetched.length >= PAGE_SIZE;
            return fetched.map((it) => ({
              ...it,
              account: a.name,
              folder: "INBOX",
              accountLabel: a.displayName || a.email,
              accountColor: a.color || "var(--dsw-alias-brand-primary)"
            }));
          })
        ));
        if (reqId !== listReqRef.current) return;
        allHasMoreRef.current = nextMoreMap;
        let batch = [];
        for (const arr of results) batch = batch.concat(arr);
        setListLoading(false);
        setLoadingMore(false);
        setHasMore(Object.values(nextMoreMap).some(Boolean));
        setSearchMeta({ serverSearch: anyServerSearch, searchFallback: anyFallback });
        if (isAppend) {
          setItems((prev) => dedupeMerge(prev, batch, true));
        } else {
          batch.sort((x, y) => (new Date(y.date).getTime() || 0) - (new Date(x.date).getTime() || 0));
          setItems(batch);
        }
        if (!isAppend && failedNames.length > 0 && failedNames.length === activeAccounts.length) {
          setListError(`${t("partialError")}: ${failedNames.join(", ")}`);
        } else if (failedNames.length > 0) {
          showToast(`${t("partialError")}: ${failedNames.join(", ")}`, true);
        }
      } else {
        const r = await rpc(connection, "list", {
          folder: targetFolder,
          page,
          pageSize: PAGE_SIZE,
          query: committedQuery || void 0,
          unreadOnly: unreadOnly || void 0,
          account: scope
        }, 6e4);
        if (reqId !== listReqRef.current) return;
        setListLoading(false);
        setLoadingMore(false);
        if (!r.ok) {
          if (isAppend) {
            showToast(r.error || t("requestFailed"), true);
          } else {
            setListError(r.error || t("requestFailed"));
            setItems([]);
            setHasMore(false);
          }
          return;
        }
        const accObj = activeAccounts.find((a) => a.name === scope) || {};
        const accLabel = accObj.displayName || accObj.email || scope;
        const accColor = accObj.color || "var(--dsw-alias-brand-primary)";
        const mapped = (r.items || []).map((it) => ({
          ...it,
          account: scope,
          folder: targetFolder,
          accountLabel: accLabel,
          accountColor: accColor
        }));
        setHasMore(r.hasMore !== void 0 ? Boolean(r.hasMore) : mapped.length >= PAGE_SIZE);
        setSearchMeta({ serverSearch: Boolean(r.serverSearch), searchFallback: Boolean(r.searchFallback) });
        if (isAppend) {
          setItems((prev) => dedupeMerge(prev, mapped, false));
        } else {
          setItems(mapped);
        }
      }
    })();
  }, [status.hasAccount, scope, folder, page, committedQuery, unreadOnly, refreshTick, accountsKey, connection, showToast, t]);
  const triggerRefresh = () => {
    setPage(1);
    setRefreshTick((n) => n + 1);
  };
  const submitSearchNow = () => {
    clearTimeout(searchTimer.current);
    const trimmed = query.trim();
    setPage(1);
    if (trimmed === committedQuery) setRefreshTick((n) => n + 1);
    else setCommittedQuery(trimmed);
  };
  const clearSearch = () => {
    clearTimeout(searchTimer.current);
    setQuery("");
    setCommittedQuery("");
    setPage(1);
  };
  const toggleUnreadFilter = () => {
    setPage(1);
    setUnreadOnly((v) => !v);
  };
  const chooseScope = (accName) => {
    clearTimeout(searchTimer.current);
    readReqRef.current += 1;
    setReadLoading(false);
    setScope(accName);
    setFolder("INBOX");
    setPage(1);
    setHasMore(false);
    setSelected(null);
    setMessage(null);
    setQuery("");
    setCommittedQuery("");
  };
  const chooseFolder = (f) => {
    clearTimeout(searchTimer.current);
    readReqRef.current += 1;
    setReadLoading(false);
    setFolder(f);
    setPage(1);
    setHasMore(false);
    setSelected(null);
    setMessage(null);
    setQuery("");
    setCommittedQuery("");
  };
  const openMessage = async (it) => {
    const msgFolder = it.folder || (scope === "all" ? "INBOX" : folder);
    const reqId = ++readReqRef.current;
    setSelected({ account: it.account, id: it.id, folder: msgFolder });
    setReadLoading(true);
    setShowImages(false);
    const res = await rpc(connection, "read", { folder: msgFolder, id: it.id, account: it.account }, 6e4);
    if (reqId !== readReqRef.current) return;
    setReadLoading(false);
    if (!res.ok) {
      showToast(res.error || t("requestFailed"), true);
      setMessage(null);
      return;
    }
    const wl = status.whitelist || { alwaysShowImages: false, senders: [] };
    if (wl.alwaysShowImages || senderWhitelisted(wl.senders, res.message.from)) setShowImages(true);
    setMessage({ ...res.message, _account: it.account, _folder: msgFolder });
    if (it.unread) {
      rpc(connection, "flag", { folder: msgFolder, id: it.id, action: "add", kind: "seen", account: it.account }, 2e4).then((r) => {
        if (r.ok) {
          setItems((prev) => prev.map((x) => x.id === it.id && x.account === it.account ? { ...x, unread: false } : x));
        }
      });
    }
  };
  const allowSenderImages = async () => {
    if (!message) return;
    const res = await rpc(connection, "whitelist-add", { sender: extractAddr(message.from) }, 2e4);
    if (!res.ok) {
      showToast(res.error || t("requestFailed"), true);
      return;
    }
    setStatus((prev) => ({ ...prev, whitelist: res.whitelist }));
    setShowImages(true);
    showToast(t("whitelistAdded"));
  };
  const toggleFlag = async (it, e) => {
    if (e) e.stopPropagation();
    const msgFolder = it.folder || (scope === "all" ? "INBOX" : folder);
    const action = it.flagged ? "remove" : "add";
    const res = await rpc(connection, "flag", { folder: msgFolder, id: it.id, action, kind: "flagged", account: it.account }, 2e4);
    if (!res.ok) {
      showToast(res.error || t("requestFailed"), true);
      return;
    }
    setItems((prev) => prev.map((x) => x.id === it.id && x.account === it.account ? { ...x, flagged: !it.flagged } : x));
  };
  const toggleRead = async (it) => {
    if (!it) return;
    const msgFolder = it.folder || message?._folder || (scope === "all" ? "INBOX" : folder);
    const action = it.unread ? "add" : "remove";
    const res = await rpc(connection, "flag", { folder: msgFolder, id: it.id, action, kind: "seen", account: it.account }, 2e4);
    if (!res.ok) {
      showToast(res.error || t("requestFailed"), true);
      return;
    }
    setItems((prev) => prev.map((x) => x.id === it.id && x.account === it.account ? { ...x, unread: !it.unread } : x));
  };
  const doDelete = async () => {
    if (!message) return;
    const msgFolder = message._folder || (scope === "all" ? "INBOX" : folder);
    const res = await rpc(connection, "delete", { folder: msgFolder, id: message.id, account: message._account }, 3e4);
    if (!res.ok) {
      showToast(res.error || t("requestFailed"), true);
      return;
    }
    showToast(t("deleted"));
    setItems((prev) => prev.filter((x) => !(x.id === message.id && x.account === message._account)));
    setSelected(null);
    setMessage(null);
  };
  const doMove = async (target) => {
    if (!message) return;
    const msgFolder = message._folder || (scope === "all" ? "INBOX" : folder);
    const res = await rpc(connection, "move", { folder: msgFolder, id: message.id, target, account: message._account }, 3e4);
    if (!res.ok) {
      showToast(res.error || t("requestFailed"), true);
      return;
    }
    showToast(t("moved"));
    setItems((prev) => prev.filter((x) => !(x.id === message.id && x.account === message._account)));
    setSelected(null);
    setMessage(null);
  };
  const doDownloadAttachment = async (att) => {
    if (!message) return;
    setDownloadingIdx(att.index);
    const msgFolder = message._folder || (scope === "all" ? "INBOX" : folder);
    const res = await rpc(connection, "attachment", { folder: msgFolder, id: message.id, index: att.index, account: message._account }, 9e4);
    setDownloadingIdx(null);
    if (!res.ok || !res.contentBase64) {
      showToast(res.error || t("downloadFailed"), true);
      return;
    }
    try {
      const bin = atob(res.contentBase64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const blob = new Blob([bytes], { type: res.contentType || "application/octet-stream" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = res.filename || att.filename || "attachment";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 5e3);
    } catch (err) {
      showToast(String(err?.message ?? err), true);
    }
  };
  const startCompose = (mode) => {
    const defAcc = accounts.find((a) => a.isDefault) || accounts[0];
    const accName = scope === "all" ? defAcc?.name : scope;
    const acc = accounts.find((a) => a.name === accName) || defAcc;
    const sendAccount = acc?.name;
    if (mode === "new") {
      setCompose({ title: t("compose"), account: sendAccount, accounts });
      return;
    }
    if (!message) return;
    const replyAccName = message._account || sendAccount;
    const replyAcc = accounts.find((a) => a.name === replyAccName) || acc;
    const ownEmail = (replyAcc?.email || "").trim().toLowerCase();
    const fromAddr = extractAddr(message.from);
    const refs = [message.references, message.messageId].filter(Boolean).join(" ").trim();
    const base = { account: replyAccName, accounts };
    if (mode === "reply") {
      setCompose({
        ...base,
        title: t("reply"),
        to: fromAddr,
        subject: withRe(message.subject),
        body: quotedBody(message),
        inReplyTo: message.messageId || "",
        references: refs
      });
    } else if (mode === "replyAll") {
      const allTo = dedupeAddresses([fromAddr, ...splitAddresses(message.to)], ownEmail);
      const allCc = dedupeAddresses(splitAddresses(message.cc), ownEmail, allTo);
      setCompose({
        ...base,
        title: t("replyAll"),
        to: allTo.join(", ") || fromAddr,
        cc: allCc.join(", "),
        subject: withRe(message.subject),
        body: quotedBody(message),
        inReplyTo: message.messageId || "",
        references: refs
      });
    } else if (mode === "forward") {
      setCompose({
        ...base,
        title: t("forward"),
        subject: withFwd(message.subject),
        body: quotedBody(message)
      });
    }
  };
  const handleAccountsChange = (next) => {
    if (!Array.isArray(next)) return;
    setStatus((prev) => ({ ...prev, hasAccount: next.length > 0, accounts: next }));
    setScope((prev) => {
      if (prev && (prev === "all" || next.some((a) => a.name === prev))) return prev;
      return next.length > 1 ? "all" : next[0]?.name || "all";
    });
    for (const a of next) loadFolders(a.name);
    triggerRefresh();
  };
  const handleWhitelistChange = (nextWl) => {
    setStatus((prev) => ({ ...prev, whitelist: nextWl }));
  };
  const unreadCount = items.filter((x) => x.unread).length;
  const visibleItems = unreadOnly ? items.filter((x) => x.unread) : items;
  const folderList = scope === "all" ? [] : foldersByAccount[scope] || [{ name: "INBOX", desc: "inbox" }];
  const showRecipientCol = scope !== "all" && isSentOrDraftFolder(folder, folderList);
  const selectedItem = selected ? items.find((x) => x.account === selected.account && x.id === selected.id) : null;
  const readerFolders = message?._account ? foldersByAccount[message._account] || folderList : folderList;
  const activeFolderObj = folderList.find((f) => f.name === folder);
  const activeFolderLabel = scope === "all" ? t("allInboxes") : folderKind(activeFolderObj) ? t(folderKind(activeFolderObj)) : activeFolderObj?.name || folder;
  const renderSidebar = () => import_react.default.createElement(
    "div",
    { className: "dshmail-col dshmail-accounts-col" },
    import_react.default.createElement("div", { className: "dshmail-nav-section" }, t("accounts")),
    import_react.default.createElement(
      "div",
      { className: "dshmail-acct-list" },
      accounts.length > 1 ? import_react.default.createElement(
        "button",
        {
          type: "button",
          className: `dshmail-nav-item${scope === "all" ? " on" : ""}`,
          onClick: () => chooseScope("all")
        },
        import_react.default.createElement("span", { className: "dshmail-nav-icon" }, import_react.default.createElement(Icon, { name: "layers", size: 15 })),
        import_react.default.createElement("span", { className: "dshmail-nav-label" }, t("allInboxes"))
      ) : null,
      accounts.map((a) => {
        const initial = (a.displayName || a.email || "?").trim().charAt(0).toUpperCase();
        const color = a.color || avatarColorFor(a.email || a.name);
        return import_react.default.createElement(
          "button",
          {
            type: "button",
            key: a.name,
            className: `dshmail-nav-item${scope === a.name ? " on" : ""}`,
            onClick: () => chooseScope(a.name),
            title: a.email || a.displayName
          },
          import_react.default.createElement("span", { className: "dshmail-nav-avatar", style: { background: color } }, initial),
          import_react.default.createElement(
            "span",
            { className: "dshmail-nav-text" },
            import_react.default.createElement("span", { className: "dshmail-nav-label" }, a.displayName || a.email),
            a.displayName && a.email ? import_react.default.createElement("span", { className: "dshmail-nav-sub" }, a.email) : null
          )
        );
      })
    ),
    scope !== "all" ? import_react.default.createElement(
      import_react.default.Fragment,
      null,
      import_react.default.createElement("div", { className: "dshmail-nav-section sep" }, t("folders")),
      import_react.default.createElement(
        "div",
        { className: "dshmail-folders" },
        folderList.map((f) => {
          const kind = folderKind(f);
          const label = kind ? t(kind) : f.name || f.desc;
          const iconName = FOLDER_ICON_NAME[kind] || "folder";
          const on = folder === f.name;
          return import_react.default.createElement(
            "button",
            {
              type: "button",
              key: f.name || f.desc,
              className: `dshmail-nav-item${on ? " on" : ""}`,
              onClick: () => chooseFolder(f.name),
              title: label
            },
            import_react.default.createElement("span", { className: "dshmail-nav-icon" }, import_react.default.createElement(Icon, { name: iconName, size: 15 })),
            import_react.default.createElement("span", { className: "dshmail-nav-label" }, label)
          );
        })
      )
    ) : null
  );
  if (!status.loading && !status.hasAccount) {
    return import_react.default.createElement(
      "div",
      { className: "dshmail-overlay" },
      topBar(t, onClose, null, () => setSettingsOpen(true)),
      import_react.default.createElement(
        "div",
        { className: "dshmail-body" },
        emptyIcon(t, "noaccount", {
          action: import_react.default.createElement(
            "button",
            {
              className: "dshmail-btn primary",
              style: { marginTop: 6 },
              onClick: () => setSettingsOpen(true)
            },
            import_react.default.createElement(Icon, { name: "plus", size: 14 }),
            t("openSettings")
          )
        })
      ),
      settingsOpen ? import_react.default.createElement(SettingsModal, {
        t,
        connection,
        accounts,
        whitelist: status.whitelist,
        showToast,
        onClose: () => setSettingsOpen(false),
        onAccountsChange: (next) => {
          handleAccountsChange(next);
          if (next && next.length > 0) setSettingsOpen(false);
        },
        onWhitelistChange: handleWhitelistChange
      }) : null,
      import_react.default.createElement(Toast, { toast })
    );
  }
  return import_react.default.createElement(
    "div",
    { className: "dshmail-overlay" },
    topBar(t, onClose, () => startCompose("new"), () => setSettingsOpen(true)),
    import_react.default.createElement(
      "div",
      { className: "dshmail-body" },
      import_react.default.createElement(
        "div",
        { className: `dshmail-cols${selected ? " reading" : ""}`, style: { gridTemplateColumns: `${col1}px 5px ${col2}px 5px 1fr` } },
        renderSidebar(),
        import_react.default.createElement("div", { className: "dshmail-splitter", onMouseDown: (e) => onSplitDown(1, e) }),
        // 列表列
        import_react.default.createElement(
          "div",
          { className: "dshmail-col dshmail-list-col" },
          import_react.default.createElement(
            "div",
            { className: "dshmail-listhead" },
            import_react.default.createElement(
              "div",
              { className: "dshmail-search-wrap" },
              import_react.default.createElement("span", { className: "dshmail-search-ico" }, import_react.default.createElement(Icon, { name: "search", size: 14 })),
              import_react.default.createElement("input", {
                className: "dshmail-search",
                placeholder: t("searchHint"),
                value: query,
                onChange: (e) => setQuery(e.target.value),
                onKeyDown: (e) => {
                  if (e.key === "Enter") submitSearchNow();
                  else if (e.key === "Escape" && query) clearSearch();
                }
              }),
              query ? import_react.default.createElement("button", {
                type: "button",
                className: "dshmail-search-clear",
                onClick: clearSearch,
                title: t("clearSearch"),
                "aria-label": t("clearSearch")
              }, import_react.default.createElement(Icon, { name: "close", size: 12 })) : null
            ),
            import_react.default.createElement("button", {
              type: "button",
              className: `dshmail-btn ghost dshmail-icon-btn sm${unreadOnly ? " active" : ""}`,
              title: t("unreadOnly"),
              "aria-label": t("unreadOnly"),
              "aria-pressed": unreadOnly,
              onClick: toggleUnreadFilter
            }, import_react.default.createElement(Icon, { name: "unread", size: 14, filled: unreadOnly })),
            import_react.default.createElement("button", {
              type: "button",
              className: "dshmail-btn ghost dshmail-icon-btn sm",
              title: t("refresh"),
              "aria-label": t("refresh"),
              disabled: listLoading,
              onClick: triggerRefresh
            }, import_react.default.createElement(Icon, { name: "refresh", size: 14, className: listLoading ? "dshmail-spin" : "" }))
          ),
          committedQuery || unreadOnly ? import_react.default.createElement(
            "div",
            { className: "dshmail-search-banner" },
            import_react.default.createElement(
              "span",
              { className: "dshmail-search-banner-text" },
              searchMeta.searchFallback ? t("searchFallbackHint") : `${t("searchResult")}${committedQuery ? `: "${committedQuery}"` : ""}${unreadOnly ? ` · ${t("unreadOnly")}` : ""}`
            ),
            import_react.default.createElement("button", {
              type: "button",
              className: "dshmail-btn ghost xs",
              onClick: () => {
                clearSearch();
                setUnreadOnly(false);
              }
            }, t("clearSearch"))
          ) : null,
          import_react.default.createElement(
            "div",
            { className: "dshmail-list" },
            listLoading ? import_react.default.createElement(ListSkeleton) : listError ? emptyIcon(t, "error", {
              hint: listError,
              action: import_react.default.createElement("button", {
                className: "dshmail-btn sm",
                style: { marginTop: 4 },
                onClick: triggerRefresh
              }, t("retry"))
            }) : visibleItems.length === 0 ? emptyIcon(t, "empty", hasMore ? {
              action: import_react.default.createElement(
                "button",
                {
                  type: "button",
                  className: "dshmail-btn sm",
                  style: { marginTop: 4 },
                  disabled: loadingMore,
                  onClick: () => setPage((p) => p + 1)
                },
                loadingMore ? import_react.default.createElement("span", { className: "dshmail-spinner sm" }) : null,
                loadingMore ? t("loadingMore") : t("loadMore")
              )
            } : void 0) : import_react.default.createElement(
              import_react.default.Fragment,
              null,
              visibleItems.map((it) => {
                const isOn = Boolean(selected && selected.account === it.account && selected.id === it.id);
                const rawParty = showRecipientCol ? it.to : it.from;
                const party = parseParty(rawParty, t("unknownSender"));
                const primaryParty = showRecipientCol && rawParty ? t("toPrefix") + party.name : party.name;
                return import_react.default.createElement(
                  "div",
                  {
                    key: `${it.account}:${it.folder}:${it.id}`,
                    className: `dshmail-row${it.unread ? " unread" : ""}${isOn ? " on" : ""}`,
                    onClick: () => openMessage(it)
                  },
                  it.unread ? import_react.default.createElement("span", { className: "dshmail-dot", "aria-label": t("unread") }) : null,
                  import_react.default.createElement(
                    "div",
                    { className: "l1" },
                    import_react.default.createElement("span", { className: "from", title: rawParty || primaryParty }, primaryParty),
                    scope === "all" ? import_react.default.createElement(
                      "span",
                      { className: "dshmail-row-acct", title: it.accountLabel },
                      import_react.default.createElement("span", { className: "dshmail-row-acct-dot", style: { background: it.accountColor || "var(--dsw-alias-brand-primary)" } }),
                      import_react.default.createElement("span", { className: "dshmail-row-acct-name" }, it.accountLabel)
                    ) : null,
                    import_react.default.createElement("span", { className: "date" }, fmtDate(it.date))
                  ),
                  import_react.default.createElement(
                    "div",
                    { className: "l2" },
                    import_react.default.createElement("span", { className: "subj" }, it.subject || t("noSubject")),
                    import_react.default.createElement(
                      "span",
                      { className: "dshmail-row-meta" },
                      it.hasAttachment ? import_react.default.createElement(
                        "span",
                        { className: "dshmail-row-att", title: t("attachments") },
                        import_react.default.createElement(Icon, { name: "paperclip", size: 12 })
                      ) : null,
                      import_react.default.createElement("button", {
                        type: "button",
                        className: `dshmail-star-btn${it.flagged ? " on" : ""}`,
                        onClick: (e) => toggleFlag(it, e),
                        title: it.flagged ? t("unstar") : t("star"),
                        "aria-label": it.flagged ? t("unstar") : t("star")
                      }, import_react.default.createElement(Icon, { name: "star", size: 13, filled: it.flagged }))
                    )
                  )
                );
              }),
              hasMore ? import_react.default.createElement(
                "div",
                { className: "dshmail-loadmore-wrap" },
                import_react.default.createElement(
                  "button",
                  {
                    type: "button",
                    className: "dshmail-loadmore-btn",
                    disabled: loadingMore,
                    onClick: () => setPage((p) => p + 1)
                  },
                  loadingMore ? import_react.default.createElement("span", { className: "dshmail-spinner sm" }) : null,
                  loadingMore ? t("loadingMore") : t("loadMore")
                )
              ) : null
            )
          ),
          import_react.default.createElement(
            "div",
            { className: "dshmail-listfoot" },
            import_react.default.createElement(
              "span",
              { style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } },
              `${items.length} ${t("messages")}${unreadCount > 0 ? ` · ${unreadCount} ${t("unread")}` : ""}`
            ),
            import_react.default.createElement(
              "span",
              { style: { color: "var(--dm-text-tertiary)", flexShrink: 0 } },
              page > 1 ? `${activeFolderLabel} · ${t("page")} ${page}${t("pageUnit")}` : activeFolderLabel
            )
          )
        ),
        import_react.default.createElement("div", { className: "dshmail-splitter", onMouseDown: (e) => onSplitDown(2, e) }),
        // 阅读列
        import_react.default.createElement(
          "div",
          { className: "dshmail-col dshmail-read" },
          readLoading ? import_react.default.createElement(
            "div",
            { className: "dshmail-empty" },
            import_react.default.createElement("span", { className: "dshmail-spinner" }),
            import_react.default.createElement("span", { style: { fontSize: 13 } }, t("loading"))
          ) : !message ? emptyIcon(t, "select") : renderReader(t, message, {
            showImages,
            setShowImages,
            onAllowImages: allowSenderImages,
            senderTrusted: senderWhitelisted((status.whitelist || {}).senders || [], message.from),
            onReply: startCompose,
            onDelete: doDelete,
            onBack: () => {
              setSelected(null);
              setMessage(null);
            },
            onFlag: () => {
              if (selectedItem) toggleFlag(selectedItem);
            },
            flagged: Boolean(selectedItem?.flagged),
            onToggleRead: () => {
              if (selectedItem) toggleRead(selectedItem);
            },
            unread: Boolean(selectedItem?.unread),
            folders: readerFolders,
            onMove: doMove,
            onDownloadAttachment: doDownloadAttachment,
            downloadingIdx
          })
        )
      )
    ),
    compose ? import_react.default.createElement(ComposeModal, { t, connection, initial: compose, showToast, onClose: () => setCompose(null), onSent: triggerRefresh }) : null,
    settingsOpen ? import_react.default.createElement(SettingsModal, {
      t,
      connection,
      accounts,
      whitelist: status.whitelist,
      showToast,
      onClose: () => setSettingsOpen(false),
      onAccountsChange: handleAccountsChange,
      onWhitelistChange: handleWhitelistChange
    }) : null,
    import_react.default.createElement(Toast, { toast })
  );
}
function topBar(t, onClose, onCompose, onSettings) {
  return import_react.default.createElement(
    "div",
    { className: "dshmail-top" },
    import_react.default.createElement(
      "div",
      { className: "dshmail-top-brand" },
      import_react.default.createElement("span", { className: "dshmail-top-logo" }, import_react.default.createElement(MailIcon, { size: 16 })),
      import_react.default.createElement("h1", null, t("title"))
    ),
    import_react.default.createElement("div", { className: "spacer" }),
    import_react.default.createElement(
      "div",
      { className: "dshmail-top-actions" },
      onCompose ? import_react.default.createElement(
        "button",
        { className: "dshmail-btn primary sm", onClick: onCompose },
        import_react.default.createElement(Icon, { name: "compose", size: 14 }),
        t("compose")
      ) : null,
      import_react.default.createElement(
        "button",
        { className: "dshmail-btn ghost dshmail-icon-btn sm", title: t("settings"), "aria-label": t("settings"), onClick: onSettings },
        import_react.default.createElement(Icon, { name: "settings", size: 16 })
      ),
      import_react.default.createElement(
        "button",
        { className: "dshmail-btn ghost dshmail-icon-btn sm", title: t("close"), "aria-label": t("close"), onClick: onClose },
        import_react.default.createElement(Icon, { name: "close", size: 16 })
      )
    )
  );
}
function senderWhitelisted(senders, from) {
  const email = extractAddr(from).toLowerCase();
  if (!email) return false;
  const at = email.indexOf("@");
  const domain = at >= 0 ? email.slice(at + 1) : "";
  for (const entry of senders || []) {
    const e = String(entry).trim().toLowerCase();
    if (!e) continue;
    if (e.startsWith("@") ? domain === e.slice(1) : e === email) return true;
  }
  return false;
}
function extractAddr(from) {
  const m = String(from || "").match(/<([^>]+)>/);
  return (m ? m[1] : String(from || "")).trim();
}
function splitAddresses(str) {
  return String(str || "").split(",").map((s) => extractAddr(s)).filter(Boolean);
}
function dedupeAddresses(list, excludeEmail, alreadyIncluded = []) {
  const seen = new Set(alreadyIncluded.map((e) => e.toLowerCase()));
  if (excludeEmail) seen.add(excludeEmail.toLowerCase());
  const out = [];
  for (const item of list) {
    const addr = extractAddr(item);
    const key = addr.toLowerCase();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    out.push(addr);
  }
  return out;
}
function withRe(subject) {
  const s = subject || "";
  return /^re:/i.test(s) ? s : "Re: " + s;
}
function withFwd(subject) {
  const s = subject || "";
  return /^fwd:/i.test(s) ? s : "Fwd: " + s;
}
function quotedBody(message) {
  const header = `

----- ${message.date || ""} ${message.from || ""} -----
`;
  const body = message.text && message.text.trim() ? message.text : stripTags(message.html || "");
  return header + (body || "").slice(0, 4e3);
}
function stripTags(html) {
  return String(html || "").replace(/<style[\s\S]*?<\/style>/gi, "").replace(/<script[\s\S]*?<\/script>/gi, "").replace(/<br\s*\/?>/gi, "\n").replace(/<\/(p|div|tr|li|h[1-6])>/gi, "\n").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/\n{3,}/g, "\n\n").trim();
}
function hasRemoteImages(html) {
  const s = String(html || "");
  return /<img\b[^>]*\bsrc\s*=\s*["']?\s*https?:/i.test(s) || /<img\b[^>]*\bsrcset\s*=/i.test(s) || /url\(\s*["']?\s*https?:/i.test(s);
}
function HtmlView({ html, showImages, onShowImages, onAllowImages, senderTrusted, t }) {
  const remoteDetected = import_react.default.useMemo(() => hasRemoteImages(html), [html]);
  const srcDoc = import_react.default.useMemo(() => {
    let clean = String(html || "").replace(/<script[\s\S]*?<\/script>/gi, "").replace(/<iframe[\s\S]*?<\/iframe>/gi, "").replace(/<(?:iframe|object|embed|base|meta)\b[^>]*>/gi, "").replace(/<\/(?:object|embed)>/gi, "").replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "").replace(/(?:javascript|vbscript)\s*:/gi, "");
    if (!showImages) {
      clean = clean.replace(/<img\b[^>]*>/gi, (tag) => {
        if (/\bsrc\s*=\s*["']?\s*data:/i.test(tag)) return tag;
        return tag.replace(/\bsrc\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/i, 'data-blocked="1"').replace(/\bsrcset\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/i, "");
      });
    }
    const csp = showImages ? "default-src 'none'; style-src 'unsafe-inline'; img-src https: http: data:; font-src https: http: data:; base-uri 'none'; form-action 'none';" : "default-src 'none'; style-src 'unsafe-inline'; img-src data:; font-src data:; base-uri 'none'; form-action 'none';";
    return `<!doctype html><html><head><meta charset="utf-8"><meta name="referrer" content="no-referrer"><meta http-equiv="Content-Security-Policy" content="${csp}"><base target="_blank"><style>body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC",sans-serif;font-size:14px;line-height:1.68;color:#1f2937;margin:18px 22px;word-break:break-word}img{max-width:100%;height:auto;border-radius:6px}</style></head><body>${clean}</body></html>`;
  }, [html, showImages]);
  return import_react.default.createElement(
    "div",
    { className: "dshmail-html-wrap" },
    !showImages && remoteDetected ? import_react.default.createElement(
      "div",
      { className: "dshmail-img-banner" },
      import_react.default.createElement(
        "span",
        { className: "dshmail-img-banner-text" },
        import_react.default.createElement(Icon, { name: "shield", size: 14 }),
        t("remoteImagesBlocked")
      ),
      import_react.default.createElement(
        "div",
        { className: "dshmail-img-banner-actions" },
        import_react.default.createElement(
          "button",
          { className: "dshmail-btn xs", onClick: onShowImages },
          import_react.default.createElement(Icon, { name: "image", size: 13 }),
          t("loadImages")
        ),
        onAllowImages && !senderTrusted ? import_react.default.createElement(
          "button",
          { className: "dshmail-btn xs", onClick: onAllowImages },
          import_react.default.createElement(Icon, { name: "check", size: 13 }),
          t("alwaysAllowSender")
        ) : null
      )
    ) : null,
    import_react.default.createElement("iframe", {
      sandbox: "allow-popups",
      referrerPolicy: "no-referrer",
      srcDoc,
      title: "mail-html"
    })
  );
}
function renderReader(t, message, ctx) {
  const hasHtml = Boolean(message.html && message.html.trim());
  const atts = Array.isArray(message.attachments) ? message.attachments : [];
  const sender = parseParty(message.from, t("unknownSender"));
  const senderColor = avatarColorFor(sender.email || sender.name);
  return import_react.default.createElement(
    import_react.default.Fragment,
    null,
    import_react.default.createElement(
      "div",
      { className: "dshmail-read-toolbar" },
      import_react.default.createElement(
        "button",
        { className: "dshmail-btn ghost sm dshmail-back-btn", onClick: ctx.onBack },
        import_react.default.createElement(Icon, { name: "back", size: 15 }),
        t("back")
      ),
      import_react.default.createElement(
        "div",
        { className: "dshmail-btn-group" },
        import_react.default.createElement(
          "button",
          { className: "dshmail-btn", title: t("reply"), onClick: () => ctx.onReply("reply") },
          import_react.default.createElement(Icon, { name: "reply", size: 14 }),
          t("reply")
        ),
        import_react.default.createElement(
          "button",
          { className: "dshmail-btn", title: t("replyAll"), onClick: () => ctx.onReply("replyAll") },
          import_react.default.createElement(Icon, { name: "replyAll", size: 14 }),
          t("replyAll")
        ),
        import_react.default.createElement(
          "button",
          { className: "dshmail-btn", title: t("forward"), onClick: () => ctx.onReply("forward") },
          import_react.default.createElement(Icon, { name: "forward", size: 14 }),
          t("forward")
        )
      ),
      import_react.default.createElement("span", { className: "dshmail-tool-sep" }),
      import_react.default.createElement("button", {
        className: `dshmail-btn ghost dshmail-icon-btn sm${ctx.unread ? " active" : ""}`,
        title: ctx.unread ? t("markRead") : t("markUnread"),
        "aria-label": ctx.unread ? t("markRead") : t("markUnread"),
        onClick: ctx.onToggleRead
      }, import_react.default.createElement(Icon, { name: ctx.unread ? "mailOpen" : "unread", size: 15, filled: !ctx.unread })),
      import_react.default.createElement("button", {
        className: "dshmail-btn ghost dshmail-icon-btn sm",
        style: ctx.flagged ? { color: "var(--dsw-alias-state-warn-primary)" } : void 0,
        title: ctx.flagged ? t("unstar") : t("star"),
        "aria-label": ctx.flagged ? t("unstar") : t("star"),
        onClick: ctx.onFlag
      }, import_react.default.createElement(Icon, { name: "star", size: 15, filled: ctx.flagged })),
      ctx.folders.length > 0 ? import_react.default.createElement(
        "select",
        {
          className: "dshmail-move-select",
          value: "",
          "aria-label": t("moveTo"),
          onChange: (e) => {
            if (e.target.value) ctx.onMove(e.target.value);
          }
        },
        import_react.default.createElement("option", { value: "" }, t("moveTo")),
        ctx.folders.map((f) => {
          const kind = folderKind(f);
          const label = kind ? t(kind) : f.name;
          return import_react.default.createElement("option", { key: f.name, value: f.name }, label);
        })
      ) : null,
      import_react.default.createElement("div", { style: { flex: 1 } }),
      import_react.default.createElement("button", {
        className: "dshmail-btn ghost-danger dshmail-icon-btn sm",
        title: t("delete"),
        "aria-label": t("delete"),
        onClick: ctx.onDelete
      }, import_react.default.createElement(Icon, { name: "trash", size: 15 }))
    ),
    import_react.default.createElement(
      "div",
      { className: "dshmail-readhead" },
      import_react.default.createElement("h2", { className: "subj" }, message.subject || t("noSubject")),
      import_react.default.createElement(
        "div",
        { className: "dshmail-sender-card" },
        import_react.default.createElement("div", { className: "dshmail-sender-avatar", style: { background: senderColor } }, sender.initial),
        import_react.default.createElement(
          "div",
          { className: "dshmail-sender-meta" },
          import_react.default.createElement(
            "div",
            { className: "dshmail-sender-top" },
            import_react.default.createElement("span", { className: "dshmail-sender-name" }, sender.name),
            sender.email && sender.email !== sender.name ? import_react.default.createElement("span", { className: "dshmail-sender-addr" }, `<${sender.email}>`) : null,
            import_react.default.createElement("span", { className: "dshmail-sender-date" }, fmtFullDate(message.date))
          ),
          message.to ? import_react.default.createElement(
            "div",
            { className: "dshmail-meta-line" },
            import_react.default.createElement("span", { className: "dshmail-meta-key" }, t("to") + ":"),
            message.to
          ) : null,
          message.cc ? import_react.default.createElement(
            "div",
            { className: "dshmail-meta-line" },
            import_react.default.createElement("span", { className: "dshmail-meta-key" }, t("cc") + ":"),
            message.cc
          ) : null
        )
      ),
      atts.length > 0 ? import_react.default.createElement(
        "div",
        { className: "dshmail-read-atts" },
        atts.map((att) => {
          const isDl = ctx.downloadingIdx === att.index;
          const isImgAtt = /^image\//i.test(att.contentType || "");
          return import_react.default.createElement(
            "button",
            {
              key: `${att.index}:${att.filename}`,
              type: "button",
              className: "dshmail-read-att",
              disabled: isDl,
              onClick: () => ctx.onDownloadAttachment(att),
              title: `${att.filename} (${fmtSize(att.size)})`
            },
            import_react.default.createElement(
              "span",
              { className: "dshmail-read-att-ico" },
              import_react.default.createElement(Icon, { name: isImgAtt ? "image" : "file", size: 15 })
            ),
            import_react.default.createElement(
              "span",
              { className: "dshmail-read-att-info" },
              import_react.default.createElement("span", { className: "fn" }, isDl ? t("downloading") : att.filename),
              import_react.default.createElement("span", { className: "sz" }, fmtSize(att.size))
            ),
            import_react.default.createElement(
              "span",
              { className: "dshmail-read-att-dl" },
              isDl ? import_react.default.createElement("span", { className: "dshmail-spinner sm" }) : import_react.default.createElement(Icon, { name: "download", size: 14 })
            )
          );
        })
      ) : null
    ),
    import_react.default.createElement(
      "div",
      { className: "dshmail-readbody" },
      hasHtml ? import_react.default.createElement(HtmlView, {
        html: message.html,
        showImages: ctx.showImages,
        onShowImages: () => ctx.setShowImages(true),
        onAllowImages: ctx.onAllowImages,
        senderTrusted: ctx.senderTrusted,
        t
      }) : import_react.default.createElement(
        "div",
        { className: "dshmail-readtext" },
        message.text ? message.text : import_react.default.createElement("span", { style: { color: "var(--dm-text-tertiary)" } }, t("emptyBody"))
      )
    )
  );
}
function apply(ctx) {
  ctx.effect(() => ctx.locale.register(NS, LOCALES), "dsh-mail: locale");
  ctx.effect(() => ensureStyle(), "dsh-mail: styles");
  const bindT = () => {
    try {
      return ctx.locale.bind(NS);
    } catch {
      return (k) => k;
    }
  };
  ctx.slots.inject("sidebar.panellist", () => ctx.slots.register({
    name: "sidebar.panellist",
    id: PANEL_ID,
    order: 30,
    locale: NS,
    label: () => bindT()("panel")
  }, MailIcon));
  ctx.slots.inject("main", () => ctx.slots.register({
    name: "main",
    key: PANEL_ID,
    locale: NS,
    inject: () => ({ t: bindT(), connection: ctx.get("connection"), layout: ctx.get("layout") })
  }, MailPanel));
}
function MailPanel({ t, connection, layout }) {
  const close = () => {
    try {
      if (layout && typeof layout.selectPanel === "function") layout.selectPanel(null);
    } catch {
    }
  };
  return import_react.default.createElement(
    "div",
    { className: "dshmail-panel" },
    import_react.default.createElement(MailApp, { t, connection, onClose: close })
  );
}
		})(module, module.exports);
		return module.exports;
	},
});
