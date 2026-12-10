const groups = [
  {
    name: "System Skills",
    items: [
      {
        name: "create-statusline",
        description: "Builds concise statusline output for Codex sessions.",
        invoke:
          "Ask Codex: Use the create-statusline skill to generate a statusline for this task."
      },
      {
        name: "imagegen",
        description: "Generates or edits raster images for mockups and visual assets.",
        invoke: "Ask Codex: Use imagegen to create an image for [your concept]."
      },
      {
        name: "openai-docs",
        description: "Provides OpenAI product and API guidance from official docs.",
        invoke: "Ask Codex: Use openai-docs to verify the latest official guidance."
      },
      {
        name: "review-agent",
        description: "Supports review workflows and structured review output.",
        invoke: "Ask Codex: Use review-agent to review this change set."
      },
      {
        name: "skill-creator",
        description: "Creates or updates Codex skills with proper instruction scope.",
        invoke: "Ask Codex: Use skill-creator to build a new custom skill for [task]."
      },
      {
        name: "skill-installer",
        description: "Installs skills from curated sources or GitHub paths.",
        invoke: "Ask Codex: Use skill-installer to install [skill-name]."
      }
    ]
  },
  {
    name: "Codex Skills",
    items: [
      {
        name: "aspnet-core",
        description: "Build and maintain ASP.NET Core web applications.",
        invoke: "Ask Codex: Use aspnet-core to scaffold a minimal API with auth."
      },
      {
        name: "chatgpt-apps",
        description: "Build Apps SDK projects with MCP server and UI widgets.",
        invoke: "Ask Codex: Use chatgpt-apps to scaffold an Apps SDK project."
      },
      {
        name: "cli-creator",
        description: "Creates composable CLIs from API specs, docs, or scripts.",
        invoke: "Ask Codex: Use cli-creator to build a CLI for this API."
      },
      {
        name: "cloudflare-deploy",
        description: "Deploys apps to Cloudflare Workers and Pages.",
        invoke: "Ask Codex: Use cloudflare-deploy to publish this site."
      },
      {
        name: "define-goal",
        description: "Turns broad requests into concrete measurable goals.",
        invoke: "Ask Codex: Use define-goal to formalize success criteria."
      },
      {
        name: "figma",
        description: "Connects to Figma MCP for design context and implementation.",
        invoke: "Ask Codex: Use figma to extract component details from this Figma URL."
      },
      {
        name: "figma-code-connect-components",
        description: "Maps Figma components to code components with Code Connect.",
        invoke:
          "Ask Codex: Use figma-code-connect-components to link design components to React code."
      },
      {
        name: "figma-create-design-system-rules",
        description: "Generates project-specific design system rules from Figma.",
        invoke:
          "Ask Codex: Use figma-create-design-system-rules for this codebase."
      },
      {
        name: "figma-create-new-file",
        description: "Creates a new blank Figma or FigJam file.",
        invoke: "Ask Codex: Use figma-create-new-file to create a new design file."
      },
      {
        name: "figma-generate-design",
        description: "Builds full page designs in Figma from code or description.",
        invoke: "Ask Codex: Use figma-generate-design to create a landing page in Figma."
      },
      {
        name: "figma-generate-library",
        description: "Creates or updates a full design system library in Figma.",
        invoke: "Ask Codex: Use figma-generate-library for a tokenized UI library."
      },
      {
        name: "figma-implement-design",
        description: "Transforms Figma designs into production-ready code.",
        invoke: "Ask Codex: Use figma-implement-design for this component screen."
      },
      {
        name: "figma-use",
        description: "Required helper for Figma write actions via Plugin API.",
        invoke: "Ask Codex: Use figma-use before any Figma canvas write operation."
      },
      {
        name: "gh-address-comments",
        description: "Resolves PR review comments using GitHub CLI.",
        invoke: "Ask Codex: Use gh-address-comments to handle all open PR feedback."
      },
      {
        name: "gh-fix-ci",
        description: "Investigates and fixes failing GitHub Actions checks.",
        invoke: "Ask Codex: Use gh-fix-ci to analyze and fix this failing workflow."
      },
      {
        name: "hatch-pet",
        description: "Creates and validates animated Codex pet spritesheets.",
        invoke: "Ask Codex: Use hatch-pet to generate a custom animated mascot."
      },
      {
        name: "jupyter-notebook",
        description: "Scaffolds and edits Jupyter notebooks for experiments.",
        invoke: "Ask Codex: Use jupyter-notebook to create a data analysis notebook."
      },
      {
        name: "linear",
        description: "Reads and updates Linear issues and project workflows.",
        invoke: "Ask Codex: Use linear to create and update a ticket for this task."
      },
      {
        name: "migrate-to-codex",
        description: "Migrates legacy instructions, skills, and configs to Codex format.",
        invoke: "Ask Codex: Use migrate-to-codex to migrate existing agent configs."
      },
      {
        name: "netlify-deploy",
        description: "Deploys and manages web projects on Netlify.",
        invoke: "Ask Codex: Use netlify-deploy to publish this static site."
      },
      {
        name: "notion-knowledge-capture",
        description: "Turns conversations into structured Notion knowledge pages.",
        invoke:
          "Ask Codex: Use notion-knowledge-capture to document today's decisions."
      },
      {
        name: "notion-meeting-intelligence",
        description: "Prepares meeting agendas and pre-read material using Notion context.",
        invoke:
          "Ask Codex: Use notion-meeting-intelligence to prepare tomorrow's team meeting."
      },
      {
        name: "notion-research-documentation",
        description: "Researches across Notion and writes structured documentation.",
        invoke:
          "Ask Codex: Use notion-research-documentation to produce a comparative brief."
      },
      {
        name: "notion-spec-to-implementation",
        description: "Converts Notion specs into implementation plans and tasks.",
        invoke:
          "Ask Codex: Use notion-spec-to-implementation to break this PRD into tasks."
      },
      {
        name: "pdf",
        description: "Reads, creates, and verifies PDFs with layout-aware workflows.",
        invoke: "Ask Codex: Use pdf to extract and summarize this report."
      },
      {
        name: "playwright",
        description: "Automates browser workflows for testing and scraping.",
        invoke: "Ask Codex: Use playwright to run end-to-end checks on this page."
      },
      {
        name: "playwright-interactive",
        description: "Provides persistent interactive browser debugging sessions.",
        invoke:
          "Ask Codex: Use playwright-interactive to debug the UI flow in real time."
      },
      {
        name: "render-deploy",
        description: "Deploys applications to Render with blueprint generation.",
        invoke: "Ask Codex: Use render-deploy to deploy this app to Render."
      },
      {
        name: "screenshot",
        description: "Captures desktop screenshots from specified windows or regions.",
        invoke: "Ask Codex: Use screenshot to capture the current app window."
      },
      {
        name: "security-best-practices",
        description: "Runs secure-by-default reviews for supported languages.",
        invoke:
          "Ask Codex: Use security-best-practices to review this TypeScript service."
      },
      {
        name: "security-ownership-map",
        description: "Builds security ownership maps and bus-factor analysis from git history.",
        invoke:
          "Ask Codex: Use security-ownership-map to map risky code ownership."
      },
      {
        name: "security-threat-model",
        description: "Produces repository-grounded threat models and mitigations.",
        invoke:
          "Ask Codex: Use security-threat-model for this repository architecture."
      },
      {
        name: "sentry",
        description: "Reads Sentry issues and health signals via CLI.",
        invoke: "Ask Codex: Use sentry to summarize recent production errors."
      },
      {
        name: "speech",
        description: "Generates text-to-speech audio using the OpenAI Audio API.",
        invoke: "Ask Codex: Use speech to create voiceover from this script."
      },
      {
        name: "transcribe",
        description: "Transcribes audio with optional speaker labeling.",
        invoke: "Ask Codex: Use transcribe for this meeting recording."
      },
      {
        name: "vercel-deploy",
        description: "Deploys projects and previews on Vercel.",
        invoke: "Ask Codex: Use vercel-deploy to deploy this web app."
      },
      {
        name: "winui-app",
        description: "Builds and maintains modern WinUI 3 desktop applications.",
        invoke: "Ask Codex: Use winui-app to scaffold a WinUI 3 starter project."
      },
      {
        name: "yeet",
        description: "Stages, commits, pushes, and opens a PR in one flow.",
        invoke: "Ask Codex: Use yeet to publish this branch and open a PR."
      }
    ]
  },
  {
    name: "User-Created Skills",
    items: [
      {
        name: "tc-codereview",
        description: "Oracle EBS code review using Tcenter standards and checklists.",
        invoke: "Ask Codex: Use tc-codereview to review this package."
      },
      {
        name: "tc-efd-data-flow",
        description: "Creates Mermaid data-flow diagrams from .doc and .docx specifications.",
        invoke: "Ask Codex: Use tc-efd-data-flow for this specification document."
      },
      {
        name: "tc-plsql-data-flow",
        description: "Builds concise Mermaid TD data-flow diagrams from PL/SQL source.",
        invoke: "Ask Codex: Use tc-plsql-data-flow for this package body."
      },
      {
        name: "tc-plsql-er-diagram",
        description: "Generates Mermaid ER diagrams from PL/SQL and table metadata.",
        invoke: "Ask Codex: Use tc-plsql-er-diagram for these Oracle tables."
      },
      {
        name: "tc-plsql-formatting",
        description: "Formats PL/SQL source files to the required coding style.",
        invoke: "Ask Codex: Use tc-plsql-formatting to reformat this package."
      },
      {
        name: "tc-plsql-object-list",
        description: "Extracts and organizes Oracle object inventories from source files.",
        invoke: "Ask Codex: Use tc-plsql-object-list to list objects in this script set."
      },
      {
        name: "tc-plsql-program-logic",
        description: "Analyzes and explains PL/SQL program logic step by step.",
        invoke: "Ask Codex: Use tc-plsql-program-logic to explain this procedure."
      },
      {
        name: "youtube-download-mp4",
        description: "Downloads YouTube videos and merges output into MP4 files.",
        invoke: "Ask Codex: Use youtube-download-mp4 to save this video as MP4."
      }
    ]
  }
];

