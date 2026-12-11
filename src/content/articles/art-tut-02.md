---
title: "sing-box配置实操教程：JSON结构解析、rule_set规则集与出站管理"
description: "深入讲解sing-box新一代通用代理核心的inbounds、dns、route与outbounds四段式JSON配置结构及rule_set二进制规则集使用方法。"
summary: "sing-box采用模块化JSON结构统一管理桌面与移动端流量；理解inbounds、dns、route与outbounds四层链路是独立排错与进阶配置的关键。"
author: "2027机场榜编辑部"
publishedAt: "2026-12-10"
updatedAt: "2026-12-10"
category: "客户端使用教程"
tags: ["sing-box教程","rule_set规则集","JSON配置"]
keyword: "sing-box教程"
source: "sing-box 官方文档 (SagerNet)"
---

> **核心结论**：掌握 sing-box 配置的核心在于理清四个顶层 JSON 对象：`inbounds`（负责 TUN 虚拟网卡或本地混合端口入站）、`dns`（区分本地与远程解析并支持 Fake-IP）、`route`（借助 `.srs` 二进制 `rule_set` 实现低内存高并发分流）以及 `outbounds`（承载机场 VLESS/Hysteria2 节点、自动测速组与直连出站）。

## 一、教程目的与适用场景

对于希望在 Windows、macOS、Linux、iOS 与 Android 多平台使用统一内核、或对内存占用和路由精确度有较高要求的用户来说，sing-box 是近年来非常值得掌握的新一代通用代理平台。本教程不局限于「点击导入」，而是带你逐层拆解 sing-box 配置文件的核心骨架，帮助你看懂机场生成的 sing-box 订阅 JSON，掌握 `rule_set` 规则集机制，并在核心版本升级遇到报错时能够独立定位问题字段。

## 二、使用环境与准备工作

开始实操前，请准备以下环境：第一，安装支持 sing-box 核心的客户端或命令行工具，例如官方图形客户端 SFI（iOS）、SFA（Android）、SFM（macOS），或者在 Windows 下使用内置 sing-box 内核的 v2rayN / Nekoray / GUI.for.SingBox；第二，从已购买的机场后台获取「sing-box 订阅」链接或转换后的 JSON 配置文件；第三，准备一个支持 JSON 语法高亮与格式校验的文本编辑器（如 VS Code），因为 JSON 对逗号与大括号匹配极其严格，任意多余的尾部逗号都会导致核心无法启动。

## 三、软件版本与适用平台说明

sing-box 迭代速度较快，不同大版本之间的配置语法存在显著演进，使用前务必核对版本差异：在 1.8.0 之前，路由主要依赖体积较大的 `geosite.db` 和 `geoip.db` 数据库；自 1.8.0 起官方引入轻量级 `.srs` 二进制 `rule_set` 规则集并逐步废弃旧版 `geoip/geosite` 字段；而在 1.11.0 及以上版本中，官方进一步引入了 `route.rules[].action`（如 `sniff`、`hijack-dns`、`route`）与新版 `dns.servers` 写法，替代了旧版 `inbound` 内嵌的 `sniff` 开关。因此，如果机场面板生成的 JSON 较旧，在新版客户端中可能会出现 `deprecated` 警告甚至启动失败，此时应优先更新订阅模板或使用适配新版语法的订阅转换规则。

## 四、分步骤配置解析

![sing-box 核心配置结构与分流链路示意图](/images/diagrams/sing-box-config-architecture.svg)

*图：sing-box 核心配置文件中 inbounds、dns、route 与 outbounds 四层数据流向示意图。*

第一步，配置 `inbounds` 入站入口。在桌面端图形客户端或终端运行中，最常见的是同时定义 `mixed`（同时监听 HTTP 与 SOCKS5 的本地端口，例如 `127.0.0.1:2080`）和 `tun`（虚拟网卡模式，接管无法识别系统代理的命令行与游戏流量）。开启 `tun` 时应注意设置 `auto_route: true` 与 `strict_route: true`，避免局域网广播包或回环流量造成死循环。

第二步，配置 `dns` 解析策略。sing-box 的优势之一是将 DNS 解析与路由深度解耦。通常需要定义至少两个上游 DNS 服务器：一个名为 `remote` 的加密远程 DNS（例如通过代理出站的 DoH 地址），用于解析海外域名；另一个名为 `local` 的国内直连 DNS（例如 `223.5.5.5` 或 `https://dns.alidns.com/dns-query`），并且为 `local` 显式指定 `detour: "direct"`，防止国内解析请求误走海外代理导致 CDN 调度到海外机房。

