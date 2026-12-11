const skills = [
  {
    "name": "create-statusline",
    "description": "Build and enable a custom MCP statusline for the Codex CLI. Use when someone wants a provider that displays information in the terminal footer.",
    "meaning": "ใช้สำหรับสร้างและเปิดใช้งาน statusline ของ Codex CLI",
    "example": "$create-statusline build a custom Codex CLI statusline",
    "category": "System Skills"
  },
  {
    "name": "imagegen",
    "description": "Generate or edit raster images when the task benefits from AI-created bitmap visuals such as photos, illustrations, textures, sprites, mockups, or transparent-background cutouts. Use when Codex should create a brand-new image, transform an existing image, or derive visual variants from references, and the output should be a bitmap asset rather than repo-native code or vector. Do not use when the task is better handled by editing existing SVG/vector/code-native assets, extending an established icon or logo system, or building the visual directly in HTML/CSS/canvas.",
    "meaning": "ใช้สำหรับสร้างหรือแก้ไขภาพ raster เช่น ภาพประกอบ เท็กซ์เจอร์ หรือสไปรต์",
    "example": "$imagegen create a transparent mascot illustration",
    "category": "System Skills"
  },
  {
    "name": "match-settings-to-the-task",
    "description": "Adjust your own Codex settings to match the task. Use when the user asks for a settings change or their goals for depth, speed, cost, or parallel work may call for one.",
    "meaning": "ใช้สำหรับปรับการตั้งค่า Codex ให้เหมาะกับงาน เช่น ความลึก ความเร็ว และค่าใช้จ่าย",
    "example": "$match-settings-to-the-task optimize Codex settings for this task",
    "category": "System Skills"
  },
  {
    "name": "openai-docs",
    "description": "API first-timers, Codex/Work Q&A. If the user already has an OpenAI API integration, skip this skill for API questions and use the developer docs. Read this skill before answering how Codex or ChatGPT Work behaves, where to find a feature, or how to configure or troubleshoot this app or coding agent. This includes conversation history, model and cache behavior, instruction precedence, permissions, and tool availability. Use for API onboarding only when the user is connecting to the OpenAI API for the first time. Skip action requests, such as scheduling an automation, and tasks fully answered by supplied text or data.",
    "meaning": "ใช้สำหรับตอบคำถาม OpenAI/Codex โดยอ้างอิงเอกสารทางการที่อัปเดตล่าสุด",
    "example": "$openai-docs find latest official guidance for this API feature",
    "category": "System Skills"
  },
  {
    "name": "review-agent",
    "description": "Perform a read-only, defect-first review of a specified code change and return every actionable finding. Use when another agent delegates review of uncommitted changes, a base-branch diff, a commit, or custom review instructions.",
    "meaning": "ใช้สำหรับรีวิวโค้ดแบบ read-only โดยเน้นหาประเด็นผิดพลาดที่ต้องแก้ไข",
    "example": "$review-agent review this diff and list actionable findings",
    "category": "System Skills"
  },
  {
    "name": "skill-creator",
    "description": "Create or update a Codex skill with appropriately scoped instructions and any needed supporting resources.",
    "meaning": "ใช้สำหรับสร้างหรืออัปเดต Codex skill พร้อมโครงสร้างและคำสั่งที่เหมาะสม",
    "example": "$skill-creator create a new skill for release note generation",
    "category": "System Skills"
  },
  {
    "name": "skill-installer",
    "description": "Install Codex skills into $CODEX_HOME/skills from a curated list or a GitHub repo path. Use when a user asks to list installable skills, install a curated skill, or install a skill from another repo (including private repos).",
    "meaning": "ใช้สำหรับแสดงรายการและติดตั้ง Codex skill จาก curated list หรือ GitHub",
    "example": "$skill-installer list curated skills and install selected ones",
    "category": "System Skills"
  },
  {
    "name": "aspnet-core",
    "description": "Build, review, refactor, or architect ASP.NET Core web applications using current official guidance for .NET web development. Use when working on Blazor Web Apps, Razor Pages, MVC, Minimal APIs, controller-based Web APIs, SignalR, gRPC, middleware, dependency injection, configuration, authentication, authorization, testing, performance, deployment, or ASP.NET Core upgrades.",
    "meaning": "ใช้สำหรับพัฒนา รีวิว รีแฟกเตอร์ และวางสถาปัตยกรรมแอป ASP.NET Core",
    "example": "$aspnet-core scaffold a minimal API with JWT auth",
    "category": "Codex Skills"
  },
  {
    "name": "chatgpt-apps",
    "description": "Build, scaffold, refactor, and troubleshoot ChatGPT Apps SDK applications that combine an MCP server and widget UI. Use when Codex needs to design tools, register UI resources, wire the MCP Apps bridge or ChatGPT compatibility APIs, apply Apps SDK metadata or CSP or domain settings, or produce a docs-aligned project scaffold. Prefer a docs-first workflow by invoking the openai-docs skill or OpenAI developer docs MCP tools before generating code.",
    "meaning": "ใช้สำหรับสร้างหรือแก้ไขแอป ChatGPT Apps SDK ที่เชื่อม MCP server และ widget UI",
    "example": "$chatgpt-apps scaffold an app with MCP server and widget UI",
    "category": "Codex Skills"
  },
  {
    "name": "cli-creator",
    "description": "Build a composable CLI for Codex from API docs, an OpenAPI spec, existing curl examples, an SDK, a web app, an admin tool, or a local script. Use when the user wants Codex to create a command-line tool that can run from any repo, expose composable read/write commands, return stable JSON, manage auth, and pair with a companion skill.",
    "meaning": "ใช้สำหรับสร้างเครื่องมือ CLI จาก API/OpenAPI/SDK หรือสคริปต์เดิมให้ใช้งานต่อได้ง่าย",
    "example": "$cli-creator create a CLI from this OpenAPI spec",
    "category": "Codex Skills"
  },
  {
    "name": "cloudflare-deploy",
    "description": "Deploy applications and infrastructure to Cloudflare using Workers, Pages, and related platform services. Use when the user asks to deploy, host, publish, or set up a project on Cloudflare.",
    "meaning": "ใช้สำหรับนำแอปขึ้นใช้งานบน Cloudflare เช่น Workers และ Pages",
    "example": "$cloudflare-deploy deploy this project to Cloudflare Pages",
    "category": "Codex Skills"
  },
  {
    "name": "define-goal",
    "description": "Help the user define a concrete, measurable goal before starting work, especially when they ask to use the goal tool, create a goal, set an objective, clarify success criteria, or turn a fuzzy intention into a quantitative outcome. Use this skill for goal creation and goal refinement only; it does not manage durable snapshots, decision logs, or long-running execution artifacts.",
    "meaning": "ใช้สำหรับกำหนดเป้าหมายงานให้ชัด วัดผลได้ และมีเกณฑ์ความสำเร็จที่ตรวจสอบได้",
    "example": "$define-goal create measurable success criteria for this task",
    "category": "Codex Skills"
  },
  {
    "name": "figma",
    "description": "Use the Figma MCP server to fetch design context, screenshots, variables, and assets from Figma, and to translate Figma nodes into production code. Trigger when a task involves Figma URLs, node IDs, design-to-code implementation, or Figma MCP setup and troubleshooting.",
    "meaning": "ใช้สำหรับดึงข้อมูลดีไซน์จาก Figma และแปลงเป็นโค้ดด้วย Figma MCP",
    "example": "$figma fetch components and tokens from this Figma URL",
    "category": "Codex Skills"
  },
  {
    "name": "figma-code-connect-components",
    "description": "Connects Figma design components to code components using Code Connect mapping tools. Use when user says \"code connect\", \"connect this component to code\", \"map this component\", \"link component to code\", \"create code connect mapping\", or wants to establish mappings between Figma designs and code implementations. For canvas writes via `use_figma`, use `figma-use`.",
    "meaning": "ใช้สำหรับแมปคอมโพเนนต์ใน Figma เข้ากับคอมโพเนนต์ในโค้ด (Code Connect)",
    "example": "$figma-code-connect-components map Figma Button to React Button",
    "category": "Codex Skills"
  },
  {
    "name": "figma-create-design-system-rules",
    "description": "Generates custom design system rules for the user's codebase. Use when user says \"create design system rules\", \"generate rules for my project\", \"set up design rules\", \"customize design system guidelines\", or wants to establish project-specific conventions for Figma-to-code workflows. Requires Figma MCP server connection.",
    "meaning": "ใช้สำหรับสร้างกติกา Design System ให้สอดคล้องกับโค้ดเบสของโปรเจกต์",
    "example": "$figma-create-design-system-rules generate rules for this codebase",
    "category": "Codex Skills"
  },
  {
    "name": "figma-create-new-file",
    "description": "Create a new blank Figma file. Use when the user wants to create a new Figma design or FigJam file, or when you need a new file before calling use_figma. Handles plan resolution via whoami if needed. Usage — /figma-create-new-file [editorType] [fileName] (e.g. /figma-create-new-file figjam My Whiteboard)",
    "meaning": "ใช้สำหรับสร้างไฟล์ Figma/FigJam ใหม่ก่อนเริ่มงานออกแบบ",
    "example": "$figma-create-new-file figma New Product Landing",
    "category": "Codex Skills"
  },
  {
    "name": "figma-generate-design",
    "description": "Use this skill alongside figma-use when the task involves translating an application page, view, or multi-section layout into Figma. Triggers: 'write to Figma', 'create in Figma from code', 'push page to Figma', 'take this app/page and build it in Figma', 'create a screen', 'build a landing page in Figma', 'update the Figma screen to match code'. This is the preferred workflow skill whenever the user wants to build or update a full page, screen, or view in Figma from code or a description. Discovers design system components, variables, and styles via search_design_system, imports them, and assembles screens incrementally section-by-section using design system tokens instead of hardcoded values.",
    "meaning": "ใช้สำหรับสร้างหน้าจอหรือเลย์เอาต์ใน Figma จากโค้ดหรือคำอธิบายความต้องการ",
    "example": "$figma-generate-design build a landing page from this brief",
    "category": "Codex Skills"
  },
  {
    "name": "figma-generate-library",
    "description": "Build or update a professional-grade design system in Figma from a codebase. Use when the user wants to create variables/tokens, build component libraries, set up theming (light/dark modes), document foundations, or reconcile gaps between code and Figma. This skill teaches WHAT to build and in WHAT ORDER — it complements the `figma-use` skill which teaches HOW to call the Plugin API. Both skills should be loaded together.",
    "meaning": "ใช้สำหรับสร้างหรืออัปเดตไลบรารี Design System ใน Figma",
    "example": "$figma-generate-library build tokenized components in Figma",
    "category": "Codex Skills"
  },
  {
    "name": "figma-implement-design",
    "description": "Translates Figma designs into production-ready application code with 1:1 visual fidelity. Use when implementing UI code from Figma files, when user mentions \"implement design\", \"generate code\", \"implement component\", provides Figma URLs, or asks to build components matching Figma specs. For Figma canvas writes via `use_figma`, use `figma-use`.",
    "meaning": "ใช้สำหรับแปลงดีไซน์จาก Figma ให้เป็นโค้ด UI ที่ตรงแบบ",
    "example": "$figma-implement-design implement this Figma screen in code",
    "category": "Codex Skills"
  },
  {
    "name": "figma-use",
    "description": "**MANDATORY prerequisite** — you MUST invoke this skill BEFORE every `use_figma` tool call. NEVER call `use_figma` directly without loading this skill first. Skipping it causes common, hard-to-debug failures. Trigger whenever the user wants to perform a write action or a unique read action that requires JavaScript execution in the Figma file context — e.g. create/edit/delete nodes, set up variables or tokens, build components and variants, modify auto-layout or fills, bind variables to properties, or inspect file structure programmatically.",
    "meaning": "ใช้สำหรับเตรียมขั้นตอนที่ถูกต้องก่อนเรียกคำสั่งเขียน/แก้ไขบน Figma canvas",
    "example": "$figma-use prepare write actions before editing the Figma canvas",
    "category": "Codex Skills"
  },
  {
    "name": "gh-address-comments",
    "description": "Help address review/issue comments on the open GitHub PR for the current branch using gh CLI; verify gh auth first and prompt the user to authenticate if not logged in.",
    "meaning": "ใช้สำหรับตอบและจัดการคอมเมนต์รีวิวบน GitHub PR ปัจจุบัน",
    "example": "$gh-address-comments resolve review comments on current PR",
    "category": "Codex Skills"
  },
  {
    "name": "gh-fix-ci",
    "description": "Use when a user asks to debug or fix failing GitHub PR checks that run in GitHub Actions; use `gh` to inspect checks and logs, summarize failure context, draft a fix plan, and implement only after explicit approval. Treat external providers (for example Buildkite) as out of scope and report only the details URL.",
    "meaning": "ใช้สำหรับวิเคราะห์และช่วยแก้ปัญหา CI/CD ที่ล้มเหลวบน GitHub Actions",
    "example": "$gh-fix-ci inspect failing GitHub Actions checks and suggest fixes",
    "category": "Codex Skills"
  },
  {
    "name": "hatch-pet",
    "description": "Create, repair, validate, visually QA, and package Codex-compatible animated pets and pet spritesheets from character art, generated images, company or prospect brand cues, or visual references. Use when a user wants a lightweight-worker Codex pet workflow, a non-pixel custom pet style, a prospect or company mascot pet, or a full 8x9 animated pet atlas with transparent unused cells, QA contact sheets, and pet.json packaging. This skill composes the installed $imagegen system skill for visual generation and uses bundled scripts for deterministic spritesheet assembly.",
    "meaning": "ใช้สำหรับสร้างและแพ็กสไปรต์/แอนิเมชันสัตว์เลี้ยง Codex จากภาพอ้างอิง",
    "example": "$hatch-pet generate an 8x9 animated pet spritesheet",
    "category": "Codex Skills"
  },
  {
    "name": "jupyter-notebook",
    "description": "Use when the user asks to create, scaffold, or edit Jupyter notebooks (`.ipynb`) for experiments, explorations, or tutorials; prefer the bundled templates and run the helper script `new_notebook.py` to generate a clean starting notebook.",
    "meaning": "ใช้สำหรับสร้างหรือปรับแก้ไฟล์ Jupyter Notebook (.ipynb) อย่างเป็นระบบ",
    "example": "$jupyter-notebook create a starter analysis notebook",
    "category": "Codex Skills"
  },
  {
    "name": "linear",
    "description": "Manage issues, projects & team workflows in Linear. Use when the user wants to read, create or updates tickets in Linear.",
    "meaning": "ใช้สำหรับอ่าน สร้าง และอัปเดตงานหรือทิกเก็ตใน Linear",
    "example": "$linear create a new bug ticket and assign owner",
    "category": "Codex Skills"
  },
  {
    "name": "migrate-to-codex",
    "description": "Migrate supported instruction files, skills, agents, and MCP config into Codex project and global files.",
    "meaning": "ใช้สำหรับย้าย instruction, skill, agent และ MCP config เดิมเข้ามาใช้กับ Codex",
    "example": "$migrate-to-codex migrate agent instructions into Codex files",
    "category": "Codex Skills"
  },
  {
    "name": "netlify-deploy",
    "description": "Deploy web projects to Netlify using the Netlify CLI (`npx netlify`). Use when the user asks to deploy, host, publish, or link a site/repo on Netlify, including preview and production deploys.",
    "meaning": "ใช้สำหรับ deploy โปรเจกต์เว็บขึ้น Netlify ผ่าน CLI",
    "example": "$netlify-deploy publish this web app to Netlify production",
    "category": "Codex Skills"
  },
  {
    "name": "notion-knowledge-capture",
    "description": "Capture conversations and decisions into structured Notion pages; use when turning chats/notes into wiki entries, how-tos, decisions, or FAQs with proper linking.",
    "meaning": "ใช้สำหรับสรุปบทสนทนา/การตัดสินใจลง Notion แบบมีโครงสร้าง",
    "example": "$notion-knowledge-capture turn this discussion into a wiki page",
    "category": "Codex Skills"
  },
  {
    "name": "notion-meeting-intelligence",
    "description": "Prepare meeting materials with Notion context and Codex research; use when gathering context, drafting agendas/pre-reads, and tailoring materials to attendees.",
    "meaning": "ใช้สำหรับเตรียม agenda และเนื้อหาประชุมโดยดึงบริบทจาก Notion",
    "example": "$notion-meeting-intelligence draft agenda from team context",
    "category": "Codex Skills"
  },
  {
    "name": "notion-research-documentation",
    "description": "Research across Notion and synthesize into structured documentation; use when gathering info from multiple Notion sources to produce briefs, comparisons, or reports with citations.",
    "meaning": "ใช้สำหรับค้นข้อมูลจาก Notion หลายแหล่งและสรุปเป็นเอกสาร",
    "example": "$notion-research-documentation compile a brief with citations",
    "category": "Codex Skills"
  },
  {
    "name": "notion-spec-to-implementation",
    "description": "Turn Notion specs into implementation plans, tasks, and progress tracking; use when implementing PRDs/feature specs and creating Notion plans + tasks from them.",
    "meaning": "ใช้สำหรับแปลงสเปกใน Notion ให้เป็นแผนงาน งานย่อย และการติดตามความคืบหน้า",
    "example": "$notion-spec-to-implementation convert this PRD into implementation tasks",
    "category": "Codex Skills"
  },
  {
    "name": "openai-docs",
    "description": "Use when the user asks how to build with OpenAI products or APIs, asks about Codex itself or choosing Codex surfaces, needs up-to-date official documentation with citations, help choosing the latest model for a use case, or model upgrade and prompt-upgrade guidance; use OpenAI docs MCP tools for non-Codex docs questions, use the Codex manual helper first for broad Codex self-knowledge, and restrict fallback browsing to official OpenAI domains.",
    "meaning": "ใช้สำหรับตอบคำถาม OpenAI/Codex โดยอ้างอิงเอกสารทางการที่อัปเดตล่าสุด",
    "example": "$openai-docs find latest official guidance for this API feature",
    "category": "Codex Skills"
  },
  {
    "name": "pdf",
    "description": "Use when tasks involve reading, creating, or reviewing PDF files where rendering and layout matter; prefer visual checks by rendering pages (Poppler) and use Python tools such as `reportlab`, `pdfplumber`, and `pypdf` for generation and extraction.",
    "meaning": "ใช้สำหรับอ่าน สร้าง และตรวจสอบไฟล์ PDF โดยคำนึงถึงโครงร่างและเลย์เอาต์",
    "example": "$pdf extract and summarize key sections from this PDF",
    "category": "Codex Skills"
  },
  {
    "name": "playwright",
    "description": "Use when the task requires automating a real browser from the terminal (navigation, form filling, snapshots, screenshots, data extraction, UI-flow debugging) via `playwright-cli` or the bundled wrapper script.",
    "meaning": "ใช้สำหรับอัตโนมัติเบราว์เซอร์จริงเพื่อทดสอบหน้าเว็บ กรอกฟอร์ม และเก็บหลักฐาน",
    "example": "$playwright open site, snapshot, fill form, and screenshot",
    "category": "Codex Skills"
  },
  {
    "name": "playwright-interactive",
    "description": "Persistent browser and Electron interaction through `js_repl` for fast iterative UI debugging.",
    "meaning": "ใช้สำหรับควบคุม browser/Electron แบบ interactive ต่อเนื่องเพื่อดีบัก UI",
    "example": "$playwright-interactive debug this UI flow step by step",
    "category": "Codex Skills"
  },
  {
    "name": "render-deploy",
    "description": "Deploy applications to Render by analyzing codebases, generating render.yaml Blueprints, and providing Dashboard deeplinks. Use when the user wants to deploy, host, publish, or set up their application on Render's cloud platform.",
    "meaning": "ใช้สำหรับเตรียมและ deploy แอปขึ้น Render พร้อมโครงสร้าง Blueprint",
    "example": "$render-deploy generate render.yaml and deploy this service",
    "category": "Codex Skills"
  },
  {
    "name": "screenshot",
    "description": "Use when the user explicitly asks for a desktop or system screenshot (full screen, specific app or window, or a pixel region), or when tool-specific capture capabilities are unavailable and an OS-level capture is needed.",
    "meaning": "ใช้สำหรับจับภาพหน้าจอระดับระบบตามพื้นที่หรือหน้าต่างที่ต้องการ",
    "example": "$screenshot capture the settings window at 1280x720",
    "category": "Codex Skills"
  },
  {
    "name": "security-best-practices",
    "description": "Perform language and framework specific security best-practice reviews and suggest improvements. Trigger only when the user explicitly requests security best practices guidance, a security review/report, or secure-by-default coding help. Trigger only for supported languages (python, javascript/typescript, go). Do not trigger for general code review, debugging, or non-security tasks.",
    "meaning": "ใช้สำหรับรีวิวด้านความปลอดภัยและแนะนำแนวปฏิบัติที่ปลอดภัยตามภาษา/เฟรมเวิร์ก",
    "example": "$security-best-practices review this repo for secure defaults",
    "category": "Codex Skills"
  },
  {
    "name": "security-ownership-map",
    "description": "Analyze git repositories to build a security ownership topology (people-to-file), compute bus factor and sensitive-code ownership, and export CSV/JSON for graph databases and visualization. Trigger only when the user explicitly wants a security-oriented ownership or bus-factor analysis grounded in git history (for example: orphaned sensitive code, security maintainers, CODEOWNERS reality checks for risk, sensitive hotspots, or ownership clusters). Do not trigger for general maintainer lists or non-security ownership questions.",
    "meaning": "ใช้สำหรับวิเคราะห์ ownership โค้ดเชิงความปลอดภัยจากประวัติ Git",
    "example": "$security-ownership-map export ownership risk map from git history",
    "category": "Codex Skills"
  },
  {
    "name": "security-threat-model",
    "description": "Repository-grounded threat modeling that enumerates trust boundaries, assets, attacker capabilities, abuse paths, and mitigations, and writes a concise Markdown threat model. Trigger only when the user explicitly asks to threat model a codebase or path, enumerate threats/abuse paths, or perform AppSec threat modeling. Do not trigger for general architecture summaries, code review, or non-security design work.",
    "meaning": "ใช้สำหรับทำ Threat Modeling ระบุความเสี่ยง เส้นทางโจมตี และแนวทางลดความเสี่ยง",
    "example": "$security-threat-model create a threat model for this module",
    "category": "Codex Skills"
  },
  {
    "name": "sentry",
    "description": "Use when the user asks to inspect Sentry issues or events, summarize recent production errors, or pull basic Sentry health data via the Sentry CLI; perform read-only queries using the `sentry` command.",
    "meaning": "ใช้สำหรับตรวจสอบปัญหาและอีเวนต์จาก Sentry แบบ read-only",
    "example": "$sentry list latest production errors for this project",
    "category": "Codex Skills"
  },
  {
    "name": "speech",
    "description": "Use when the user asks for text-to-speech narration or voiceover, accessibility reads, audio prompts, or batch speech generation via the OpenAI Audio API; run the bundled CLI (`scripts/text_to_speech.py`) with built-in voices and require `OPENAI_API_KEY` for live calls. Custom voice creation is out of scope.",
    "meaning": "ใช้สำหรับแปลงข้อความเป็นเสียงพูด (Text-to-Speech) สำหรับงานบรรยายหรือไฟล์เสียง",
    "example": "$speech convert this script to Thai narration audio",
    "category": "Codex Skills"
  },
  {
    "name": "transcribe",
    "description": "Transcribe audio files to text with optional diarization and known-speaker hints. Use when a user asks to transcribe speech from audio/video, extract text from recordings, or label speakers in interviews or meetings.",
    "meaning": "ใช้สำหรับถอดเสียงจากไฟล์เสียง/วิดีโอเป็นข้อความ พร้อมแยกผู้พูดเมื่อจำเป็น",
    "example": "$transcribe transcribe this meeting audio with speaker labels",
    "category": "Codex Skills"
  },
  {
    "name": "vercel-deploy",
    "description": "Deploy applications and websites to Vercel. Use when the user requests deployment actions like \"deploy my app\", \"deploy and give me the link\", \"push this live\", or \"create a preview deployment\".",
    "meaning": "ใช้สำหรับ deploy แอปหรือเว็บไซต์ขึ้น Vercel",
    "example": "$vercel-deploy create a preview deployment for this branch",
    "category": "Codex Skills"
  },
  {
    "name": "winui-app",
    "description": "Bootstrap, develop, and design modern WinUI 3 desktop applications with C# and the Windows App SDK using official Microsoft guidance, WinUI Gallery patterns, Windows App SDK samples, and CommunityToolkit components. Use when creating a brand new app, preparing a machine for WinUI, reviewing, refactoring, planning, troubleshooting, environment-checking, or setting up WinUI 3 XAML, controls, navigation, windowing, theming, accessibility, responsiveness, performance, deployment, or related Windows app design and development work.",
    "meaning": "ใช้สำหรับเริ่มต้นและพัฒนาแอป WinUI 3 บน Windows App SDK",
    "example": "$winui-app scaffold a WinUI 3 desktop app with navigation",
    "category": "Codex Skills"
  },
  {
    "name": "yeet",
    "description": "Use only when the user explicitly asks to stage, commit, push, and open a GitHub pull request in one flow using the GitHub CLI (`gh`).",
    "meaning": "ใช้สำหรับทำ flow Git แบบรวดเร็ว: stage, commit, push และเปิด PR ด้วย gh CLI",
    "example": "$yeet stage commit push and open a PR with gh",
    "category": "Codex Skills"
  },
  {
    "name": "tc-codereview",
    "description": "Review Oracle EBS R12.2, PL/SQL, Forms, Reports, APEX, OAF, Workflow, BI Publisher, SQL, and deployment scripts against the Tcenter Code Review Checklist and ESSILOR Oracle EBS Developer's Guide. Use for code reviews, SOP/checklist compliance, and Tcenter standard reviews.",
    "meaning": "ใช้สำหรับรีวิวโค้ด Oracle EBS/PLSQL ตาม Checklist และมาตรฐาน Tcenter",
    "example": "$tc-codereview review this Oracle package with Tcenter checklist",
    "category": "User-Created Skills"
  },
  {
    "name": "tc-plsql-data-flow",
    "description": "Generate concise Mermaid TD data-flow diagrams from Oracle PL/SQL package specifications and bodies. Use when the user provides a .pls, .pkh, .pks, .pkb, SQL, or source document and asks for a data-flow, process-flow, or execution-flow diagram.",
    "meaning": "ใช้สำหรับสร้างแผนภาพ Data Flow (Mermaid) จากเอกสารหรือซอร์ส PL/SQL",
    "example": "$tc-plsql-data-flow generate Mermaid flow from this package",
    "category": "User-Created Skills"
  },
  {
    "name": "tc-plsql-data-flow",
    "description": "Generate Mermaid data flow diagrams from program specification documents (.doc/.docx).",
    "meaning": "ใช้สำหรับสร้างแผนภาพ Data Flow (Mermaid) จากเอกสารหรือซอร์ส PL/SQL",
    "example": "$tc-plsql-data-flow generate Mermaid flow from this package",
    "category": "User-Created Skills"
  },
  {
    "name": "tc-plsql-er-diagram",
    "description": "Create a Mermaid ER diagram from Oracle PL/SQL package specifications and bodies, using supplied table DDL or database metadata when available.",
    "meaning": "ใช้สำหรับสร้างแผนภาพ ER (Mermaid) จากแพ็กเกจ PL/SQL และข้อมูลตาราง",
    "example": "$tc-plsql-er-diagram generate ER diagram from this PL/SQL package",
    "category": "User-Created Skills"
  },
  {
    "name": "tc-plsql-formatting",
    "description": "Format Oracle PL/SQL package files to match Tcenter examples, enforce Initcap code style, normalize spacing/tabs, and apply variable naming prefixes for global/local declarations.",
    "meaning": "ใช้สำหรับจัดรูปแบบโค้ด Oracle PL/SQL ให้ตรงมาตรฐาน Tcenter",
    "example": "$tc-plsql-formatting format this package body to Tcenter style",
    "category": "User-Created Skills"
  },
  {
    "name": "tc-plsql-object-list",
    "description": "No description provided",
    "meaning": "ใช้สำหรับสรุปรายการวัตถุในงาน PL/SQL เช่น package, procedure, function และ table",
    "example": "$tc-plsql-object-list list all objects used in this package",
    "category": "User-Created Skills"
  },
  {
    "name": "tc-plsql-program-logic",
    "description": "No description provided",
    "meaning": "ใช้สำหรับสรุปลอจิกการทำงานของโปรแกรม PL/SQL ให้อ่านง่ายและตรวจสอบได้",
    "example": "$tc-plsql-program-logic summarize program logic for this package",
    "category": "User-Created Skills"
  },
  {
    "name": "youtube-download-mp4",
    "description": "Download a YouTube video into a target folder, merge to MP4, apply a requested final filename, and remove split files when possible.",
    "meaning": "ใช้สำหรับดาวน์โหลดวิดีโอ YouTube เป็นไฟล์ MP4 พร้อมตั้งชื่อไฟล์ปลายทาง",
    "example": "$youtube-download-mp4 download this video as MP4 to Downloads",
    "category": "User-Created Skills"
  }
];

