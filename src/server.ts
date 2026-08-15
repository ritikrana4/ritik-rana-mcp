import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { profile, experience, experience as exp, projects, skills } from "./data.js";

/**
 * Builds the MCP server exposing information about Ritik Rana.
 * A fresh instance is created per connection (required for HTTP transport).
 */
export function buildServer(): McpServer {
  const server = new McpServer({
    name: "ritik-rana-mcp",
    version: "1.0.0",
  });

  server.registerTool(
    "about_ritik",
    {
      title: "About Ritik Rana",
      description:
        "Get a bio and overview of Ritik Rana — who he is, what he does, and what he's currently building.",
      inputSchema: {},
    },
    async () => ({
      content: [
        {
          type: "text",
          text: `# ${profile.name} — ${profile.title}\n\n${profile.about}\n\nWebsite: ${profile.website}`,
        },
      ],
    })
  );

  server.registerTool(
    "get_experience",
    {
      title: "Work Experience",
      description:
        "Get Ritik Rana's professional work experience, roles, and accomplishments. Optionally filter to only the current role.",
      inputSchema: {
        current_only: z
          .boolean()
          .optional()
          .describe("If true, return only the current role"),
      },
    },
    async ({ current_only }) => {
      const items = current_only ? exp.filter((e) => e.current) : exp;
      const text = items
        .map(
          (e) =>
            `## ${e.role} @ ${e.company}${e.current ? " (Current)" : ""}\n` +
            `${e.period} · ${e.location}\n` +
            e.highlights.map((h) => `- ${h}`).join("\n")
        )
        .join("\n\n");
      return { content: [{ type: "text", text }] };
    }
  );

  server.registerTool(
    "get_projects",
    {
      title: "Projects",
      description: "Get the projects Ritik Rana has built and shipped.",
      inputSchema: {},
    },
    async () => ({
      content: [
        {
          type: "text",
          text: projects
            .map((p) => `## ${p.name} (${p.year})\n${p.description}\n${p.url}`)
            .join("\n\n"),
        },
      ],
    })
  );

  server.registerTool(
    "get_skills",
    {
      title: "Skills",
      description: "Get Ritik Rana's technical skills and areas of expertise.",
      inputSchema: {},
    },
    async () => ({
      content: [{ type: "text", text: skills.map((s) => `- ${s}`).join("\n") }],
    })
  );

  server.registerTool(
    "get_contact",
    {
      title: "Contact Info",
      description:
        "Get ways to contact or connect with Ritik Rana (email, LinkedIn, GitHub, Instagram).",
      inputSchema: {},
    },
    async () => ({
      content: [
        {
          type: "text",
          text: [
            `Email: ${profile.contact.email}`,
            `LinkedIn: ${profile.contact.linkedin}`,
            `GitHub: ${profile.contact.github}`,
            `Instagram: ${profile.contact.instagram}`,
            `Website: ${profile.website}`,
          ].join("\n"),
        },
      ],
    })
  );

  server.registerTool(
    "search_ritik",
    {
      title: "Search everything about Ritik",
      description:
        "Keyword search across Ritik Rana's bio, experience, projects, and skills. Use this for open-ended questions about him.",
      inputSchema: {
        query: z.string().describe("Keywords to search for, e.g. 'react', 'AI', 'Tribit'"),
      },
    },
    async ({ query }) => {
      const q = query.toLowerCase();
      const hits: string[] = [];

      if (profile.about.toLowerCase().includes(q)) {
        hits.push(`**About:** ${profile.about}`);
      }
      for (const e of experience) {
        const matched = e.highlights.filter((h) => h.toLowerCase().includes(q));
        if (matched.length || `${e.role} ${e.company}`.toLowerCase().includes(q)) {
          hits.push(
            `**${e.role} @ ${e.company} (${e.period}):**\n` +
              (matched.length ? matched : e.highlights).map((h) => `- ${h}`).join("\n")
          );
        }
      }
      for (const p of projects) {
        if (`${p.name} ${p.description}`.toLowerCase().includes(q)) {
          hits.push(`**Project — ${p.name}:** ${p.description}`);
        }
      }
      const matchedSkills = skills.filter((s) => s.toLowerCase().includes(q));
      if (matchedSkills.length) hits.push(`**Skills:** ${matchedSkills.join(", ")}`);

      return {
        content: [
          {
            type: "text",
            text: hits.length
              ? hits.join("\n\n")
              : `No direct matches for "${query}". Try about_ritik, get_experience, get_projects, or get_skills for the full picture.`,
          },
        ],
      };
    }
  );

  // Full profile as a resource, for clients that support resources
  server.registerResource(
    "profile",
    "ritik://profile",
    {
      title: "Ritik Rana — Full Profile",
      description: "Complete structured profile of Ritik Rana",
      mimeType: "application/json",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "application/json",
          text: JSON.stringify({ profile, experience, projects, skills }, null, 2),
        },
      ],
    })
  );

  return server;
}
