import type { RunInputSnapshot } from "./run-input-state";

export interface ToolConfigurationStatus {
  id: "claude-code" | "codex-cli";
  installed: boolean;
  configuration: "present" | "missing" | "invalid" | "unreadable" | "changing";
  management: "unknown" | "changed" | "ao-marker" | "unmarked";
  recoveryPending: boolean;
  conflict: boolean;
  endpointOrigin?: string;
  endpointInvalid?: boolean;
  endpointUnresolved?: boolean;
  providerMissing?: boolean;
  model?: string;
  environmentModel?: string;
  provider?: string;
}
export interface ToolStatusReport { checkedAt: string; tools: ToolConfigurationStatus[] }
export interface CatalogResource {
  id: string;
  kind: "skill" | "mcp";
  host: "ao" | "claude-code" | "codex-cli";
  scope: "ao-search-path" | "user";
  sourceId: string;
  name: string;
  reference?: string;
  description?: string;
  status: "declared" | "unsupported" | "invalid" | "unreadable";
  selection?: "first-match" | "shadowed" | "unknown";
  format?: "frontmatter" | "legacy";
  transport?: "stdio" | "http" | "sse" | "ws" | "unknown";
  configuredState?: "enabled" | "disabled" | "unknown";
  endpointOrigin?: string;
  hasArguments?: boolean;
  environmentCount?: number;
  body?: string;
}
export interface ResourceCatalog {
  checkedAt: string;
  sources: { id: string; kind: "skill" | "mcp"; host: CatalogResource["host"]; status: "present" | "missing" | "unreadable" | "invalid" | "partial"; skipped: number }[];
  items: CatalogResource[];
  truncated: boolean;
}
export type { PendingRunInput, RunInputSnapshot } from "./run-input-state";

// Shared types + API client for the Studio (talks to web/server.js backend).

export interface Role {
  id: string;
  category: string;
  categoryName: string;
  name: string;
  description: string;
  color?: string;
  content?: string;
  /** 用户自建角色（「我的」分类，~/.ao/roles）——可删除 */
  custom?: boolean;
}

export interface WorkflowStepMeta {
  id: string;
  /** 媒体步骤（image / video / concat / tts）没有角色——这里原本写成必填，是个一直没被兑现的谎 */
  role?: string;
  /** 媒体步骤类型（image / video / concat / tts）；普通角色步骤无此字段 */
  type?: string;
  name?: string;
  emoji?: string;
}

export interface WorkflowInput {
  name: string;
  description?: string;
  required?: boolean;
  default?: string;
  /** 显示名（缺省显示变量名） */
  label?: string;
  /** url = 单行输入、不给扩写/读文件 */
  format?: "text" | "url";
  /** 静态候选（渲染成下拉，可手填） */
  options?: string[];
  /** 动态候选源（见引擎 InputDefinition.source） */
  source?: "image_providers" | "video_providers" | "tts_providers" | "models" | "video_resolutions" | "video_durations" | "video_ratios" | "styles";
  source_from?: string;
  /** 条件可见（引擎 InputDefinition.show_when）：`{{other}} contains X` / equals，为假时不渲染、不算必填 */
  show_when?: string;
}

/**
 * 求 show_when（与引擎 core/condition.ts 同语义的最小实现：contains / equals，忽略大小写、trim、去引号）。
 * 解析不了一律**显示**——宁可多显示一个输入，也不能让用户找不到要填的东西。
 */
export function inputVisible(inp: { show_when?: string }, vals: Record<string, string>): boolean {
  const cond = inp.show_when;
  if (!cond) return true;
  const m = cond.match(/^(.+?)\s+(contains|equals)\s+(.+)$/is);
  if (!m) return true;
  const render = (t: string) => t.replace(/\{\{(\w+)\}\}/g, (_, k: string) => vals[k] ?? "");
  const left = render(m[1]).trim().replace(/\n/g, " ").toLowerCase();
  const right = render(m[3]).trim().replace(/^["']|["']$/g, "").toLowerCase();
  return m[2].toLowerCase() === "contains" ? left.includes(right) : left === right;
}

export interface Workflow {
  file: string;
  filename: string;
  name: string;
  description?: string;
  inputs?: WorkflowInput[];
  steps?: WorkflowStepMeta[];
  provider?: string;
  /** 交付物步骤 id：导出 / 复制默认只带这些步，过程稿（大纲、人设、审读意见）不混进成品 */
  deliverables?: string[];
  private?: boolean;
  category?: string;
  featured?: boolean;
  /** 文件修改时间(ms)——「我的工作流」按此倒序 */
  mtime?: number;
  /** 仅自动组队/画布保存的用户工作流可删（服务端限制在用户目录内） */
  deletable?: boolean;
}

export interface RunStepSummary {
  id: string;
  status: string;
  agentName?: string;
  agentEmoji?: string;
  duration?: string;
  tokens?: { input: number; output: number };
  content?: string;
  /** 该步声明的验收标准（运行时渲染后），来自 metadata.json */
  acceptance?: string;
  /** acceptance 自动核验结果，来自 metadata.json（未核验的步骤没有该字段） */
  verification?: { pass: boolean; failed: string[]; reworked: boolean; firstFailed?: string[] };
  /** 机械断言（assert）结果；只有返工过的才值得在列表里标一下 */
  assertion?: { pass: boolean; failed: string[]; reworked: boolean };
  /** 失败原因（含"运行被中断"），来自 metadata.json */
  error?: string;
}

export interface RunSummary {
  id: string;
  name: string;
  success: boolean;
  duration?: string;
  tokens?: { input: number; output: number };
  stepCount?: number;
  completedCount?: number;
  /** 工作流文件绝对路径（与 Workflow.file 同源）——「最近运行」按此聚合 */
  file?: string;
  /** 本次运行用到的角色 key（category/id）——「最近用过」按此聚合 */
  roles?: string[];
  mtime?: number;
  /** 产物首图 URL（assets/ 里第一张图片），无则不带 */
  thumb?: string;
  /** 有 mp4 产物（视频 / 合成步骤） */
  hasVideo?: boolean;
  /** 模板声明的交付物步骤 id（metadata.json）——「复制/下载结果」取它，而不是最后一步 */
  deliverables?: string[];
  steps?: RunStepSummary[];
  /** 完成时刻（UTC ISO）。目录名里的时间戳是 UTC，显示一律用这个字段按本地时区渲染。 */
  startedAt?: string;
}

export interface ComposeResult {
  file: string;
  yaml: string;
  warnings?: string[];
}

// ── 可编辑画布 graph 模型（与服务端 src/canvas/graph.ts 对齐）──
export interface CanvasNode {
  id: string;
  position: { x: number; y: number };
  /** 该步骤的完整 YAML 定义，保真往返用。 */
  data: Record<string, unknown>;
}
export interface CanvasEdge {
  id: string;
  source: string;
  target: string;
}
export interface CanvasGraphResponse {
  name: string;
  nodes: CanvasNode[];
  edges: CanvasEdge[];
  file: string;
  /** 仅用户目录(COMPOSED_DIR)的工作流可就地保存；内置模板只读。 */
  editable: boolean;
}

export interface TeamRole {
  role: string;
  name?: string;
  emoji?: string;
  note?: string;
}

export interface Team {
  slug: string;
  name: string;
  description?: string;
  roles: TeamRole[];
  lang?: string;
  provider?: string;
  source?: string;
  created?: string;
}

// ── Prompt Lab ──
export type PromptMode = "system" | "user";
export interface PromptVersion {
  content: string;
  note?: string;
  created?: string;
  source?: "original" | "optimize" | "manual" | "garden";
}
export interface PromptRecord {
  kind: "prompt";
  name: string;
  mode: PromptMode;
  favorite?: boolean;
  versions: PromptVersion[];
  created?: string;
}
export interface GardenSeed {
  id: string;
  name: string;
  mode: PromptMode;
  lang: string;
  tags: string[];
  content: string;
}
export interface ScoreResult {
  ranking: { label: string; score: number; reason: string }[];
  best: string | null;
}

// ── 创意库批量出图（AO 稳定契约；上游胜算云字段只存在于服务端适配器）──
export interface CreativeBatchItem { promptId: string; title: string; prompt: string }
export interface CreativeBatchConfig { promptMode: "passthrough" | "optimize"; model?: string; size?: string; outputsPerPrompt: number }
export interface CreativeBatchCapability {
  ok: boolean;
  available: boolean;
  demo?: boolean;
  reasonCode?: string;
  message?: string;
  provider?: { id: string; name: string; logo: string; learnMoreUrl: string };
  template?: { id: string; name?: string; promptModes: Array<"passthrough" | "optimize">; modelPolicy?: "fixed" | "configurable" | "template_managed" };
  limits?: { maxPrompts: number; maxOutputsPerPrompt: number };
  fixed?: { model?: string; size?: string };
  configurable?: { model: boolean; size: boolean };
}
export interface CreativeBatchQuote {
  ok: boolean; quoteId: string; validUntil: string; currency: "CNY"; estimatedCost?: number;
  availableBalance?: number; sufficient: boolean; itemCount: number; warnings: string[];
}
export interface CreativeBatchRun {
  id: string; status: "pending" | "running" | "completed" | "partial" | "failed" | "cancelled" | "unknown";
  parentRunId?: string;
  acceptedAt?: string; itemCount?: number; total?: number; completed?: number; failed?: number;
  actualCost?: number; currency?: "CNY"; createdAt?: string; updatedAt?: string;
}
export interface CreativeBatchRunItem {
  taskId: string; sourceRowIndex: number; promptId?: string; title?: string;
  status: CreativeBatchRun["status"]; error?: string; artifactCount: number;
}
export interface CreativeBatchArtifact {
  artifactId: string; sourceRowIndex: number; promptId?: string; accessUrl?: string; inlineText?: string; mimeType?: string;
}

// ── 普通对话（闲聊不组队）──
export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export type SseHandler = (event: string, data: any) => void;

const API = "/api";

/**
 * 可选的访问令牌（服务端 `AO_WEB_TOKEN`，默认没有）。首次用 `?token=xxx` 打开，这里存进 sessionStorage
 * 并把它从地址栏抹掉（免得被截图、被写进历史记录），之后本标签页的请求自动带上。
 * sessionStorage 而不是 localStorage：标签页关了就没了，共用电脑上不留。
 */
const TOKEN_KEY = "ao.webToken";
function readToken(): string {
  try {
    const url = new URL(window.location.href);
    const fromUrl = url.searchParams.get("token");
    if (fromUrl) {
      sessionStorage.setItem(TOKEN_KEY, fromUrl);
      url.searchParams.delete("token");
      window.history.replaceState({}, "", url.toString());
      return fromUrl;
    }
    return sessionStorage.getItem(TOKEN_KEY) || "";
  } catch {
    return "";   // 隐私模式 / 禁了 storage：当没有令牌，服务端没开这功能时一切照常
  }
}
let webToken = typeof window === "undefined" ? "" : readToken();
/** 给 fetch 用的鉴权头；没有令牌就是空对象（不发多余的头）。 */
export function authHeaders(): Record<string, string> {
  return webToken ? { Authorization: `Bearer ${webToken}` } : {};
}
/** 给**导航**用（window.open / <a>）：头带不了，只能把令牌放进 query。 */
export function withToken(path: string): string {
  return webToken ? `${path}${path.includes("?") ? "&" : "?"}token=${encodeURIComponent(webToken)}` : path;
}

/** 把报告 Markdown 导出成 Word/PDF/Excel/Skill/计划,并触发浏览器下载。 */
export async function downloadExport(markdown: string, format: "docx" | "pdf" | "xlsx" | "pptx" | "skill" | "plan", name: string): Promise<void> {
  const res = await fetch(`${API}/export`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: JSON.stringify({ markdown, format, name }),
  });
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || `导出失败 (${res.status})`);
  const blob = await res.blob();
  const cd = res.headers.get("content-disposition") || "";
  const m = cd.match(/filename\*=UTF-8''([^;]+)/);
  const fname = m ? decodeURIComponent(m[1]) : `${name}.${format}`;
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = fname;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

async function getJSON<T>(path: string): Promise<T> {
  const res = await fetch(`${API}${path}`, { headers: authHeaders() });
  if (!res.ok) {
    // 服务端的 { error } 是写给人看的（403 会说该设 AO_ALLOWED_HOSTS=…），别丢掉只留 "403 Forbidden"
    let msg = `${res.status} ${res.statusText}`;
    try { const j = await res.json(); if (j?.error) msg = `${res.status} ${j.error}`; } catch { /* 不是 JSON */ }
    throw new Error(msg);
  }
  return res.json();
}

async function postJSON<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${API}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    let msg = `${res.status}`;
    let payload: any = undefined;
    try {
      payload = await res.json();
      msg = payload.error || msg;
    } catch {
      /* ignore */
    }
    const err = new Error(msg) as Error & { body?: any };
    if (payload) err.body = payload; // 结构化错误体（如 no_credentials 引导）挂上，调用方可读
    throw err;
  }
  return res.json();
}

