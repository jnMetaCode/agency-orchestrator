import type { Language } from "@/i18n/translations";

/**
 * 赞助商数据。
 *
 * 均为真实付费赞助，非占位样例。新增赞助商时按 Sponsor 结构追加即可。
 * 已下架：优云智算、火山引擎（2026-10-16）、秘塔科技（2026-10-08）、RootFlowAI、CCSub（2026-08）、多元探索（2026-08-17，赞助到期）、AICodeMirror（2026-09-14）、Thordata、APIXO AI、北辰 API、APINEBULA、ModelGo、Cubence、x6.ai（2026-12-25）——赞助身份与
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
