# Agency Orchestrator

**English** | [中文](./README.md)

> **One sentence in, a full plan out — multiple AI roles collaborate automatically.**
>
> **It's your one-person company: you're the boss, AI is the team — auto-assembled, asking your sign-off on big calls, delivering against acceptance criteria.**

[![CI](https://github.com/jnMetaCode/agency-orchestrator/actions/workflows/ci.yml/badge.svg)](https://github.com/jnMetaCode/agency-orchestrator/actions)
[![npm version](https://img.shields.io/npm/v/agency-orchestrator)](https://www.npmjs.com/package/agency-orchestrator)
[![License: Apache-2.0](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](./LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](./CONTRIBUTING.md)

**One sentence → full plan · 276 expert AI roles · Zero-code YAML · 20+ API providers (DeepSeek recommended) · 10 key-free options**

> **Note:** `ao compose --run` auto-detects your language. Both 276 Chinese roles and 191 English roles (184 from [agency-agents](https://github.com/msitarzewski/agency-agents), MIT, plus 7 added here — the C-suite and a video prompt engineer, see `agency-agents/company/NOTICE.md`) are **bundled in the npm package — no extra download needed**. **11 English workflow templates** are ready in `workflows/en/`.

> 📖 [Full Tutorial](https://dev.to/jnmetacode/agency-orchestrator-one-sentence-five-ai-agents-a-complete-plan-in-3-minutes-1ij6) (install to real-world use in 10 minutes) &nbsp;·&nbsp; 🎓 **Free companion courses (English)**: [Learn AI Coding](https://aiolaola.com/en?utm_source=github&utm_campaign=orchestrator) (182 lessons) + [Build AI Agents](https://aiolaola.com/en/course/agents?utm_source=github&utm_campaign=orchestrator) (40 lessons, incl. multi-agent) · also in [日本語](https://aiolaola.com/ja?utm_source=github&utm_campaign=orchestrator) / [Español](https://aiolaola.com/es?utm_source=github&utm_campaign=orchestrator) / [한국어](https://aiolaola.com/ko?utm_source=github&utm_campaign=orchestrator) · 13 courses / 648 lessons in total, **all free**

> If you find this useful, please **Star** it — helps others discover the project.

<p align="center">
  <img src="./demo-studio-en.gif" alt="Web Studio: one sentence, AI builds the team" width="820"><br/>
  <em>Web Studio: type one sentence, AI builds a team from 200+ experts and runs it</em>
</p>

---

## ❤️ Sponsors &nbsp;<sub>🙏 Want your logo here? Sponsor us at **jnMetaCode@qq.com**</sub>

<a href="https://modelgo.ai/?utm_source=agency-orchestrator&amp;utm_medium=sponsorship&amp;utm_content=readme&amp;campaign_id=agency-orchestrator&amp;ad_group_id=readme">
  <img src="https://github.com/user-attachments/assets/aaab84f7-aac8-46f0-ab22-d00ccd42e601" alt="ModelGo enterprise AI model API platform" width="100%">
</a>

Thank you to [ModelGo](https://modelgo.ai/?utm_source=agency-orchestrator&utm_medium=sponsorship&utm_content=readme&campaign_id=agency-orchestrator&ad_group_id=readme) for sponsoring this project as a flagship partner! ModelGo gives teams access to Claude, GPT, Gemini and DeepSeek through one API key. It supports the OpenAI and Anthropic protocols and provides itemized charges, a usage dashboard, budgets and spending limits.

🎁 **[Sign up through our link](https://modelgo.ai/?utm_source=agency-orchestrator&utm_medium=sponsorship&utm_content=readme&campaign_id=agency-orchestrator&ad_group_id=readme) for 50% off the latest release of DeepSeek V4.1 Flash (1214). Your first top-up is eligible for a US$25 bonus.**

<table>
<tr>
<td width="25%" align="center" valign="middle">
  <a href="https://www.thordata.com/products/serp-api/mcp-server?op=flora&amp;from=agency-orchestrator">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="./assets/sponsors/thordata-white.svg">
      <img src="./assets/sponsors/thordata-black.svg" alt="Thordata — real-time web data for multi-agent orchestration" width="110">
    </picture>
  </a>
</td>
<td width="75%" valign="middle">

Thanks to [Thordata](https://www.thordata.com/products/serp-api/mcp-server?op=flora&from=agency-orchestrator) for sponsoring this project! **Thordata: real-time web data for multi-agent orchestration.** Through MCP Server, SERP API and Web Scraper API, Thordata gives multi-agent workflows callable real-time search results and structured web data.

</td>
</tr>
</table>

---

[APINEBULA](https://apinebula.ai/V6ekjG) · [Cubence](https://cubence.com/signup?code=SCW29JP9&source=agency) · [AstraFlow](https://www.ucloud.cn/site/active/astraflow-credit?cps_code=ASUZ5FRlJfFEoXQDPQAv8v&ytag=geo_waituo_agencyagentszh) · [APIXO AI](https://apixo.ai/models/seedream-5-5?utm_source=github&utm_medium=sponsorship&utm_campaign=github_readme&utm_content=jnmetacode_agency-agents-zh) · [Beichen API](https://beichenapi.com/register?aff=RM34GKKSY7EC)

---

## Web Studio (GUI)

Prefer not to use the command line? Run `ao web` locally and pick experts, run workflows, view outputs, and intervene live — all in a GUI, fully bilingual (EN/中文).

**Get running**

- **Zero-config first run** — already logged into Claude Code or another coding CLI? AO auto-detects it — no API key needed
- **AI auto-teaming** — don't know which experts to pick? Describe the task in one sentence and AI assembles the team from all 276 roles and runs it
- **"Solo Company" template series** — build a product / produce content / run investment research + an all-hands meeting; key steps carry acceptance criteria, so deliverables are verifiable work, not promised miracles

**Shape it your way**

- **Visual canvas** — drag nodes / wire edges (cycle-safe) / edit tasks & roles / save; nodes light up live while running
- **Multilingual role libraries** — `npm i agency-agents-ko` (ko / ru / pt-br / id / ar), then switch libraries from the "Role library" dropdown; workflows just put the package name in `agents_dir`
- **Creative Library** — **1,500+ image prompts** (229 curated + a 1,275-strong extra pool; search, filter, copy, or generate right there with a key) and **76 video prompts** (22 five-part genre templates with variable tables, 6 reusable building blocks, 48 community singles). The extra pool loads only when you ask for it, so the page stays fast.

**Ship what you made**

- 🆕 **Shareable report page** — one click on a finished run (CLI: `ao report`) renders a self-contained single-file HTML: expert timeline + every step's output. Send the file to anyone; it opens on double-click, no AO required
- 🆕 **Result push to group chats** — `ao run --notify <webhook>` posts the result to DingTalk / Feishu (Lark) / WeCom / Slack-style webhooks when done (bot format auto-detected by domain). Pair with cron: "your AI team delivers every morning"
- 🆕 **Community templates** — a curated remote-manifest section on the Workflows page: one-click import (engine-validated before saving); submit yours via CONTRIBUTING

**The one thing only AO does: safe provider switching + one-click rescue**

Switch your system Claude to any relay in one click — written to global config so `claude` **just works in any terminal** — with an **automatic backup first**, a **one-click revert to official login**, and it never touches your official OAuth credentials. Broke `~/.claude` with another switcher or by hand (fake token overriding login → CLI unusable machine-wide)? The "System Claude health" card fixes it in one click.

> Other tools switch everything but may break your setup; **AO does one thing — switch safely, and fix what others broke.**

<p align="center">
  <img src="./docs/screenshots/studio-roles-en.png" alt="Studio · Build a Team: switchable role libraries (English library, 191 roles, shown), C-suite on top" width="800"><br/>
  <em>Build a Team: ☆ favorites, My Roles, and a role-library dropdown — Chinese / English / Korean / Russian / pt-BR / Indonesian / Arabic</em>
</p>

<p align="center">
  <img src="./docs/screenshots/studio-workflows-en.png" alt="Studio · Workflows: run built-in templates with one click" width="800"><br/>
  <em>Workflows: run built-in templates with one click, or compare several</em>
</p>

> Launch: `ao web` (local — your API key stays on your machine, never uploaded). A [desktop client download](https://github.com/jnMetaCode/agency-orchestrator/releases/latest) (Electron · macOS / Windows / Linux) is also available.
>
> **Docker / NAS** (amd64/arm64): `docker run -d -p 8088:8088 -v ao-data:/data ghcr.io/jnmetacode/agency-orchestrator:latest`, then open `http://<host>:8088` — keys are configured in the Providers tab and persist in the mounted volume. A ready-made [docker-compose.yml](./docker-compose.yml) is in the repo root.

---

## One Sentence, Full Result

Prefer the command line? One command, one sentence, full result:

```bash
ao compose "I'm a programmer looking to start a side hustle with AI content, target $3K/month, give me a complete plan" --run
```

<p align="center">
  <img src="./demo.gif" alt="ao compose CLI demo" width="700">
</p>

5 AI roles collaborate automatically:

```
  Workflow: Programmer AI Side Hustle Plan
  Steps: 5 | Model: claude-code
  Roles: 🔭 Trend Researcher | 📱 Platform Analyst | 💰 Financial Planner | ✍️ Content Strategist | 📋 Execution Planner
──────────────────────────────────────────────────

  ✅ 🔭 Trend Researcher   31.3s  → 6 niches compared by competition/ceiling/AI leverage
  ✅ 📱 Platform Analyst    32.0s  → 6 platforms scored, recommends "YouTube + Newsletter" combo
  ✅ 💰 Financial Planner   31.8s  → $3K/mo breakdown: course $1,800 + community $600 + consulting $600
  ✅ ✍️ Content Strategist   44.6s  → 20 topics + 4 headline formulas + content SOP
  ✅ 📋 Execution Planner   42.2s  → 90-day action plan, day-by-day

==================================================
  Done: 5/5 steps | 182.1s | 6,493 tokens
==================================================
```

**No code. No config. No role selection.** One sentence → AI auto-decomposes the task → matches roles from 276 experts → executes as DAG → outputs a complete plan.

### What Can You Build

```bash
ao compose "Analyze the feasibility of building an AI budgeting app" --run        # Startup feasibility
ao compose "Compare Cursor, Windsurf, and Copilot — give me a recommendation" --run  # Tech comparison
ao compose "Write a deep-dive article on AI Agent trends" --run                    # Long-form writing
ao compose "Plan an AI education startup with $15K budget" --run                   # Business plan
ao compose "PR code review covering security and performance" --run                # Code review
ao compose "Design a pricing strategy for a SaaS product" --run                    # Pricing analysis
```

Each scenario auto-matches a different combination of AI roles.

---

## Why Agency Orchestrator

Chatting with one AI gives you one perspective. But any real decision needs product, engineering, finance, and marketing perspectives...

**Agency Orchestrator = multiple AI experts working in parallel, then synthesized. One person vs. a whole team.**

| | ChatGPT / Claude | CrewAI / LangGraph | **Agency Orchestrator** |
|---|--------|-----------|---------------------|
| Roles | 1 generalist | Write your own | **276 expert roles** |
| Usage | Chat | Write Python | **One sentence / YAML** |
| API key | — | Required | **Key supported; 10 key-free options too** |
| Dependencies | — | pip + dozens of packages | **npm + 2 deps** |
| Parallelism | — | Manual graph | **Auto DAG detection** |
| Price | Subscription | Open-source + API fees | **DeepSeek sweet spot is dirt cheap; key-free to start** |

## Get Started in 3 Steps

### Step 1: Install

```bash
npm install -g agency-orchestrator
```

### Step 2: One sentence, go

```bash
# Use your existing Claude subscription (no API key needed)
ao compose "Analyze the feasibility of building an AI budgeting app" --run --provider claude-code

# Or use DeepSeek ($2 lasts forever)
export DEEPSEEK_API_KEY="your-key"
ao compose "Analyze the feasibility of building an AI budgeting app" --run
```

### Step 3: Use built-in templates or integrate with AI coding tools

```bash
# 13 English workflow templates in workflows/en/
ao run workflows/en/solo-founder-plan.yaml -i idea="AI-powered resume builder for job seekers"
ao run workflows/en/pr-review.yaml -i pr_diff=@mypr.diff -i pr_description="Add auth middleware"
ao run workflows/en/business-plan.yaml -i idea="B2B SaaS for remote-team project tracking"
```

Also works inside Cursor / Claude Code — just say "run a workflow." Supports **19 AI tools** ([integration guides](./integrations/)).

## From Plan to Execution: AO × Coding-Agent Combo

Big-tech AI workstations sell "we operate your computer for you." Our answer is division of labor: **AO does the thinking, your coding agent does the doing** — the plan is reviewed by multiple experts, the execution is a real coding agent, and nothing in between is a black box:

```bash
# 1) Multi-expert planning (clarify → plan → project scaffold), code blocks land as real files
ao run workflows/需求转项目脚手架.yaml -i idea="a CLI bookkeeping tool" --materialize ./my-app   # this template emits file blocks; solo-founder-plan produces a plan, not code

# 2) Install the 276 expert roles into your coding tool (claude-code / cursor / copilot… 14 tools)
ao install --tool claude-code

# 3) Hand off to the coding agent — scaffold and experts are already in place
cd my-app && claude "complete the project per the plan and make the tests pass"
```

Every artifact lives in `ao-output/` and your project directory: re-runnable (`--resume`), revisable with notes (`--feedback`), shareable (`ao report`). **Wrong plan? Fix the plan. Wrong code? Fix the code. You always know which layer failed.**

## Scheduled Runs + Group Push (your AI team clocks in daily)

`--notify <url>` posts the result to a group chat when a run finishes — bot format auto-detected for DingTalk / Feishu (Lark) / WeCom, generic `{text}` for everything else (Slack-compatible). With cron it becomes a daily pipeline:

```bash
# every weekday 8am: brief the team channel automatically
0 8 * * 1-5 ao run workflows/en/content-pipeline.yaml --notify https://open.feishu.cn/open-apis/bot/v2/hook/xxx
```

Push failures print one line and never affect the run. Want the full output? `ao report last` renders a shareable single-file report page.

## More Real Demos

```
$ ao compose "Analyze startup opportunities in short-form video" --run

  Workflow: Short-Form Video Startup Opportunity Analysis
  Steps: 6 | Concurrency: 2 | Model: deepseek-chat
  Roles: 👔 CEO | 📊 Market Researcher | 🔍 User Researcher | 🧭 Product Manager | 📣 Marketing Lead | 💰 CFO
──────────────────────────────────────────────────

  ✅ 👔 CEO              12.7s   → Strategic direction & target user positioning
  ✅ 📊 Market Researcher 45.2s   → 700M DAU data, competitive landscape analysis
  ✅ 🔍 User Researcher   38.1s   → User personas, pain points, willingness to pay
  ✅ 🧭 Product Manager   41.3s   → MVP feature list, content matrix, monetization paths
  ✅ 📣 Marketing Lead    35.6s   → Cold start plan, ad strategy, user funnel
  ✅ 💰 CFO              28.4s   → $200K startup, $550K first-year revenue, break-even analysis

==================================================
  Done: 6/6 steps | 233.0s | 65,191 tokens
==================================================
```

Of the 6 roles, Market Researcher and User Researcher **run in parallel** (auto-detected from DAG dependencies).

## How It Works

```yaml
name: "Product Requirements Review"
agents_dir: "agency-agents"      # or "agency-agents-zh" for Chinese roles

llm:
  provider: "deepseek"          # No API key: claude-code / antigravity-cli / copilot-cli / codex-cli / openclaw-cli / hermes-cli / codebuddy-cli / cline-cli / opencode-cli / ollama
  model: "deepseek-chat"

concurrency: 2

inputs:
  - name: prd_content
    required: true

steps:
  - id: analyze
    role: "product/product-manager"
    task: "Analyze this PRD and extract core requirements:\n\n{{prd_content}}"
    output: requirements

  - id: tech_review
    role: "engineering/engineering-software-architect"
    task: "Evaluate technical feasibility:\n\n{{requirements}}"
    output: tech_report
    depends_on: [analyze]

  - id: design_review
    role: "design/design-ux-researcher"
    task: "Evaluate UX risks:\n\n{{requirements}}"
    output: design_report
    depends_on: [analyze]

  - id: summary
    role: "product/product-manager"
    task: "Synthesize feedback:\n\n{{tech_report}}\n\n{{design_report}}"
    acceptance: "1. Clear go/no-go verdict  2. List must-fix issues"  # optional: injected at prompt tail, used as review yardstick
    depends_on: [tech_review, design_review]
```

The engine automatically:

1. Parses YAML → builds a **DAG** (directed acyclic graph)
2. Detects parallelism — `tech_review` and `design_review` run concurrently
3. Passes outputs between steps via `{{variables}}`
4. Loads role definitions from [agency-agents](https://github.com/msitarzewski/agency-agents) (or [agency-agents-zh](https://github.com/jnMetaCode/agency-agents-zh)) as system prompts
5. Retries on failure (exponential backoff)
6. Saves all outputs to `ao-output/`

```
analyze ──→ tech_review  ──→ summary
         └→ design_review ──┘
          (parallel)
```

## 20+ API Providers — 10 Need No API Key

> How we count (source of truth: the code): **key-free** = 9 coding CLIs that reuse a logged-in subscription (Claude Code / Antigravity / Copilot / Codex / OpenClaw / Hermes / CodeBuddy / Cline / OpenCode) + local Ollama. The discontinued Gemini CLI is excluded; DeepSeek Harness needs `DEEPSEEK_API_KEY`, so it is not counted as key-free. **API** = the official providers below plus sponsor / aggregator relays (see `src/connectors/api-providers.ts`); any OpenAI-compatible endpoint also works.

**Already paying for one of these? You're ready to go:**

| You have... | Provider config | Install CLI | Cost to you |
|------------|----------------|-------------|-------------|
| Claude Max/Pro ($20/mo) | `provider: "claude-code"` | `npm i -g @anthropic-ai/claude-code` | **$0 extra** |
| ~~Google Account~~ | `provider: "gemini-cli"` | ⚠️ **Retired** (Google shut down Gemini CLI on 2026-06-18; enterprise Code Assist licenses only) — use Antigravity CLI | — |
| GitHub Copilot ($10/mo) | `provider: "copilot-cli"` | `npm i -g @github/copilot` | **$0 extra** |
| ChatGPT Plus ($20/mo) | `provider: "codex-cli"` | `npm i -g @openai/codex` | **$0 extra** |
| Antigravity account (Google — Gemini CLI's successor) | `provider: "antigravity-cli"` | [install.sh](https://antigravity.google/docs/cli/install) (binary `agy`) | **$0 extra** (free tier ~20 req/day) |
| OpenClaw account | `provider: "openclaw-cli"` | `npm i -g openclaw` | **$0 extra** |
| Hermes Agent (NousResearch open-source 🔥) | `provider: "hermes-cli"` | [Install guide](https://github.com/NousResearch/hermes-agent) | **Free** |
| Tencent WorkBuddy / CodeBuddy subscription | `provider: "codebuddy-cli"` | Bundled with the WorkBuddy desktop app (macOS); or `npm i -g @tencent-ai/codebuddy-code` | **Free** ([guide](./integrations/workbuddy/)) |
| Whatever provider/account Cline is signed into | `provider: "cline-cli"` | `npm i -g cline` + `cline auth` | **No extra key** ([guide](./integrations/cline/)) |
| Whatever provider/account OpenCode is signed into | `provider: "opencode-cli"` | `npm i -g opencode-ai` + `opencode auth login` | **No extra key** ([guide](./integrations/opencode/)) |
| DeepSeek Harness (dsh, developer preview) | `provider: "dsh-cli"` | `npm i -g @deepseek-ai/dsh` (Node ≥ 22.15) + `DEEPSEEK_API_KEY` | Needs a DeepSeek API key, billed via the API ([guide](./integrations/deepseek-harness/)) |
| A computer | `provider: "ollama"` | [ollama.ai](https://ollama.ai) | **Free** (local models, see note below) |

> ⚠️ **Model capability drives the value of multi-agent.** We verified this with a quality eval (see [EVAL_FINDINGS.md](EVAL_FINDINGS.md); web version: [English](https://ao.aiolaola.com/en/evals/)): on the **DeepSeek tier (capable yet cheap), multi-agent output clearly beats a single prompt**; but with **weak local models (e.g. llama3 8B), the role hand-offs amplify drift and can do worse than a single call**. For quality, use a capable model (DeepSeek/Claude/Gemini); for local Ollama, prefer 70B+ models.

**Or use traditional API keys (DeepSeek recommended for the price/quality sweet spot):**

| Provider | Config | Env Variable |
|----------|--------|-------------|
| DeepSeek | `provider: "deepseek"` | `DEEPSEEK_API_KEY` |
| Volcengine Ark (Doubao / Kimi / GLM) | `provider: "volcengine"` | `ARK_API_KEY` |
| Claude API | `provider: "claude"` | `ANTHROPIC_API_KEY` |
| OpenAI | `provider: "openai"` | `OPENAI_API_KEY` |

**Custom API (any OpenAI-compatible endpoint):**

```bash
ao init --provider openai --model model-name \
  --base-url https://your-api-endpoint/v1 \
  --api-key your-key
```

Or edit `.env` manually:

```env
AO_PROVIDER=openai
AO_MODEL=model-name
OPENAI_BASE_URL=https://your-api-endpoint/v1
OPENAI_API_KEY=your-key
```

> ⚠️ Use `provider: "openai"` for third-party APIs, not `provider: "ollama"`. Ollama is for local models only and does not send API keys.

## CLI Reference

```bash
ao demo                              # Zero-config multi-agent demo
ao init                              # (Optional) Copy 276 Chinese roles locally for editing
ao init --lang en                    # (Optional) Copy the 191 English roles locally for editing
ao init --workflow                    # Interactive workflow creator
ao compose "description"             # AI-powered workflow generation
ao compose "description" --run       # Generate AND execute in one command
ao team save <workflow.yaml>         # Save a role line-up as a reusable team (Loadout)
ao team list / show / rm             # Manage saved teams
ao run --team <name> "new task"      # Run a new task with a saved team (locked line-up)
ao prompt optimize "<prompt>"        # AI-optimize a prompt (--save to keep it reusable)
ao prompt test / list / garden       # Test / manage / starter templates (prompt library)
ao skills [name]                     # List / view methodology skills to attach to steps
ao run <workflow.yaml> [options]      # Execute workflow
ao validate <workflow.yaml>          # Validate without running
ao plan <workflow.yaml>              # Show execution plan (DAG)
ao explain <workflow.yaml>           # Explain execution plan in natural language
ao roles                             # List all available roles
ao serve                             # Start MCP Server (for Claude Code / Cursor)
```

| Option | Description |
|--------|-------------|
| `--input key=value` | Pass input variables |
| `--input key=@file` | Read variable value from file |
| `--output dir` | Output directory (default `ao-output/`) |
| `--resume <dir\|last>` | Resume from previous run |
| `--from <step-id>` | With `--resume`, restart from a specific step |
| `--watch` | Real-time terminal progress display |
| `--quiet` | Quiet mode |

### AI Workflow Composer

Describe your workflow in one sentence — AI selects the right roles, designs the DAG, and generates a ready-to-run YAML:

```bash
ao compose "PR code review covering security and performance"
```

The AI will:
1. Select matching roles from 276 available (e.g., Code Reviewer, Security Engineer, Performance Benchmarker)
2. Design the DAG (3-way parallel → summary)
3. Generate complete YAML with variable passing and task descriptions
4. Save to `workflows/` — ready to `ao run`

Add `--run` to generate and execute in one command. Supports `--provider` and `--model` flags (default: DeepSeek).

### Teams / Loadouts (save a winning line-up and reuse it)

Every `compose` builds an ad-hoc team. When a line-up works well, **save it as a team** and apply it to any new task — a team stores only the *roles*, decoupled from any specific task:

```bash
# Extract the line-up from a workflow that worked well, save it as a team
ao team save workflows/tech-blog.yaml --name blog-crew

# Put the whole crew on a new task (re-designs the steps for those roles and runs)
ao run --team blog-crew "Write an explainer on the RISC-V architecture"

ao team list           # List saved teams
ao team show blog-crew # Inspect the line-up
```

`ao run --team` simply **locks** the compose role catalog down to the team's roles — so nobody is dropped and no role is hallucinated. Teams live in `~/.ao/teams/*.team.yaml` (plain YAML, copy-to-share) and are **shared between the CLI and the web Studio** — pick roles in Studio, hit "Save as team", and `ao run --team` can use it immediately, and vice versa.

> Bring your own experts: set `AO_AGENTS_DIR=/your/roles/dir` and `run / compose / roles / web` all switch to your own role library.
>
> Fixed global dir: set `AO_HOME=~/.ao` (or any dir) so run outputs (`ao-output`) and generated workflows (`compose` / `--team`) land there instead of scattering across the CWD (#20). Or set `AO_OUTPUT_DIR` / `AO_WORKFLOWS_DIR` individually. Unset = unchanged (writes to current dir).

### Prompt Lab

Turn gut-feel prompts into assets you can optimize, test, compare, and save:

```bash
ao prompt optimize "write a tweet selling coffee" --save coffee-copy   # AI rewrites it into a sharper prompt
ao prompt test "You are a translator, output only the translation" --mode system --input "good morning"
ao prompt list / show coffee-copy   # saved prompts + version history
ao prompt garden                    # built-in starter templates
```

`--mode system|user` distinguishes role/system prompts from task prompts. Optimize only ever produces a **better prompt** (it never executes the prompt). The Studio "Prompts" tab adds side-by-side original-vs-optimized comparison **with AI scoring**. Stored in `~/.ao/prompts/` (`AO_PROMPTS_DIR` to override), shared between CLI and Studio.

### Skills (attach a methodology to a step)

Roles decide *who* does it; skills decide *how*. Attach a **skill** (a methodology playbook) to a workflow step and its method is injected into that step — e.g. make the review step follow a structured review method, or the implementation step do TDD:

```yaml
steps:
  - id: review
    role: "engineering/engineering-code-reviewer"
    skill: "chinese-code-review"     # single; or skills: ["test-driven-development", ...]
    task: "Review this code {{code}}"
```

```bash
ao skills                            # list all available skills
ao skills test-driven-development    # view a skill's methodology
```

Skill content comes straight from the open-source [superpowers-zh](https://github.com/jnMetaCode/superpowers-zh) (MIT, 20 skills, bundled as a dependency — zero config). Or set `AO_SKILLS_DIR=/your/skills/dir` for your own.

### Resume & Iterate

Not happy with a step? No need to start over. `--resume` reloads previous outputs, `--from` specifies where to restart:

```bash
# Round 1: Normal run
ao run workflows/en/solo-founder-plan.yaml -i idea="AI-powered resume builder for job seekers"

# Marketing plan needs work? Re-run from that step
ao run workflows/en/solo-founder-plan.yaml --resume last --from marketing_plan

# Only redo the final decision
ao run workflows/en/solo-founder-plan.yaml --resume last --from ceo_decision
```

Each round saves to a new timestamped directory in `ao-output/`. All versions are preserved.

| Scenario | Command |
|----------|---------|
| First run | `ao run workflow.yaml -i key=value` |
| Re-run from a step | `ao run workflow.yaml --resume last --from <step-id>` |
| Re-run only failed steps | `ao run workflow.yaml --resume last` |
| Resume specific version | `ao run workflow.yaml --resume ao-output/<dir>/ --from <step-id>` |

## MCP Server Mode

AI coding tools (Claude Code, Cursor, etc.) can invoke workflow operations directly via the MCP protocol:

```bash
ao serve              # Start MCP stdio server
ao serve --verbose    # With debug logging
```

Claude Code (`settings.json`):

```json
{
  "mcpServers": {
    "agency-orchestrator": {
      "command": "npx",
      "args": ["agency-orchestrator", "serve"]
    }
  }
}
```

Cursor (`.cursor/mcp.json`):

```json
{
  "mcpServers": {
    "agency-orchestrator": {
      "command": "npx",
      "args": ["agency-orchestrator", "serve"]
    }
  }
}
```

6 tools available: `run_workflow`, `validate_workflow`, `list_workflows`, `plan_workflow`, `compose_workflow`, `list_roles`.

## YAML Schema

> **Editor autocompletion and live validation**: put
> `# yaml-language-server: $schema=https://ao.aiolaola.com/schemas/workflow.schema.json`
> on the first line of a workflow file. VS Code (YAML extension) / JetBrains / Neovim then offer field completion, hover docs and
> typo detection — `depend_on` or `type: vidoe` is flagged as you type instead of at run time. Offline, point it at the copy shipped
> in the package: `node_modules/agency-orchestrator/schemas/workflow.schema.json`. Cross-field checks (dependency cycles, undefined
> variables, missing roles) remain `ao validate`'s job.

### Workflow

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `name` | string | Yes | Workflow name |
| `agents_dir` | string | Yes | Path to role definitions directory |
| `llm.provider` | string | Yes | `claude-code` / `gemini-cli` / `copilot-cli` / `codex-cli` / `openclaw-cli` / `hermes-cli` / `codebuddy-cli` / `cline-cli` / `opencode-cli` / `dsh-cli` / `ollama` / `claude` / `deepseek` / `openai` |
| `llm.model` | string | Yes | Model name |
| `llm.max_tokens` | number | No | Default 4096 |
| `llm.timeout` | number | No | Step timeout in ms (default API 120000 / CLI/ollama 600000). Automatically extends x1.5 on timeout retry up to 3600000. `0` means no timeout |
| `llm.retry` | number | No | Retry count (default 3) |
| `concurrency` | number | No | Max parallel steps (default 2) |
| `inputs` | array | No | Input variable definitions |
| `steps` | array | Yes | Workflow steps |

### Step

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | Yes | Unique step identifier |
| `role` | string | Yes | Role path (e.g. `"engineering/engineering-sre"`) |
| `task` | string | Yes | Task description, supports `{{variables}}` |
| `output` | string | No | Output variable name |
| `depends_on` | string[] | No | Dependent step IDs |
| `depends_on_mode` | string | No | `"all"` (default) or `"any_completed"` |
| `condition` | string | No | Condition expression; step skipped if not met |
| `type` | string | No | `"approval"` for human approval gate |
| `prompt` | string | No | Prompt text for approval nodes |
| `loop` | object | No | Loop config |
| `loop.back_to` | string | No | Step ID to loop back to |
| `loop.max_iterations` | number | No | Max loop rounds (1-10) |
| `loop.exit_condition` | string | No | Exit condition expression |

## Programmatic API

```typescript
import { run } from 'agency-orchestrator';

const result = await run('workflow.yaml', {
  prd_content: 'Your PRD here...',
});

console.log(result.success);     // true/false
console.log(result.totalTokens); // { input: 1234, output: 5678 }
```

## Integrations

Works with **14 AI coding tools** — install with one command:

```bash
./scripts/install.sh                       # auto-detect installed tools
./scripts/install.sh --tool copilot        # or specify one
```

| Tool | Config Location | Install Command | Docs |
|------|----------------|----------------|------|
| **Claude Code** | Skill mode | `--tool claude-code` | [Guide](./integrations/claude-code/) |
| **GitHub Copilot** | `.github/copilot-instructions.md` | `--tool copilot` | [Guide](./integrations/copilot/) |
| **Cursor** | `.cursor/rules/` | `--tool cursor` | [Guide](./integrations/cursor/) |
| **Windsurf** | `.windsurfrules` | `--tool windsurf` | [Guide](./integrations/windsurf/) |
| **Kiro** | `.kiro/steering/` | `--tool kiro` | [Guide](./integrations/kiro/) |
| **Trae** | `.trae/rules/` | `--tool trae` | [Guide](./integrations/trae/) |
| **Aider** | `CONVENTIONS.md` | `--tool aider` | [Guide](./integrations/aider/) |
| **Gemini CLI** | `GEMINI.md` | `--tool gemini-cli` | [Guide](./integrations/gemini-cli/) |
| **Codex CLI** | `.codex/instructions.md` | `--tool codex` | [Guide](./integrations/codex/) |
| **OpenCode** | `.opencode/instructions.md` | `--tool opencode` | [Guide](./integrations/opencode/) |
| **Qwen Code** | `.qwen/rules/` | `--tool qwen` | [Guide](./integrations/qwen/) |
| **DeerFlow 2.0** | `skills/custom/` | `--tool deerflow` | [Guide](./integrations/deerflow/) |
| **Antigravity** | `AGENTS.md` | `--tool antigravity` | [Guide](./integrations/antigravity/) |
| **OpenClaw** | Skill mode | `--tool openclaw` | [Guide](./integrations/openclaw/) |

Four more tools plug in the other way round — AO runs **on the tool's own subscription** (`--provider …`), and some also take the 276 roles as sub-agents (`ao install --tool …`):

| Tool | Run AO on its account | Roles as sub-agents | Docs |
|------|----------------------|---------------------|------|
| **WorkBuddy / CodeBuddy** (Tencent) | `--provider codebuddy-cli` | `ao install --tool workbuddy` / `codebuddy` | [Guide](./integrations/workbuddy/) |
| **Cline** | `--provider cline-cli` | — (`.clinerules` are global rules, not agents) | [Guide](./integrations/cline/) |
| **Hermes Agent** | `--provider hermes-cli` | — | [Guide](./integrations/hermes/) |
| **DeepSeek Harness** (dsh, developer preview) | `--provider dsh-cli` | — | [Guide](./integrations/deepseek-harness/) |
| **Cherry Studio** | its API gateway as an OpenAI-compatible endpoint | — | [Guide](./integrations/cherry-studio/) |

## English Workflow Templates (13 in `workflows/en/`; a selection below)

Ready to run with `agency-agents` English roles:

| Template | Roles | Description |
|----------|-------|-------------|
| `en/solo-founder-plan.yaml` | CEO, Market/User Researcher, Tech Lead, Brand, PM, Marketing, CFO | **Solo founder all-hands** — one sentence → 8 departments plan → CEO decision |
| `en/pr-review.yaml` | Code Reviewer, Security Engineer, Performance Benchmarker | PR review (3-way parallel → merge verdict) |
| `en/product-review.yaml` | PM, Architect, UX Researcher | PRD review (tech + design parallel → synthesis) |
| `en/business-plan.yaml` | Trend Researcher, FP&A Analyst, PM, Executive Summary | Business plan (market → parallel forecast + roadmap → plan) |
| `en/content-pipeline.yaml` | Social Strategist, Content Creator, Growth Hacker | Content pipeline (research → draft → brand review → finalize) |
| `en/competitor-analysis.yaml` | Trend Researcher, Analytics Reporter, SEO Specialist, Executive Summary | Competitor report (research → data + SEO parallel → summary) |

```bash
ao run workflows/en/solo-founder-plan.yaml -i idea="Your idea here"
```

---

## Chinese Workflow Templates (32)

> Available via `ao init` (Chinese mode). Use `agency-agents-zh` roles.

### Dev Workflows (7)

| Template | Roles | Description |
|----------|-------|-------------|
| `dev/tech-design-review.yaml` | Architect, Backend Architect, Security Engineer, Code Reviewer | **Tech design review** (design → parallel review → verdict) |
| `dev/pr-review.yaml` | Code Reviewer, Security Engineer, Performance Benchmarker | PR review (3-way parallel → summary) |
| `dev/tech-debt-audit.yaml` | Architect, Code Reviewer, Test Analyst, Sprint Prioritizer | Tech debt audit (parallel → prioritize) |
| `dev/api-doc-gen.yaml` | Tech Writer, API Tester | API doc generation (analyze → validate → finalize) |
| `dev/readme-i18n.yaml` | Content Creator, Tech Writer | README internationalization |
| `dev/security-audit.yaml` | Security Engineer, Threat Detection Engineer | Security audit (parallel → report) |
| `dev/release-checklist.yaml` | SRE, Performance Benchmarker, Security Engineer, PM | Release Go/No-Go decision |

### Marketing Workflows (3)

| Template | Roles | Description |
|----------|-------|-------------|
| `marketing/competitor-analysis.yaml` | Trend Researcher, Analyst, SEO Specialist, Executive Summary | **Competitor analysis** (research → parallel analysis → summary) |
| `marketing/xiaohongshu-content.yaml` | Xiaohongshu Expert, Creator, Visual Storyteller, Operator | **Xiaohongshu content** (topic → parallel creation → optimize) |
| `marketing/seo-content-matrix.yaml` | SEO Specialist, Strategist, Content Creator | **SEO content matrix** (keywords → strategy → batch generate → review) |

### Data / Design / Ops Workflows (7)

| Template | Roles | Description |
|----------|-------|-------------|
| `data/data-pipeline-review.yaml` | Data Engineer, DB Optimizer, Data Analyst | Data pipeline review |
| `data/dashboard-design.yaml` | Data Analyst, UX Researcher, UI Designer | Dashboard design |
| `design/requirement-to-plan.yaml` | PM, Architect, Project Manager | Requirements → tech design → task breakdown |
| `design/ux-review.yaml` | UX Researcher, Accessibility Auditor, UX Architect | UX review |
| `ops/incident-postmortem.yaml` | Incident Commander, SRE, PM | Incident postmortem |
| `ops/sre-health-check.yaml` | SRE, Performance Benchmarker, Infra Ops | SRE health check (3-way parallel) |
| `ops/weekly-report.yaml` | Meeting Assistant, Content Creator, Executive Summary | **Weekly/monthly report** (organize → highlights → finalize) |

### Strategy / Legal / HR Workflows (3)

| Template | Roles | Description |
|----------|-------|-------------|
| `strategy/business-plan.yaml` | Trend Researcher, Financial Forecaster, PM, Executive Summary | **Business plan** (market → parallel analysis → integrate) |
| `legal/contract-review.yaml` | Contract Reviewer, Legal Compliance | **Contract review** (clause analysis → compliance → opinion) |
| `hr/interview-questions.yaml` | Recruiter, Psychologist, Backend Architect | **Interview questions** (dimensions → parallel design → scorecard) |

### General Workflows (12)

| Template | Roles | Description |
|----------|-------|-------------|
| `product-review.yaml` | PM, Architect, UX Researcher | Product requirements review |
| `content-pipeline.yaml` | Strategist, Creator, Growth Hacker | Content creation pipeline |
| `story-creation.yaml` | Narratologist, Psychologist, Writer, Editor | Short fiction: structure → characters → draft → editorial review → final (only the final is delivered) |
| `novel-chapters.yaml` | Narratologist, Psychologist, Writer | Five-chapter novella: outline + foreshadowing list → character bible → chapter by chapter (each reads the previous chapter + a fact ledger) → continuity review; export = manuscript |
| `ai-opinion-article.yaml` | Trend Researcher, Narrative Designer, Psychologist, Creator | AI opinion long-form article |
| `department-collab/code-review.yaml` | Code Reviewer, Security Engineer | Code review (review loop) |
| `department-collab/hiring-pipeline.yaml` | HR, Tech Interviewer, Biz Interviewer | Hiring pipeline |
| `department-collab/content-publish.yaml` | Content Creator, Brand Guardian | Content publishing (review loop) |
| `department-collab/incident-response.yaml` | SRE, Security Engineer, Backend Architect | Incident response |
| `department-collab/marketing-campaign.yaml` | Strategist, Creator, Approver | Marketing campaign (human approval) |
| `department-collab/ceo-org-delegation.yaml` | CEO, Engineering/Marketing/Product/HR Leads | **CEO org delegation** (decide → parallel depts → summary) |
| `一人公司全员大会.yaml` | CEO, Market Researcher, User Researcher, PM, Marketing Lead, CFO | **One-person company all-hands** (CEO → 6 depts parallel → decision) |
| `ai-startup-launch.yaml` | CEO, PM, Architect, Marketing Lead, Finance Advisor | **SaaS product launch decision** (CEO → 4 depts parallel → launch plan) |

## Environment variables

Only the user-facing ones; test/internal variables (`AO_WEB_INPUT`, `AO_NODE`, …) are omitted.

| Variable | Purpose |
|---|---|
| `AO_HOME` | One workspace: outputs, generated workflows, teams and prompts all land here (unset = current dir) |
| `AO_DATA_DIR` / `AO_OUTPUT_DIR` / `AO_WORKFLOWS_DIR` | Data dir (Studio keys etc.) / outputs dir / generated-workflows dir, individually |
| `AO_AGENTS_DIR` | **Replaces** the built-in role library; `AO_USER_ROLES_DIR` holds additive custom roles (`my/<id>`), default `~/.ao/roles` |
| `AO_USER_WORKFLOWS_DIR` / `AO_TEAMS_DIR` / `AO_PROMPTS_DIR` / `AO_SKILLS_DIR` / `AO_LEDGER_FILE` | Extra Studio workflows dir / teams / prompts / skills / human-intervention ledger locations |
| `AO_PROVIDER` / `AO_MODEL` / `AO_API_KEY` | Default provider / model / key (CLI flags > these > YAML); `ao init --provider` writes them to `.env` |
| `AO_LANG` | UI language zh / en |
| `AO_NOTIFY_URL` | Push results to a webhook when a run finishes (DingTalk / Feishu / WeCom auto-detected) |
| `AO_ALLOWED_HOSTS` | Host allowlist when Studio is reached via a domain / reverse proxy (comma-separated) |
| `AO_WEB_TOKEN` | Optional access token for Studio. Set it and every `/api/*` call must carry it; open the UI once with `?token=<token>` (stored in that tab, then stripped from the URL). Unset = today's behaviour, but a non-loopback bind warns at startup |
| `AO_NO_PROXY` | Set to 1 to stop AO from honouring `HTTP(S)_PROXY` |
| `AO_NON_INTERACTIVE` | Set to 1 so approval / human_input steps fail instead of reading stdin (`ao serve` sets it) |
| `AO_CLI_INHERIT_CWD` | Set to 1 to launch claude-code / codebuddy in the cwd (default: empty temp dir, so project memory never leaks into outputs) |
| `AO_FFMPEG` / `AO_FFPROBE` | Paths to ffmpeg / ffprobe |
| `AO_NO_UPDATE_CHECK` / `AO_NO_MODEL_HINT` / `AO_NO_RESUME_HINT` | Silence the update check / small-model hint / post-run resume hint |
| `AO_VERBOSE` / `AO_DEBUG` | Print token usage / debug info |
| `AO_STREAM_STALL_MS` | Stall timeout for streaming responses in ms (default 90000) |

## Output Structure

Each run saves to `ao-output/<name>-<timestamp>/`:

```
ao-output/product-review-2026-03-22/
├── summary.md          # Final step output
├── steps/
│   ├── 1-analyze.md
│   ├── 2-tech_review.md
│   ├── 3-design_review.md
│   └── 4-summary.md
├── assets/             # Products of type: image / video / tts (png / mp4 / mp3)
├── compare.md          # Only with --compare: verdict + the baseline prompt + both full outputs
├── report.html         # Only after `ao report`: self-contained single file, shareable as-is
└── metadata.json       # Timing, token usage, step states
```

## Ecosystem

```
Your AI subscription ──→ agency-orchestrator ──→ 400+ expert roles collaborate ──→ quality output
                              │                  (276 Chinese + 191 English + 5 languages)
             ┌────────────────┼────────────────┐
             ▼                ▼                ▼
      18 AI Tools           CLI Mode        MCP Server
      (Cursor/Claude Code   (automation/    (Claude Code/
       /Copilot/...)        CI/CD)          Cursor direct)
```

| Project | Description |
|---------|-------------|
| [agency-agents](https://github.com/msitarzewski/agency-agents) | 191 English AI roles (184 from [@msitarzewski](https://github.com/msitarzewski), MIT; 7 added here — C-suite + video prompt engineer, see `agency-agents/company/NOTICE.md`) — **bundled in the npm package**, auto-selected for English tasks by `ao compose`, no separate install needed |
| [agency-agents-zh](https://github.com/jnMetaCode/agency-agents-zh) ![](https://img.shields.io/github/stars/jnMetaCode/agency-agents-zh?style=flat&label=⭐) | 276 Chinese AI role definitions (Chinese) — the Chinese role library for this engine |
| [ko](https://github.com/jnMetaCode/agency-agents-ko) · [ru](https://github.com/jnMetaCode/agency-agents-ru) · [pt-BR](https://github.com/jnMetaCode/agency-agents-pt-BR) · [id](https://github.com/jnMetaCode/agency-agents-id) · [ar](https://github.com/jnMetaCode/agency-agents-ar) | 187 roles each (184 upstream translations + 3 local-market originals) — `npm i agency-agents-<lang>`, then switch via the Studio role-library dropdown |
| [ai-coding-guide](https://github.com/jnMetaCode/ai-coding-guide) ![](https://img.shields.io/github/stars/jnMetaCode/ai-coding-guide?style=flat&label=⭐) | AI coding tools field guide (Chinese) — 66 Claude Code tips + 10 tools best practices + copy-paste configs |
| [ai-coding-trilogy](https://github.com/jnMetaCode/ai-coding-trilogy) ![](https://img.shields.io/github/stars/jnMetaCode/ai-coding-trilogy?style=flat&label=⭐) | The Complete Guide to AI Coding — Vol. I Basics / II Workflow / III Architecture, bilingual PDF, free for personal use |
| [ai-shortfilm-prompts](https://github.com/jnMetaCode/ai-shortfilm-prompts) ![](https://img.shields.io/github/stars/jnMetaCode/ai-shortfilm-prompts?style=flat&label=⭐) | Claude Code Skill that turns an idea into a model-ready cinematic video prompt — Sora / Kling / Veo / Seedance, 21 genre templates |
| [superpowers-zh](https://github.com/jnMetaCode/superpowers-zh) ![](https://img.shields.io/github/stars/jnMetaCode/superpowers-zh?style=flat&label=⭐) | AI coding superpowers (Chinese) — 20 skills for Claude Code / Cursor |
| [shellward](https://github.com/jnMetaCode/shellward) ![](https://img.shields.io/github/stars/jnMetaCode/shellward?style=flat&label=⭐) | AI agent security middleware — prompt injection detection, DLP, command safety |
| [codepet](https://github.com/jnMetaCode/codepet) ![](https://img.shields.io/github/stars/jnMetaCode/codepet?style=flat&label=⭐) | Desktop pet that levels up as you code / use Claude Code — Electron, reads metadata only, local-first |

## Roadmap

- [x] **v0.1** — YAML workflows, DAG engine, 4 LLM connectors, CLI, streaming output
- [x] **v0.2** — Condition branching, loop iteration, human approval, Resume, 5 department-collab templates
- [x] **v0.3** — 9 AI tool integrations, 20+ workflow templates, `ao explain`, `ao init --workflow`, `--watch` mode
- [x] **v0.4** — MCP Server mode (`ao serve`), 14 AI tool integrations, one-command installer, 32 workflow templates, **10 LLM providers (7 need no API key: Claude Code / Gemini / Copilot / Codex / OpenClaw / Hermes / Ollama)**
- [x] **v0.5** — `ao compose --run` one-sentence-to-result, real-time streaming, smart retry (exponential backoff), per-step model override, agent identity
- [ ] **v0.6** — Web UI, visual DAG editor, English workflow templates, workflow marketplace

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md). PRs welcome!

## License

[Apache-2.0](./LICENSE)