const sidebar = document.getElementById('sidebar');
const detail = document.getElementById('detail');
const searchInput = document.getElementById('skillSearch');
const skillCount = document.getElementById('skillCount');
const skillFileInput = document.getElementById('skillFileInput');
const loadSkillBtn = document.getElementById('loadSkillBtn');
const downloadSkillBtn = document.getElementById('downloadSkillBtn');
const fileStatus = document.getElementById('fileStatus');

const GROUP_ORDER = ['System Skills', 'Codex Skills', 'User-Created Skills'];
const SYSTEM_SKILL_NAMES = new Set([
  'create-statusline',
  'imagegen',
  'match-settings-to-the-task',
  'openai-docs',
  'review-agent',
  'skill-creator',
  'skill-installer'
]);

let currentSkills = [];

function normalizeSkill(item) {
  return {
    name: String(item.name || '').trim(),
    description: String(item.description || '').trim(),
    meaning: String(item.meaning || '').trim(),
    example: String(item.example || '').trim(),
    category: String(item.category || 'Codex Skills').trim()
  };
}

function sortSkills(list) {
  return [...list].sort((a, b) =>
    a.name.localeCompare(b.name, undefined, { sensitivity: 'base' })
  );
}

function setStatus(message, tone = '') {
  if (!fileStatus) return;
  fileStatus.textContent = message;
  fileStatus.className = `file-status${tone ? ` ${tone}` : ''}`;
}

