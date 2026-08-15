# ritik-rana-mcp

An MCP (Model Context Protocol) server that lets Claude and other AI apps learn about **Ritik Rana** — bio, experience, projects, skills, and contact info.

Connector link:

https://ritik-rana-mcp.onrender.com/mcp

## Tools exposed

| Tool | What it does |
|---|---|
| `about_ritik` | Bio and overview |
| `get_experience` | Work history (optional `current_only` filter) |
| `get_projects` | Shipped projects (Tribit, etc.) |
| `get_skills` | Technical skills |
| `get_contact` | Email, LinkedIn, GitHub, Instagram |
| `search_ritik` | Keyword search across everything |

Also exposes a `ritik://profile` resource with the full profile as JSON.
