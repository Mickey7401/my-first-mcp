import fs from "fs/promises";
import path from "path";
import os from "os";

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { ListToolsRequestSchema, CallToolRequestSchema } from "@modelcontextprotocol/sdk/types.js";

const server = new Server(
  { name: "snippet-saver", version: "1.0.0" },
  { capabilities: { tools: {} } }
);

const SNIPPET_DIR = path.join(os.homedir(), "snippets");

function safeName(name) {
  return String(name)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function extFromLanguage(language) {
  const lang = String(language || "").toLowerCase().trim();
  const map = {
    javascript: "js",
    js: "js",
    typescript: "ts",
    ts: "ts",
    html: "html",
    css: "css",
    json: "json",
    python: "py",
    py: "py",
    markdown: "md",
    md: "md",
    text: "txt",
    txt: "txt"
  };
  return map[lang] || "txt";
}

server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "save_snippet",
        description: "Save a code snippet to ~/snippets.",
        inputSchema: {
          type: "object",
          properties: {
            name: { type: "string" },
            language: { type: "string" },
            code: { type: "string" }
          },
          required: ["name", "language", "code"]
        }
      },
      {
        name: "list_snippets",
        description: "List saved snippets in ~/snippets.",
        inputSchema: { type: "object", properties: {} }
      }
    ]
  };
});

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  try {
    const toolName = request.params.name;

    if (toolName === "save_snippet") {
      const { name, language, code } = request.params.arguments;

      const cleaned = safeName(name);
      if (!cleaned) {
        return { isError: true, content: [{ type: "text", text: "Name cannot be empty." }] };
      }

      await fs.mkdir(SNIPPET_DIR, { recursive: true });

      const ext = extFromLanguage(language);
      const filename = `${cleaned}.${ext}`;
      const fullPath = path.join(SNIPPET_DIR, filename);

      await fs.writeFile(fullPath, String(code), "utf8");

      return { content: [{ type: "text", text: `Saved ✅ ${fullPath}` }] };
    }

    if (toolName === "list_snippets") {
      await fs.mkdir(SNIPPET_DIR, { recursive: true });
      const files = await fs.readdir(SNIPPET_DIR);

      const output = files.length ? files.map((f) => `- ${f}`).join("\n") : "(none yet)";
      return { content: [{ type: "text", text: `Snippets:\n${output}` }] };
    }

    return { isError: true, content: [{ type: "text", text: `Unknown tool: ${toolName}` }] };
  } catch (err) {
    return { isError: true, content: [{ type: "text", text: `Error: ${err.message}` }] };
  }
});

const transport = new StdioServerTransport();
await server.connect(transport);