async function putJSON<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${API}${path}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    let msg = `${res.status}`;
    try {
      const j = await res.json();
      msg = j.error || msg;
    } catch {
      /* ignore */
    }
    throw new Error(msg);
  }
  return res.json();
}

async function delJSON<T>(path: string): Promise<T> {
  const res = await fetch(`${API}${path}`, { method: "DELETE", headers: authHeaders() });
  if (!res.ok) {
    let msg = `${res.status}`;
    try {
      const j = await res.json();
      msg = j.error || msg;
    } catch {
      /* ignore */
    }
    throw new Error(msg);
  }
  return res.json();
}

export interface ProviderKeyStatus {
  family: "api" | "local";
  hasKey?: boolean;
  fromEnv?: boolean;
  baseUrl: string;
  model?: string;
  /** OpenAI-compatible 文本请求的高级参数；空值表示沿用引擎默认。 */
  maxTokens?: number;
  reasoningEffort?: "" | "minimal" | "low" | "medium" | "high" | "xhigh";
  thinkingMode?: "default" | "enabled" | "disabled";
  supportsAdvancedParams?: boolean;
  /** 文本功能真正使用的模型；可能与用户填的多媒体 model 不同。 */
  effectiveModel?: string;
  /** 填入多媒体模型时，文本功能已自动改用 effectiveModel。 */
  textFallbackFrom?: string;
  supportsBaseUrl?: boolean;
  configured?: boolean;
  /** Codex global config ownership and interrupted-transaction status. */
  configManaged?: boolean;
  configConflict?: boolean;
  configRecoveryPending?: boolean;
  /** Codex config.toml 顶层 model（移除历史中转时不动它，只提示） */
  configModel?: string;
  /** Opaque preview token; changes after config/auth/ownership edits or backend restart. */
  configRevision?: string;
  /** 远程清单 providerOverrides 下发的换代模型建议（比打包进前端的静态建议新） */
  modelSuggestions?: string[];
  /** 仅 claude-code：Sonnet/Opus/Haiku 档位 → 中转商实际模型的映射（ANTHROPIC_DEFAULT_*_MODEL） */
  sonnetModel?: string;
  opusModel?: string;
  haikuModel?: string;
  /** 支持账户用量查询时由后端回显：是否已存系统访问令牌（令牌本身不下发）与用户 ID */
  usageQuery?: "newapi";
  hasUsageToken?: boolean;
  usageUserId?: string;
}

export interface CliProviderStatus {
  name: string;
  installed: boolean;
}

/** 远程清单收录的社区工作流模板（收录制，导入前引擎校验）。 */
export interface CommunityTemplate {
  name: string;
  url: string;
  description?: string;
  author?: string;
  category?: string;
}

export interface CustomProviderMeta {
  id: string;
  name: string;
  note?: string;
  homepageUrl?: string;
  createdAt: number;
}

/** 远程清单上架的赞助商供应商（官网 providers-manifest.json,上/下架不发版）。 */
export interface RemoteProviderMeta {
  id: string;
  name: string;
  note?: string;
  homepageUrl?: string;
  baseUrl: string;
  defaultModel?: string;
  modelSuggestions?: string[];
  sponsor?: boolean;
  signupUrl?: string;
}

export interface ConfigResponse {
  providers: Record<string, ProviderKeyStatus>;
  cli: (string | CliProviderStatus)[];
  /** 本机已探测到、可零配置直接用的订阅制 CLI provider 名。 */
  installedCli?: string[];
  /** 推荐默认 provider：已装 CLI 优先 > 已配 key > 默认。 */
  recommended?: string;
  /** 省钱模式对哪些 provider 真的生效（引擎降档表的键）；不在列时前端明说不生效 */
  budgetProviders?: string[];
  /**
   * 能跑文生图的 provider（引擎 resolveImageAccess 的口径：只有 OpenAI 兼容 API）。
   * 本地 CLI 是编码工具、Anthropic 原生协议没有图片端点，都不在列——
   * 前端别拿 family:"api" 自己筛，那一族里混着 claude-code / gemini-cli。
   */
  imageProviders?: string[];
  /** 语音合成（type: tts）候选；今天与 imageProviders 同口径，但独立字段独立设置 */
  ttsProviders?: string[];
  /** 风格库（引擎内置）：中文名 + 提示词后缀；输入 `source: styles` 的下拉候选 */
  styles?: { id: string; name: string; nameEn: string; category: "live" | "2d" | "3d"; prompt: string; sample?: string }[];
  /** 视频供应商（独立表）：是否已配 key + 各家档位表 */
  videoProviders?: { id: string; hasKey: boolean; models: string[]; tiers?: Record<string, { resolutions: string[]; durations: number[]; ratios?: string[] }>; resolutions: string[]; durations: number[]; ratios?: string[] }[];
  /** 用户自己加的自定义供应商（任意 OpenAI 兼容 endpoint）。 */
  customProviders?: CustomProviderMeta[];
  /** 远程清单：增量上架的赞助商 / CLI 中转商 / 下架的内置 id。 */
  remoteProviders?: RemoteProviderMeta[];
  relayPresets?: CliRelayPreset[];
  removedProviders?: string[];
  defaultProvider: string;
  /** 角色库下拉：zh/en 内置；其他官方语言包带安装状态，可在桌面/Studio 按需下载。 */
  roleLibs?: { id: string; label: string; installed: boolean; builtIn: boolean }[];
}

/**
 * 预设的常见 OpenAI 兼容 endpoint —— 点一下帮用户填名称+base_url。
 * 收录原则：只收「官方大厂/模型厂商自己的端点」（用户刚需,且不和赞助商抢生意）；
 * 第三方聚合商/中转商的展示位留给付费赞助商（通过远程清单 providers-manifest.json
 * 上架,出现在云端 API 区,不进这个图库）。
 */
export interface CustomProviderPreset {
  name: string;
  baseUrl: string;
}
// 便捷预设 = 点一下自动填 名称+base_url 的「快捷键」，纯工具性质（无 logo/推广，跟赞助无关）。
// 只留主流大厂（用户真会用的），长尾厂商删掉减噪——删了也不影响：手动填 URL 仍可加任意 OpenAI 兼容端点。
export const CUSTOM_PROVIDER_PRESETS: CustomProviderPreset[] = [
  { name: "阿里云 DashScope (Qwen)", baseUrl: "https://dashscope.aliyuncs.com/compatible-mode/v1" },
  { name: "火山方舟 Volcengine Ark", baseUrl: "https://ark.cn-beijing.volces.com/api/v3" },
  { name: "Zhipu GLM 智谱", baseUrl: "https://open.bigmodel.cn/api/paas/v4" },
  { name: "Moonshot Kimi", baseUrl: "https://api.moonshot.cn/v1" },
  { name: "Mistral AI", baseUrl: "https://api.mistral.ai/v1" },
];

const ACTIVE_KEY = "ao-active-provider";
export function getActiveProvider(): string {
  if (typeof window === "undefined") return DEFAULT_PROVIDER;
  // 空串（老用户存过的「默认」）也归一到旗舰默认
  return window.localStorage.getItem(ACTIVE_KEY) || DEFAULT_PROVIDER;
}
export function setActiveProvider(p: string) {
  window.localStorage.setItem(ACTIVE_KEY, p);
}
/** 用户是否显式选过 provider（localStorage 有非空值）。没选过 → 可采用后端推荐的零配置 provider。 */
export function hasExplicitProvider(): boolean {
  if (typeof window === "undefined") return false;
  return !!window.localStorage.getItem(ACTIVE_KEY);
}

// ── 用户自选「常用」工作流（点星收藏，存 localStorage，按机器） ──
const FAV_KEY = "ao-fav-workflows";
/** 返回收藏的工作流 key 集合；首次（无记录）返回 null，调用方可用编辑推荐做种子。 */
export function getFavWorkflows(): Set<string> | null {
  if (typeof window === "undefined") return new Set();
  const raw = window.localStorage.getItem(FAV_KEY);
  if (raw == null) return null;
  try { return new Set(JSON.parse(raw) as string[]); } catch { return new Set(); }
}
export function setFavWorkflows(keys: Set<string>) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(FAV_KEY, JSON.stringify([...keys]));
}

// ── 用户自选「常用」角色（点星收藏，存 localStorage，按机器；key = "category/id"） ──
const FAV_ROLES_KEY = "ao-fav-roles";
export function getFavRoles(): Set<string> {
  if (typeof window === "undefined") return new Set();
  try { return new Set(JSON.parse(window.localStorage.getItem(FAV_ROLES_KEY) || "[]") as string[]); } catch { return new Set(); }
}
export function setFavRoles(keys: Set<string>) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(FAV_ROLES_KEY, JSON.stringify([...keys]));
}

/** 近 N 天的运行按 key 计数，返回 [key, 次数] 按次数倒序（次数同则最近优先） */
export function recentUsage(runs: RunSummary[], keyOf: (r: RunSummary) => string[] | undefined, days = 30): [string, number][] {
  const since = Date.now() - days * 86_400_000;
  const count = new Map<string, number>();
  const last = new Map<string, number>();
  for (const r of runs) {
    const t = r.startedAt ? Date.parse(r.startedAt) : r.mtime ?? 0;
    if (t < since) continue;
    for (const k of keyOf(r) ?? []) {
      count.set(k, (count.get(k) ?? 0) + 1);
      last.set(k, Math.max(last.get(k) ?? 0, t));
    }
  }
  return [...count.entries()].sort((a, b) => b[1] - a[1] || (last.get(b[0]) ?? 0) - (last.get(a[0]) ?? 0));
}

