# BadgeX 官网

这是 BadgeX 的静态官网。页面模板和翻译分别位于 `scripts/site.html` 和 `scripts/translations.json`。Wrangler 会在本地预览或部署前执行 `node scripts/render-site.mjs`，将页面生成到 `public/`。

使用 `npx wrangler@4 dev` 本地预览。语言路径为 `/en`、`/de`、`/fr`、`/it`、`/zh`、`/tw`、`/ja`、`/ko`、`/pt`、`/es` 和 `/ru`。根路径默认英文，按浏览器语言选择并记住手动切换的语言。旧的 `/zh-hant` 会跳转到 `/tw`。

正式安装包通过本仓库的 GitHub Releases 发布。每个正式版本使用相同的附件名 `BadgeX.dmg`，供官网的最新版下载链接使用。

推送到 `main` 后，Cloudflare Workers Builds 会自动部署到 [BadgeX 官网](https://badgex.keai.dev/)。