const sidebar = document.getElementById("sidebar");
const detail = document.getElementById("detail");

function renderDetail(skill, groupName) {
  detail.innerHTML = `
    <h2 class="skill-name">${skill.name}</h2>
    <div class="meta-row">
      <span class="badge">${groupName}</span>
      <span class="badge">Codex Skill</span>
    </div>
    <article class="block">
      <h3>Description</h3>
      <p>${skill.description}</p>
    </article>
    <article class="block">
      <h3>How to Invoke</h3>
      <code class="invoke">${skill.invoke}</code>
    </article>
  `;
}

function buildMenu() {
  if (!sidebar || !detail) {
    return;
  }

  let firstButton = null;
  groups.forEach((group) => {
    const section = document.createElement("section");
    section.className = "group";

    const title = document.createElement("h3");
    title.className = "group-title";
    title.textContent = group.name;
    section.appendChild(title);

    group.items.forEach((skill) => {
      const button = document.createElement("button");
      button.className = "skill-btn";
      button.type = "button";
      button.textContent = skill.name;

      button.addEventListener("click", () => {
        document.querySelectorAll(".skill-btn").forEach((node) => node.classList.remove("active"));
        button.classList.add("active");
        renderDetail(skill, group.name);
      });

      if (!firstButton) {
        firstButton = button;
        button.classList.add("active");
        renderDetail(skill, group.name);
      }

      section.appendChild(button);
    });

    sidebar.appendChild(section);
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", buildMenu);
} else {
  buildMenu();
}
