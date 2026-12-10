const skills = [
  {
    "name": "aspnet-core",
    "description": "Build, review, refactor, or architect ASP.NET Core web applications using current official guidance for .NET web development. Use when working on Blazor Web Apps, Razor Pages, MVC, Minimal APIs, controller-based Web APIs, SignalR, gRPC, middleware, dependency injection, configuration, authentication, authorization, testing, performance, deployment, or ASP.NET Core upgrades.",
    "meaning": "สกิลสำหรับพัฒนา ปรับปรุง และตรวจทานแอป ASP.NET Core ตามแนวทางทางการล่าสุดของ .NET ครอบคลุมทั้ง Web UI, API, ความปลอดภัย ประสิทธิภาพ และการ deploy.",
    "example": "$aspnet-core scaffold a minimal API with JWT auth",
    "category": "Codex Skills"
  },
  {
    "name": "chatgpt-apps",
    "description": "Build, scaffold, refactor, and troubleshoot ChatGPT Apps SDK applications that combine an MCP server and widget UI. Use when Codex needs to design tools, register UI resources, wire the MCP Apps bridge or ChatGPT compatibility APIs, apply Apps SDK metadata or CSP or domain settings, or produce a docs-aligned project scaffold. Prefer a docs-first workflow by invoking the openai-docs skill or OpenAI developer docs MCP tools before generating code.",
    "meaning": "สกิลสำหรับสร้างและแก้ปัญหาแอป ChatGPT Apps SDK ที่เชื่อม MCP server กับ widget UI โดยเน้น workflow ที่อิงเอกสารทางการก่อนเขียนโค้ด.",
    "example": "$chatgpt-apps scaffold an app with MCP server and widget UI",
    "category": "Codex Skills"
  },
  {
    "name": "cli-creator",
    "description": "Build a composable CLI for Codex from API docs, an OpenAPI spec, existing curl examples, an SDK, a web app, an admin tool, or a local script. Use when the user wants Codex to create a command-line tool that can run from any repo, expose composable read/write commands, return stable JSON, manage auth, and pair with a companion skill.",
    "meaning": "สกิลสำหรับสร้าง CLI ที่ประกอบคำสั่งได้จากเอกสาร API/OpenAPI/SDK หรือสคริปต์เดิม พร้อมรองรับ auth, JSON ที่เสถียร และใช้งานข้าม repo ได้.",
    "example": "$cli-creator create a CLI from this OpenAPI spec",
    "category": "Codex Skills"
  },
  {
    "name": "cloudflare-deploy",
    "description": "Deploy applications and infrastructure to Cloudflare using Workers, Pages, and related platform services. Use when the user asks to deploy, host, publish, or set up a project on Cloudflare.",
    "meaning": "สกิลสำหรับ deploy และโฮสต์แอปบน Cloudflare (เช่น Workers และ Pages) เมื่อผู้ใช้ต้องการนำโปรเจกต์ขึ้นใช้งานจริง.",
    "example": "$cloudflare-deploy deploy this project to Cloudflare Pages",
    "category": "Codex Skills"
  },
  {
    "name": "define-goal",
    "description": "Help the user define a concrete, measurable goal before starting work, especially when they ask to use the goal tool, create a goal, set an objective, clarify success criteria, or turn a fuzzy intention into a quantitative outcome. Use this skill for goal creation and goal refinement only; it does not manage durable snapshots, decision logs, or long-running execution artifacts.",
    "meaning": "สกิลช่วยนิยามเป้าหมายให้ชัด วัดผลได้ และมีเกณฑ์สำเร็จก่อนเริ่มงาน เหมาะกับงานที่โจทย์ยังกว้างหรือคลุมเครือ.",
    "example": "$define-goal create measurable success criteria for this task",
    "category": "Codex Skills"
  },
  {
    "name": "figma",
    "description": "Use the Figma MCP server to fetch design context, screenshots, variables, and assets from Figma, and to translate Figma nodes into production code. Trigger when a task involves Figma URLs, node IDs, design-to-code implementation, or Figma MCP setup and troubleshooting.",
    "meaning": "สกิลเชื่อม Figma MCP เพื่อดึงข้อมูลดีไซน์ ตัวแปร ภาพ และแปลง node ใน Figma ไปเป็นโค้ดที่นำไปใช้ได้จริง.",
    "example": "$figma fetch components and tokens from this Figma URL",
    "category": "Codex Skills"
  },
  {
    "name": "figma-code-connect-components",
    "description": "Connects Figma design components to code components using Code Connect mapping tools. Use when user says \"code connect\", \"connect this component to code\", \"map this component\", \"link component to code\", \"create code connect mapping\", or wants to establish mappings between Figma designs and code implementations. For canvas writes via `use_figma`, use `figma-use`.",
    "meaning": "สกิลสำหรับแมปคอมโพเนนต์ใน Figma กับคอมโพเนนต์ในโค้ดด้วย Code Connect เพื่อให้ดีไซน์และโค้ดอ้างอิงกันได้ถูกต้อง.",
    "example": "$figma-code-connect-components map Figma Button to React Button",
    "category": "Codex Skills"
  },
  {
    "name": "figma-create-design-system-rules",
    "description": "Generates custom design system rules for the user's codebase. Use when user says \"create design system rules\", \"generate rules for my project\", \"set up design rules\", \"customize design system guidelines\", or wants to establish project-specific conventions for Figma-to-code workflows. Requires Figma MCP server connection.",
    "meaning": "สกิลสำหรับสร้างกฎ Design System เฉพาะโปรเจกต์จากบริบทโค้ดและ Figma เพื่อกำหนดมาตรฐานการออกแบบให้ทีมใช้งานร่วมกัน.",
    "example": "$figma-create-design-system-rules generate rules for this codebase",
    "category": "Codex Skills"
  },
  {
    "name": "figma-create-new-file",
    "description": "Create a new blank Figma file. Use when the user wants to create a new Figma design or FigJam file, or when you need a new file before calling use_figma. Handles plan resolution via whoami if needed. Usage — /figma-create-new-file [editorType] [fileName] (e.g. /figma-create-new-file figjam My Whiteboard)",
    "meaning": "สกิลสำหรับสร้างไฟล์ Figma หรือ FigJam ใหม่อย่างรวดเร็ว ใช้เมื่อเริ่มงานดีไซน์ใหม่หรือต้องมีไฟล์ก่อนทำขั้นตอนอื่น.",
    "example": "$figma-create-new-file figma My New Design File",
    "category": "Codex Skills"
  },
  {
    "name": "figma-generate-design",
    "description": "Use this skill alongside figma-use when the task involves translating an application page, view, or multi-section layout into Figma. Triggers: 'write to Figma', 'create in Figma from code', 'push page to Figma', 'take this app/page and build it in Figma', 'create a screen', 'build a landing page in Figma', 'update the Figma screen to match code'. This is the preferred workflow skill whenever the user wants to build or update a full page, screen, or view in Figma from code or a description. Discovers design system components, variables, and styles via search_design_system, imports them, and assembles screens incrementally section-by-section using design system tokens instead of hardcoded values.",
    "meaning": "สกิลสำหรับสร้างหรืออัปเดตหน้าจอใน Figma จากโค้ด/คำอธิบายแบบครบส่วน โดยอิง design tokens และส่วนประกอบในระบบดีไซน์.",
    "example": "$figma-generate-design create landing page design from this app",
    "category": "Codex Skills"
  },
  {
    "name": "figma-generate-library",
    "description": "Build or update a professional-grade design system in Figma from a codebase. Use when the user wants to create variables/tokens, build component libraries, set up theming (light/dark modes), document foundations, or reconcile gaps between code and Figma. This skill teaches WHAT to build and in WHAT ORDER — it complements the `figma-use` skill which teaches HOW to call the Plugin API. Both skills should be loaded together.",
    "meaning": "สกิลสำหรับสร้างหรือยกระดับไลบรารี Design System ใน Figma ทั้ง token, component, theming และเอกสารพื้นฐาน.",
    "example": "$figma-generate-library build tokenized component library in Figma",
    "category": "Codex Skills"
  },
  {
    "name": "figma-implement-design",
    "description": "Translates Figma designs into production-ready application code with 1:1 visual fidelity. Use when implementing UI code from Figma files, when user mentions \"implement design\", \"generate code\", \"implement component\", provides Figma URLs, or asks to build components matching Figma specs. For Figma canvas writes via `use_figma`, use `figma-use`.",
    "meaning": "สกิลสำหรับแปลงดีไซน์จาก Figma เป็นโค้ดจริงที่ตรงภาพ 1:1 เหมาะกับงาน implement UI จากไฟล์ดีไซน์.",
    "example": "$figma-implement-design implement this Figma screen in code",
    "category": "Codex Skills"
  },
  {
    "name": "figma-use",
    "description": "**MANDATORY prerequisite** — you MUST invoke this skill BEFORE every `use_figma` tool call. NEVER call `use_figma` directly without loading this skill first. Skipping it causes common, hard-to-debug failures. Trigger whenever the user wants to perform a write action or a unique read action that requires JavaScript execution in the Figma file context — e.g. create/edit/delete nodes, set up variables or tokens, build components and variants, modify auto-layout or fills, bind variables to properties, or inspect file structure programmatically.",
    "meaning": "สกิลบังคับที่ต้องเรียกก่อนใช้งานคำสั่งเขียนลง Figma (`use_figma`) เพื่อเลี่ยงข้อผิดพลาดและทำงานแก้ไข canvas ได้ถูกต้อง.",
    "example": "$figma-use prepare write actions before editing the Figma canvas",
    "category": "Codex Skills"
  },
  {
    "name": "gh-address-comments",
    "description": "Help address review/issue comments on the open GitHub PR for the current branch using gh CLI; verify gh auth first and prompt the user to authenticate if not logged in.",
    "meaning": "สกิลสำหรับจัดการคอมเมนต์รีวิวใน GitHub PR ปัจจุบันผ่าน gh CLI โดยตรวจสอบสถานะการล็อกอินก่อนดำเนินการ.",
    "example": "$gh-address-comments resolve all open review comments on this PR",
    "category": "Codex Skills"
  },
  {
    "name": "gh-fix-ci",
    "description": "Use when a user asks to debug or fix failing GitHub PR checks that run in GitHub Actions; use `gh` to inspect checks and logs, summarize failure context, draft a fix plan, and implement only after explicit approval. Treat external providers (for example Buildkite) as out of scope and report only the details URL.",
    "meaning": "สกิลสำหรับวิเคราะห์และแก้ CI ที่ล้มใน GitHub Actions โดยอ่านเช็กและ log, สรุปปัญหา และเสนอแผนแก้ก่อนลงมือ.",
    "example": "$gh-fix-ci investigate and fix failing GitHub Actions checks",
    "category": "Codex Skills"
  },
  {
    "name": "hatch-pet",
    "description": "Create, repair, validate, visually QA, and package Codex-compatible animated pets and pet spritesheets from character art, generated images, company or prospect brand cues, or visual references. Use when a user wants a lightweight-worker Codex pet workflow, a non-pixel custom pet style, a prospect or company mascot pet, or a full 8x9 animated pet atlas with transparent unused cells, QA contact sheets, and pet.json packaging. This skill composes the installed $imagegen system skill for visual generation and uses bundled scripts for deterministic spritesheet assembly.",
    "meaning": "สกิลสำหรับสร้าง/ซ่อม/ตรวจคุณภาพและแพ็กสไปรต์แอนิเมชัน pet ของ Codex จากภาพต้นทางหรือแบรนด์รีเฟอเรนซ์.",
    "example": "$hatch-pet generate an animated mascot sprite sheet",
    "category": "Codex Skills"
  },
  {
    "name": "jupyter-notebook",
    "description": "Use when the user asks to create, scaffold, or edit Jupyter notebooks (`.ipynb`) for experiments, explorations, or tutorials; prefer the bundled templates and run the helper script `new_notebook.py` to generate a clean starting notebook.",
    "meaning": "สกิลสำหรับสร้างและแก้ไขไฟล์ Jupyter Notebook (.ipynb) พร้อมเทมเพลตเริ่มต้นสำหรับงานทดลองหรือวิเคราะห์ข้อมูล.",
    "example": "$jupyter-notebook create a starter notebook for EDA",
    "category": "Codex Skills"
  },
  {
    "name": "linear",
    "description": "Manage issues, projects & team workflows in Linear. Use when the user wants to read, create or updates tickets in Linear.",
    "meaning": "สกิลสำหรับจัดการงานใน Linear เช่น อ่าน สร้าง และอัปเดต issue หรือ workflow ของทีม.",
    "example": "$linear create and assign a bug ticket for this issue",
    "category": "Codex Skills"
  },
  {
    "name": "migrate-to-codex",
    "description": "Migrate supported instruction files, skills, agents, and MCP config into Codex project and global files.",
    "meaning": "สกิลสำหรับย้ายไฟล์คำสั่ง skills agents และการตั้งค่า MCP ที่รองรับ มาอยู่ในรูปแบบ Codex.",
    "example": "$migrate-to-codex migrate legacy agent configs to Codex format",
    "category": "Codex Skills"
  },
  {
    "name": "netlify-deploy",
    "description": "Deploy web projects to Netlify using the Netlify CLI (`npx netlify`). Use when the user asks to deploy, host, publish, or link a site/repo on Netlify, including preview and production deploys.",
    "meaning": "สกิลสำหรับ deploy เว็บขึ้น Netlify ผ่าน CLI รวมทั้ง preview และ production deployment.",
    "example": "$netlify-deploy publish this static site to production",
    "category": "Codex Skills"
  },
  {
    "name": "notion-knowledge-capture",
    "description": "Capture conversations and decisions into structured Notion pages; use when turning chats/notes into wiki entries, how-tos, decisions, or FAQs with proper linking.",
    "meaning": "สกิลสำหรับเก็บความรู้จากบทสนทนา/การตัดสินใจลง Notion ให้เป็นโครงสร้าง wiki, how-to, FAQ และลิงก์เชื่อมโยง.",
    "example": "$notion-knowledge-capture save this discussion as a Notion knowledge page",
    "category": "Codex Skills"
  },
  {
    "name": "notion-meeting-intelligence",
    "description": "Prepare meeting materials with Notion context and Codex research; use when gathering context, drafting agendas/pre-reads, and tailoring materials to attendees.",
    "meaning": "สกิลสำหรับเตรียมเนื้อหาประชุมจากบริบท Notion เช่น agenda, pre-read และข้อมูลที่ปรับตามผู้เข้าร่วม.",
    "example": "$notion-meeting-intelligence prepare agenda and pre-read for tomorrow meeting",
    "category": "Codex Skills"
  },
  {
    "name": "notion-research-documentation",
    "description": "Research across Notion and synthesize into structured documentation; use when gathering info from multiple Notion sources to produce briefs, comparisons, or reports with citations.",
    "meaning": "สกิลสำหรับค้นคว้าจากหลายแหล่งใน Notion แล้วสังเคราะห์เป็นเอกสารรายงานหรือเปรียบเทียบแบบมีแหล่งอ้างอิง.",
    "example": "$notion-research-documentation compile a comparison report from Notion sources",
    "category": "Codex Skills"
  },
  {
    "name": "notion-spec-to-implementation",
    "description": "Turn Notion specs into implementation plans, tasks, and progress tracking; use when implementing PRDs/feature specs and creating Notion plans + tasks from them.",
    "meaning": "สกิลสำหรับแปลงสเปก/PRD ใน Notion ไปเป็นแผนลงมือทำ งานย่อย และการติดตามความคืบหน้า.",
    "example": "$notion-spec-to-implementation break this PRD into implementation tasks",
    "category": "Codex Skills"
  },
  {
    "name": "openai-docs",
    "description": "Use when the user asks how to build with OpenAI products or APIs, asks about Codex itself or choosing Codex surfaces, needs up-to-date official documentation with citations, help choosing the latest model for a use case, or model upgrade and prompt-upgrade guidance; use OpenAI docs MCP tools for non-Codex docs questions, use the Codex manual helper first for broad Codex self-knowledge, and restrict fallback browsing to official OpenAI domains.",
    "meaning": "สกิลสำหรับอ้างอิงเอกสารทางการ OpenAI ล่าสุด เพื่อช่วยตอบคำถามการใช้งานผลิตภัณฑ์/API และการเลือกโมเดลได้แม่นยำ.",
    "example": "$openai-docs find the latest official guidance for this API question",
    "category": "System Skills"
  },
  {
    "name": "pdf",
    "description": "Use when tasks involve reading, creating, or reviewing PDF files where rendering and layout matter; prefer visual checks by rendering pages (Poppler) and use Python tools such as `reportlab`, `pdfplumber`, and `pypdf` for generation and extraction.",
    "meaning": "สกิลสำหรับอ่าน สร้าง และรีวิวไฟล์ PDF โดยคำนึงถึงการเรนเดอร์และเลย์เอาต์ พร้อมเครื่องมือสกัด/สร้างข้อมูลที่เหมาะสม.",
    "example": "$pdf extract text and summarize this PDF file",
    "category": "Codex Skills"
  },
  {
    "name": "playwright",
    "description": "Use when the task requires automating a real browser from the terminal (navigation, form filling, snapshots, screenshots, data extraction, UI-flow debugging) via `playwright-cli` or the bundled wrapper script.",
    "meaning": "สกิลสำหรับสั่งงานเบราว์เซอร์จริงแบบอัตโนมัติจากเทอร์มินัล เช่น ทดสอบฟอร์ม จับภาพ ดึงข้อมูล และดีบัก UI flow.",
    "example": "$playwright run an end-to-end checkout flow test",
    "category": "Codex Skills"
  },
  {
    "name": "playwright-interactive",
    "description": "Persistent browser and Electron interaction through `js_repl` for fast iterative UI debugging.",
    "meaning": "สกิลสำหรับโต้ตอบกับเบราว์เซอร์หรือ Electron แบบค้างสถานะผ่าน `js_repl` เพื่อดีบัก UI แบบวนรอบได้รวดเร็ว.",
    "example": "$playwright-interactive debug this UI flow in a persistent browser session",
    "category": "Codex Skills"
  },
  {
    "name": "render-deploy",
    "description": "Deploy applications to Render by analyzing codebases, generating render.yaml Blueprints, and providing Dashboard deeplinks. Use when the user wants to deploy, host, publish, or set up their application on Render's cloud platform.",
    "meaning": "สกิลสำหรับ deploy แอปขึ้น Render โดยวิเคราะห์โค้ด สร้าง render.yaml blueprint และให้ลิงก์หน้า dashboard ที่เกี่ยวข้อง.",
    "example": "$render-deploy create render.yaml and deploy this service",
    "category": "Codex Skills"
  },
  {
    "name": "screenshot",
    "description": "Use when the user explicitly asks for a desktop or system screenshot (full screen, specific app or window, or a pixel region), or when tool-specific capture capabilities are unavailable and an OS-level capture is needed.",
    "meaning": "สกิลสำหรับจับภาพหน้าจอระดับระบบ (ทั้งจอ/เฉพาะหน้าต่าง/เฉพาะพื้นที่) เมื่อผู้ใช้ต้องการ screenshot โดยตรง.",
    "example": "$screenshot capture the current app window",
    "category": "Codex Skills"
  },
  {
    "name": "security-best-practices",
    "description": "Perform language and framework specific security best-practice reviews and suggest improvements. Trigger only when the user explicitly requests security best practices guidance, a security review/report, or secure-by-default coding help. Trigger only for supported languages (python, javascript/typescript, go). Do not trigger for general code review, debugging, or non-security tasks.",
    "meaning": "สกิลสำหรับรีวิวความปลอดภัยตามภาษาและเฟรมเวิร์ก พร้อมข้อเสนอแนะเชิง secure-by-default สำหรับงานที่ขอด้าน security โดยเฉพาะ.",
    "example": "$security-best-practices review this TypeScript API for security gaps",
    "category": "Codex Skills"
  },
  {
    "name": "security-ownership-map",
    "description": "Analyze git repositories to build a security ownership topology (people-to-file), compute bus factor and sensitive-code ownership, and export CSV/JSON for graph databases and visualization. Trigger only when the user explicitly wants a security-oriented ownership or bus-factor analysis grounded in git history (for example: orphaned sensitive code, security maintainers, CODEOWNERS reality checks for risk, sensitive hotspots, or ownership clusters). Do not trigger for general maintainer lists or non-security ownership questions.",
    "meaning": "สกิลสำหรับวิเคราะห์ประวัติ git เพื่อทำแผนที่ ownership ด้าน security คำนวณ bus factor และจุดเสี่ยงจากโค้ดอ่อนไหว.",
    "example": "$security-ownership-map generate ownership risk map from git history",
    "category": "Codex Skills"
  },
  {
    "name": "security-threat-model",
    "description": "Repository-grounded threat modeling that enumerates trust boundaries, assets, attacker capabilities, abuse paths, and mitigations, and writes a concise Markdown threat model. Trigger only when the user explicitly asks to threat model a codebase or path, enumerate threats/abuse paths, or perform AppSec threat modeling. Do not trigger for general architecture summaries, code review, or non-security design work.",
    "meaning": "สกิลสำหรับทำ threat model จากโค้ดจริง ระบุ trust boundary, สินทรัพย์, เส้นทางโจมตี และแนวทางลดความเสี่ยงแบบย่อ.",
    "example": "$security-threat-model create a threat model for this repository",
    "category": "Codex Skills"
  },
  {
    "name": "sentry",
    "description": "Use when the user asks to inspect Sentry issues or events, summarize recent production errors, or pull basic Sentry health data via the Sentry CLI; perform read-only queries using the `sentry` command.",
    "meaning": "สกิลสำหรับอ่านข้อมูลปัญหาจาก Sentry เช่น issues/events และสรุปข้อผิดพลาดโปรดักชันผ่าน Sentry CLI แบบ read-only.",
    "example": "$sentry summarize top production errors from the last 7 days",
    "category": "Codex Skills"
  },
  {
    "name": "speech",
    "description": "Use when the user asks for text-to-speech narration or voiceover, accessibility reads, audio prompts, or batch speech generation via the OpenAI Audio API; run the bundled CLI (`scripts/text_to_speech.py`) with built-in voices and require `OPENAI_API_KEY` for live calls. Custom voice creation is out of scope.",
    "meaning": "สกิลสำหรับแปลงข้อความเป็นเสียง (Text-to-Speech) ผ่าน OpenAI Audio API รองรับงานพากย์ เสียงอ่าน และ batch generation.",
    "example": "$speech convert this script to narration audio",
    "category": "Codex Skills"
  },
  {
    "name": "transcribe",
    "description": "Transcribe audio files to text with optional diarization and known-speaker hints. Use when a user asks to transcribe speech from audio/video, extract text from recordings, or label speakers in interviews or meetings.",
    "meaning": "สกิลสำหรับถอดเสียงไฟล์ audio/video เป็นข้อความ พร้อมตัวเลือกแยกผู้พูดและใส่ speaker hint.",
    "example": "$transcribe transcribe this meeting recording with speaker labels",
    "category": "Codex Skills"
  },
  {
    "name": "vercel-deploy",
    "description": "Deploy applications and websites to Vercel. Use when the user requests deployment actions like \"deploy my app\", \"deploy and give me the link\", \"push this live\", or \"create a preview deployment\".",
    "meaning": "สกิลสำหรับ deploy เว็บไซต์หรือแอปขึ้น Vercel ทั้ง production และ preview ตามคำขอของผู้ใช้.",
    "example": "$vercel-deploy deploy this app and return the preview URL",
    "category": "Codex Skills"
  },
  {
    "name": "winui-app",
    "description": "Bootstrap, develop, and design modern WinUI 3 desktop applications with C# and the Windows App SDK using official Microsoft guidance, WinUI Gallery patterns, Windows App SDK samples, and CommunityToolkit components. Use when creating a brand new app, preparing a machine for WinUI, reviewing, refactoring, planning, troubleshooting, environment-checking, or setting up WinUI 3 XAML, controls, navigation, windowing, theming, accessibility, responsiveness, performance, deployment, or related Windows app design and development work.",
    "meaning": "สกิลสำหรับเริ่มต้นและพัฒนาแอปเดสก์ท็อป WinUI 3 ด้วย C#/Windows App SDK ครอบคลุม UI, navigation, theming และ deployment.",
    "example": "$winui-app scaffold a new WinUI 3 desktop project",
    "category": "Codex Skills"
  },
  {
    "name": "yeet",
    "description": "Use only when the user explicitly asks to stage, commit, push, and open a GitHub pull request in one flow using the GitHub CLI (`gh`).",
    "meaning": "สกิลสำหรับทำ flow GitHub แบบรวดเดียว: stage, commit, push และเปิด PR ผ่าน gh CLI เมื่อผู้ใช้ร้องขอโดยตรง.",
    "example": "$yeet stage commit push and open a PR for this branch",
    "category": "Codex Skills"
  },
  {
    "name": "tc-efd-data-flow",
    "description": "Generates a detailed Mermaid data-flow diagram from a program specification.",
    "meaning": "สกิลสำหรับสร้างแผนภาพ Mermaid แบบ data-flow อย่างละเอียดจากเอกสารสเปกโปรแกรม.",
    "example": "$tc-efd-data-flow generate data flow diagram from this specification doc",
    "category": "User-Created Skills"
  },
  {
    "name": "tc-plsql-data-flow",
    "description": "Generates a high-level Mermaid data-flow diagram from an Oracle PL/SQL package.",
    "meaning": "สกิลสำหรับสร้างแผนภาพ Mermaid แบบ data-flow ระดับสูงจาก Oracle PL/SQL package.",
    "example": "$tc-plsql-data-flow generate package-level data flow for this PL/SQL source",
    "category": "User-Created Skills"
  },
  {
    "name": "tc-plsql-er-diagram",
    "description": "Generates a Mermaid ER diagram showing tables, fields, data types, and relationships.",
    "meaning": "สกิลสำหรับสร้างแผนภาพ Mermaid ER เพื่อแสดงตาราง ฟิลด์ ชนิดข้อมูล และความสัมพันธ์.",
    "example": "$tc-plsql-er-diagram generate ER diagram for these Oracle tables",
    "category": "User-Created Skills"
  },
  {
    "name": "tc-plsql-object-list",
    "description": "Lists the tables and views referenced by an Oracle PL/SQL package.",
    "meaning": "สกิลสำหรับดึงรายการตารางและวิวที่ถูกอ้างอิงภายใน Oracle PL/SQL package.",
    "example": "$tc-plsql-object-list list all objects in the package",
    "category": "User-Created Skills"
  },
  {
    "name": "tc-plsql-program-logic",
    "description": "Generates business-level pseudocode showing the program’s main processing logic.",
    "meaning": "สกิลสำหรับสร้าง pseudocode ระดับธุรกิจเพื่ออธิบายลอจิกการประมวลผลหลักของโปรแกรม.",
    "example": "$tc-plsql-program-logic generate business logic pseudocode for this package",
    "category": "User-Created Skills"
  }
];

const sidebar = document.getElementById('sidebar');
const detail = document.getElementById('detail');
const searchInput = document.getElementById('skillSearch');
const skillCount = document.getElementById('skillCount');

function setCount(list) {
  skillCount.textContent = `${list.length} skills`;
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
  const groupOrder = ['System Skills', 'Codex Skills', 'User-Created Skills'];

  groupOrder.forEach((groupName) => {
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

function initialize() {
  const skillsFromFile = [...skills].sort((a, b) => a.name.localeCompare(b.name));
  renderMenu(skillsFromFile);

  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    const filtered = skillsFromFile.filter((item) =>
      item.name.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.meaning.toLowerCase().includes(q)
    );
    renderMenu(filtered);
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initialize);
} else {
  initialize();
}
