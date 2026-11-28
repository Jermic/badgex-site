# BadgeX 官网

这是 BadgeX 的静态官网。站点文件位于 `public/`，可直接用浏览器打开 `public/index.html`。Cloudflare Workers Static Assets 通过 `wrangler.jsonc` 部署该目录。

正式安装包通过本仓库的 GitHub Releases 发布。每个正式版本使用相同的附件名 `BadgeX.dmg`，供官网的最新版下载链接使用。

推送到 `main` 后，Cloudflare Workers Builds 会自动部署到 [BadgeX 官网](https://badgex-site.jermic.workers.dev/)。