// ── 探测通过的"额外"视频供应商（OpenAI Videos 形状），存 localStorage；与 /api/config 的视频表合并进下拉 ──
export interface ProbedVideoProvider { id: string; models: string[]; probedAt: number; /** 图片端点：true 有 / false 没有 / undefined 未知 */ image?: boolean; /** 视频（openai-videos 形状） */ video?: boolean }
const PROBED_KEY = "ao-video-probed";
export function getProbedVideoProviders(): ProbedVideoProvider[] {
  if (typeof window === "undefined") return [];
  try { const v = JSON.parse(window.localStorage.getItem(PROBED_KEY) || "[]"); return Array.isArray(v) ? v : []; } catch { return []; }
}
export function setProbedVideoProvider(p: ProbedVideoProvider | null, id?: string) {
  if (typeof window === "undefined") return;
  const list = getProbedVideoProviders().filter((x) => x.id !== (p?.id ?? id));
  if (p) list.push(p);
  window.localStorage.setItem(PROBED_KEY, JSON.stringify(list));
  window.dispatchEvent(new Event("ao-video-probed"));
}
/** OpenAI Videos 形状的固定档位（openai-node videos.ts）：size 是 WxH，seconds 4/8/12 */
export const OPENAI_VIDEOS_TIER = { resolutions: ["1280x720", "720x1280", "1792x1024", "1024x1792"], durations: [4, 8, 12], ratios: ["16:9", "9:16"] };
export type VideoProviderEntry = NonNullable<ConfigResponse["videoProviders"]>[number] & { probed?: boolean };
/** 内置视频表 + 探测通过的中转站（按 OpenAI Videos 形状） */
export function mergedVideoProviders(cfg: ConfigResponse | null): VideoProviderEntry[] {
  const base: VideoProviderEntry[] = (cfg?.videoProviders ?? []).slice();
  for (const p of getProbedVideoProviders()) {
    if (p.video === false) continue;
    if (base.some((b) => b.id === p.id)) continue;
    const models = p.models.length ? p.models : ["sora-2"];
    base.push({ id: p.id, hasKey: !!cfg?.providers[p.id]?.hasKey, models, tiers: Object.fromEntries(models.map((m) => [m, OPENAI_VIDEOS_TIER])), ...OPENAI_VIDEOS_TIER, probed: true });
  }
  return base;
}

// ── 出图 / 出片默认值（顶栏「出图 / 出片」统一切换；创意出片模板运行时自动填入对应输入） ──
export interface MediaDefaults {
  image: { provider: string; model: string };
  video: { provider: string; model: string; resolution: string; duration: string; ratio: string };
  /** 配音（type: tts）。**必须与 image 分开存**：共用一个槽的话，选了配音供应商就会把
   *  用户存的图片供应商默认值覆盖掉（同一设置只该有一处，不同设置不该挤在一处）。 */
  tts: { provider: string; model: string; voice: string };
}
const MEDIA_KEY = "ao-media-defaults";
export function getMediaDefaults(): MediaDefaults {
  const empty: MediaDefaults = { image: { provider: "", model: "" }, video: { provider: "", model: "", resolution: "", duration: "", ratio: "" }, tts: { provider: "", model: "", voice: "" } };
  if (typeof window === "undefined") return empty;
  try {
    const v = JSON.parse(window.localStorage.getItem(MEDIA_KEY) || "{}");
    return { image: { ...empty.image, ...(v.image || {}) }, video: { ...empty.video, ...(v.video || {}) }, tts: { ...empty.tts, ...(v.tts || {}) } };
  } catch { return empty; }
}
export function setMediaDefaults(d: MediaDefaults) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(MEDIA_KEY, JSON.stringify(d));
  window.dispatchEvent(new Event("ao-media-defaults"));
}
/** 输入的动态源 → 媒体默认值里对应的字段（找不到返回 undefined） */
export function mediaDefaultFor(inp: { source?: string; source_from?: string }, d: MediaDefaults): string | undefined {
  switch (inp.source) {
    case "image_providers": return d.image.provider;
    case "video_providers": return d.video.provider;
    case "tts_providers": return d.tts.provider;
    case "video_resolutions": return d.video.resolution;
    case "video_durations": return d.video.duration;
    case "video_ratios": return d.video.ratio;
    case "models": return inp.source_from?.startsWith("video") ? d.video.model
      : inp.source_from?.startsWith("image") ? d.image.model
      : inp.source_from?.startsWith("tts") ? d.tts.model
      : undefined;
    default: return undefined;
  }
}

// ── 用户自选「常用」模型（顶栏快切置顶；按供应商分开存，存 localStorage，按机器） ──
// 推荐集是我们替用户挑的，常用是用户替自己挑的：两者并存，常用在前。
const FAV_MODELS_KEY = "ao-fav-models";
function readFavModels(): Record<string, string[]> {
  if (typeof window === "undefined") return {};
  try {
    const v = JSON.parse(window.localStorage.getItem(FAV_MODELS_KEY) || "{}");
    return v && typeof v === "object" ? v : {};
  } catch { return {}; }
}
export function getFavModels(provider: string): string[] {
  const v = readFavModels()[provider];
  return Array.isArray(v) ? v.filter((m) => typeof m === "string") : [];
}
export function toggleFavModel(provider: string, model: string): string[] {
  const all = readFavModels();
  const cur = getFavModels(provider);
  const next = cur.includes(model) ? cur.filter((m) => m !== model) : [...cur, model];
  all[provider] = next;
  if (typeof window !== "undefined") window.localStorage.setItem(FAV_MODELS_KEY, JSON.stringify(all));
  return next;
}

export interface UsageDay {
  date: string;
  input: number;
  output: number;
  runs: number;
}
export interface UsageRole {
  role: string;
  name: string;
  runs: number;
  input: number;
  output: number;
}
export interface UsageResponse {
  totalRuns: number;
  totalInput: number;
  totalOutput: number;
  totalTokens: number;
  byDay: UsageDay[];
  byRole: UsageRole[];
  firstDate: string | null;
  lastDate: string | null;
}

/** Rough USD price per 1M tokens (input/output) for cost estimation. */
export const PRICING: Record<string, { label: string; in: number; out: number }> = {
  deepseek: { label: "DeepSeek", in: 0.27, out: 1.1 },
  "gpt-4o": { label: "OpenAI GPT-4o", in: 2.5, out: 10 },
  "claude-sonnet": { label: "Claude Sonnet", in: 3, out: 15 },
  gemini: { label: "Gemini 1.5 Pro", in: 1.25, out: 5 },
};

export interface CompareVerdict {
  multiScore: number;
  baseScore: number;
  winner: "multi-agent" | "baseline" | "tie";
  consistent: boolean;
  reasons: string[];
}
export interface CompareResult {
  multiOutput: string;
  baselineOutput: string;
  verdict: CompareVerdict | null;
}

// 系统 Claude Code 体检/急救（后端 src/utils/claude-repair.ts 的返回结构）
export interface ClaudeHealth {
  healthy: boolean;
  files: { path: string; exists: boolean; parseError?: string; hijackKeys: Record<string, string> }[];
  shellOverrides: Record<string, string>;
  baseUrl?: string;
}
export interface ClaudeRepairResult {
  ok: boolean;
  changed: boolean;
  files: { path: string; removedKeys: string[]; backup: string | null; removedEmptyEnv: boolean }[];
  shellOverridesRemaining: string[];
  skipped: { path: string; reason: string }[];
  proxySync?: { configured: boolean; changed: boolean; proxyUrl?: string; backup: string | null; reason?: string };
  health: ClaudeHealth;
}
// 系统 Claude Code 全局切换状态 / 切回官方（后端 src/utils/claude-apply.ts）
export interface ClaudeSwitchStatus {
  revision?: string;
  managed: boolean;            // AO 主动切换且 env 与指纹一致（被外部改走时为 false，好让红灯照报）
  managedProviderId?: string;
  baseUrl?: string;
  active: boolean;            // env 里是否存在 ANTHROPIC_BASE_URL（已切到中转）
  tampered?: boolean;         // 有 AO 标记但 env 被别的工具/手动改走了（此时按劫持处理）
}
export interface ClaudeRestoreResult {
  ok: boolean;
  changed: boolean;
  files: { path: string; removedKeys: string[]; backup: string | null; removedEmptyEnv: boolean }[];
  shellOverridesRemaining: string[];
  skipped: { path: string; reason: string }[];
  removedAoMarker: boolean;
  proxySync: { configured: boolean; changed: boolean; proxyUrl?: string; backup: string | null; reason?: string };
  status: ClaudeSwitchStatus;
}
export interface ClaudeApplyPreview {
  expectedRevision: string;
  targetRevision: string;
  expiresAt: string;
  summary: { scope: "global"; provider: string; endpointOrigin?: string; model?: string; sonnetModel?: string; opusModel?: string; haikuModel?: string; credentialField: string; hasKey: boolean };
}
export interface ClaudeApplyResult {
  ok: boolean;
  path: string;
  backup: string | null;
  writtenKeys: string[];
  status: ClaudeSwitchStatus;
}
// 代理「可见 + 可管理」：settings.json 里配的代理是否可达、是否和当前系统代理漂移
export interface ClaudeProxyStatus {
  configured?: string;  // settings.json 里配的代理（没配则无）
  systemProxy?: string; // 当前 macOS 系统代理
  drift: boolean;       // 配的 ≠ 系统代理，建议更新
  reachable?: boolean;  // 配了代理时探测是否可连（false = Clash 没开?）
}

/** AO 自己的网络代理（#105）。地址一律是脱敏后的 scheme://host:port。 */
export interface NetworkProxyStatus {
  saved: string | null;         // Studio 里保存的
  savedHasAuth: boolean;
  shell: { name: string; url: string } | null; // 启动环境里原本的代理变量
  source: "studio" | "shell" | "none";
  active: string | null;        // 此刻真正接管请求的代理
  reason: "installed" | "no-env" | "disabled" | "unavailable";
  detail?: string;
  reachable?: boolean;          // 只对 Studio 保存的那个探测
  system: string | null;        // 探到的系统代理（macOS / Windows）
}

// 从模型 id 推断所属厂商，给「获取模型列表」的大列表分组用（对齐 cc-switch 的按 vendor 分组）。
// 聚合商 /models 常有上百个还混各家，扁平一堆没法扫；按厂商分组后一眼定位。
// 优先用带命名空间的前缀（如 "deepseek-ai/DeepSeek-V3.2" → deepseek-ai），否则按关键词猜。
const MODEL_VENDOR_RULES: [RegExp, string][] = [
  [/claude|anthropic/i, "Anthropic"],
  [/gpt|^o[13]\b|chatgpt|openai|dall|whisper/i, "OpenAI"],
  [/gemini|palm|imagen|veo|^google/i, "Google"],
  [/deepseek/i, "DeepSeek"],
  [/qwen|qwq|tongyi/i, "Qwen 通义"],
  [/doubao|seedance|seedream|bytedance|ui-tars/i, "ByteDance 豆包"],
  [/minimax|hailuo|abab/i, "MiniMax"],
  [/moonshot|kimi/i, "Moonshot"],
  [/glm|zhipu|cogview/i, "Zhipu 智谱"],
  [/llama|meta-/i, "Meta"],
  [/mistral|mixtral|codestral/i, "Mistral"],
  [/(^|\/)(yi-|01-ai)|lingyi/i, "01.AI 零一"],
  [/flux|stable-?diffusion|sd3|black-?forest/i, "图像模型"],
  [/bge|bce|embedding|rerank|m3e|jina/i, "向量/重排"],
  [/tts|speech|voice|indextts|cosyvoice/i, "语音模型"],
];
export function modelVendor(id: string): string {
  for (const [re, name] of MODEL_VENDOR_RULES) if (re.test(id)) return name;
  // 带命名空间前缀但没命中规则的，用前缀本身兜底（如 "SomeOrg/xxx" → SomeOrg）
  const ns = id.includes("/") ? id.split("/")[0] : "";
  return ns || "其它";
}
/**
 * 按厂商把模型分组并排序，各组内保持原序；组按名称排序，「其它」永远垫底。
 *
 * `vendors` 是供应商 `/models` 响应里的 owned_by/provider（后端已滤掉 api-transfer-server
 * 这类占位值）。有就用它——聚合商自造的模型编码靠名字猜厂商迟早要错；没有再回退到推断。
 */
