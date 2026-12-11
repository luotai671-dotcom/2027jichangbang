# IndexNow 配置与使用教程

## 安全原则
- `INDEXNOW_KEY` 仅通过环境变量（Cloudflare Pages Environment Variables 或本地 Shell 临时变量）注入，**严禁硬编码写入 Git 仓库或前端组件**。

## 配置与提交流程
1. 生成 32 位十六进制随机密钥，配置为环境变量 `INDEXNOW_KEY` 与 `SITE_URL`。
2. 运行 `npm run build` 时，`scripts/seo-postbuild.ts` 会自动在 `.vitepress/dist/` 下生成 `${INDEXNOW_KEY}.txt` 校验文件。
3. 部署上线并确认 `${SITE_URL}/${INDEXNOW_KEY}.txt` 可访问后，运行：
   ```bash
   npm run seo:indexnow
   ```
4. 脚本仅提交 `publication_status === "已发布"` 的页面，避免将未审核或预览 URL 提交至搜索引擎。
