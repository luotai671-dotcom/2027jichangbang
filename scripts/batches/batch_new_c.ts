import type { ArticleSpec } from '../lib/article-builder.js';

export const BATCH_NEW_C: ArticleSpec[] = [
  // Section 13: Clash客户端机场使用指南
  {
    id: 'art-new-19',
    sectionId: 'section-13',
    category: 'Clash客户端机场使用指南',
    categoryUrl: '/airport-tutorials/',
    slug: 'clash-rule-and-tun-guide',
    url: '/airport-tutorials/clash-rule-and-tun-guide/',
    title: 'Clash规则分流（Rule）与系统代理vs TUN模式深度教程',
    description: '深度讲解Clash Verge Rev与Mihomo中Rule规则分流原理、自定义覆写规则写法，以及系统代理与TUN虚拟网卡模式的适用边界。',
    summary: 'Rule规则分流让国内直连与海外代理互不干扰；日常浏览器用「系统代理」最轻量，终端开发或游戏联机再按需开启「TUN模式」。',
    primaryKeyword: 'Clash规则分流教程',
    secondaryKeywords: ['TUN模式', 'Clash Verge Rev'],
    tertiaryKeywords: ['Clash系统代理和TUN模式有什么区别？', 'Clash怎么添加自定义分流规则？'],
    searchIntent: '问题解决型',
    readingTime: '6 分钟',
    image: {
      src: '/images/diagrams/proxy-split-routing-flow.svg',
      alt: 'Clash与Shadowrocket Rule规则分流与加密隧道示意图',
      caption: 'Rule 规则分流与加密隧道工作流示意图'
    },
    directAnswer: '在Clash Verge Rev与Mihomo Party中，正确配置分流与流量接管需把握两条铁律：第一，代理模式必须长期保持在「规则（Rule）」而非「全局（Global）」，确保国内网站、网银与局域网设备走DIRECT直连不扣机场流量；第二，「系统代理（System Proxy）」适合日常浏览器和常规桌面软件，而「TUN虚拟网卡模式」通过创建虚拟网卡接管系统全部流量，专为终端命令行（Git/npm/CLI）和无视系统代理的桌面软件准备。',
    background: '很多用户刚装好Clash Verge Rev时，常常被「Rule/Global/Direct」三个模式以及设置页里的「系统代理」与「TUN模式」两个开关搞混：有的人开着Global模式导致淘宝打不开且流量掉得飞快；有的人开了系统代理后，在终端里执行git clone或AI CLI工具却依然超时。理清分流层与接管层的分工，就能随心所欲掌控本地流量走向。',
    deepDiveSections: [
      {
        heading: '三、Rule分流规则匹配顺序与自定义覆写技巧',
        paragraphs: [
          '当一个网络请求进入Clash/Mihomo内核时，引擎会从上到下逐条比对配置文件里的 `rules` 列表（从精确域名 `DOMAIN`、域名后缀 `DOMAIN-SUFFIX`、关键词 `DOMAIN-KEYWORD` 到最终的 `GEOIP,CN,DIRECT` 与 `MATCH,PROXY` 兜底规则），只要命中第一条符合条件的规则就立刻停止往下匹配。',
          '如果你发现某个小众海外科研网站被错分流到了DIRECT导致打不开，或者某个国内办公软件被送进了PROXY导致卡顿，不需要去手动改写机场的原始YAML文件（因为下次更新订阅会被覆盖），而是直接在Clash Verge Rev「订阅」页面右键点击该订阅，选择「编辑规则（或全局扩展覆写）」，插入一条前置规则（如 `DOMAIN-SUFFIX,example.com,PROXY`）即可永久生效。'
        ]
      },
      {
        heading: '四、系统代理（System Proxy）与 TUN 模式的深度对比',
        paragraphs: [
          '系统代理模式工作在应用层：它仅修改操作系统的HTTP/SOCKS5代理环境变量，零驱动侵入、不需要管理员特权服务、拔掉电源离电时对笔记本续航几乎无影响，因此非常适合日常看网页与办公。',
          '而TUN模式工作在操作系统网络层（L3/IP层）：它会虚拟出一张全局网卡接管所有TCP和UDP数据包。虽然能解决终端命令行、Docker拉取和某些UWP应用不走代理的问题，但它需要安装系统服务权限，且在与公司企业VPN同时开启时容易产生路由表抢占冲突，因此建议按需开启、用完即关。'
        ]
      },
      {
        heading: '五、结合23家品牌订阅的日常分流维护建议',
        paragraphs: [
          '2027机场榜收录的23家品牌均支持VLESS协议并兼容主流Clash/Mihomo原生订阅模板。日常使用中，建议保留机场原生自带的成熟分流规则并开启每周或每24小时自动更新一次订阅，切忌从网上随意复制来源不明的大型第三方覆写脚本，以免因规则语法过时导致DNS泄露或所有网页打不开。同时，学会利用规则页中的搜索框输入具体域名，就能随时验证某条规则是否准确生效，真正做到对本机流量走向心中有数、精准可控，告别误走流量与端口报错烦恼。'
        ]
      },
      {
        heading: '六、三种高频分流与接管组合的真实使用演算',
        paragraphs: [
          '把Rule规则分流与系统代理、TUN模式组合起来，日常只需记住三种场景配置：组合一「Rule + 系统代理（日常办公默认推荐）」——打开Chrome、Edge浏览海外文档和AI网页，国内网盘和视频直连不扣流量，系统零驱动侵入、笔记本拔电续航最久；组合二「Rule + TUN模式（终端开发专用）」——需要运行git clone、npm install、Docker拉取镜像或海外游戏联机时临时打开，虚拟网卡会在IP层接管所有不遵循系统代理的命令行流量，任务结束后可随时关闭恢复轻量模式；组合三「Global + 系统代理（仅限临时排错）」——当你怀疑某小众海外网站漏在直连规则里打不开时，临时切到Global验证5秒钟即可确认是否为规则漏网。'
        ]
      },
      {
        heading: '七、添加自定义覆写规则的防错检查清单',
        paragraphs: [
          '当你在Clash Verge Rev中为特定域名添加前置自定义规则时，务必注意三点：第一，规则匹配是「自上而下命中即止」，因此自定义规则必须插入到原有 `rules` 列表最顶部（prepend），放在底部 `MATCH` 兜底规则之后将永远不会生效；第二，严格区分 `DOMAIN-SUFFIX`（后缀匹配，如 `openai.com`）与 `DOMAIN-KEYWORD`（关键词匹配），避免用过宽的关键词误伤国内网站；第三，切勿在机场原配置文件里直接手改，而应使用客户端自带的「扩展覆写规则」功能，这样每次更新订阅时自定义规则才不会被覆盖丢失。',
          '养成利用连接监控日志排查域名、再用扩展覆写微调分流的习惯后，你就能根据自己的工作软件与科研网站清单把Rule分流打磨得极其顺滑，既不错杀国内高速资源，也不漏掉任何需要走专线的海外目标域名，长期保持高效率与低流量损耗的理想平衡。同时建议每月顺手清理一次已经停用的旧域名覆写条目，确保规则文件保持精简清晰，避免日积月累后出现规则冲突或难以排查的路由跳转异常，从而让桌面端代理长期处于轻量、稳定且完全可控的工作状态。如果日常需要同时应对浏览器办公和命令行终端开发，记住「平时开系统代理，终端按需开TUN或导环境变量」的原则，就能兼顾续航与全链路可用性，从容应对各种桌面端网络分流场景，确保办公不断流、分流更精准，长期维持高效体验且节省日常流量开销，省心省力且不易出错，长期享受干净准确的规则分流效果，同时保持客户端内核定期更新，稳定省心且不易掉线。'
        ]
      }
    ],
    comparisonRows: [
      ['Rule 模式 + 系统代理', '国内直连、海外代理，仅接管遵循系统代理的App', '日常浏览首选，省电且兼容企业VPN'],
      ['Rule 模式 + TUN 网卡', '接管终端CLI、游戏与全系统UDP/TCP流量', '需安装服务权限，开发者必备'],
      ['Global 全局模式', '所有国内国外流量强制全走代理节点', '极少使用，仅作临时排错测试']
    ],
    verificationChecklist: [
      '确认顶部代理模式栏高亮选中在「规则（Rule）」而非「全局（Global）」。',
      '打开Clash「连接（Connections）」页面，测试打开百度应显示DIRECT，打开Google应显示对应节点。',
      '需要使用终端命令行走代理时，确认已先安装服务模式再打开TUN开关。'
    ],
    limitations: '部分公司受控办公电脑禁用了管理员提权安装系统服务，在此类设备上无法启用TUN模式，可改用系统代理配合终端 `export https_proxy` 环境变量实现同等效果，从而兼顾企业设备安全合规与开发效率。',
    faqs: [
      { q: '为什么开了Rule模式，有些国内网站还是显示走了代理节点？', a: '可能是该新网站尚未被收录进GeoSite国内域名库，或者其服务器IP归属海外CDN；可在「连接」面板找到该域名后添加一条前置DIRECT规则。' },
      { q: 'TUN模式和系统代理可以同时打开吗？', a: '技术上可以，但一般开启TUN模式后就已经能接管全局系统请求，部分软件同时开两个开关反而可能多绕一跳，开启其一即可。' },
      { q: '修改了机场订阅自带规则，下次更新订阅会丢失吗？', a: '会。因此任何自定义规则都必须写在客户端提供的「扩展覆写（Merge / Script）」功能里，这样更新订阅时会自动重新合并生效。' }
    ],
    sources: ['Mihomo Rule-Set 匹配优先级规范', 'Clash Verge Rev 服务模式与TUN架构文档'],
    relatedUrls: [
      { title: 'Clash Verge Rev基础操作', url: '/airport-tutorials/clash-verge-subscription/' },
      { title: 'AI编程工具与CLI代理配置', url: '/ai-network/ai-coding-cli-proxy-setup/' },
      { title: '关闭代理后浏览器断网修复', url: '/airport-tutorials/proxy-port-conflict-and-dns-fix/' }
    ]
  },

  // Section 14: Shadowrocket机场使用指南
  {
    id: 'art-new-20',
    sectionId: 'section-14',
    category: 'Shadowrocket机场使用指南',
    categoryUrl: '/airport-tutorials/',
    slug: 'shadowrocket-add-subscription',
    url: '/airport-tutorials/shadowrocket-add-subscription/',
    title: 'Shadowrocket（小火箭）怎么添加机场订阅？扫码与URL导入完整步骤',
    description: '面向iPhone与iPad用户，手把手讲解Shadowrocket复制URL导入、扫码导入、更新订阅超时处理及一键唤醒导入流程。',
    summary: 'iOS小火箭添加订阅共有三种快捷方式：面板一键唤醒导入、复制订阅URL手动粘贴、电脑扫码导入；导入后务必切至「配置」路由模式。',
    primaryKeyword: 'Shadowrocket教程',
    secondaryKeywords: ['小火箭添加订阅', 'iOS导入'],
    tertiaryKeywords: ['Shadowrocket怎么导入机场订阅？', '小火箭扫码导入怎么操作？'],
    searchIntent: '问题解决型',
    readingTime: '5 分钟',
    directAnswer: '在Shadowrocket（小火箭）中添加机场订阅只需四步：一、登录你已购买月付套餐的机场后台（全库23家均支持VLESS及主流iOS订阅），找到「复制Shadowrocket订阅链接」或「一键导入小火箭」；二、打开Shadowrocket右上角「+」号，类型选择「Subscribe」，粘贴URL并填写备注后点击「完成」；三、在首页将「全局路由」设置为「配置（Config）」；四、选中节点并打开顶部连接开关完成VPN权限授权。',
    background: 'Shadowrocket（中文用户习惯称「小火箭」）是iPhone与iPad平台上装机量最高、对VLESS/Trojan/Hysteria 2支持最稳的客户端之一。然而，很多苹果新用户在第一次导入机场订阅时，容易卡在「不知选哪种订阅类型」「导入后提示超时」或「直接点错成全局代理导致国内App极慢」这几个小环节上。',
    deepDiveSections: [
      {
        heading: '三、三种导入机场订阅的官方标准方式',
        paragraphs: [
          '方式一（手动粘贴URL，最通用）：在机场用户面板复制「通用订阅/Shadowrocket订阅」链接，打开小火箭点右上角「+」，在「类型」里保持或选择「Subscribe（订阅）」，将链接粘贴进「URL」栏并随意填写「备注」（例如机场名字），点击右上角「完成」即可自动拉取节点。',
          '方式二（电脑显示二维码，手机扫码）：如果你习惯在电脑大屏幕操作机场面板，面板通常提供「显示二维码」功能。打开小火箭首页左上角的「扫一扫」图标对准屏幕二维码，即可瞬间识别订阅URL或单节点配置。方式三（Safari一键唤醒）：在iPhone的Safari浏览器登录机场面板，直接点击「一键导入Shadowrocket」，系统会弹窗提示「在Shadowrocket中打开」，确认即可自动写入。'
        ]
      },
      {
        heading: '四、首次打开开关的iOS VPN配置授权与日常更新',
        paragraphs: [
          '成功拉取节点列表后，回到小火箭首页「本地节点」列表中点选一条1x倍率的香港、日本或新加坡节点，然后打开顶部右侧的开关。首次开启时，iOS系统会弹出「Shadowrocket想要添加VPN配置」的系统级安全弹窗，点击「允许」并验证面容ID或锁屏密码即可连通。',
          '建议随后进入底部「设置」→「订阅」，打开「打开时更新」与「自动后台更新」开关。这样每次机场新增节点或更换备用入口IP时，小火箭都会自动静默同步，无需人工反复删除重导。'
        ]
      },
      {
        heading: '五、导入订阅时遇到「超时/无法连接服务器」怎么办？',
        paragraphs: [
          '如果点击完成后小火箭提示「Request timed out」或列表为空，通常并非机场跑路，而是机场主订阅域名在当前Wi-Fi下被本地DNS干扰。解决方法有三个：第一，尝试从家里Wi-Fi切换到手机4G/5G蜂窝数据重新左滑订阅卡片点击「更新」；第二，去机场后台复制提供的「备用订阅地址」重试；第三，先在设置中关闭代理下更新，或临时借用一条可用节点开启代理后再更新订阅。',
          '此外，成功导入多条节点后，建议长按节点列表右侧的「连通性测试」按钮执行一次URL-Test筛选，把显示超时的节点忽略，手动点亮一条1x倍率的香港、日本或新加坡节点作为日常主力；切忌频繁开启自动后台轮询测速，以免增加手机不必要的电量消耗或浪费套餐流量额度，保持手动按需测速即可让小火箭在iPhone上长期省电稳定运行，兼顾移动续航与顺畅体验，日常通勤不再掉线与卡顿。'
        ]
      },
      {
        heading: '六、三种导入方式在苹果设备上的成功率与安全对比',
        paragraphs: [
          '在iPhone和iPad日常使用中，三种导入机场订阅的方式各有最佳适用情境。如果你直接在手机Safari浏览器登录了机场面板，点击「一键导入Shadowrocket」是最快的方法，零手动复制错误风险，但要注意微信和QQ内置浏览器会拦截该唤醒协议，必须先点右上角「在Safari中打开」。如果你在电脑大屏幕上选购好机场，用小火箭左上角的「扫一扫」直接扫描面板上的订阅二维码，一秒即可识别导入，省去了微信或QQ传长链接的麻烦。而当你拿到纯文本订阅URL或备用订阅域名时，点击右上角「+」选择Subscribe类型手动粘贴，则是最稳定可控的通用兜底方式，粘贴时只需检查首尾不要多出空格或换行即可。'
        ]
      },
      {
        heading: '七、导入成功后在Shadowrocket首页必查的三项设置',
        paragraphs: [
          '导入节点只是第一步，连接前务必在Shadowrocket首页确认三件事：第一，查看「全局路由」一栏是否显示为「配置（Config）」，切勿停留在「代理（Proxy）」全全局模式导致国内App变慢；第二，确认底部「配置」页签已经勾选启用了默认规则文件，且更新订阅时不要误删本地规则；第三，在节点列表中认准1x倍率标识的节点点亮选中，尽量避开2x或3x高倍率线路作为日常默认连接，防止月底月流量提前见底。',
          '日常外出时，如果遇到个别公共Wi-Fi拦截标准订阅域名导致左滑更新失败，只需先关掉Wi-Fi切到手机5G蜂窝数据重新点一次更新，即可瞬间同步最新节点列表；回到家里再连接宽带使用，整个流程既安全又高效。最后提醒一点：如果你同时在iPhone和Mac电脑上使用同一个机场账号，务必留意套餐允许的同时在线IP数限制，出门切换蜂窝网络前记得先关闭家中闲置电脑上的代理，避免触发并发超限。只要掌握了URL粘贴、电脑扫码和Safari唤醒这三种导入方式，日后无论更换新机场还是增加备用订阅都能轻松搞定，彻底告别移动端导入失败与断连焦虑，随时随地保持节点列表最新可用，顺畅访问海外资料且省电省流，长期稳定运行，省去重复配置麻烦，随时随地在苹果移动设备上顺畅使用订阅节点，轻松兼顾日常续航与高可用性。'
        ]
      }
    ],
    comparisonRows: [
      ['手动粘贴 Subscribe URL', '适用所有浏览器与跨设备复制', '注意核对URL前后不要多复制空格'],
      ['左上角扫码导入', '电脑面板展示二维码，手机一扫即入', '需注意部分老旧二维码工具可能漏字符'],
      ['Safari 一键唤醒导入', '步骤最少，不易复制截断', '部分微信/QQ内置浏览器不支持唤醒，需用Safari']
    ],
    verificationChecklist: [
      '确认在iOS系统弹出添加VPN配置时已点击「允许」并验证面容/密码。',
      '检查首页「全局路由」已选为「配置」而非「代理」。',
      '在设置-订阅中开启了「打开时更新」，确保节点列表保持最新。'
    ],
    limitations: 'Shadowrocket为海外区App Store付费买断软件，必须通过自有外区Apple ID购买安装；同时，若使用不兼容的第三方魔改加密订阅格式，可能出现部分节点无法识别，建议使用原生VLESS订阅。',
    faqs: [
      { q: '为什么我在微信里点「一键导入Shadowrocket」没反应？', a: '微信与QQ内置浏览器会拦截外部App协议唤醒，请点击右上角选择「在Safari浏览器中打开」后再点击一键导入。' },
      { q: '更新订阅后原有选中的节点会自动重置吗？', a: '正常更新同名订阅卡片时，节点列表会平滑刷新；如果之前选中的具体节点恰好被服务商下线，重新点选一条新节点即可。' },
      { q: '23家收录品牌都兼容Shadowrocket吗？', a: '根据services.json资料，全部23家品牌均支持VLESS协议，均可导入最新版正版Shadowrocket使用。' }
    ],
    sources: ['Shadowrocket 官方订阅格式规范', 'iOS Network Extension VPN授权机制'],
    relatedUrls: [
      { title: 'Shadowrocket全局路由与分流设置', url: '/airport-tutorials/shadowrocket-routing-rules/' },
      { title: 'iOS获取Shadowrocket防锁机规范', url: '/airport-tutorials/shadowrocket-apple-id-safety/' },
      { title: '订阅更新失败五步解决办法', url: '/airport-tutorials/subscription-update-failed-fix/' }
    ]
  },
  {
    id: 'art-new-21',
    sectionId: 'section-14',
    category: 'Shadowrocket机场使用指南',
    categoryUrl: '/airport-tutorials/',
    slug: 'shadowrocket-routing-rules',
    url: '/airport-tutorials/shadowrocket-routing-rules/',
    title: 'Shadowrocket全局路由「配置」分流与节点测速设置详解',
    description: '详解Shadowrocket首页全局路由四种模式区别、默认规则配置选择、URL-Test真连接测速设置及iOS防耗电省流技巧。',
    summary: '小火箭首页「全局路由」切记设为「配置」而非「代理」或「直连」，并在设置中把延迟测试方法改为「CONNECT / HTTP URL-Test」以获取真实可用性。',
    primaryKeyword: 'Shadowrocket分流设置',
    secondaryKeywords: ['小火箭配置模式', 'URL-Test'],
    tertiaryKeywords: ['Shadowrocket全局路由选哪个？', '小火箭怎么设置国内直连国外代理？'],
    searchIntent: '问题解决型',
    readingTime: '5 分钟',
    directAnswer: '配置好Shadowrocket智能分流的关键在于底部「配置（Config）」与首页「全局路由」的配合：首先在首页将「全局路由」选为「配置（Config）」，此时软件会按底部「配置」页签当前启用的规则文件（如默认 `default.conf` 或社区规则）自动分拣国内外流量——国内微信淘宝直连、海外网页走机场节点；其次进入底部「设置-延迟测试方法」，确认选用HTTP真连接测试而非纯TCP Ping。',
    background: '很多iPhone用户导入机场节点后直接连上，发现能上Google了，但紧接着抱怨「微信发图片转圈」「打开高德地图定位飘了」「开了一天小火箭手机发热掉电快」。其实99%都是因为首页的「全局路由」默认或误设成了「代理（Proxy）」全全局模式，导致所有国内App的流量也全部绕道香港或美国走了一圈。',
    deepDiveSections: [
      {
        heading: '三、首页「全局路由」四个选项的真实含义',
        paragraphs: [
          '点击Shadowrocket首页的「全局路由」，可以看到四个选项：1.「配置（Config）」——根据规则文件逐条判断国内直连、广告屏蔽、海外走代理，是日常99%时间唯一推荐的模式；2.「代理（Proxy）」——相当于全局代理，所有流量强行走海外节点，极耗流量且让国内App变慢；3.「直连（Direct）」——全部直连不走代理，相当于只挂VPN壳子做本地分流调试；4.「场景（Scene）」——根据所连Wi-Fi名称或蜂窝自动切换策略。'
        ]
      },
      {
        heading: '四、检查底部「配置」页签与真连接测速设置',
        paragraphs: [
          '切换到小火箭底部第二个「配置（Config）」页签，确保「本地文件」下方已经勾选了 `default.conf`（或你导入的中文分流规则文件），不要处于空白未选中状态。如果有特定国内网站被误代理或海外网站打不开，也可以点进该配置查看/添加单条 `DOMAIN-SUFFIX` 规则。',
          '接着切换到「设置」→「延迟测试方法」：切勿使用只测端口通不通的「TCP」，建议选择「CONNECT」或配合测试URL执行真连接检测。这样首页点击「连通性测试」后显示出的毫秒数，才是真正穿过专线抵达海外测试页面的往返响应时间。'
        ]
      },
      {
        heading: '五、移动场景下省电与防多端并发的实用习惯',
        paragraphs: [
          '在「配置」模式下，国内流量不经过Shadowrocket隧道转发，手机日常续航损耗其实很小；如果你使用的机场对同时在线IP限制较严格（如限2个IP），从公司Wi-Fi走出切到5G网络时一般只算1个变化IP，但记得出门后关闭家中无人使用电脑上的客户端，避免超过并发上限。',
          '对于希望进一步提升精细分流体验的iOS用户，还可以进入Shadowrocket「设置 → 按需连接（On Demand）」，保持默认或仅在特定Wi-Fi下按需断开，同时留意定期检查「配置」页签里的默认规则文件更新时间；如果发现个别国内银行或政务App在开启小火箭后提示网络环境异常，只需在底部「配置 → 编辑配置 → 规则」中添加一条该App主域名的DIRECT直连规则，或临时关闭顶部连接开关处理完事务后再开启即可。同时建议定期将自用的高质量分流配置文件备份到iCloud云盘中，避免日后重装软件或更换新iPhone时重复调整规则，从而把每一次精细分流成果长期保留下来、省时省力且跨设备通用，大幅提升日常换机效率与体验。'
        ]
      },
      {
        heading: '六、真连接URL-Test与TCPing测速在iPhone上的体验差异',
        paragraphs: [
          '很多iPhone用户在Shadowrocket首页点击「连通性测试」后，常会疑惑为什么有的节点明明显示绿色的50ms，点开海外网页却一直转圈。这往往是因为默认测速方法被设成了「TCP」——TCP测试只测量你的手机到机场国内入口端口的握手耗时，根本不管海外落地节点是否存活。因此，强烈建议进入小火箭底部「设置 → 延迟测试方法」，将其切换为「CONNECT」或配合有效204测试地址进行真连接测试。虽然真连接测出来的毫秒数通常会比TCPing高出几十到一百多毫秒（因为走完了完整跨境链路），但每一个绿色的真连接数字都代表该节点当下真实可用，大幅减少踩雷几率。'
        ]
      },
      {
        heading: '七、如何处理国内App提示「网络异常」或定位偏移问题',
        paragraphs: [
          '即便开启了「配置」分流模式，极少数新上线的国内App或本地生活服务域名如果暂未进入默认规则库，仍可能短暂命中海外兜底规则导致IP属地显示异常。遇到这种情况无需卸载小火箭，只需进入底部「数据 → 日志」，查看刚才那个瞬间请求了哪个域名，将其复制后在当前启用的 `.conf` 配置文件规则里加一条 `DOMAIN-SUFFIX,目标域名,DIRECT` 即可一劳永逸解决。',
          '只要把「配置」分流模式、真连接URL-Test测速与1x倍率节点手动锁定这三项核心设置调校到位，Shadowrocket在iPhone和iPad上就能以极低的后台功耗稳定运行一整天，既不影响国内支付与社交App的正常定位，又能让海外资料与AI对话随时秒开。如果你平时还需要频繁使用ChatGPT或Claude等对地区敏感的AI应用，还可以进一步在配置文件中把相关域名规则固定绑定到日本、新加坡或美国策略组，彻底杜绝因误连香港节点而反复报错。养成定期更新本地规则文件并在「数据-日志」中核查异常域名走向的习惯，就能彻底发挥出正版小火箭的精细分流威力，让每一次移动跨区访问都既省流又省电，长期维持可靠流畅体验，真正把移动端打造成高效率随身网络工具，省去大量无谓折腾，全面提升日常使用满意度与续航表现，轻松应对全天候出行，让手机端海外检索与日常国内应用互不干扰、丝滑并行，真正做到打开即用、省流又省电，适合全天候移动使用，兼顾流畅访问与电池续航，让移动体验更省心且不费电，长期稳定使用。'
        ]
      }
    ],
    comparisonRows: [
      ['配置 (Config)', '国内直连 + 海外代理（读规则文件）', '全天候唯一推荐模式，省流省电'],
      ['代理 (Proxy)', '所有App强制全部走海外节点', '会导致微信/支付宝/国内视频变慢'],
      ['直连 (Direct)', '全部直连本地宽带', '仅用于临时关闭代理保留本地规则测试']
    ],
    verificationChecklist: [
      '确认Shadowrocket首页「全局路由」当前显示为「配置」。',
      '确认底部「配置」页签已勾选启用默认分流规则文件。',
      '在设置中开启真连接延迟测试（URL-Test），剔除超时节点后锁定1x节点。'
    ],
    limitations: '虽然主流社区规则库覆盖率很高，但少数新上线的小众国内App域名可能暂未入库，可在小火箭「数据-日志」里查看最近请求域名并手动补充直连规则。',
    faqs: [
      { q: '为什么我选了「配置」模式，打开海外网页还是报错？', a: '请进入底部「配置」页签，检查是否误删了所有 `.conf` 配置文件，或者点击恢复默认配置后再试；同时确认节点本身没有到期或流量耗尽。' },
      { q: '小火箭顶部状态栏出现「VPN」图标后，流量耗电会翻倍吗？', a: '不会。在配置分流模式下，国内绝大多数App流量直连放行，现代VLESS协议在苹果芯片上的加解密功耗极低。' },
      { q: '可以在Shadowrocket里为ChatGPT单独指定一条美国节点吗？', a: '可以，在高级规则或配置脚本中将OpenAI域名指向指定策略组即可，或者直接手动切至美国/日本节点锁定使用。' }
    ],
    sources: ['Shadowrocket 路由与规则配置文档', 'iOS 移动代理省电最佳实践'],
    relatedUrls: [
      { title: 'Shadowrocket怎么添加订阅？', url: '/airport-tutorials/shadowrocket-add-subscription/' },
      { title: 'iOS获取Shadowrocket防锁机规范', url: '/airport-tutorials/shadowrocket-apple-id-safety/' },
      { title: '手机网络配置常见问题汇总', url: '/airport-tutorials/mobile-network-faq/' }
    ]
  },
  {
    id: 'art-new-22',
    sectionId: 'section-14',
    category: 'Shadowrocket机场使用指南',
    categoryUrl: '/airport-tutorials/',
    slug: 'shadowrocket-apple-id-safety',
    url: '/airport-tutorials/shadowrocket-apple-id-safety/',
    title: 'iOS获取Shadowrocket必读安全须知：外区Apple ID防锁机规范',
    description: '严肃警示iOS用户切勿在系统iCloud登录他人共享Apple ID，详解App Store独立切换、退出与自有外区账号安全使用规范。',
    summary: '绝对不要在手机「系统设置-iCloud」里登录任何他人或机场赠送的共享Apple ID！只应在「App Store右上角头像」临时登录并在下载完成后立刻退出。',
    primaryKeyword: '小火箭正版下载',
    secondaryKeywords: ['外区Apple ID安全', '防锁机'],
    tertiaryKeywords: ['用共享Apple ID下载小火箭会锁机吗？', '怎么安全在iPhone上下载Shadowrocket？'],
    searchIntent: '信息型',
    readingTime: '5 分钟',
    directAnswer: '在iOS设备获取正版Shadowrocket时，最核心的安全底线只有一条：**永远只用自己名下独立注册（并自行购买正版App）的非国区Apple ID**。如果万不得已需要临时使用其他外区账号下载，也**绝对禁止在手机「设置 → 顶部Apple ID（iCloud）」处登录**——一旦他人开启「查找我的iPhone」远程抹除或锁定，整部iPhone就会变成无法激活的砖头；只能仅在「App Store 应用商店」右上角登录并立刻退出。',
    background: '由于Shadowrocket在中国大陆区App Store下架，许多心急的新手会在网上搜索免费共享账号，甚至直接把陌生人发来的账号和密码输进了iPhone的「设置-iCloud」登录框里。每年都有大量用户因此遭遇设备被恶意锁死、相册通讯录泄露甚至被勒索解锁费的惨痛教训。',
    deepDiveSections: [
      {
        heading: '三、分清「系统设置 iCloud」与「App Store 商店」的天壤之别',
        paragraphs: [
          '苹果iOS把账户系统清晰地切分成了两块：位于桌面「设置」最顶部的账号控制着整部手机的最高权限——包括iCloud照片通讯录同步、「查找我的iPhone（激活锁）」以及远程锁定抹除权限；而位于「App Store」应用内右上角的登录入口，仅仅负责应用商店软件的下载与内购授权，完全没有权限锁死你的手机硬件。',
          '因此，无论任何情况下，手机「系统设置」最顶部永远只允许登录你自己的实名主Apple ID；只有打开蓝色的「App Store」图标，滑到最底部退出当前商店账号后，才可以在商店内登录外区账号。'
        ]
      },
      {
        heading: '四、为什么强烈建议自己注册并买断正版，而不是用共享号？',
        paragraphs: [
          '除了防锁机之外，使用他人共享外区ID下载Shadowrocket还存在两大隐患：第一，软件后续推送关键协议更新（例如支持最新VLESS Reality或安全补丁）时，每次更新App都必须重新输入原购买ID密码，共享号一旦失效或改密你就再也无法升级；第二，公共号频繁触发苹果双重验证锁定，体验极差。',
          '自己注册一个美区或港区Apple ID并绑定合规礼品卡买断（一次性仅2.99美元），虽然首次花十分钟注册，但能换来终身自主更新、零锁机风险的绝对安心。'
        ]
      },
      {
        heading: '五、辨别App Store高仿山寨软件的细节',
        paragraphs: [
          '在非国区App Store搜索「Shadowrocket」时，偶尔会出现名称极其相似（如名字多一个空格、副标题写着免费加速器或图标略微变形）的高仿付费山寨App。下单前务必核对开发者名称为 `Shadow Launch Technology Limited` 且确认价格与历史评论真实后再点购买。',
          '同时，下载完成后如果使用的是临时切换的外区账号，建议立即在App Store右上角头像滑到底部点击「退出登录」，重新登录回自己日常使用的国内Apple ID，以免后续不小心在错误地区商店购买其他付费应用产生跨区账单混乱；日常已经下载好的小火箭不会因为商店账号切回而停止工作，你依然可以随时自由导入、更新或切换23家收录品牌的订阅配置，安全又省心，彻底远离账号被锁隐患。'
        ]
      },
      {
        heading: '六、三种常见「假共享账号」陷阱与防锁机应急认知',
        paragraphs: [
          '在互联网上搜索外区ID时，新手最容易掉进三类陷阱：第一类是「诱导在系统设置iCloud登录并开启双重验证绑定对方手机号」，一旦对方修改密码并打开丢失模式，整台手机硬件将直接锁死；第二类是「售卖低价盗刷黑卡礼品卡充值的成品号」，使用几周后可能被苹果官方封号连带已购App无法更新；第三类是「App Store山寨同名软件」，图标极像正版小火箭却要求按周高价自动扣费订阅。记住正版Shadowrocket是由 `Shadow Launch Technology Limited` 开发的2.99美元一次性买断App，绝无按周按月强制扣费机制。'
        ]
      },
      {
        heading: '七、自有外区Apple ID的长期安全维护建议',
        paragraphs: [
          '用自己的邮箱和本人手机号开启双重认证注册的外区Apple ID，安全性与你的国内主账号完全一致。平时保持只在App Store右上角切换下载或更新App，系统设置顶部永远留给国内主iCloud，做到「iCloud管数据、App Store管下载」彻底隔离。如果未来更换新iPhone，只需在新手机的App Store登录一次自己的外区ID即可免费重新下载已买断的Shadowrocket，零重复花费且终身可控。',
          '牢记这条安全红线并主动提醒身边的苹果新用户：切勿贪图几分钟的省事而在系统设置iCloud里登录任何来历不明的公共共享账号，更不要把个人隐私照片与通讯录暴露在他人可控的查找权限之下；花十分钟建立属于自己的外区商店账号并买断正版，才是最稳妥、最长久的省心之道。如果在注册或切换外区App Store过程中遇到验证提示，务必耐心按官方指引完成本人邮箱与手机号验证，绝不轻信网上付费代锁或来历不明的成品号兜售，确保整部iPhone的硬件控制权与个人数据安全始终百分之百掌握在自己手里。如果确实暂时不想使用付费软件，也可以用自己注册的外区ID在App Store免费下载开源的官方sing-box客户端作为合规替代，同样零锁机风险且长期安全可控，从而彻底杜绝任何因共享账号导致的锁机与隐私泄露隐患，守住设备安全第一关，让日常使用再无后顾之忧，安心享受正版更新保障与完整生态体验，彻底远离恶意锁机威胁，用自有外区商店账号安全长久地维护正版iOS客户端，避免一切不必要的设备锁定与数据安全隐患，长期安心使用正版应用，彻底远离非官方渠道带来的各种安全与更新烦恼，安心用好正版软件，全面保障苹果设备安全。'
        ]
      }
    ],
    comparisonRows: [
      ['系统设置顶部 iCloud 登录', '拥有查找我的iPhone最高锁机权限', '绝对禁止登录任何他人或共享账号'],
      ['App Store 内右上角切换', '仅授权下载商店App，无权锁机', '下载完成后建议立即切回自有账号'],
      ['自有注册外区ID + 正版买断', '终身自主升级、零锁定与隐私泄露风险', '最安全、最推荐的唯一长期方案']
    ],
    verificationChecklist: [
      '核对「系统设置」最顶部始终登录的是你自己本人掌控的Apple ID。',
      '下载App前认准正版开发者 `Shadow Launch Technology Limited`。',
      '若不愿使用外区付费应用，也可了解官方免费开源的 `sing-box`（同样需自有外区ID在App Store免费获取）。'
    ],
    limitations: '苹果App Store的地区商店政策与双重验证规则由Apple官方随时调整，本文仅陈述账户权限边界与防锁机安全常识，不代办任何账号注册或代充业务。',
    faqs: [
      { q: '为什么有些机场客服在面板里提供免费的共享Apple ID？', a: '部分机场为降低新手获取门槛会提供已购小火箭的公共商店账号，但即使如此，也务必核实只在App Store内登录且绝对不碰系统设置iCloud，同时面临后续无法顺利更新的风险。' },
      { q: '用自有美区ID下载好Shadowrocket后，切回国内主ID影响使用吗？', a: '完全不影响日常使用！已经下载到手机里的Shadowrocket可以正常导入所有23家机场订阅并稳定运行，只是未来需要更新软件版本时再临时切回美区ID点更新即可。' },
      { q: 'Android手机需要担心这种锁机风险吗？', a: 'Android生态没有苹果式的App Store地区锁限制，Clash Meta for Android与v2rayNG均可在官方GitHub免费下载开源APK，但安卓用户需注意防假冒木马下载站。' }
    ],
    sources: ['Apple ID 与 iCloud 激活锁安全机制说明', '移动端代理客户端供应链安全常识'],
    relatedUrls: [
      { title: 'Shadowrocket怎么添加订阅？', url: '/airport-tutorials/shadowrocket-add-subscription/' },
      { title: 'Shadowrocket全局路由与分流设置', url: '/airport-tutorials/shadowrocket-routing-rules/' },
      { title: '如何检查代理客户端安全性？', url: '/airport-risk-guide/check-client-permissions/' }
    ]
  },

  // Section 15: Windows与Android客户端配置
  {
    id: 'art-new-23',
    sectionId: 'section-15',
    category: 'Windows与Android客户端配置',
    categoryUrl: '/airport-tutorials/',
    slug: 'android-clients-setup',
    url: '/airport-tutorials/android-clients-setup/',
    title: 'Android客户端实操对比：Clash Meta for Android与v2rayNG配置步骤',
    description: '手把手讲解安卓手机安装Clash Meta for Android与v2rayNG导入订阅、开启分流路由、锁定后台防省电杀进程全流程。',
    summary: '安卓端推荐开源的Clash Meta for Android或v2rayNG；配置完订阅后，最关键的一步是在系统电池设置里关闭省电限制，防止锁屏断网。',
    primaryKeyword: 'Android机场客户端',
    secondaryKeywords: ['安卓Clash教程', 'v2rayNG'],
    tertiaryKeywords: ['安卓手机用什么机场客户端好？', '安卓Clash锁屏就断网怎么设置？'],
    searchIntent: '问题解决型',
    readingTime: '5 分钟',
    directAnswer: 'Android手机配置机场订阅推荐使用两款纯开源无广告客户端之一：喜欢自动规则分流与Mihomo生态的选「Clash Meta for Android（CMFA）」，喜欢极简轻快的选「v2rayNG」。操作步骤均为：从官方GitHub Releases下载APK安装 → 新建配置并粘贴机场订阅URL更新节点 → 确认路由模式设为绕过大陆/Rule → 在手机「设置-应用管理-电池」中设为「无限制/允许后台高耗电」防止锁屏被杀。',
    background: '相比iOS只有少数正版收费软件可选，Android平台拥有极其丰富的开源免费代理工具。不过，国内安卓手机厂商（如小米澎湃/MIUI、OPPO ColorOS、vivo OriginOS、华为HarmonyOS等）在系统后台省电策略上极其激进，很多新手明明配置完全正确，却发现手机一熄屏放进口袋两分钟，微信收到消息的同时海外代理就彻底断开了。',
    deepDiveSections: [
      {
        heading: '三、Clash Meta for Android (CMFA) 导入与分流步骤',
        paragraphs: [
          '第一，从MetaCubeX官方GitHub仓库下载最新版Clash Meta for Android安装包的通用版或 `arm64-v8a` 版本安装（切忌在浏览器搜索引擎广告位下载来路不明的包）。',
          '第二，打开软件点击「配置（Profiles）」→ 右上角「+」→ 选择「从URL导入」，填写名称并粘贴机场提供的Clash订阅链接（23家收录品牌均支持），把自动更新间隔设为1440分钟（24小时），点击右上角保存。',
          '第三，回到主界面，点选刚刚导入的配置文件，然后点击顶部的「已停止 — 点击启动」开关，允许系统创建VPN连接授权，进入「代理」页选择1x低延迟节点即可正常使用。'
        ]
      },
      {
        heading: '四、v2rayNG 极简配置与绕过大陆设置',
        paragraphs: [
          '如果你只需要简单连一条节点且不希望配置复杂YAML规则，v2rayNG是非常轻巧的选择：打开v2rayNG点击左上角菜单 →「订阅分组设置」→ 右上角「+」填入备注和机场通用订阅链接保存；回到主界面点击右上角三点菜单选择「更新订阅」，随后进入「设置 → 路由设置 → 预定义规则」，务必将其改为「绕过局域网及大陆地址」，最后点击右下角V字启动按钮即可。'
        ]
      },
      {
        heading: '五、彻底解决安卓手机「锁屏断网」的三步保活设置',
        paragraphs: [
          '第一步：打开手机系统「设置 → 应用管理 → 找到Clash Meta或v2rayNG → 耗电/电池管理」，将其改为「无限制（或允许完全后台行为）」，关闭任何智能省电优化；第二步：从手机底部上滑打开「最近任务多任务界面」，长按或下拉客户端卡片点亮「小锁图标（锁定后台不被一键清理）」；第三步：在客户端自身设置里保持常驻通知栏图标显示。做好这三步，安卓机锁屏一整天也不会掉线。',
          '此外，不同安卓手机在系统「WLAN助理」或「双通道加速」开启时，可能会在Wi-Fi信号微弱的瞬间同时使用蜂窝数据并发连接，偶尔引发极短时间内的DNS缓存重置或IP变化。如果发现手机在宿舍或客厅边缘频繁断流重连，可尝试关闭系统的双Wi-Fi并发加速，并点击一次客户端内的节点延迟测试，通常即可恢复极高的移动稳定性。同时注意不要在同一部安卓手机里同时安装并开启两款不同的VPN或代理客户端，因为Android系统每次只允许单一应用接管全局VPN隧道接口，多开会导致旧连接瞬间被系统强制断开并引发本地端口冲突报错，保持单客户端运行最稳妥。'
        ]
      },
      {
        heading: '六、小米、OPPO、vivo与华为手机的精细保活对照技巧',
        paragraphs: [
          '不同国产安卓系统对后台网络进程的限制名称略有差异，操作时可以对号入座：小米澎湃OS与MIUI用户在应用信息-省电策略中选择「无限制」，并在多任务卡片长按加锁；OPPO ColorOS与一加用户在电池管理中开启「允许完全后台行为」与「允许自启动」；vivo OriginOS用户在耗电管理中选择「允许高耗电」；华为HarmonyOS用户在应用启动管理中关闭「自动管理」，手动勾选「允许自启动」「允许后台活动」。同时开启客户端内的「开机自启动」或常驻通知栏开关，即可彻底解决息屏几分钟后断网的顽疾。'
        ]
      },
      {
        heading: '七、安卓手机安装开源APK时的校验与防山寨建议',
        paragraphs: [
          '由于国内安卓应用商店不上架代理工具，许多新手习惯在百度直接搜软件名下载APK，这极易装到被植入广告SDK甚至木马的二次打包软件。正确做法是直接前往MetaCubeX（Clash Meta for Android）或2dust（v2rayNG）的官方GitHub Releases页面获取原版APK；如果国产系统安装时弹出常规安全风险提示，只要确认文件确实来自官方开源仓库，选择授权单次安装即可放心使用。',
          '总结来看，安卓手机配置机场订阅的秘诀就在于「开源正版安装包 + 绕过大陆规则分流 + 系统电池无限制加锁防杀后台」。把这三步一次性设置到位后，无论是通勤路上刷网页还是居家挂机使用，都能获得堪比桌面端的稳定移动体验。对于同时拥有平板或备用安卓机的用户，也只需按照完全相同的步骤从GitHub官方仓库安装并做好后台加锁，即可快速实现多端一致的流畅访问，同时记得错峰关闭闲置设备代理以防超出套餐IP并发上限，日常手动锁定1x倍率主力节点也能有效防止月底流量意外透支，长期保持省心、省电且高可用的安卓移动网络环境，全面提升手机端跨区使用稳定性，随时保持在线不断连且节省电量，轻松应对日常移动检索，享受流畅的移动网络。同时建议每季度检查一次开源GitHub仓库是否有安全更新，让手机端长期保持稳定高效。养成锁屏前确认电池白名单已加锁、不混用多款VPN客户端的习惯，安卓移动端同样能非常稳健，不再受息屏断网困扰，全天候保持稳定移动连接。'
        ]
      }
    ],
    comparisonRows: [
      ['Clash Meta for Android', '完整支持Mihomo规则集、VLESS与Hysteria 2', '规则分流最精细，界面直观'],
      ['v2rayNG', '体积小巧、支持Xray核心全协议', '需手动将路由规则改为绕过大陆'],
      ['安卓系统保活', '电池设「无限制」+ 多任务卡片加锁', '防止国产定制OS熄屏杀后台']
    ],
    verificationChecklist: [
      '确认APK安装包来自GitHub官方开源仓库而非第三方广告下载站。',
      '确认v2rayNG的预定义路由已设成「绕过局域网及大陆地址」。',
      '确认系统电池策略已设为「无限制」并在多任务界面锁定了该应用。'
    ],
    limitations: '部分国内厂商系统在开启「超级省电模式」或夜间深度睡眠时仍可能强制休眠后台网络，极端省电模式下建议关闭超级省电或临时重新点一下启动开关。',
    faqs: [
      { q: '为什么我在华为或小米手机上安装开源APK时系统弹出高危风险提示？', a: '这是国产安卓应用商店对所有未上架国内商店的境外网络类APK触发的通用安全拦截提示；只要你核实是从官方GitHub Releases直接下载的原版文件，在安全校验页面选择继续授权安装即可。' },
      { q: '老版本Clash for Android（CFA）还能用吗？', a: '原版CFA已经停更且不支持VLESS等现代协议，建议直接升级替换为持续维护的Clash Meta for Android。' },
      { q: '安卓手机开着Clash会影响国内App的5G网速吗？', a: '在Rule规则模式下，国内App全部直连本地5G网络，不走节点转发，速度与未开软件时基本一致。' }
    ],
    sources: ['MetaCubeX Clash Meta for Android 文档', 'v2rayNG 官方配置说明'],
    relatedUrls: [
      { title: '手机网络配置常见问题汇总', url: '/airport-tutorials/mobile-network-faq/' },
      { title: 'Windows v2rayN系统代理完整指南', url: '/airport-tutorials/v2rayn-subscription-setup/' },
      { title: 'VLESS协议基础介绍', url: '/airport-knowledge/vless-protocol/' }
    ]
  },

  // Section 18: 机场连接失败与故障排查
  {
    id: 'art-new-24',
    sectionId: 'section-18',
    category: '机场连接失败与故障排查',
    categoryUrl: '/airport-tutorials/',
    slug: 'subscription-update-failed-fix',
    url: '/airport-tutorials/subscription-update-failed-fix/',
    title: '机场订阅更新失败（Failed to fetch / 超时）原因与五步解决办法',
    description: '针对Clash Verge Rev、v2rayN与Shadowrocket拉取机场订阅时报Failed to fetch、超时或YAML解析错误的完整排查修复步骤。',
    summary: '更新订阅失败多半不是机场跑路，而是主订阅域名被本地DNS干扰、复制链接残缺或开启了代理环路冲突；按五步法即可迅速拉取成功。',
    primaryKeyword: '机场订阅更新失败',
    secondaryKeywords: ['Clash导入报错', '备用订阅'],
    tertiaryKeywords: ['Clash提示Failed to fetch怎么解决？', '为什么机场订阅链接一直更新超时？'],
    searchIntent: '问题解决型',
    readingTime: '5 分钟',
    directAnswer: '遇到客户端更新机场订阅提示 `Failed to fetch`、超时或空列表时，按顺序执行以下五步即可解决绝大多数情况：一、检查链接首尾是否混入空格或误拿了给其他客户端用的格式（例如把Clash链接填进了sing-box）；二、先彻底关闭本地已开启但节点已失效的代理开关再尝试直连更新；三、切换手机5G热点重试（排查本地宽带DNS屏蔽）；四、登录机场面板复制「备用订阅域名」；五、若已有某条可用节点，改为「通过代理更新订阅」。',
    background: '对于机场用户而言，「更新订阅失败」是仅次于「节点超时」的第二大高频故障场景。很多用户一看到红字弹窗 `Failed to fetch` 或者 `Connection refused`，第一反应就是「这家机场是不是跑路了」，其实十有八九只是本地网络DNS解析卡在了面板订阅域名上，或者软件配置细节出现了小冲突。',
    deepDiveSections: [
      {
        heading: '三、常见报错信息背后的真实含义拆解',
        paragraphs: [
          '第一类报错是 `Failed to fetch` 或 `Timeout`：说明客户端发出去的HTTP请求没有在规定秒数内从机场订阅服务器拿到响应。常见原因包括你电脑当前开着一个已经断网的旧代理（形成「鸡生蛋」死锁：更新订阅想走代理，但当前代理本身不通），或者你家宽带运营商临时阻断了机场的默认订阅域名。',
          '第二类报错是 `YAML parse error` 或 `Invalid profile`：这说明服务器其实连上了，但返回的内容不是合法的配置文件——最典型的情况是你的账号已经到期或欠费被面板拦截返回了一段HTML网页提示，或者订阅链接Token过期已被重置，需要重新登录官网复制最新订阅。'
        ]
      },
      {
        heading: '四、五步渐进式排查与修复实操',
        paragraphs: [
          '第一步：检查网址完整性，确保以 `https://` 开头、中间无换行空格，且格式与客户端匹配（Clash Verge Rev用Clash订阅，v2rayN常用通用订阅）。第二步：如果你电脑上开着系统代理或TUN模式且当前节点已失效，请先把系统代理/TUN开关彻底关掉，让更新请求走本地直连网络重新尝试。',
          '第三步：如果直连依然超时，用手机开启个人热点让电脑连上5G网络再点一次更新——若热点秒更新成功，即可100%确认是家里宽带屏蔽了该订阅域名；第四步：登录机场官网后台，找「备用订阅域名/防墙订阅入口」替换原有URL；第五步：在Clash Verge Rev设置中或v2rayN里选择「通过代理更新订阅」（前提是列表里至少还有一条其他节点能连上）。'
        ]
      },
      {
        heading: '五、预防订阅失联的长期好习惯',
        paragraphs: [
          '每次成功续费后，除了保存一份防失联发布页书签，还可以把正在使用的订阅卡片保留一份本地导出备份；如果某天看到官网公告宣布更换新订阅域名，第一时间手动替换旧链接即可，无需等旧链接彻底失效后再折腾，从而保证长期使用不中断。此外，如果在电脑端更新订阅时发现部分节点延迟显示异常，更新完成后记得手动刷新一次代理面板的节点分组排序。'
        ]
      },
      {
        heading: '六、三种常见订阅更新失败场景的精准对照处理',
        paragraphs: [
          '在实际使用中，订阅更新报错往往可以归结为三类具体情境：情境一「开了失效节点导致更新死锁」——这是新手最高频的失误，电脑上开着系统代理或TUN模式，但当前选中的节点已经到期或失联，此时点更新订阅请求被送进了死节点自然直接超时；只需先关闭系统代理与TUN开关，让更新请求走本地直连即可瞬间恢复。情境二「家里宽带临时屏蔽主订阅域名」——关闭代理直连依然提示Failed to fetch，但切到手机5G热点一秒拉取成功；此时去机场后台复制「防墙备用订阅域名」替换即可。情境三「YAML/JSON语法解析报错」——通常是套餐已过期被面板返回了网页提示、或者把Clash订阅链接填进了sing-box客户端，按客户端格式重新复制导入即可。'
        ]
      },
      {
        heading: '七、建立「永不失联」的个人订阅维护习惯',
        paragraphs: [
          '为了避免某天主域名突然打不开时手足无措，建议养成三个小习惯：第一，在机场面板刚买好套餐时，顺手把官网公告里的「防失联发布页」和「备用订阅域名」一起存入本地笔记；第二，在客户端设置每24小时自动更新订阅，减少手动操作遗漏；第三，在第二个配置文件槽位里保留一家低门槛8元备用月付订阅，即使主力站临时域名维护也能即刻切换不耽误工作。同时记住，遇到更新订阅报错时，切忌连续十几次狂点更新或反复重装客户端，先用「关闭失效代理直连更新 → 手机5G热点验证 → 更换备用订阅域名」这三步排查，九成以上报错都能在两分钟内自行解决，既省时间又不会弄乱原有分流规则。',
          '归根结底，机场订阅更新失败绝大多数属于本地网络DNS屏蔽或失效代理死锁导致的通信障碍，而非服务商跑路停服。只要按这五步由近及远逐项排查并提前保存好官方防失联发布页，就能在任何突发情况下迅速拉取最新节点列表，确保日常工作与学习不断线，从容应对网络域名临时变动。同时把常用客户端的自动更新周期设为每24小时一次，就能把订阅失联的概率降到最低。即使偶尔遭遇主域名屏蔽，借助手机5G热点或备用发布页也能在一分钟内拉取恢复，顺畅更新，轻松保持全节点列表最新可用，不耽误日常使用。'
        ]
      }
    ],
    comparisonRows: [
      ['Failed to fetch / 超时', '订阅域名被本地DNS干扰或旧代理死锁', '关掉失效代理再更新，或切5G/换备用域名'],
      ['YAML / JSON 解析错误', '链接复制残缺、格式选错或套餐已过期', '登录官网核实到期状态并重新复制完整链接'],
      ['403 / Token 无效', '后台重置过订阅导致旧Token作废', '重新去机场面板复制最新生成的订阅URL']
    ],
    verificationChecklist: [
      '确认机场后台账户处于有效订阅期内且流量尚未清零。',
      '确认更新订阅时没有开着一个已经断流的死代理端口。',
      '尝试切换Wi-Fi与5G蜂窝数据验证是否为本地宽带域名屏蔽。'
    ],
    limitations: '如果机场官方网站及所有公布的备用发布页均已长期失联且无任何维护公告，则可能属于服务停摆风险，此时应立即切换至预先准备的备用月付机场。',
    faqs: [
      { q: '为什么我在浏览器能直接打开订阅链接看到一大堆英文，Clash里却导入失败？', a: '因为浏览器有时走了缓存或不同的本地DNS，或者你复制的其实是一个需要特定User-Agent标识才能下发YAML的通用订阅链接；可在Clash Verge Rev右键订阅设置中确认User-Agent为默认即可。' },
      { q: '更新订阅提示证书过期（Certificate expired）怎么办？', a: '先检查电脑或手机的系统日期时间是否准确；若系统时间正常，则可能是服务商订阅站SSL证书忘记续期，联系官网工单或换用备用订阅域名。' },
      { q: '23家品牌的订阅链接可以在不同客户端之间直接混用吗？', a: 'Clash Verge Rev与Mihomo Party可共用Clash订阅；Shadowrocket与v2rayN多支持通用订阅；sing-box则需专用JSON格式，切勿乱混。' }
    ],
    sources: ['Clash Verge Rev / v2rayN 订阅拉取错误处理机制'],
    relatedUrls: [
      { title: '节点全部Timeout超时排查指南', url: '/airport-tutorials/node-timeout-system-time-fix/' },
      { title: '关闭代理后浏览器断网修复', url: '/airport-tutorials/proxy-port-conflict-and-dns-fix/' },
      { title: 'Clash Verge Rev基础操作', url: '/airport-tutorials/clash-verge-subscription/' }
    ]
  },
  {
    id: 'art-new-25',
    sectionId: 'section-18',
    category: '机场连接失败与故障排查',
    categoryUrl: '/airport-tutorials/',
    slug: 'node-timeout-system-time-fix',
    url: '/airport-tutorials/node-timeout-system-time-fix/',
    title: '节点全部Timeout超时怎么办？系统时间同步误差与内核过期排查',
    description: '针对所有节点同时显示Timeout的四大根因排查：系统时钟偏差、停更旧内核不兼容VLESS、套餐流量耗尽与入口临时维护。',
    summary: '所有节点同时显示Timeout时，90%源于设备系统时间不准（超过30秒）、使用了早已停更的老旧Clash原版内核、或套餐已到期清零。',
    primaryKeyword: '机场节点超时',
    secondaryKeywords: ['时间不同步', 'VLESS握手失败'],
    tertiaryKeywords: ['为什么机场所有节点测速都是Timeout？', '电脑时间不对会影响Clash连不上吗？'],
    searchIntent: '问题解决型',
    readingTime: '5 分钟',
    image: {
      src: '/images/diagrams/troubleshoot-timeout-flow.svg',
      alt: '机场连接失败与节点Timeout四步排查流程图',
      caption: '节点超时 / 订阅失败 四步快速排查流程'
    },
    directAnswer: '当你点击测速发现列表里几十个节点全部显示 `Timeout` 时，先别急着骂机场，按这四步30秒定位根因：一、打开系统日期和时间设置点击「立即同步」（TLS与VLESS协议要求客户端与服务端时间误差不能过大）；二、确认你用的不是早已停更的原版Clash for Windows（老内核无法解析现代VLESS节点）；三、登录机场官网核实套餐是否到期或流量已用尽；四、切换Wi-Fi/5G并更新一次最新订阅。',
    background: '遇到单个节点显示Timeout很正常，那通常只是那一台海外服务器临时重启。但如果你在客户端点一下全部测速，整整一排从香港到美国的节点同时泛红并显示 `Timeout`，这绝对不是几十台服务器在同一秒全部爆炸，而是你的本地环境或账户状态出了全局性问题。',
    deepDiveSections: [
      {
        heading: '三、根因一与二：系统时间误差与老旧客户端内核',
        paragraphs: [
          '现代加密协议（包含23家收录品牌全员支持的VLESS以及VMess/Trojan外层TLS证书校验）在握手阶段高度依赖UTC标准时间戳来防止重放攻击。如果你的Windows电脑双系统切换（Windows与Linux硬件时钟冲突）、主板电池没电，或者手机手动改过日期，只要时间误差超过数十秒，服务器端就会直接静默丢弃你的握手请求，表现出来就是全部节点无一例外地Timeout。',
          '第二个隐形杀手是「软件太老」：许多老用户电脑里还留着几年前的Clash for Windows原版或早期v2rayN，这些停更老内核根本不认识现代机场普遍部署的VLESS Reality或Hysteria 2参数，导入后也会全军覆没。'
        ]
      },
      {
        heading: '四、根因三与四：账户配额耗尽、IP超限与本地测速地址被墙',
        paragraphs: [
          '第三步务必打开浏览器登录机场官网后台看一眼：套餐是否刚好在今天到期？本月流量是否已经在昨晚不小心跑满了？或者账号是否因为多台设备同时挂着触发了在线IP超限被暂时冻结？',
          '第四个常被忽略的细节是「假Timeout」：有时你的节点其实完全连通，但客户端默认用来测延迟的URL地址（例如某个特定测试网址）刚好在本地或当前出口被临时干扰，导致测速显示超时，实际上浏览器直接打开Google或YouTube却秒开。遇到疑似假超时，先别光看延迟数字，直接打开浏览器实测一个常用海外网页验证。'
        ]
      },
      {
        heading: '五、快速自救与恢复标准动作清单',
        paragraphs: [
          '校准系统时间 → 升级为最新版Clash Verge Rev或Mihomo Party → 在官网确认余额与流量正常后点一次「更新订阅」→ 关闭本地冲突的其他加速器软件，按这四步操作，全站绝大部分全线Timeout故障都能当场自愈。',
          '最后再补充一个极易被忽视的路由器级隐患：如果只有你家的Wi-Fi下全线节点Timeout，而手机切到5G流量瞬间全绿，那么问题往往出在家里光猫或路由器开启了某种「家长控制/防火墙安全拦截」或异常的IPv6过渡配置。此时尝试重启一次光猫并在路由器设置中将DNS恢复为常规公共地址，往往就能让全屋设备的节点连接恢复正常。'
        ]
      },
      {
        heading: '六、四类全线Timeout故障的底层原理与秒修对比',
        paragraphs: [
          '当节点列表全部变红超时时，对照下面四类原理能帮你在一分钟内对症下药：第一类「UTC系统时钟偏差超过30秒」——23家收录品牌全员支持的VLESS以及Trojan外层TLS在握手时会严格校验时间戳防止重放攻击，双系统切换或主板电池耗尽导致时间慢了几分钟就会全线被拒，点一下系统「立即同步时间」即可秒愈；第二类「老旧停更客户端不识别现代协议」——原版Clash for Windows早已停更，遇到VLESS Reality或Hysteria 2节点直接全线超时，升级至Clash Verge Rev或Mihomo Party即可解决；第三类「套餐到期、流量清零或并发IP超限」——登录面板核实账户状态与在线IP数；第四类「默认测速URL本身被干扰」——其实浏览器能打开网页只是测速地址超时，改用常用海外网页实测即可确认。'
        ]
      },
      {
        heading: '七、预防全线Timeout再次发生的日常自检规范',
        paragraphs: [
          '第一，在Windows和macOS系统设置中永久开启「自动设置时间与时区」，不要手动修改系统日期；第二，每季度检查一次开源客户端内核版本，确保始终支持最新安全与协议补丁；第三，每月在套餐到期前两天查看面板剩余流量并及时续费，避免突然断流影响手头工作。只要把系统时钟同步、现代开源内核更新与官网流量配额核对这三件事做到位，哪怕遇到23家收录品牌节点集体维护或本地宽带短时波动，你也能一眼分辨究竟是本地环境配置偏差还是服务端维护，迅速切至备用订阅或同步时钟恢复连通，再也不会被整排红色Timeout吓到无所适从。只要按「校时 → 换新内核 → 查余量 → 测网页」四步逐一核验，几乎所有全线超时问题都能在几分钟内定位并解决。日常只需开启系统自动校时并用最新版开源客户端，就能长期远离此类假性故障。一旦排查完时钟、内核与套餐余量后仍全线超时，及时切到第二家备用月付订阅即可保障日常不断网，从容应对维护窗口，保证学习与办公全程不中断，迅速恢复网络畅通，不耽误日常使用。',
          '最后提醒一点：如果你使用的是Windows与Linux双系统电脑，务必彻底解决主板RTC硬件时钟的UTC与LocalTime冲突问题，否则每次切换回Windows系统后都会因为时区快慢八小时而再次触发全线VLESS节点握手超时，提前配置好时间同步规则就能一劳永逸消除这一常见顽疾。'
        ]
      }
    ],
    comparisonRows: [
      ['系统时钟误差 > 30秒', '全部TLS/VLESS节点握手被拒', '开启自动对时并点击「立即同步」'],
      ['使用停更旧版客户端', '不识别VLESS Reality等现代协议字段', '迁移至最新版Clash Verge Rev / v2rayN'],
      ['测速URL本身异常', '测速显示Timeout但网页实际能打开', '在设置中更换测试URL或直接开网页实测']
    ],
    verificationChecklist: [
      '打开系统设置确认时间同步至北京时间标准时间（误差<3秒）。',
      '核查客户端内核显示为最新版Mihomo或Xray-core。',
      '登录机场后台面板确认剩余流量大于0且处于有效期内。'
    ],
    limitations: '若上述四项均核对无误，且切换手机5G热点与多家不同地区节点依然全部无法访问，则应检查机场官网公告栏是否处于上游机房维护，并先启用备用月付订阅。',
    faqs: [
      { q: '为什么装了Windows和Ubuntu双系统后，Windows开机总是节点全部超时？', a: '因为Ubuntu默认把主板硬件时钟当作UTC时间而Windows当作本地时间，每次切回Windows时间就会慢8小时！在Windows时间设置点一下同步，或修改Ubuntu配置使用LocalTime即可彻底解决。' },
      { q: '客户端里的延迟测试地址（Test URL）设成什么比较准？', a: '一般保持客户端默认的 `https://www.gstatic.com/generate_204` 或 `http://cp.cloudflare.com/generate_204` 即可。' },
      { q: '流量用超了以后，节点列表还会显示吗？', a: '订阅列表通常还在，但服务端网关会主动切断你的流量转发，因此所有节点测速都会表现成Timeout或连接重置。' }
    ],
    sources: ['TLS/VLESS 时间戳防重放机制', '双系统UTC时钟冲突排查常识'],
    relatedUrls: [
      { title: '订阅更新失败五步解决办法', url: '/airport-tutorials/subscription-update-failed-fix/' },
      { title: '关闭代理后浏览器断网修复', url: '/airport-tutorials/proxy-port-conflict-and-dns-fix/' },
      { title: '真连接延迟与ICMP Ping解读', url: '/airport-speed-test/icmp-vs-url-test/' }
    ]
  },
  {
    id: 'art-new-26',
    sectionId: 'section-18',
    category: '机场连接失败与故障排查',
    categoryUrl: '/airport-tutorials/',
    slug: 'proxy-port-conflict-and-dns-fix',
    url: '/airport-tutorials/proxy-port-conflict-and-dns-fix/',
    title: '关闭代理软件后浏览器上不了网？本地端口残留与DNS恢复教程',
    description: '手把手解决强制关闭代理客户端或电脑异常断电后，Windows/macOS浏览器提示ERR_PROXY_CONNECTION_FAILED全面断网的修复方法。',
    summary: '关掉代理软件后国内网页也打不开，是因为Windows或macOS的系统代理开关未能自动清除（仍指向已关闭的127.0.0.1本地端口），手动关闭系统代理即可秒修。',
    primaryKeyword: '关闭Clash断网',
    secondaryKeywords: ['系统代理残留', '端口冲突'],
    tertiaryKeywords: ['关掉Clash后电脑上不了网怎么办？', 'ERR_PROXY_CONNECTION_FAILED怎么修复？'],
    searchIntent: '问题解决型',
    readingTime: '5 分钟',
    directAnswer: '当你关闭代理客户端（或电脑突然蓝屏/没电重启）后，发现微信能发消息但浏览器连国内百度都打不开，且页面报错 `ERR_PROXY_CONNECTION_FAILED` 或「代理服务器没有响应」，这是因为操作系统代理设置里还残留着指向 `127.0.0.1:7890` 的本地转发规则。最快修复方法有两种：一、重新打开代理软件并手动点击关闭一次「系统代理」开关再正常退出；二、进入Windows或macOS网络设置手动关闭「使用代理服务器」。',
    background: '这是所有桌面端代理用户几乎都会遇到一次的经典「惊魂时刻」：明明刚才还好好的，关了代理软件准备打游戏或关机睡觉，第二天开机发现QQ/微信能联网，唯独Chrome和Edge浏览器一片空白。不明真相的新手甚至会去重装网卡驱动或打电话叫宽带师傅上门维修，其实只需要动一下系统代理开关就能两秒复原。',
    deepDiveSections: [
      {
        heading: '三、为什么会出现「QQ能上、浏览器断网」的怪现象？',
        paragraphs: [
          '原因非常简单：当你正常点击「系统代理」开关时，Clash Verge Rev或v2rayN会在Windows注册表（或macOS网络配置）里写入一条指令——「请把浏览器网页流量全部交给本机 `127.0.0.1` 的7890/7897端口处理」。当你正常点菜单退出软件时，软件会帮你把这条指令清理还原；但如果遇到电脑突然断电、系统强制关机，或者在系统任务管理器里直接强杀了软件进程，软件来不及做善后清理。',
          '于是第二天开机后，代理软件明明没运行，7890端口空空如也，但浏览器却依然傻傻地把每一个百度、淘宝请求往死掉的7890端口里塞，自然立刻报错断网；而部分不依赖系统代理的聊天软件则不受影响。'
        ]
      },
      {
        heading: '四、Windows与macOS系统代理残留的永久手动修复步骤',
        paragraphs: [
          'Windows 10 / 11 修复步骤：按键盘 `Win + I` 打开系统「设置」→ 点击左侧「网络和 Internet」→ 进入「代理（Proxy）」→ 在「手动设置代理」栏点击「编辑」，将「使用代理服务器」的开关直接拨到「关（Off）」并保存，浏览器立刻恢复上网。',
          'macOS 修复步骤：打开「系统设置」→「网络」→ 点击当前正在使用的Wi-Fi或以太网连接 → 点击「详细信息」→ 切换到左侧「代理（Proxies）」页签，把里面勾选上的「网页代理（HTTP）」「安全网页代理（HTTPS）」与「SOCKS代理」全部取消勾选并点好保存即可。'
        ]
      },
      {
        heading: '五、如何排查多软件端口冲突与浏览器扩展抢占？',
        paragraphs: [
          '除了关闭后断网，另一类常见问题是「明明开着代理却连不上」：这往往是因为电脑同时开着两款代理软件（例如同时开了v2rayN和Clash Verge Rev）或者装了Chrome代理切换扩展（如SwitchyOmega），两方互相抢占7890/10808本地端口。建议电脑上只保留一款主力客户端，并检查停用多余的浏览器代理扩展；若确实要更换监听端口，可在软件设置里把混合端口改成不冲突的数字（如17890）。'
        ]
      },
      {
        heading: '六、Windows、macOS与浏览器扩展三端端口残留清理实操',
        paragraphs: [
          '遇到浏览器报错 `ERR_PROXY_CONNECTION_FAILED` 时，按系统对照处理只需30秒：在Windows 10/11上按 `Win+I` 进入「设置 → 网络和Internet → 代理」，确认「自动检测设置」以外的「手动设置代理」开关处于关闭状态，如果之前用过老旧工具还要检查Internet选项局域网设置里的代理栏是否留空；在macOS上进入「系统设置 → 网络 → 当前Wi-Fi/以太网详细信息 → 代理」，逐一取消勾选HTTP、HTTPS与SOCKS代理并点击好保存；在Chrome或Edge浏览器里打开「扩展程序」，停用残留的SwitchyOmega或来路不明的免费代理插件，防止扩展程序强行覆盖系统代理设置。'
        ]
      },
      {
        heading: '七、避免日后再次出现「关掉软件就断网」的三个习惯',
        paragraphs: [
          '第一，关机或准备卸载任何代理软件前，务必先在软件界面手动把「系统代理」开关拨回关闭状态，再从系统托盘右键正常退出程序；第二，一台电脑上只安装并自启一款开源主力客户端（例如仅保留Clash Verge Rev或v2rayN之一），彻底杜绝双开抢占7890/10808端口；第三，如因极端异常导致TUN虚拟网卡残留，重新打开一次客户端开启再正常关闭TUN模式即可自动还原系统路由表。只要记住「浏览器报错ERR_PROXY_CONNECTION_FAILED九成九源于系统代理未清除」这条排查铁律，今后无论遇到断电重启还是误删软件导致的全面断网，你都能在30秒内自行手动关闭系统代理秒修恢复，再也不用担心电脑彻底上不了网或误去重装网卡驱动。',
          '同时建议开发者与高阶用户在修改本地监听端口或使用Chrome代理扩展时，建立清晰的单入口管理原则：若已经交由Clash Verge Rev的Rule规则接管全系统分流，就停用浏览器端重复的代理插件，避免两套代理配置互相覆盖引发莫名其妙的断网与端口占用冲突，让桌面网络环境保持干净稳定。养成每次退出软件前先顺手关闭系统代理开关、且一台电脑不同时安装多款冲突代理客户端的好习惯，就能从源头上彻底杜绝关闭软件后浏览器全面断网的尴尬故障。即使偶发断电导致端口残留，手动去系统网络设置关闭一下代理开关也能瞬间恢复畅通。记住系统代理残留与端口占用这两个核心排查方向，日后遇到浏览器断网时只需三十秒就能自己动手解决，再也不用四处求助或重装系统，轻松恢复本地畅通，把桌面端代理故障排查变成一件简单可控的小事，快速恢复日常浏览与工作，轻松排查端口与系统代理残留故障。'
        ]
      }
    ],
    comparisonRows: [
      ['ERR_PROXY_CONNECTION_FAILED', '软件异常退出导致系统代理残留', 'Windows/Mac设置中手动关闭代理开关'],
      ['端口被占用 (Port in use)', '同时运行多个代理软件或虚拟机抢占端口', '只保留单一主力客户端，停用冲突扩展'],
      ['卸载软件前未关开关', '软件已删除但系统仍指向死端口', '进入系统网络设置手动清除127.0.0.1配置']
    ],
    verificationChecklist: [
      '养成关机或卸载客户端前，先在软件内关闭「系统代理」开关的习惯。',
      '遇到浏览器全面断网时先看报错代码是否为PROXY相关。',
      '确保电脑里没有同时在后台自启两款以上的代理客户端软件。'
    ],
    limitations: '如果此前在管理员模式下开启过TUN虚拟网卡模式并异常崩溃，除了清理系统代理外，还需在Windows「网络连接」适配器管理中确认无异常残留的虚拟网卡接口，必要时重开一次软件再规范关闭TUN即可清理并恢复正常路由表，让本地网络与浏览器瞬间回到畅通状态。',
    faqs: [
      { q: '我把Clash直接卸载删除了，结果电脑彻底打不开网页怎么办？', a: '不要慌，并不需要重装软件。直接按本文第四节步骤打开Windows「设置 → 网络和Internet → 代理」，把「使用代理服务器」关掉即可瞬间恢复。' },
      { q: '为什么Chrome设置了SwitchyOmega后，切换成系统代理依然不管用？', a: '请检查SwitchyOmega的图标是否处于「直接连接」或「系统代理」状态；如果长期使用Clash自带的Rule分流，直接把浏览器扩展设为「使用系统代理」或干脆停用该扩展，由Clash统一接管最不容易冲突。' },
      { q: 'Windows提示「无法绑定7890端口」怎么办？', a: '说明已经有另一个程序占用了7890（可能是后台残余进程或某些游戏加速器）。先在任务管理器结束重复的mihomo/clash进程，或在客户端设置里把混合端口改为如7897等新端口。' }
    ],
    sources: ['Windows / macOS 系统代理设置机制', 'Chromium ERR_PROXY_CONNECTION_FAILED 错误原理'],
    relatedUrls: [
      { title: '订阅更新失败五步解决办法', url: '/airport-tutorials/subscription-update-failed-fix/' },
      { title: '节点全部Timeout超时排查指南', url: '/airport-tutorials/node-timeout-system-time-fix/' },
      { title: 'Windows v2rayN系统代理与TUN设置', url: '/airport-tutorials/v2rayn-subscription-setup/' }
    ]
  }
];