export function groupModelsByVendor(models: string[], vendors?: Record<string, string>): [string, string[]][] {
  const groups: Record<string, string[]> = {};
  for (const m of models) (groups[vendors?.[m] || modelVendor(m)] ??= []).push(m);
  return Object.entries(groups).sort((a, b) =>
    a[0] === "其它" ? 1 : b[0] === "其它" ? -1 : a[0].localeCompare(b[0]),
  );
}

// 有正方形图标素材的赞助商/供应商 → website/public/sponsors/logo-<id>-icon.png（served at /sponsors/…）。
// 只对确有文件的 id 返回路径，避免其它供应商拿到 404 的 <img>。
const PROVIDER_LOGO_IDS = new Set(["compshare", "cubence", "apinebula", "rootflowai", "ccsub", "volcengine", "duoyuanx", "aicodemirror", "lanox", "shengsuanyun", "apimart", "metaso", "packycode", "fluxionai", "astraflow"]);
/** 少数供应商的 logo 是 svg（AICodeMirror），其余是 png —— 硬编码扩展名会 404 */
const PROVIDER_LOGO_SVG_IDS = new Set(["aicodemirror"]);
export function providerLogo(id: string): string | undefined {
  // 同一家的多个条目共用 logo（方舟套餐 = 火山引擎）
  const base = id === "volcengine-plan" ? "volcengine" : id;
  if (base === "modelgo") return "/sponsors/logo-modelgo.svg";
  if (base === "x6ai") return "/sponsors/logo-x6ai.jpg";
  if (base === "beichenapi") return "/sponsors/logo-beichenapi.jpg";
  if (base === "apixo-media") return "/sponsors/apixo-ai-en.jpg";
  if (base === "apixo") return "/sponsors/apixo-ai-en.jpg";
  if (base === "fluxionai") return "/sponsors/logo-sidruneai-icon.png";
  if (!PROVIDER_LOGO_IDS.has(base)) return undefined;
  return `/sponsors/logo-${base}-icon.${PROVIDER_LOGO_SVG_IDS.has(base) ? "svg" : "png"}`;
}

export const api = {
  resources: () => getJSON<ResourceCatalog>("/resources"),
  resource: (id: string) => getJSON<CatalogResource>(`/resources/${encodeURIComponent(id)}`),
  health: () => getJSON<{ ok: boolean; version: string; stale?: boolean; latest?: string | null }>("/health"),
  usage: () => getJSON<UsageResponse>("/usage"),
  config: () => getJSON<ConfigResponse>("/config"),
  // sonnetModel/opusModel/haikuModel 仅 claude-code 用（模型映射，对齐 cc-switch）
  saveConfig: (body: {
    provider: string;
    expectedRevision?: string;
    apiKey?: string;
    baseUrl?: string;
    model?: string;
    maxTokens?: number | null;
    reasoningEffort?: "" | "minimal" | "low" | "medium" | "high" | "xhigh";
    thinkingMode?: "default" | "enabled" | "disabled";
    sonnetModel?: string;
    opusModel?: string;
    haikuModel?: string;
  }) =>
    // backups 只有 codex-cli 这条中转会带（写了 ~/.codex 前自动备份的原文件路径）；
    // baseUrl 是后端规整后的地址（去掉误贴的 /chat/completions 等），前端据此回填输入框
    postJSON<{ ok: boolean; backups?: string[]; baseUrl?: string }>("/config", body),
  // apiKey/baseUrl/model 可选覆盖:配置页里"填了就能测",不用先保存
  testProvider: (provider: string, overrides?: { apiKey?: string; baseUrl?: string; model?: string }) =>
    postJSON<{ ok: boolean; latencyMs?: number; error?: string; note?: string }>("/test-provider", { provider, ...overrides }),
  // 账户用量查询（NewAPI 系网关，如 PackyCode）：accessToken/userId 可带入（查通才由后端保存），不带则用已保存的
  providerUsage: (body: { provider: string; accessToken?: string; userId?: string }) =>
    postJSON<{ ok: boolean; error?: string; planName?: string; remaining?: number; used?: number; total?: number; unit?: string }>("/provider-usage", body),
  createCustomProvider: (body: { id: string; name: string; note?: string; homepageUrl?: string; baseUrl: string; apiKey?: string; model?: string }) =>
    postJSON<{ ok: boolean }>("/custom-providers", body),
  // 拉取供应商真实可用模型列表（OpenAI 兼容 GET /models）；baseUrl/apiKey 可覆盖（未保存时先试拉）；
  // protocol:"anthropic" = Anthropic 兼容端点（claude-code 中转商），认证头用 x-api-key
  videoProbe: (provider: string) =>
    postJSON<{ ok: boolean; error?: string; summary?: string; hasOpenAIVideos?: boolean; hasImages?: boolean; noImages?: boolean; videoModels?: string[] }>("/providers/video-probe", { provider }),
  /** 探测结果里的图片端点判定：true 有 / false 没有 / undefined 没探过 */
  probedImage: (id: string): boolean | undefined => getProbedVideoProviders().find((p) => p.id === id)?.image,
  providerModels: (body: { provider?: string; baseUrl?: string; apiKey?: string; protocol?: "anthropic" }) =>
    // vendors: 模型 id → 供应商响应里的 owned_by/provider（分组标题用，缺省则前端按模型名推断）
    postJSON<{ ok: boolean; models?: string[]; vendors?: Record<string, string>; error?: string; source?: string }>("/provider-models", body),
  // 文生图（创意库一键生成 / 直连出图）；返回 data URL 直接喂 <img>
  generateImage: (body: { provider?: string; model: string; prompt: string; size?: string; quality?: string }) =>
    // width/height：从 PNG 头量出的真实尺寸（不少服务商把 size 当建议，实际尺寸会不一样）
    postJSON<{ ok: boolean; dataUrl?: string; via?: string; width?: number; height?: number; error?: string }>("/image/generate", body),
  creativeBatchCapability: () => getJSON<CreativeBatchCapability>("/batch/providers/shengsuanyun/capabilities"),
  creativeBatchPrecheck: (body: { items: CreativeBatchItem[]; config: CreativeBatchConfig }) =>
    postJSON<CreativeBatchQuote>("/batch/providers/shengsuanyun/precheck", body),
  creativeBatchSubmit: (body: { quoteId: string; idempotencyKey: string; items: CreativeBatchItem[]; config: CreativeBatchConfig }) =>
    postJSON<{ ok: boolean; run: CreativeBatchRun }>("/batch/providers/shengsuanyun/runs", body),
  creativeBatchRuns: () => getJSON<{ ok: boolean; runs: CreativeBatchRun[] }>("/batch/providers/shengsuanyun/runs"),
  creativeBatchRun: (runId: string) => getJSON<{ ok: boolean; run: CreativeBatchRun }>(`/batch/providers/shengsuanyun/runs/${encodeURIComponent(runId)}`),
  creativeBatchItems: (runId: string) => getJSON<{ ok: boolean; items: CreativeBatchRunItem[] }>(`/batch/providers/shengsuanyun/runs/${encodeURIComponent(runId)}/items`),
  creativeBatchArtifacts: (runId: string) => getJSON<{ ok: boolean; artifacts: CreativeBatchArtifact[] }>(`/batch/providers/shengsuanyun/runs/${encodeURIComponent(runId)}/artifacts`),
  creativeBatchRetryPrecheck: (runId: string) =>
    postJSON<CreativeBatchQuote & { retryOf: string }>(`/batch/providers/shengsuanyun/runs/${encodeURIComponent(runId)}/retry-precheck`, {}),
  creativeBatchRetryFailed: (runId: string, body: { quoteId: string; idempotencyKey: string }) =>
    postJSON<{ ok: boolean; run: CreativeBatchRun }>(`/batch/providers/shengsuanyun/runs/${encodeURIComponent(runId)}/retry-failed`, body),
  // 本机 cc-switch 已配供应商（一键导入 key 用；key 只回脱敏预览，原文不出后端）
  toolStatus: () => getJSON<ToolStatusReport>("/tools/status"),
  ccswitchProviders: () =>
    getJSON<{ ok: boolean; providers?: { id: string; name: string; appType: string; baseUrl: string; keyPreview: string; isCurrent: boolean }[] }>("/ccswitch-providers"),
  ccswitchImport: (body: { source: string; provider: string; includeBaseUrl?: boolean }) =>
    postJSON<{ ok: boolean; keyPreview?: string }>("/ccswitch-import", body),
  deleteCustomProvider: (id: string) => delJSON<{ ok: boolean }>(`/custom-providers/${encodeURIComponent(id)}`),
  updateCustomProvider: (id: string, body: { name?: string; note?: string; homepageUrl?: string }) =>
    putJSON<{ ok: boolean }>(`/custom-providers/${encodeURIComponent(id)}`, body),
  roles: (lang?: string) => getJSON<Role[]>(`/roles${lang && lang !== "zh" ? `?lang=${encodeURIComponent(lang)}` : ""}`),
  installRoleLibrary: (id: string) =>
    postJSON<{ ok: boolean; library: { id: string; version?: string; roles?: number }; roleLibs: NonNullable<ConfigResponse["roleLibs"]> }>(
      `/roles/libraries/${encodeURIComponent(id)}/install`, {},
    ),
  // 我的角色（用户自建，~/.ao/roles）：创建后即出现在角色组队「我的」分类里，可组队/单聊/存团队
  createMyRole: (body: { name: string; description?: string; systemPrompt: string; color?: string; emoji?: string }) =>
    postJSON<{ id: string; role: string; name: string }>("/roles/my", body),
  updateMyRole: (id: string, body: { name?: string; description?: string; systemPrompt?: string; color?: string; emoji?: string }) =>
    putJSON<{ id: string; role: string; name: string }>(`/roles/my/${encodeURIComponent(id)}`, body),
  deleteMyRole: (id: string) => delJSON<{ ok: boolean }>(`/roles/my/${encodeURIComponent(id)}`),
  // 嵌套角色 id 带子路径(如 unity/unity-architect)——%2F 编码后 Express 仍按单段匹配并自动解码
  role: (category: string, id: string, lang?: string) =>
    getJSON<Role>(`/roles/${encodeURIComponent(category)}/${encodeURIComponent(id)}${lang && lang !== "zh" ? `?lang=${encodeURIComponent(lang)}` : ""}`),
  workflows: (lang?: string) => getJSON<Workflow[]>(`/workflows${lang === "en" ? "?lang=en" : ""}`),
  communityTemplates: () => getJSON<CommunityTemplate[]>(`/community/templates`),
  communityImport: (url: string) => postJSON<{ file: string; name: string; steps: number }>(`/community/import`, { url }),
  // 仅用户工作流可删（服务端限制目录）；下载复用 /workflows/yaml 原文
  deleteWorkflow: (file: string) => delJSON<{ ok: boolean }>(`/workflows?file=${encodeURIComponent(file)}`),
  workflowYaml: async (file: string): Promise<string> => {
    const res = await fetch(`${API}/workflows/yaml?file=${encodeURIComponent(file)}`, { headers: authHeaders() });
    if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
    return res.text();
  },
  // ── 可编辑画布：工作流 YAML ↔ graph（转换在引擎侧，前端只碰 graph JSON）──
  workflowGraph: (file: string) => getJSON<CanvasGraphResponse>(`/workflows/graph?file=${encodeURIComponent(file)}`),
  saveWorkflowGraph: (body: { file?: string; name: string; nodes: CanvasNode[]; edges: CanvasEdge[]; baseYaml?: string }) =>
    // autoFixes：保存时服务端确定性补上的缺失 depends_on 边（#91，同 compose #87 修复链）
    // droppedDeliverables：画布里删掉的步骤正好是声明的交付物时，服务端把它从 deliverables 里摘掉（画布没有编辑该字段的入口）
    postJSON<{ file: string; overwritten: boolean; errors?: string[]; autoFixes?: { step: string; addedDep: string }[]; droppedDeliverables?: string[] }>("/workflows/graph", body),
  runs: () => getJSON<RunSummary[]>("/runs"),
  run: (id: string) => getJSON<RunSummary>(`/runs/${encodeURIComponent(id)}`),
  deleteRun: (id: string) => delJSON<{ ok: boolean }>(`/runs/${encodeURIComponent(id)}`),
  // budget:true = 省钱模式，轻活步骤自动降便宜档（后端 R3.2，桌面/web 同一后端）
  compose: (body: { description: string; roles: string[]; name?: string; provider?: string; lang?: string; budget?: boolean; roleLang?: string }) =>
    postJSON<ComposeResult>("/compose", body),
  // 团队 / Loadout：可复用角色阵容，与 `ao team` CLI 共用 ~/.ao/teams
  teams: () => getJSON<{ teams: Team[] }>("/teams").then((r) => r.teams),
  saveTeam: (body: { name: string; description?: string; roles: TeamRole[]; lang?: string; provider?: string }) =>
    postJSON<{ ok: boolean; slug: string; file: string }>("/teams", body),
  deleteTeam: (slug: string) => delJSON<{ ok: boolean }>(`/teams/${encodeURIComponent(slug)}`),
  // 把人工输入写回正在等待的运行（human_input / approval 节点暂停时）
  jobs: (limit = 50) => getJSON<{ jobs: StudioJob[] }>(`/jobs?limit=${limit}`),
  job: (id: string) => getJSON<{ job: StudioJob }>(`/jobs/${encodeURIComponent(id)}`),
  jobEvents: (id: string, afterSequence = 0) =>
    getJSON<{ job: StudioJob; events: StudioJobEvent[]; resetRequired: boolean }>(`/jobs/${encodeURIComponent(id)}/events?afterSequence=${afterSequence}`),
  runInputState: (runId: string) => getJSON<RunInputSnapshot>(`/live-runs/${encodeURIComponent(runId)}/input`),
  runInput: (runId: string, text: string, request: { stepId: string; inputRequestId: string }) =>
    postJSON<{ ok: boolean }>("/run-input", { runId, text, stepId: request.stepId, inputRequestId: request.inputRequestId }),
  // 进行中的运行（本机引擎内存里的）：刷新页面后据此接回；只列这次引擎进程里的，重启后的旧运行看「我的运行」
  liveRuns: () => getJSON<{ runs: LiveRun[] }>("/live-runs"),
  // 显式取消：页面断开已不再停止运行，要停必须走这里（引擎会照常做中断存档，可续跑）
  cancelRun: (runId: string) => postJSON<{ ok: boolean }>("/run-cancel", { runId }),
  // ── 多智能体 vs 单次基线对比（本地引擎，非流式，可能较慢）──
  compare: (body: { file: string; inputs: Record<string, string>; provider?: string }) =>
    postJSON<CompareResult>("/compare", body),
  // ── 对话：不组队，直接用当前 provider 的模型回答（多轮历史整包带上）。
  // role（如 "engineering/engineering-sre"）可选 = 带该角色人设的多轮对话 ──
  chat: (body: { messages: ChatMessage[]; provider?: string; lang?: string; role?: string; roleLang?: string }) =>
    postJSON<{ content: string; usage?: { input_tokens: number; output_tokens: number } }>("/chat", body),
  // ── Prompt Lab ──
  optimizePrompt: (body: { rawPrompt: string; mode: PromptMode; provider?: string; lang?: string; model?: string }) =>
    postJSON<{ optimized: string }>("/prompt/optimize", body),
  testPrompt: (body: { prompt: string; mode: PromptMode; testInput: string; provider?: string; model?: string }) =>
    postJSON<{ output: string }>("/prompt/test", body),
  scorePrompts: (body: { testInput: string; candidates: { label: string; output: string }[]; provider?: string; lang?: string }) =>
    postJSON<ScoreResult>("/prompt/score", body),
  // ── 系统 Claude Code 急救：诊断/修复被别的软件或手动写坏的全局 ~/.claude/settings.json ──
  claudeHealth: () => getJSON<ClaudeHealth>("/claude/health"),
  repairClaude: (expectedRevision: string) => postJSON<ClaudeRepairResult>("/claude/repair", { expectedRevision }),
  claudeSwitchStatus: () => getJSON<ClaudeSwitchStatus>("/claude/status"),
  restoreClaude: (expectedRevision: string) => postJSON<ClaudeRestoreResult>("/claude/restore", { expectedRevision }),
  adoptLegacyCodexRelay: (body: { expectedBaseUrl?: string; expectedRevision: string }) => postJSON<{ ok: boolean }>("/codex/legacy-adopt", body),
  removeLegacyCodexRelay: (body: { deleteKey: boolean; expectedBaseUrl?: string; expectedRevision: string }) =>
    postJSON<{ ok: boolean; backups: string[]; keptModel?: string; keyDeleted: boolean }>("/codex/legacy-remove", body),
  // 把已配置的中转写入全局 ~/.claude/settings.json（后端从 web-keys.json 解析 key，前端只传 provider id）
  previewClaudeApply: (provider: string) => postJSON<ClaudeApplyPreview>("/claude/apply-preview", { provider }),
  applyClaude: (provider: string, expectedRevision: string, targetRevision: string) => postJSON<ClaudeApplyResult>("/claude/apply", { provider, expectedRevision, targetRevision }),
  claudeProxy: () => getJSON<ClaudeProxyStatus>("/claude/proxy"),
  syncClaudeProxy: () => postJSON<{ ok: boolean; configured: boolean; changed: boolean; proxyUrl?: string }>("/claude/proxy/sync", {}),
  clearClaudeProxy: () => postJSON<{ ok: boolean; changed: boolean }>("/claude/proxy/clear", {}),
  networkProxy: () => getJSON<NetworkProxyStatus>("/network/proxy"),
  setNetworkProxy: (proxy: string) => postJSON<NetworkProxyStatus & { ok: boolean }>("/network/proxy", { proxy }),
  prompts: () => getJSON<{ prompts: PromptRecord[] }>("/prompts").then((r) => r.prompts),
  savePrompt: (body: { name: string; mode: PromptMode; versions: PromptVersion[]; favorite?: boolean }) =>
    postJSON<{ ok: boolean; slug: string }>("/prompts", body),
  deletePrompt: (slug: string) => delJSON<{ ok: boolean }>(`/prompts/${encodeURIComponent(slug)}`),
  promptGarden: () => getJSON<{ seeds: GardenSeed[] }>("/prompt/garden").then((r) => r.seeds),
};

