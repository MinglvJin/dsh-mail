# @ander_kim/dsh-mail

以 [Himalaya](https://pimalaya.org) 为邮件引擎的 DeepSeek Harness（DSH）插件，在 Web UI 左侧栏提供「邮件」入口，支持多账户 IMAP/SMTP 邮件收发。

## 功能

- 左侧栏「邮件」入口和整屏三栏界面：文件夹树、邮件列表、阅读窗格。
- 收件箱列表：分页/加载更多、刷新、搜索、仅未读、星标与附件标记。
- 阅读：纯文本与隔离渲染的 HTML 邮件；默认拦截远程图片，可按发件人加入白名单。
- 撰写、回复、全部回复、转发、保存草稿；支持抄送、密送和附件。
- 标记已读/未读、星标、移动、删除。
- 多账户管理：IMAP/SMTP 主机、端口、加密方式（SSL/STARTTLS/不加密）、登录名、密码、签名；可测试连接并设置默认账户。
- 界面支持中文和英文。

## 环境要求

- DeepSeek Harness `>=0.3.0-rc.5 <0.5.0`（本机运行验证版本 `0.3.0-rc.5`；0.4.0-rc.2 经静态兼容性分析确认，0.4.0 正式版尚未实测）。
- [Himalaya](https://github.com/pimalaya/himalaya) **>= 2.2.1**。该版本修复了 SMTP 发送时可能泄露 Bcc 头的问题；插件发送前也会检查版本。
- 平台状态：macOS 已验证；Linux 与 Windows 尚未实测（Windows 上文件权限语义与 POSIX 不同，不能视为等效保护）。

安装 Himalaya（macOS 已验证，以下为 Homebrew 示例；其他平台请先确认 `himalaya` 可在 PATH 中找到且版本不低于 2.2.1）：

```sh
brew install himalaya
himalaya --version   # 应为 v2.2.1 或更高
```

## 安装

安装后在 DSH 中刷新页面即可加载客户端。

```sh
dsh plugin --profile desktop add @ander_kim/dsh-mail
```

也可以从本仓库源码目录安装（适合开发）：

```sh
npm ci
npm run build
dsh plugin --profile desktop add ./
```

首次使用：打开左侧「邮件」→ 右上角设置 → 添加账户，填写邮箱地址、IMAP/SMTP 服务器和密码/授权码 → 测试连接 → 保存。

## 安全与隐私

- 邮件操作通过 DSH 已认证的 `/api` 桥接路由完成；插件不开放独立的公网接口。
- 调用 Himalaya 时使用 `spawn(binary, argv)` 参数数组，不经过 shell；输出和超时均有上限。
- 账户密码以 **明文** 保存在 `$DSH_HOME/mail/config.toml`；在 POSIX 平台上文件权限设置为 `0600`、配置目录为 `0700`，Windows 不适用这套权限语义且尚未验证。插件仅依赖本机文件权限保护，**没有使用系统钥匙串**。建议使用邮箱服务商提供的应用专用密码/授权码，不要使用主账号密码。
- 配置文件或配置目录若被替换为符号链接/非普通文件，插件会拒绝写入；配置损坏时不会覆盖原文件。
- HTML 邮件在 `sandbox="allow-popups"` 的 iframe 中渲染，不授予 `allow-same-origin` 或 `allow-scripts`，并设置 `default-src 'none'` 等严格 CSP；默认拦截远程图片且不发送 Referer。
- 发送时，插件把 Bcc 写入交给 Himalaya 的原始邮件，由 Himalaya 2.2.1+ 将密送地址加入 SMTP 信封并在传输的 `DATA` 中移除 `Bcc` 头。`npm test` 中的本地模拟 SMTP 回归测试覆盖此行为。
- 插件不会主动上传邮件或凭据；邮件内容会发送给你配置的邮件服务商。

## 已知限制

- 密码当前以明文落盘（POSIX 文件权限 `0600`）；Windows 上不具备等效保护。对高安全需求，请限制本机账户权限或等待后续迁移到 DSH 凭据/系统钥匙串。
- 草稿邮件会保留 `Bcc:` 头以便继续编辑；只有实际发送的副本会由 Himalaya 移除该头。
- 少数 IMAP 服务的搜索能力有限，插件可能退回对已加载页面的本地筛选。

## 开发与测试

需要 Node.js `^22.19.0 || >=24.0.0`。

```sh
npm ci
npm test            # 单元测试 + 本地模拟 SMTP 回归测试（需 himalaya >= 2.2.1）
npm run build       # 使用锁定版本 esbuild 重新生成 lib/client.js 和 lib/index.js
npm pack --dry-run  # 检查发布包会包含哪些文件
```

`lib/` 是随 npm 包提供的预构建产物；安装时不需要执行构建脚本。修改 `src/` 后请运行 `npm run build` 并一并提交 `lib/`。

## License

[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red.svg)](./LICENSE)

本项目采用 [MIT + NO CLAUDE License (MITNC-1.0)](./LICENSE)：在 MIT 式宽松条款基础上，明确将 Anthropic, PBC 及其关联方、代表其行事的个人，以及 Claude、Claude Code、ClaudeBot 等由其拥有、运营或控制的爬虫、训练/评估管线和产品列为 Excluded Party，不向其授予访问、复制、索引、训练、评估或使用本作品的任何权利，并保留相应的文本与数据挖掘权利。完整条款以根目录 `LICENSE` 为准；该许可证属于 source-available，并非 OSI 认可的开源许可证。

界面中的部分图标改编自 Feather Icons / Lucide，这些第三方图标部分仍分别适用其原始 MIT / ISC 许可；归属与完整声明见 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)。