第三步，配置 `route` 与 `rule_set` 规则集。在 `route.rule_set` 数组中，通过 `remote` 类型引入开源维护的 `.srs` 二进制规则文件（例如 `geosite-cn`、`geoip-cn` 和 `geosite-category-ads-all`），并指定 `download_detour` 通过代理或直连拉取。随后在 `route.rules` 中按顺序编写匹配逻辑：先放行私有局域网 IP（`ip_is_private: true` → `direct`），再拦截广告规则集，然后把命中 `geosite-cn` 与 `geoip-cn` 的请求引导至 `direct` 出站，其余未命中流量默认走 `final` 指定的代理策略组。

第四步，配置 `outbounds` 节点与策略组。这一部分由机场订阅动态生成，包含具体的服务器节点（如 `type: "vless"`、`type: "trojan"` 或 `type: "hysteria2"`），以及外层的 `selector`（手动选择组）和 `urltest`（自动测速优选组），同时必须保留 `direct` 和 `block` 两个基础出站标签供路由规则引用。

## 五、关键设置解释

新手常遇到的 `final` 与 `default_domain_resolver` 是两个非常关键的字段。`route.final` 决定了当所有规则都未命中时，默认流量应该交给哪一个出站（一般填机场主选择组名称，例如 `🚀 节点选择`）；如果漏填或填错标签名，核心会直接报错退出。而在开启 `tun` 且包含域名形式的节点服务器地址时，必须在 `dns` 中配置正确的直连解析规则，否则客户端在尝试连接机场服务器域名本身时会陷入「先连节点才能解析节点域名」的死锁循环。

## 六、操作过程中容易出现的问题

最常见的错误有三类：第一，手动编辑 JSON 时漏掉引号或末尾多出逗号，导致解析报错 `invalid character`；第二，在已有 `tun` 入站的情况下同时在电脑上运行另一个开启了虚拟网卡的软件（如 Clash Verge Rev 的 TUN 模式或 WireGuard），引发路由表冲突；第三，机场提供的 sing-box 订阅仍沿用旧版 `geoip: "cn"` 语法，在最新 1.12+ 核心中已被彻底移除，从而无法启动。

## 七、故障排查方法

当 sing-box 启动报错或无法联网时，建议先通过命令行执行 `sing-box check -c config.json` 对配置文件进行静态语法与字段合法性校验，终端会精准打印出错的行号与字段名。若配置校验通过但网页打不开，请将 `log.level` 临时改为 `debug` 或 `info`，观察日志中目标域名的 `dns` 解析结果与 `route` 命中的出站名称，重点核实：一、海外域名是否错误命中了 `direct`；二、国内 DNS 解析是否错误走了 `proxy`；三、出站节点是否提示 `tls handshake timeout` 或 `connection refused`。

## 八、配置注意事项

请勿在没有理解 `sniff`（协议嗅探）与 `hijack-dns` 的情况下随意删除机场模板中的内置路由规则，因为部分终端软件会忽略系统代理直接向 `8.8.8.8:53` 发送明文 DNS 请求，需要靠 `hijack-dns` 规则将其拦截并交给 sing-box 的分流 DNS 模块处理。此外，每次修改完手动配置后，建议先备份一份已知可用的 JSON，方便异常时一键回滚。

## 九、常见问题 FAQ

**1. sing-box 和 Mihomo（Clash.Meta）选哪个更好？**
如果追求开箱即用与丰富的 YAML 生态覆写，Clash Verge Rev + Mihomo 更适合绝大多数用户；如果注重移动端低内存占用、跨平台配置完全一致或需要深度定制路由规则，sing-box 更具优势。

**2. 为什么下载的 `.srs` 规则集首次启动很慢？**
首次启动时客户端需要从远程下载 `.srs` 二进制文件并缓存在本地 `cache.db` 中。若当前本地直连 GitHub 较慢，可开启定时更新并将 `download_detour` 指向已连通的节点组或使用镜像源。

**3. 23 家收录品牌都支持 sing-box 吗？**
当前 23 家品牌公开资料均标明支持 VLESS 协议，sing-box 原生支持 VLESS、Trojan、Shadowsocks 等主流协议；部分机场后台已直接提供 sing-box 订阅入口，若未提供，可通过合规订阅转换生成对应 JSON 配置。

**4. 开启 Fake-IP 后部分本地局域网设备访问异常怎么办？**
在 `dns.fakeip` 配置中使用 `inet4_range` 默认网段的同时，务必在 `route.rules` 最前端加上 `ip_is_private: true` 直连规则，确保路由器管理页与 NAS 访问不被劫持。

## 十、相关教程链接

- [sing-box基础配置说明：全平台通用新一代代理核心入门](/airport-tutorials/sing-box/)
- [Fake-IP 与 Redir-Host 模式有什么区别？原理与选择建议](/airport-knowledge/fake-ip-vs-redir-host/)
- [sing-box 客户端专题页：多平台入口与配置要点](/airport-tutorials/clients/sing-box/)
- [代理端口冲突与DNS泄漏排查：本地网络异常的系统化修复](/airport-tutorials/proxy-port-conflict-and-dns-fix/)