/** Parse a Server-Sent-Events stream coming from a POST response body. */
async function streamSse(
  path: string,
  body: unknown,
  onEvent: SseHandler,
  signal?: AbortSignal,
): Promise<void> {
  const res = await fetch(`${API}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: JSON.stringify(body),
    signal,
  });
  if (!res.ok || !res.body) {
    let msg = `${res.status}`;
    let details: { code?: string; jobId?: string } = {};
    try {
      const j = await res.json();
      msg = j.error || msg;
      details = { code: j.code, jobId: j.jobId };
    } catch {
      /* ignore */
    }
    onEvent("error", { message: msg, ...details });
    return;
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buf = "";

  const dispatch = (chunk: string) => {
    let event = "message";
    const dataLines: string[] = [];
    for (const line of chunk.split("\n")) {
      if (line.startsWith("event:")) event = line.slice(6).trim();
      else if (line.startsWith("data:")) dataLines.push(line.slice(5).trim());
    }
    if (!dataLines.length) return;
    let data: any = dataLines.join("\n");
    try {
      data = JSON.parse(data);
    } catch {
      /* keep raw string */
    }
    onEvent(event, data);
  };

  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    buf += decoder.decode(value, { stream: true });
    let idx: number;
    while ((idx = buf.indexOf("\n\n")) >= 0) {
      dispatch(buf.slice(0, idx));
      buf = buf.slice(idx + 2);
    }
  }
  if (buf.trim()) dispatch(buf);
}

/** Stored lifecycle metadata; this is not a live worker/ownership assertion. */
export interface StudioJobEvent { sequence: number; at: string; type: "created" | "status_changed"; status: string }
export interface StudioJob {
  id: string; revision: number; status: string; createdAt: string; updatedAt: string;
  displayName?: string;
  activeInThisInstance?: boolean;
  snapshot: { requestHash: string; workflowHash: string };
  events: StudioJobEvent[];
}

export interface LiveRun {
  runId: string;
  title?: string;
  startedAt: number;
  done: boolean;
  endedAt?: number;
  active: boolean;
  cancelRequested?: boolean;
}

/** 接回一个进行中的运行：服务端先重放它的全部事件，再接实时输出，直到结束 */
export function attachRun(runId: string, onEvent: SseHandler, signal?: AbortSignal) {
  return streamSse("/live-runs/stream", { runId }, onEvent, signal);
}

export function runWorkflow(
  body: { file: string; inputs?: Record<string, string>; provider?: string; resume?: string | boolean; fromStep?: string; feedback?: string; materialize?: boolean; clientRequestId?: string },
  onEvent: SseHandler,
  signal?: AbortSignal,
) {
  // Each explicit invocation is a new task. Callers retrying transport must reuse this ID.
  const clientRequestId = body.clientRequestId ?? Array.from(crypto.getRandomValues(new Uint8Array(16)),
    value => value.toString(16).padStart(2, "0")).join("");
  return streamSse("/run", { ...body, clientRequestId }, onEvent, signal);
}

export function runRole(
  body: { role: string; task: string; provider?: string; lang?: string; roleLang?: string },
  onEvent: SseHandler,
  signal?: AbortSignal,
) {
  return streamSse("/run-role", body, onEvent, signal);
}

// 默认 provider 位（= 一项赞助权益，与服务端 web/server.js 的 DEFAULT_PROVIDER_ID
// 兜底必须一致）。沿革：deepseek → apinebula → duoyuanx（2026-07-17）→ apinebula
// （2026-08-17，多元探索赞助到期下架，位子暂由旗舰赞助商 APINEBULA 顶上）。
// 换人时记得三处一起改：这里、web/server.js 的 DEFAULT_PROVIDER_ID、以及
// sponsor-guide.ts 的进阶档说明（有断言钉住"默认位必须是在架赞助商"）。
export const DEFAULT_PROVIDER = "apinebula";

/**
 * 需要 API key 的云端聚合 provider 的统一注册表（Studio 前端专用）。
 * 新增一家（未来会越来越多）只需在这里加一条 —— ProvidersPanel 的卡片/模型建议、
 * 顶部 provider 下拉、"需配置 key" 判断、赞助商标记都从这里派生，不用五处分别改。
 * 中英文 hint 文案（仅赞助商需要）单独在 i18n/translations.ts 里维护。
 * 后端连接逻辑（env 变量名、默认 base_url/模型）对应的注册表在 src/connectors/api-providers.ts。
 */
export interface ApiProviderMeta {
  id: string;
  name: string;
  /** 下拉选择器里的短名，缺省用 name（如 Claude 卡片名带 "(Anthropic)" 后缀，下拉里只要短名） */
  shortName?: string;
  hint: string;
  /** 默认接入点（展示用,和后端 src/connectors/api-providers.ts 保持一致）——留空 base_url 时实际用的就是它 */
  defaultBaseUrl?: string;
  /** 注册/领取 key 的直达链接（赞助商带推广参数） */
  signupUrl?: string;
  /** true=模型公司官方 API(如 DeepSeek/Anthropic/OpenAI),false/缺省=聚合平台 */
  vendor?: boolean;
  flagship?: boolean;
  /** 进阶赞助商 —— 视觉与旗舰同款金色高亮+星标,仅徽章文案不同(进阶赞助商),用于置顶展示的重点赞助商 */
  advanced?: boolean;
  /**
   * 只能跑 `type: video` 步骤的视频供应商（如秘塔的 MiniMax H3）。
   * 它在「供应商」页出现**只为了让人配 key**——绝不能进顶栏的模型下拉：那个下拉是给
   * 文本步骤选模型的，选中它每一步都会失败（它没有 chat/images 端点，只有异步视频任务）。
   */
  videoOnly?: boolean;
  /** 已核实的图片模型（/models 拉不到或没列图片模型时的候选；仍可手填） */
  imageModels?: string[];
  sponsor?: boolean;
  /**
   * 已下架：默认不在供应商列表里露出（不再向新用户推荐）。但**已经配过 key 的用户
   * 仍然看得到**——他们的配置还在、还能跑，把入口直接抽走等于让人一脸懵。
   * 这是代码层的隐藏；远程清单的 removedProviders 是另一条(部署即生效)的通道，两者叠加。
   */
  delisted?: boolean;
  modelSuggestions?: string[];
  /**
   * 支持账户用量查询（配置页出现「用量查询」卡片）。"newapi" = NewAPI 系网关（PackyCode 等）：
   * 对照 cc-switch 的 NewAPI 模板，用控制台生成的系统访问令牌 + 用户 ID 查 /api/user/self。
   * 后端登记在 web/server.js 的 USAGE_QUERY_PROVIDERS，两边要一致。
   */
  usageQuery?: "newapi";
}

// 「一个 key 通 Claude/GPT/Gemini 等多家」的跨家中转，没 key 时的常用模型兜底：
// 各家旗舰对话模型，够日常直接挑；要全量仍是填 key 后点「获取模型列表」。
// 只列仓库内已知的真实模型名（不臆造），换代时随版本更新，或走远程清单 providerOverrides 覆盖。
export const COMMON_RELAY_MODELS = [
  "claude-opus-4-8",
  "claude-sonnet-5",
  "claude-haiku-4-5-20251001",
  "gpt-5.5",
  "gpt-5.4-mini",
  "gpt-4o",
  "gemini-3.5-flash",
  "deepseek-chat",
  "deepseek-reasoner",
];

// modelSuggestions 是「没配 key / 拉取失败」时的静态兜底展示——真实列表优先走该
// 供应商的 GET /models（配了 key 即生效）；模型换代时优先改官网远程清单的
// providerOverrides（push 即生效，不用发版），这里的静态基线随版本更新兜底。
export const API_PROVIDERS: ApiProviderMeta[] = [
  // 旗舰赞助商 APINEBULA —— 金色高亮（大屏特有）
  { id: "apinebula", name: "APINEBULA", hint: "apinebula.ai", defaultBaseUrl: "https://apinebula.ai/v1", signupUrl: "https://apinebula.ai/V6ekjG", flagship: true, modelSuggestions: ["gpt-5.5", "claude-opus-4-8", "claude-sonnet-5", "gemini-3.5-flash", "deepseek-chat"] },
  { id: "modelgo", name: "ModelGo", hint: "OpenAI 兼容 · 配置后获取可用模型", defaultBaseUrl: "https://api.modelgo.ai/v1", signupUrl: "https://modelgo.ai/?utm_source=agency-agents-zh&utm_medium=sponsorship&utm_content=app&campaign_id=agency-agents-zh&ad_group_id=app", sponsor: true },
  // 赞助商 Cubence —— API 中转：一个 key 通用多家模型（此为直连 API 用法；
  // 给本地 CLI 配中转的另一用法见 CLI_RELAY_PRESETS，两者共用同一账号）
  { id: "cubence", name: "Cubence", hint: "api.cubence.com", defaultBaseUrl: "https://api.cubence.com/v1", signupUrl: "https://cubence.com/signup?code=SCW29JP9&source=agency", sponsor: true, modelSuggestions: COMMON_RELAY_MODELS },
  // 火山引擎（2026-10-16 下架赞助）—— 字节跳动火山方舟：豆包/Kimi/GLM 等，注册领 2500 万 Tokens；
  // 直连走 OpenAI 兼容 /api/v3（配 key 后可点「获取模型列表」拉全量），Claude Code 中转见 CLI_RELAY_PRESETS
  // Agent Plan 套餐（2026-08-26 真机）：专属 key + 专属 base **/api/plan/v3**（别用 /api/v3，会按量扣费）；Medium 含图片
// doubao-seedream-5.0-lite（size 用 2k），**视频要 Large 及以上**（Medium 调 seedance 回 UnsupportedModel）。按量 key 走 /api/v3。
{ id: "volcengine", name: "火山引擎", hint: "ark.cn-beijing.volces.com · 按量付费 key", defaultBaseUrl: "https://ark.cn-beijing.volces.com/api/v3", signupUrl: "https://www.volcengine.com/activity/ai618?utm_campaign=hw&utm_content=hw&utm_medium=devrel_tool_web&utm_source=OWO&utm_term=agency-agents-zh", sponsor: false, delisted: true, modelSuggestions: ["doubao-seed-2-1-pro-260628"], imageModels: ["doubao-seedream-5-0-260128", "doubao-seedream-5-0-pro-260628"] },
  // Agent Plan 套餐（专属 key + 专属 base /api/plan/v3）：Medium 含文本与图片（seedream-5.0-lite 真机通，size 用 2k），视频要 Large 起。
  // 不标 sponsor：它是火山引擎（赞助商）的套餐通道，同一家不能在赞助商列表里出现两次（用户 2026-08-27 指出）
  { id: "volcengine-plan", name: "火山引擎 · Agent Plan 套餐", shortName: "方舟套餐", hint: "火山引擎的套餐通道 · base …/api/plan/v3 · 套餐专属 key · 图片 seedream-5.0-lite（size 2k）", defaultBaseUrl: "https://ark.cn-beijing.volces.com/api/plan/v3", signupUrl: "https://www.volcengine.com/activity/ai618?utm_campaign=hw&utm_content=hw&utm_medium=devrel_tool_web&utm_source=OWO&utm_term=agency-agents-zh", delisted: true, modelSuggestions: ["ark-code-latest", "doubao-seed-2.1-turbo", "doubao-seed-2.0-lite", "deepseek-v4-flash", "deepseek-v4-pro", "glm-5.3", "kimi-k2.7-code", "minimax-m3"], imageModels: ["doubao-seedream-5.0-lite"] },
  // CompShare（优云智算，2026-10-16 下架赞助）：保留已配置用户的接入
  { id: "compshare", name: "CompShare", hint: "console.compshare.cn", defaultBaseUrl: "https://api.modelverse.cn/v1", signupUrl: "https://passport.compshare.cn/register?referral_code=ETD3L5JBM13CtKARkMORot&ytag=GPU_YY_YX_git_agency-agents", sponsor: false, delisted: true, modelSuggestions: ["deepseek-ai/DeepSeek-V3.2", "deepseek-ai/DeepSeek-R1", "Qwen/Qwen3-Coder-480B-A35B-Instruct", "MiniMaxAI/MiniMax-M2.7"] },
  // LanoX AI—— 全球模型聚合，500+ 模型；
  // 直连走 OpenAI 兼容 api.lanox.ai/v1（引擎侧在 API_PROVIDERS 注册，无默认模型：见那边的说明）。
  // 同一端点也兼容 Anthropic Messages，给编码 CLI 配中转见下方 CLI_RELAY_PRESETS。
  // modelSuggestions 里 gpt-5.6-sol 取自它官方文档的示例模型编码；其余是跨家中转通用兜底。
  // 官方明确「模型可用性以 GET /v1/models 的实时结果为准」——配了 key 点「获取模型列表」即拉真实全量。
  { id: "lanox", name: "LanoX AI", hint: "api.lanox.ai", defaultBaseUrl: "https://api.lanox.ai/v1", modelSuggestions: ["gpt-5.6-sol", ...COMMON_RELAY_MODELS] },
  // 赞助商 胜算云（2026-08 新增，按约定排赞助商组最后一位）—— 面向 AI 原生团队的模型 API
  // 聚合，合规直供、企业级网关（成本/权限、智能路由、BYOK 托管、开票）。
  // 直连走 OpenAI 兼容 router.shengsuanyun.com/api/v1（**不是 api.shengsuanyun.com**，那个域名整站 404）。
  // modelSuggestions 全部取自它公开的 GET /api/v1/models 实拉结果（无需 key），不是猜的；
  // 模型名带厂商前缀（anthropic/…、openai/…），少写前缀会 404。
  { id: "shengsuanyun", name: "胜算云", shortName: "胜算云", hint: "router.shengsuanyun.com · 注册送 5 元 Token", defaultBaseUrl: "https://router.shengsuanyun.com/api/v1", signupUrl: "https://www.shengsuanyun.com/?from=CH_QKH696UI", sponsor: true, modelSuggestions: ["anthropic/claude-sonnet-5", "anthropic/claude-opus-5", "openai/gpt-5.2", "google/gemini-3-flash", "deepseek/deepseek-v4-pro"] },
  // APIMart—— OpenAI 兼容网关，
  // 主打图片/视频生成的低价供给；接它的理由是 /v1/images/generations 能直接供
  // `type: image` 步骤与创意库「一键出图」用（同一个 key 也通聊天模型）。
  // 不给 modelSuggestions：零余额账户 GET /v1/models 也回 402，模型编码尚未核实（见引擎侧说明）。
  { id: "apimart", name: "APIMart", hint: "api.apimart.ai · 图片/视频低价 API · 配好 key 点「获取模型列表」", defaultBaseUrl: "https://api.apimart.ai/v1" },
  // 赞助商 秘塔科技（2026-08-23 接入）—— **视频专用供应商**，给 `type: video` 步骤用：
  // MiniMax-H3 文生视频，768P 0.09 元/秒、2K 0.15 元/秒。端点是 MiniMax 官方 API 换了 Host，
  // 建任务/查状态两条路径已用真 key 实探核实（见引擎 VIDEO_PROVIDERS 的说明）。
  // videoOnly：它没有 chat/images 端点，进了模型下拉就是给用户挖坑。
  { id: "metaso", name: "秘塔科技", shortName: "秘塔", hint: "metaso.cn · MiniMax-H3 文生视频 · 768P 0.09 元/秒", defaultBaseUrl: "https://metaso.cn/api/minimax", signupUrl: "https://metaso.cn/minimax-h3/?s=gt533367", sponsor: false, delisted: true, videoOnly: true, modelSuggestions: ["MiniMax-H3"] },
  // PackyCode—— API 中转，统一域名 www.packyapi.ai。
  // 直连走 OpenAI 兼容 /v1（端点探测见引擎 API_PROVIDERS 的说明）；编码 CLI 中转见 CLI_RELAY_PRESETS。
  // modelSuggestions / imageModels 取自它公开的 GET /api/pricing（无需 key，2026-09-14 实拉），
  // 五个文本模型的 supported_endpoint_types 都含 openai；gpt-image-2 在 image 分组、端点类型 image-generation。
  // 模型按分组开放，用户令牌不在对应分组就用不了——所以只做下拉建议，不设默认模型。
  // 建议模型把**直连能用的**排前面（2026-09-16 三把真 key 实测）：bailian 分组（0.5x，最便宜）的
  // qwen/glm/kimi 直连即通；Claude 系直连要 claude-officially 分组（cc 分组只放行官方 Claude Code
  // 客户端）；GPT 系直连要 azure-officially（codex 分组连 chat completions 协议都不收）。
  // 把 claude-sonnet-5 / gpt-5.6-sol 排在最前会直接把人引进坑——用户实际踩过两次。
  // 对照 cc-switch（2026-09-14 拉取）：它所有工具的 PackyCode 主机同为 www.packyapi.ai（Codex/OpenCode 带 /v1），
  // Codex 默认 gpt-5.6-sol（价目表在列、支持 openai-response，已加进建议）；它给 Gemini 写的 gemini-3.6-flash
  // **不在** PackyCode 价目表里，没照抄。备用主机 cf.api.fan / slb-v1.api.fan / www.packyapi.com 也逐条探过：
  // /v1/models、chat/completions、messages、responses 均 401「无效的令牌」、乱写路径 404，是同一网关。
  { id: "packycode", name: "PackyCode", hint: "www.packyapi.ai", defaultBaseUrl: "https://www.packyapi.ai/v1", modelSuggestions: ["qwen3.8-max", "glm-5", "kimi-k2.5", "claude-sonnet-5", "claude-opus-5", "gpt-5.6-sol"], imageModels: ["gpt-image-2"], usageQuery: "newapi" },
  // Sidrune AI（赞助商）——官方 OpenAI 兼容地址为 /v1。模型受 key 分组限制，绝不设
  // 全局默认值；测试连接会先用 key 拉 /models 再选真实模型。静态建议覆盖官方文档中的
  // Claude / GPT / Grok 示例；图片模型仅对开通相应图片能力的 key 有效。
  // 星图 AstraFlow（赞助商，UCloud ModelVerse）——建议模型全部取自 2026-10-20 免 key 的 /v1/models 实拉（不猜）；
  // Claude/GPT 要带 key 才列，配好后点「获取模型列表」。图片走 OpenAI 兼容 /v1/images/generations（文档：Seedream 同步返回），
  // Seedream 5 要 ≥3.69MP，出图时 size 用 "2K"。
  { id: "astraflow", name: "星图 AstraFlow", hint: "UCloud ModelVerse · 200+ 模型与视频一站式 · 专属链接注册领 25 元算力金", defaultBaseUrl: "https://api.modelverse.cn/v1", signupUrl: "https://www.ucloud.cn/site/active/astraflow-credit?cps_code=ASUZ5FRlJfFEoXQDPQAv8v&ytag=geo_waituo_agencyagentszh", sponsor: true, modelSuggestions: ["deepseek-v4.1-flash", "kimi-k3", "glm-5.3", "qwen3.8-max", "MiniMax-M3", "doubao-seed-2-1-pro-260628"], imageModels: ["doubao-seedream-5-0-260128", "doubao-seedream-4.5", "doubao-seedream-5-0-pro-260628"] },
  { id: "apixo", name: "APIXO AI", hint: "Claude 聊天 API · 图片/视频使用独立异步接口", defaultBaseUrl: "https://llm.apixo.ai", signupUrl: "https://apixo.ai/docs", sponsor: true, modelSuggestions: ["claude-opus-4-8"] },
  { id: "apixo-media", name: "APIXO AI · 图片 / 视频", hint: "Seedream 5.5 图片 · Grok 视频 · 异步生成", defaultBaseUrl: "https://api.apixo.ai/api/v1", signupUrl: "https://apixo.ai/docs", videoOnly: true, modelSuggestions: ["grok-imagine-video"], imageModels: ["seedream-5-5"] },
  { id: "beichenapi", name: "北辰 API", hint: "OpenAI 兼容 · 配置后获取可用模型", defaultBaseUrl: "https://api.beichenapi.com/v1", signupUrl: "https://beichenapi.com/register?aff=RM34GKKSY7EC", sponsor: true, modelSuggestions: ["gpt-6.1-sol"] },
  { id: "x6ai", name: "x6.ai", hint: "OpenAI 兼容 · 配置后获取可用模型", defaultBaseUrl: "https://api.x6.ai/v1", signupUrl: "https://console.x6.ai/register?code=LYdU2794", sponsor: true },
  { id: "deepseek", name: "DeepSeek", hint: "platform.deepseek.com", defaultBaseUrl: "https://api.deepseek.com/v1", vendor: true, modelSuggestions: ["deepseek-chat", "deepseek-reasoner"] },
  // 默认端点**不带 /v1**：Anthropic 客户端（SDK / claude CLI）自己会接 /v1/messages，
  // base 里再写一遍就成了 /v1/v1/messages。这里是用户配中转时照抄的形状样板，写错等于
  // 教错——doctor 也按同一口径提示（多写 /v1 会被明确指出来）。
  { id: "claude", name: "Claude (Anthropic)", shortName: "Claude", hint: "console.anthropic.com", defaultBaseUrl: "https://api.anthropic.com", vendor: true, modelSuggestions: ["claude-sonnet-5", "claude-opus-4-8", "claude-haiku-4-5-20251001"] },
  { id: "openai", name: "OpenAI", hint: "gpt-5.5 {etc} · platform.openai.com", defaultBaseUrl: "https://api.openai.com/v1", vendor: true, modelSuggestions: ["gpt-5.5", "gpt-5.4-mini", "gpt-4o"] },
  // ── 第一方厂商官方 API（2026-08 补齐，非赞助商，排在赞助商组之后）──────────────
  // 端点都无 key 实测过存在；**一律不给 modelSuggestions / defaultModel**：各家原生模型
  // 编码互不通用，拿不到清单就不猜（多元探索那次的教训）。这五家都有 OpenAI 兼容的
  // GET /models，配了 key 点「获取模型列表」拉真实全量即可。
  // Gemini 补的是 Google 官方 **OpenAI 兼容层**（/v1beta/openai）；gemini-cli 已停服，
  // 此前云端列表里没有任何 Gemini 直连入口。
  { id: "gemini", name: "Gemini (Google)", shortName: "Gemini", hint: "generativelanguage.googleapis.com · Gemini", defaultBaseUrl: "https://generativelanguage.googleapis.com/v1beta/openai", signupUrl: "https://aistudio.google.com/apikey", vendor: true },
  { id: "xai", name: "xAI Grok", shortName: "Grok", hint: "api.x.ai · Grok", defaultBaseUrl: "https://api.x.ai/v1", signupUrl: "https://console.x.ai", vendor: true },
  { id: "moonshot", name: "Moonshot Kimi", shortName: "Kimi", hint: "api.moonshot.cn · Kimi", defaultBaseUrl: "https://api.moonshot.cn/v1", signupUrl: "https://platform.moonshot.cn/console/api-keys", vendor: true },
  // 端点自带版本段 /paas/v4（不是 /v1）——照 OpenAI 惯例改写会 404
  { id: "zhipu", name: "智谱 GLM", shortName: "智谱", hint: "open.bigmodel.cn · GLM", defaultBaseUrl: "https://open.bigmodel.cn/api/paas/v4", signupUrl: "https://open.bigmodel.cn/usercenter/apikeys", vendor: true },
  // DashScope 的 **兼容模式**端点；原生 DashScope 协议我们不支持
  { id: "qwen", name: "通义千问 Qwen", shortName: "通义千问", hint: "dashscope.aliyuncs.com · Qwen", defaultBaseUrl: "https://dashscope.aliyuncs.com/compatible-mode/v1", signupUrl: "https://bailian.console.aliyun.com/?apiKey=1", vendor: true },
  { id: "agnes", name: "Agnes AI", hint: "agnes-2.0-flash · agnes-ai.com", defaultBaseUrl: "https://apihub.agnes-ai.com/v1", modelSuggestions: ["agnes-2.0-flash", "agnes-1.5-flash"], imageModels: ["agnes-image-2.0-flash", "agnes-image-2.1-flash"] },
  // 多元探索 DuoyuanX：赞助已于 2026-08-17 下架 —— 摘掉进阶档的置顶位与紫色高亮、
  // 推广链接（含返利参数）与"注册送 3 元"的权益文案，**保留为可用供应商**排在末位。
  // 它此前是默认 provider，配过 key 的用户基数很可能是所有供应商里最大的，
  // 把入口直接抽走等于让这批人以为"我的 key 丢了"。
  { id: "duoyuanx", name: "多元探索", shortName: "多元探索", hint: "duoyuanx.com", defaultBaseUrl: "https://duoyuanx.com/v1", delisted: true, modelSuggestions: COMMON_RELAY_MODELS },
  // RootFlowAI / CCSub：赞助已于 2026-08 下架 —— 摘掉赞助标识、推广链接与置顶位，但
  // **保留为可用供应商**并排在末位。已经配好它们 key 的用户不该因为商务关系变化就被
  // 搞坏（连不上、存的 key 读不到）；等确认无人使用再整条移除。
  { id: "rootflowai", name: "RootFlowAI", hint: "rootflowai.com", defaultBaseUrl: "https://api.rootflowai.com/v1", delisted: true, modelSuggestions: COMMON_RELAY_MODELS },
  // 统一端点 www.ccsub.net 同时兼容 Anthropic 与 OpenAI（此处直连走 OpenAI 兼容 /v1）
  { id: "ccsub", name: "CCSub", hint: "www.ccsub.net", defaultBaseUrl: "https://www.ccsub.net/v1", delisted: true, modelSuggestions: COMMON_RELAY_MODELS },
  // AICodeMirror：赞助已于 2026-09-14 下架 —— 摘掉赞助标识、推广链接（返利码）与置顶位，
  // 编码 CLI 中转预设一并摘除；**保留为可用供应商**排在末位（同多元探索 / RootFlowAI / CCSub）。
  // 它走 **Anthropic 原生协议**（引擎侧在 ANTHROPIC_PROVIDERS 注册）：base 不带 /v1。
  { id: "aicodemirror", name: "AICodeMirror", hint: "api.aicodemirror.com", defaultBaseUrl: "https://api.aicodemirror.com/api/claudecode", delisted: true, modelSuggestions: ["claude-sonnet-5", "claude-opus-4-8", "claude-haiku-4-5-20251001"] },
  { id: "fluxionai", name: "Sidrune AI", hint: "Sidrune AI · 模型随 Key 分组变化，配好后先获取模型列表", defaultBaseUrl: "https://fluxionai.space/v1",  sponsor: false, delisted: true, modelSuggestions: ["claude-sonnet-4-6", "claude-sonnet-5", "claude-opus-4-8", "gpt-5.6-sol", "gpt-6-astra", "grok-4.5"], imageModels: ["gpt-image-2"] },
];

export const API_PROVIDER_MAP: Record<string, ApiProviderMeta> = Object.fromEntries(
  API_PROVIDERS.map((p) => [p.id, p]),
);

/**
 * 支持"自定义中转"的本地 CLI provider —— 这些官方 CLI 都能把请求指向第三方中转
 * 服务（如 Cubence），不需要登录官方账号也能用，前端只收集 base_url + token 两个
 * 字段。claude-code / gemini-cli 走环境变量（ANTHROPIC_BASE_URL+ANTHROPIC_AUTH_TOKEN
 * / GOOGLE_GEMINI_BASE_URL+GEMINI_API_KEY），只影响 AO spawn 出的子进程，不碰用户
 * 全局配置。codex-cli 比较特殊：它没有环境变量覆盖机制，只能通过改写用户 home 目录
 * 下的 ~/.codex/config.toml + auth.json 生效——这两个文件在项目之外，保存前
 * 后端会自动备份原文件（.ao-backup-<时间戳>），但仍然是全局生效（会影响你在 AO
 * 之外直接用 codex 命令行的行为），需要在 UI 里对这一条给更明确的提示。
 */
export const CLI_RELAY_SUPPORT = new Set(["claude-code", "gemini-cli", "codex-cli"]);
/** 中转配置是"全局生效"（写用户 home 目录下的真实 CLI 配置文件）而非仅影响 AO 子进程的 provider。 */
export const CLI_RELAY_GLOBAL_WRITE = new Set(["codex-cli"]);

/** CLI 中转商预设：点一下自动填对应 CLI 的 base_url（不同 CLI 的端点可能不同），token 用户自己填。 */
export interface CliRelayPreset {
  name: string;
  sponsor?: boolean;
  /** 注册/领取 token 的直达链接（赞助商带推广参数） */
  signupUrl?: string;
  /** provider id → 该 CLI 应填的中转 base_url */
  baseUrls: Record<string, string>;
  /**
   * 该中转商的 **Anthropic Messages 协议**接入点，用于 AO 直连（provider: claude + base_url），
   * 不是给本地 CLI 用的。填了就会在「Claude (Anthropic)」供应商配置页出现一键填充。
   * 只列确认过是 Anthropic 协议的（LanoX 的根地址、胜算云的 /api 即是；对齐 cc-switch
   * 的 opencode/openclaw 预设：@ai-sdk/anthropic、api: "anthropic-messages"）。
   */
  anthropicApiBaseUrl?: string;
  /** 可选的 Claude Code 三档模型映射预填（中转商模型名 ≠ claude 官方名时用，对齐 cc-switch） */
  sonnetModel?: string;
  opusModel?: string;
  haikuModel?: string;
}
// 卡片上「支持哪几个 CLI」必须按预设**实际配了哪些端点**渲染，不能写死"三个都支持"：
// 火山引擎没有 Gemini 端点、LanoX 也没有，写死等于把用户指去配一个根本不存在的中转。
// 固定顺序输出（不跟着对象字面量的书写顺序漂），列表读起来才稳定。
const RELAY_CLI_SHORT: Record<string, string> = {
  "claude-code": "Claude Code",
  "gemini-cli": "Gemini",
  "codex-cli": "Codex",
};
export function relayPresetClis(preset: Pick<CliRelayPreset, "baseUrls">): string[] {
  return Object.keys(RELAY_CLI_SHORT).filter((id) => preset.baseUrls?.[id]).map((id) => RELAY_CLI_SHORT[id]);
}

export const CLI_RELAY_PRESETS: CliRelayPreset[] = [
  // APINEBULA（旗舰赞助商）—— 银河录像局旗下 AI 聚合平台，一个账号给三个编码 CLI 配中转，
  // 但**同一域名不同格式端点不同**：Claude Code 走 Anthropic 兼容端点（根路径，**不带 /v1**）、
  // Codex 走 OpenAI 兼容 /v1、Gemini CLI 走 Google 端点（根路径）。填错会 401，所以这里锁死映射。
  // 聚合模型名用 claude/gpt/gemini 官方名（见 apinebula defaultProvider 的 modelSuggestions），无需三档重映射。
  {
    name: "APINEBULA",
    sponsor: true,
    signupUrl: "https://apinebula.ai/V6ekjG",
    baseUrls: {
      "claude-code": "https://apinebula.ai",
      "gemini-cli": "https://apinebula.ai",
      "codex-cli": "https://apinebula.ai/v1",
    },
  },
  // Cubence（赞助商）—— 专业 API 中转服务商,支持 Claude Code / Codex / Gemini CLI;
  // 主端点 api.cubence.com(与 cc-switch 预设一致;另有 api-cf/api-dmit/api-bwg 备用线路,
  // 见 docs.cubence.com);Codex 走 /v1,另两个是根路径
  {
    name: "Cubence",
    sponsor: true,
    signupUrl: "https://cubence.com/signup?code=SCW29JP9&source=agency",
    baseUrls: {
      "claude-code": "https://api.cubence.com",
      "gemini-cli": "https://api.cubence.com",
      "codex-cli": "https://api.cubence.com/v1",
    },
  },
  // LanoX AI—— 一个 key 通 GPT / Claude / Gemini / Qwen / Grok 等，官网明列
  // Claude Code、Codex CLI、Cursor、Cline 为支持的客户端。端点布局是常见那种：
  //   Claude Code → https://api.lanox.ai（Anthropic 兼容，**不带 /v1**，CLI 自己接 /v1/messages）
  //   Codex       → https://api.lanox.ai/v1（OpenAI 兼容）
  // 与官方文档一致：OpenAI / Qwen / Gemini 共用 OpenAI 兼容端点（/v1/chat/completions、
  // /v1/responses —— Codex 走的 wire_api=responses 正好落在后者），Claude 走 Anthropic Messages
  // 原生端点（/v1/messages，实测 x-api-key 与 Bearer 都认）。
  // 注意它对不存在的路径回 **HTTP 200 + {"code":"404","codeMsg":"接口不存在"}**，
  // 只能看响应体判断，按状态码探会得出"哪儿都在"的假结论。
  // gemini-cli 不列：没有探到任何 Google 格式端点（/v1beta/* 是"接口不存在"），宁可不填也不猜。
  {
    name: "LanoX AI",
    anthropicApiBaseUrl: "https://api.lanox.ai",
    baseUrls: {
      "claude-code": "https://api.lanox.ai",
      "codex-cli": "https://api.lanox.ai/v1",
    },
  },
  // 胜算云（赞助商）—— 三个 CLI 都能配，且这次不是靠猜：它公开的 GET /api/v1/models
  // 每个模型自带 support_apis 字段，实拉可见 /v1/chat/completions、/v1/messages、
  // /v1/responses、/v1beta/models/*，即 Anthropic / OpenAI / Google 三种协议都在同一网关上。
  // 端点前缀是 **router.shengsuanyun.com/api**（主域 api.shengsuanyun.com 整站 404）：
  //   Claude Code → …/api（Anthropic 兼容，不带 /v1，CLI 自己接 /v1/messages，实测 401=存在）
  //   Gemini CLI  → …/api（CLI 自己接 /v1beta/models/{model}:generateContent，实测 401=存在）
  //   Codex       → …/api/v1（OpenAI 兼容，wire_api=responses 落到 /v1/responses）
  // 它的网关对乱写路径回的是 404 page not found，所以上面的 401 确实代表路径存在，
  // 不是 LanoX 那种"哪儿都回 200"的假阳性。
  {
    name: "胜算云",
    sponsor: true,
    signupUrl: "https://www.shengsuanyun.com/?from=CH_QKH696UI",
    anthropicApiBaseUrl: "https://router.shengsuanyun.com/api",
    baseUrls: {
      "claude-code": "https://router.shengsuanyun.com/api",
      "gemini-cli": "https://router.shengsuanyun.com/api",
      "codex-cli": "https://router.shengsuanyun.com/api/v1",
    },
  },
  // PackyCode—— 官方文档的 Claude Code 最小配置就是 ANTHROPIC_BASE_URL +
  // ANTHROPIC_AUTH_TOKEN，Codex / Gemini 各有专页，宣传里也有专属 Codex / Claude Code 高速通道。
  // 端点探测（无效 key）：/v1/messages、/v1/responses、/v1beta/models 均 401=存在，而乱写的
  // /v1/zzz、/v1beta/zzz 回 404 Invalid URL —— 状态码可信，不是 LanoX 那种"哪儿都 200"。
  //   Claude Code → https://www.packyapi.ai（不带 /v1，CLI 自己接 /v1/messages）
  //   Gemini CLI  → https://www.packyapi.ai（CLI 自己接 /v1beta/models/{model}:generateContent）
  //   Codex       → https://www.packyapi.ai/v1（wire_api=responses 落到 /v1/responses）
  // 注意是 **www** 子域：api.packyapi.ai 解析不到。
  {
    name: "PackyCode",
    anthropicApiBaseUrl: "https://www.packyapi.ai",
    baseUrls: {
      "claude-code": "https://www.packyapi.ai",
      "gemini-cli": "https://www.packyapi.ai",
      "codex-cli": "https://www.packyapi.ai/v1",
    },
  },
  { name: "APIXO AI", sponsor: true, signupUrl: "https://apixo.ai/docs", anthropicApiBaseUrl: "https://llm.apixo.ai", baseUrls: { "claude-code": "https://llm.apixo.ai", "codex-cli": "https://llm.apixo.ai/v1", "gemini-cli": "https://llm.apixo.ai" } },
  // Sidrune AI：官方文档区分 key 分组协议。Claude Code 用 Anthropic 根地址，
  // Codex 用 OpenAI Responses 的 /v1 根地址。Gemini 只在特定蓝色分组下走
  // /v1beta，不能用同一预设欺骗所有 key，因此不列。

  // 星图 AstraFlow：2026-10-20 无效 key 探测三种协议都在——Anthropic /v1/messages（Claude Code 用根地址）、
  // OpenAI Responses /v1/responses（Codex 用 /v1）、Gemini 原生 /v1beta/models/*:generateContent（Gemini CLI 用根地址）。
  {
    name: "星图 AstraFlow",
    sponsor: true,
    signupUrl: "https://www.ucloud.cn/site/active/astraflow-credit?cps_code=ASUZ5FRlJfFEoXQDPQAv8v&ytag=geo_waituo_agencyagentszh",
    anthropicApiBaseUrl: "https://api.modelverse.cn",
    baseUrls: {
      "claude-code": "https://api.modelverse.cn",
      "gemini-cli": "https://api.modelverse.cn",
      "codex-cli": "https://api.modelverse.cn/v1",
    },
  },
];

// CLI 列表必须和后端 web/server.js 的 CLI_PROVIDERS 对齐——之前漏了 codex/copilot/hermes,
// 导致面板里能看到、顶部下拉却选不了(用户实测 codex 已检测到但无法切换)
export const CLI_PROVIDER_IDS = new Set(["claude-code", "antigravity-cli", "gemini-cli", "codex-cli", "copilot-cli", "openclaw-cli", "hermes-cli", "codebuddy-cli", "cline-cli", "opencode-cli", "dsh-cli"]);

// 已停服的 CLI provider（与引擎 src/providers/detect.ts 的 DEPRECATED_CLI_PROVIDERS 对齐）：
// 卡片保留（存量用户显式可用），但要带停服标注，且永不出现在「一键切换」推荐里
// 有证据的 CLI 额度/能力备注（与引擎 modelCapabilityHint 同一口径：没证据不猜）
export const CLI_PROVIDER_NOTES: Record<string, { zh: string; en: string }> = {
  "dsh-cli": { zh: "开发者预览，官方明说会有破坏性变更；需要 Node ≥ 22.15", en: "Developer preview — breaking changes expected; needs Node ≥ 22.15" },
  "antigravity-cli": { zh: "免费档约 20 次/天，多步工作流消耗较快", en: "Free tier ~20 req/day — multi-step workflows burn it fast" },
};

export const DEPRECATED_CLI_PROVIDERS: Record<string, { zh: string; en: string }> = {
  "gemini-cli": {
    zh: "Google 已于 2026-06-18 停服（仅企业版 Code Assist 许可可用），推荐 Antigravity CLI",
    en: "Retired by Google on 2026-06-18 (enterprise Code Assist licenses only) — use Antigravity CLI",
  },
};
export const PROVIDERS = [...API_PROVIDERS.map((p) => p.id), ...CLI_PROVIDER_IDS, "ollama"];

// 仅品牌名（语言无关）。
export const PROVIDER_LABELS: Record<string, string> = {
  ...Object.fromEntries(API_PROVIDERS.map((p) => [p.id, p.shortName ?? p.name])),
  "claude-code": "Claude Code CLI",
  "antigravity-cli": "Antigravity CLI",
  "gemini-cli": "Gemini CLI",
  "codex-cli": "Codex CLI",
  "copilot-cli": "Copilot CLI",
  "openclaw-cli": "OpenClaw CLI",
  "hermes-cli": "Hermes CLI",
  "codebuddy-cli": "WorkBuddy / CodeBuddy CLI",
  "cline-cli": "Cline CLI",
  "opencode-cli": "OpenCode CLI",
  "dsh-cli": "DeepSeek Harness",
  ollama: "Ollama",
};
