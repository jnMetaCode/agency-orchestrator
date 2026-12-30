import type { Language } from "@/i18n/translations";
import a6apiLogo from "../../../assets/sponsors/a6api.jpg";
import modelflareLogo from "../../../assets/sponsors/modelflare.png";

/**
 * 赞助商数据。
 *
 * 均为真实付费赞助，非占位样例。新增赞助商时按 Sponsor 结构追加即可。
 * 已下架：优云智算、火山引擎（2026-10-16）、秘塔科技（2026-10-08）、RootFlowAI、CCSub（2026-08）、多元探索（2026-08-17，赞助到期）、AICodeMirror（2026-09-14）、Thordata、APIXO AI、北辰 API（2026-12-25）——赞助身份与
 * 曝光位一并摘除，但它们在 Studio 里仍是可用供应商（已配过 key 的用户不该被搞坏）。
 */

export type SponsorTier = "flagship" | "standard";

export type LocalizedText = Record<Language, string>;

export interface Sponsor {
  id: string;
  name: string;
  /** 没有 logo 时用作头像的文字/emoji */
  badge: string;
  /** 头像底色（tailwind 渐变类），可选 */
  accent?: string;
  /** 小 logo 图（public 目录下的路径），优先于 badge 作为头像。中英文品牌不同时传 LocalizedText（如火山引擎/BytePlus） */
  logo?: string | LocalizedText;
  /** 横版品牌图使用更宽的白色承载区，避免暗色主题下深色字标看不清 */
  logoShape?: "square" | "wide";
  /** 大屏 banner 图（public 目录下的路径）。旗舰赞助商用,全宽展示 */
  banner?: string;
  /** 跳转链接。多数赞助商中英文共用同一个链接；少数品牌中国大陆站点和国际站点是不同域名（如火山引擎/BytePlus），此时传 LocalizedText，按当前语言取值 */
  url: string | LocalizedText;
  tier: SponsorTier;
  tagline: LocalizedText;
  description: LocalizedText;
  perk?: LocalizedText;
  enterpriseAccess?: LocalizedText;
  /** 旗舰大屏卡片的 CTA 按钮文案，缺省时退回 tagline */
  perkCta?: LocalizedText;
  couponCode?: string;
  since?: string;
  featured?: boolean;
  /** 占位/推荐样例数据，非真实付费赞助 */
  placeholder?: boolean;
}

