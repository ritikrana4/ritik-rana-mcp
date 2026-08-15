import express from "express";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { buildServer } from "./server.js";

const app = express();
app.use(express.json());

// CORS — required for browser-based MCP clients (incl. Claude.ai connector checks)
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
  res.setHeader(
    "Access-Control-Allow-Headers",
    "Content-Type, Authorization, Mcp-Session-Id, Mcp-Protocol-Version"
  );
  res.setHeader("Access-Control-Expose-Headers", "Mcp-Session-Id");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});

app.get("/", (_req, res) => {
  res.json({
    name: "ritik-rana-mcp",
    status: "ok",
    endpoint: "/mcp",
    docs: "Connect this URL + /mcp as a custom connector in Claude",
  });
});

// Stateless mode: a fresh server + transport per request.
// Simple, horizontally scalable, and works on serverless platforms.
app.post("/mcp", async (req, res) => {
  try {
    const server = buildServer();
    const transport = new StreamableHTTPServerTransport({
      sessionIdGenerator: undefined, // stateless
    });
    res.on("close", () => {
      transport.close();
      server.close();
    });
    await server.connect(transport);
    await transport.handleRequest(req, res, req.body);
  } catch (err) {
    console.error("MCP request error:", err);
    if (!res.headersSent) {
      res.status(500).json({
        jsonrpc: "2.0",
        error: { code: -32603, message: "Internal server error" },
        id: null,
      });
    }
  }
});

// Stateless servers don't hold sessions — respond politely to GET/DELETE
app.get("/mcp", (_req, res) => res.status(405).json({
  jsonrpc: "2.0",
  error: { code: -32000, message: "Method not allowed. POST to /mcp." },
  id: null,
}));
app.delete("/mcp", (_req, res) => res.status(405).json({
  jsonrpc: "2.0",
  error: { code: -32000, message: "Method not allowed." },
  id: null,
}));

const PORT = Number(process.env.PORT) || 3000;
app.listen(PORT, () => {
  console.log(`ritik-rana-mcp listening on http://localhost:${PORT}/mcp`);
});