function setCount(list) {
  skillCount.textContent = `${list.length} skills`;
}

function toSafeFileName(name) {
  const safe = String(name || '')
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return safe || 'skill';
}

function createSkillMarkdown(skill) {
  const description = String(skill.description || '').trim();
  const meaning = String(skill.meaning || '').trim();
  const example = String(skill.example || '').trim();

  const descLines = description
    ? description.split(/\r?\n/).map((line) => `  ${line}`)
    : ['  No description provided'];

  const parts = [
    '---',
    `name: "${String(skill.name || '').replace(/"/g, '\\"')}"`,
    'description: |-',
    ...descLines,
    '---',
    '',
    `# ${skill.name || 'skill'}`,
    '',
    '## Meaning',
    meaning || '-',
    '',
    '## Example',
    example ? `\`${example}\`` : '-',
    ''
  ];

  return parts.join('\n');
}

function downloadSkillMarkdown(skill) {
  const md = createSkillMarkdown(skill);
  const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${toSafeFileName(skill.name)}-SKILL.md`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function renderDetail(skill) {
  detail.innerHTML = '';

  const title = document.createElement('h2');
  title.className = 'skill-name';
  title.textContent = skill.name;

  const metaRow = document.createElement('div');
  metaRow.className = 'meta-row';

  const categoryBadge = document.createElement('span');
  categoryBadge.className = 'badge';
  categoryBadge.textContent = skill.category;
  metaRow.appendChild(categoryBadge);

  const blocks = [
    ['Skill Name', skill.name || '-'],
    ['Description', skill.description || '-'],
    ['Meaning', skill.meaning || '-'],
    ['Example', skill.example || '-'],
  ];

  detail.appendChild(title);
  detail.appendChild(metaRow);

  blocks.forEach(([label, value]) => {
    const box = document.createElement('article');
    box.className = 'block';

    const h = document.createElement('h3');
    h.textContent = label;

    const p = document.createElement(label === 'Example' ? 'code' : 'p');
    if (label === 'Example') p.className = 'invoke';
    p.textContent = value;

    box.appendChild(h);
    box.appendChild(p);
    detail.appendChild(box);
  });

  const actions = document.createElement('div');
  actions.className = 'detail-actions';

  const downloadBtn = document.createElement('button');
  downloadBtn.type = 'button';
  downloadBtn.className = 'tool-btn';
  downloadBtn.textContent = 'Download SKILL.md';
  downloadBtn.addEventListener('click', () => downloadSkillMarkdown(skill));

  actions.appendChild(downloadBtn);
  detail.appendChild(actions);
}

function renderMenu(list) {
  sidebar.innerHTML = '';
  setCount(list);

  if (!list.length) {
    const empty = document.createElement('p');
    empty.className = 'hint';
    empty.textContent = 'No skills match your search.';
    sidebar.appendChild(empty);
    return;
  }

  let selectedButton = null;
  GROUP_ORDER.forEach((groupName) => {
    const groupItems = list.filter((item) => item.category === groupName);
    if (!groupItems.length) return;

    const section = document.createElement('section');
    section.className = 'group';

    const title = document.createElement('h3');
    title.className = 'group-title';
    title.textContent = groupName;
    section.appendChild(title);

    groupItems.forEach((skill) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'skill-btn';
      button.textContent = skill.name;

      button.addEventListener('click', () => {
        if (selectedButton) selectedButton.classList.remove('active');
        selectedButton = button;
        selectedButton.classList.add('active');
        renderDetail(skill);
      });

      section.appendChild(button);

      if (!selectedButton) {
        selectedButton = button;
        button.classList.add('active');
        renderDetail(skill);
      }
    });

    sidebar.appendChild(section);
  });
}

function categoryForSkill(name, description, group) {
  const n = String(name || '').trim().toLowerCase();
  const d = String(description || '').trim().toLowerCase();
  const g = String(group || '').trim().toLowerCase();

  if (g === 'system') return 'System Skills';
  if (g === 'tc') return 'User-Created Skills';

  if (SYSTEM_SKILL_NAMES.has(n)) {
    if (n === 'openai-docs') return d.startsWith('api first-timers') ? 'System Skills' : 'Codex Skills';
    return 'System Skills';
  }

  if (n.startsWith('tc-') || n === 'youtube-download-mp4') return 'User-Created Skills';
  return 'Codex Skills';
}

function groupFromCategory(category) {
  if (category === 'System Skills') return 'system';
  if (category === 'User-Created Skills') return 'tc';
  return 'codex';
}

function normalizeHeaderRow(row) {
  const normalized = {};
  Object.entries(row || {}).forEach(([k, v]) => {
    normalized[String(k).trim().toLowerCase()] = v;
  });
  return normalized;
}

function parseSkillsFromWorkbook(workbook) {
  const firstSheetName = workbook.SheetNames && workbook.SheetNames[0];
  if (!firstSheetName) return [];

  const worksheet = workbook.Sheets[firstSheetName];
  const rawRows = XLSX.utils.sheet_to_json(worksheet, { defval: '' });
  const parsed = [];

  rawRows.forEach((raw) => {
    const row = normalizeHeaderRow(raw);
    const name = String(row['skill name'] || row['name'] || '').trim();
    if (!name) return;

    const description = String(row['description'] || '').trim();
    const meaning = String(row['meaning'] || '').trim();
    let example = String(row['example'] || '').trim();
    const group = String(row['group'] || '').trim();

    if (example.toLowerCase().startsWith('example:')) {
      example = example.split(':', 2)[1].trim();
    }

    parsed.push({
      name,
      description,
      meaning,
      example,
      category: categoryForSkill(name, description, group)
    });
  });

  return sortSkills(parsed.map(normalizeSkill));
}

function applySearchFilter() {
  const q = (searchInput?.value || '').trim().toLowerCase();
  const filtered = currentSkills.filter((item) =>
    item.name.toLowerCase().includes(q) ||
    item.description.toLowerCase().includes(q) ||
    item.meaning.toLowerCase().includes(q) ||
    item.example.toLowerCase().includes(q)
  );
  renderMenu(filtered);
}

async function loadSkillsFromSelectedFile() {
  if (!window.XLSX) {
    setStatus('XLSX library is not ready.', 'error');
    return;
  }

  const file = skillFileInput?.files?.[0];
  if (!file) {
    setStatus('Please choose an .xlsx file first.', 'error');
    return;
  }

  try {
    const bytes = await file.arrayBuffer();
    const workbook = XLSX.read(bytes, { type: 'array' });
    const loadedSkills = parseSkillsFromWorkbook(workbook);
    if (!loadedSkills.length) {
      setStatus('No skill records found in this file.', 'error');
      return;
    }

    currentSkills = loadedSkills;
    applySearchFilter();
    setStatus(`Loaded ${loadedSkills.length} skills from ${file.name}`, 'ok');
  } catch (error) {
    setStatus(`Failed to load file: ${error.message || error}`, 'error');
  }
}

function downloadCurrentSkills() {
  if (!window.XLSX) {
    setStatus('XLSX library is not ready.', 'error');
    return;
  }
  if (!currentSkills.length) {
    setStatus('No skill data available to download.', 'error');
    return;
  }

  const rows = currentSkills.map((item) => ({
    Group: groupFromCategory(item.category),
    'Skill Name': item.name || '',
    Description: item.description || '',
    Meaning: item.meaning || '',
    Example: item.example || ''
  }));

  const worksheet = XLSX.utils.json_to_sheet(rows, {
    header: ['Group', 'Skill Name', 'Description', 'Meaning', 'Example']
  });
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Skills');

  const output = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
  const blob = new Blob([output], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'skill-installer-list.download.xlsx';
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);

  setStatus('Downloaded skill-installer-list.download.xlsx', 'ok');
}

function initialize() {
  currentSkills = sortSkills(skills.map(normalizeSkill));
  applySearchFilter();

  searchInput?.addEventListener('input', applySearchFilter);
  loadSkillBtn?.addEventListener('click', loadSkillsFromSelectedFile);
  downloadSkillBtn?.addEventListener('click', downloadCurrentSkills);

  if (!window.XLSX) {
    if (loadSkillBtn) loadSkillBtn.disabled = true;
    if (downloadSkillBtn) downloadSkillBtn.disabled = true;
    setStatus('XLSX library not found. Upload/Download is unavailable.', 'error');
    return;
  }

  setStatus('Using embedded data');
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initialize);
} else {
  initialize();
}