export const sponsors: Sponsor[] = [

  {
    id: "apinebula",
    name: "APINEBULA",
    badge: "🌌",
    accent: "from-violet-600 to-indigo-500",
    logo: "/sponsors/logo-apinebula-icon.png",
    banner: "/sponsors/banner-apinebula.jpeg",
    url: "https://apinebula.ai/V6ekjG",
    tier: "flagship",
    since: "2026-06",
    featured: true,
    tagline: {
      zh: "银河录像局旗下企业级 AI 聚合平台 · Claude / GPT / Gemini 满血模型低至 1 折",
      en: "Enterprise AI aggregation platform · Claude / GPT / Gemini at up to 90% off",
    },
    description: {
      zh: "感谢 APINEBULA 大屏赞助本项目！APINEBULA 是银河录像局旗下的企业级 AI 聚合平台，背靠大平台资源，面向开发者、团队与企业用户提供稳定、高性价比的大模型 API 接入服务。平台聚合 Claude、GPT、Gemini 等主流满血模型，一个接口接入全球顶尖 AI 大模型，各大模型价格低至 1 折起，支持企业级高并发、正式合同、对公打款与开票服务，适合 AI 编程、Agent 开发、业务系统集成等多种场景！",
      en: "Thanks to APINEBULA for sponsoring this project! APINEBULA is an enterprise-grade AI aggregation platform under Galaxy Video Bureau, backed by strong platform resources. It provides developers, teams and enterprises with stable, cost-effective large-model API access. The platform aggregates full-capability mainstream models including Claude, GPT and Gemini — with one unified API, access top global AI models at prices as low as 10% of the official rate. It also supports enterprise-grade high concurrency, formal contracts, corporate payments and invoicing, making it suitable for AI coding, Agent development, business-system integration and more.",
    },
    perk: {
      zh: "注册并在充值时填写优惠码 agent，可享九折优惠",
      en: "Use coupon code agent at recharge for a 10% discount",
    },
    perkCta: {
      zh: "使用专属优惠访问",
      en: "Get the exclusive offer",
    },
    couponCode: "agent",
  },
  {
    id: "modelgo",
    name: "ModelGo",
    badge: "MG",
    logo: "/sponsors/logo-modelgo.svg",
    logoShape: "wide",
    url: "https://modelgo.ai/?utm_source=agency-agents-zh&utm_medium=sponsorship&utm_content=website&campaign_id=agency-agents-zh&ad_group_id=website",
    tier: "standard",
    tagline: {
      zh: "企业级大模型 API 平台，兼容 OpenAI 与 Anthropic 协议",
      en: "Enterprise AI model API compatible with OpenAI and Anthropic protocols",
    },
    description: {
      zh: "ModelGo 是稳定的企业级 AI 大模型 API 平台，一个 API Key 即可调用 Claude、GPT、Gemini、DeepSeek 等最新主流模型，兼容 OpenAI 与 Anthropic 协议。调用费用逐笔可查，提供可视化看板，支持预算与消费上限管理。",
      en: "ModelGo gives teams access to Claude, GPT, Gemini and DeepSeek with one API key. It supports the OpenAI and Anthropic API protocols. Teams can review individual charges, monitor usage in a dashboard, and set budgets and spending caps.",
    },
    perk: {
      zh: "注册即享 DeepSeek V4.1 Flash（1214 最新版）5 折优惠，首次充值可享 25 美元奖励。",
      en: "Sign up for 50% off the latest release of DeepSeek V4.1 Flash (1214). Your first top-up is eligible for a US$25 bonus.",
    },
  },
  {
    id: "cubence",
    name: "Cubence",
    badge: "CB",
    accent: "from-slate-700 to-slate-500",
    logo: "/sponsors/logo-cubence-icon.png",
    url: "https://cubence.com/signup?code=SCW29JP9&source=agency",
    tier: "standard",
    since: "2026-07",
    featured: false,
    tagline: {
      zh: "专业 API 中转服务商 · 稳定高效接入 Claude Code / Codex / Gemini",
      en: "Professional API relay service · stable access to Claude Code / Codex / Gemini",
    },
    description: {
      zh: "感谢 Cubence 对本项目的支持。Cubence 是一家致力为客户提供稳定、高效的 API 中转服务商。从 25 年 9 月运营至今，提供了 Claude Code、Codex、Gemini 等多种模型支持。",
      en: "Thanks to Cubence for supporting this project! Cubence is dedicated to providing customers with stable, efficient API relay services. Operating since September 2025, it supports Claude Code, Codex, Gemini and more.",
    },
    perk: {
      zh: "首次购买享 9 折优惠",
      en: "10% off your first purchase",
    },
    couponCode: "AGENCY",
  },
  {
    id: "astraflow",
    name: "星图 AstraFlow",
    badge: "✦",
    accent: "from-indigo-500 to-violet-500",
    logo: "/sponsors/logo-astraflow.png",
    url: "https://www.ucloud.cn/site/active/astraflow-credit?cps_code=ASUZ5FRlJfFEoXQDPQAv8v&ytag=geo_waituo_agencyagentszh",
    tier: "standard",
    since: "2026-10",
    featured: false,
    tagline: {
      zh: "UCloud 出品 · 视频与 200+ 大模型一站式调用",
      en: "By UCloud · one platform for video generation and 200+ AI models",
    },
    description: {
      zh: "感谢星图 AstraFlow 赞助本项目！星图由上市公司 UCloud 出品，聚合 MiniMax-H3、Seedance 2.5 等主流视频生成模型，以及 DeepSeek、Kimi、Qwen、GLM、GPT、Claude 等 200+ 大模型，文案与视频生成一个平台全搞定，无需多端注册、多处对接。新模型上线当天即可接入，支持按 Key 级别计费，调用明细全程可查。通过本项目专属推广链接注册，即可领取 25 元算力金，开箱即用！",
      en: "Thanks to AstraFlow for sponsoring this project! Built by publicly listed UCloud, AstraFlow brings together video generation models such as MiniMax-H3 and Seedance 2.5, plus 200+ AI models including DeepSeek, Kimi, Qwen, GLM, GPT and Claude. Generate text and video on one platform without managing multiple registrations and integrations. Access new models on launch day, with per-key billing and transparent usage records. Register through our exclusive link to claim ¥25 in compute credit and get started!",
    },
    perk: {
      zh: "专属链接注册，领取 25 元算力金",
      en: "Register via our link to claim ¥25 in compute credit",
    },
    enterpriseAccess: {
      zh: "企业接入｜完成企业认证后，如有前沿模型的接入需求，可联系平台咨询具体事项。",
      en: "Enterprise access · After verifying your company, contact AstraFlow to discuss access to frontier models.",
    },
  },

  {
    id: "x6ai",
    name: "x6.ai",
    badge: "X6",
    logo: "/sponsors/logo-x6ai.jpg",
    url: "https://console.x6.ai/register?code=LYdU2794",
    tier: "standard",
    since: "2026-11",
    tagline: {
      zh: "一个 Key 直连 100+ 模型",
      en: "One API key for 100+ models",
    },
    description: {
      zh: "x6.ai 一个 Key 直连 Claude、GPT、Gemini、Grok 及国产主流模型等 100+ 模型，缓存命中保底 91%。客户端一键下载登录、免配置，会员 $5/月起，支持支付宝、Visa、万事达。通过专属链接注册，送 8 折、9 折优惠券。",
      en: "One x6.ai key gives you access to over 100 models, including Claude, GPT, Gemini, Grok and leading Chinese models. x6.ai guarantees a cache hit rate of at least 91%. Download the client and sign in to get started. Membership starts at $5 per month, payable by Alipay, Visa or Mastercard. Sign up through our link to receive 20% and 10% discount coupons.",
    },
    perk: {
      zh: "通过专属链接注册，送 8 折、9 折优惠券",
      en: "Sign up through our link for 20% and 10% discount coupons",
    },
  },
  {
    id: "a6api",
    name: "A6API",
    badge: "A6",
    logo: a6apiLogo,
    logoShape: "wide",
    url: "https://a6api.ai/?auth=register&aff=MSfe",
    tier: "standard",
    tagline: {
      zh: "AI Token 交易平台",
      en: "AI token marketplace",
    },
    description: {
      zh: "A6API 让你一站比价，用一个 API Key 调用多种模型。智能路由根据速度和价格自动选择渠道，GPT 倍率低至 0.01。平台严查模型掺水、假冒和 Token 虚标，承诺假一赔十。每天免费使用 1000 万 Token，额度每日刷新。每邀请 1 位好友注册，再送 1000 万 Token，邀请奖励永不过期！",
      en: "Compare providers and access multiple models with one A6API key. Smart routing weighs speed and price, with GPT pricing multipliers as low as 0.01×. A6API checks for model substitutions and inflated token counts and promises tenfold compensation for counterfeit models. Get 10 million free tokens each day, plus 10 million more for every friend who signs up. Referral rewards never expire.",
    },
    perk: {
      zh: "每天免费 1000 万 Token",
      en: "10M free tokens daily",
    },
  },
  {
    id: "modelflare",
    name: "Modelflare",
    badge: "MF",
    logo: modelflareLogo,
    logoShape: "wide",
    url: "https://modelflare.dev/sign-up?utm_source=github&utm_campaign=agency-orchestrator",
    tier: "standard",
    tagline: {
      zh: "200+ 文本、图像和视频模型",
      en: "200+ text, image and video models",
    },
    description: {
      zh: "Modelflare 由美国 Havenbyte LLC 运营，主打满血稳定不掺水，可低成本使用 GPT、Claude、Gemini、Grok 及图片、视频等 200+ 模型。指定 OpenAI 分组提供 65% / 75% / 85% 每日缓存命中率保障，支持 24 小时无理由退款。单笔充值 US$20 可解锁 GPT 0.015 倍特惠分组，单笔充值 US$50 可解锁 Claude 0.1 倍特惠分组。",
      en: "Operated by US-based Havenbyte LLC, Modelflare offers low-cost access to 200+ models, including GPT, Claude, Gemini, Grok, and image and video models. Selected OpenAI groups guarantee daily cache hit rates of 65%, 75% or 85%. Refunds are available within 24 hours, no questions asked. A single US$20 top-up unlocks the GPT group at 0.015× pricing. A single US$50 top-up unlocks the Claude group at 0.1× pricing.",
    },
    perk: {
      zh: "专属链接注册即送 US$0.25",
      en: "US$0.25 via our signup link",
    },
    enterpriseAccess: {
      zh: "支持全球（含中国大陆）正规商务合作及企业咨询。",
      en: "Business partnerships and enterprise consultations are available worldwide, including mainland China.",
    },
  },
];

export function sponsorsByTier(tier: SponsorTier) {
  return sponsors.filter((s) => s.tier === tier);
}

export function sponsorUrl(sponsor: Pick<Sponsor, "url">, lang: Language): string {
  return typeof sponsor.url === "string" ? sponsor.url : sponsor.url[lang];
}

export function sponsorLogo(sponsor: Pick<Sponsor, "logo">, lang: Language): string | undefined {
  return typeof sponsor.logo === "string" || sponsor.logo === undefined ? sponsor.logo : sponsor.logo[lang];
}
