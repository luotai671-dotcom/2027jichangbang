# Cloudflare Pages 部署配置说明

## 基础构建设置
- **Framework preset**: None / VitePress
- **Build command**: `npm run build`
- **Build output directory**: `.vitepress/dist`

## 环境变量配置
| 变量名 | 预览环境（Preview） | 生产环境（Production，正式域名确定后） |
| :--- | :--- | :--- |
| `NODE_VERSION` | `24` | `24` |
| `SITE_URL` | **留空**（自动启用 `noindex` 与 `Disallow: /`） | `https://你的正式域名` |
| `INDEXNOW_KEY` | **留空** | 你的 IndexNow 密钥（仅构建与提交脚本使用） |

## 上线切换检查清单
1. 在 Cloudflare Pages 绑定自定义域名并开启强制 HTTPS。
2. 在 Production 环境变量中设置 `SITE_URL`。
3. 触发重新部署后，验证生产 `sitemap.xml`、`robots.txt`、`rel="canonical"` 与 JSON-LD 均指向正式域名。
4. 按 `google-search-console-guide.md` 与 `bing-webmaster-guide.md` 提交正式 Sitemap。
