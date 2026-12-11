# 2027机场榜：页脚响应式布局与多端兼容审计报告

- **检查日期**：2026-12-10
- **审计对象**：`src/components/layout/SiteFooter.astro`、`src/styles/global.css`、`src/styles/responsive.css`

---

## 一、代码与样式规则核查（静态审计）

1. **PC 端与平板端断点布局**：
   - `SiteFooter.astro` 使用 `grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5 lg:gap-8`：
     - 桌面端（`>=1024px`）：5 栏并排展示。
     - 平板端（`768px–1023px`）：2 列网格自适应换行，避免挤压。
     - 手机端（`<768px`）：单列布局，2–5 栏通过原生 `<details data-jcb-footer-col>` 折叠收起，并在内联脚本监听 `window.innerWidth >= 768` 时自动同步 `open` 状态。
2. **防横向溢出与主题兼容**：
   - `global.css` 定义 `html, body { overflow-x: hidden; }` 及 `.jcb-container` 响应式容器宽度（最大 `1280px`）。
   - `responsive.css` 定义 `.jcb-no-vertical-text` 与 `.jcb-table-scroll` 防止表格和文字竖排。
   - 页脚沿用深色 `bg-slate-900 text-slate-300` 及 `html.dark footer { background-color: #111827 !important; }`，在浅色与深色模式下均保持清晰对比度。

---

## 二、实时浏览器渲染检查状态

- **说明**：本次尝试调用 Chrome DevTools 浏览器子代理进行 1280×800 与 375×812 实时 DOM 测量时，因本地 Chrome 未开启远程调试端口（`DevToolsActivePort ENOENT`）未能连接浏览器实例。
- **后续建议**：如需在本地 Chrome 实测交互与视口滚动宽度，可在 Chrome 中打开 `chrome://inspect/#remote-debugging` 开启远程调试后重新触发浏览器核查。
