import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createServer as createViteServer } from "vite";
import { z } from "zod";
import { evaluateHostnameScope } from "./src/scope.js";

const app = express();
const port = Number(process.env.PORT ?? 3000);
const isProduction = process.env.NODE_ENV === "production";
const currentDir = path.dirname(fileURLToPath(import.meta.url));

app.disable("x-powered-by");
app.use(express.json({ limit: "32kb" }));

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", app: "AegisBounty", version: "0.1.0", mode: "passive" });
});

const scopeInput = z.object({
  asset: z.string().trim().min(1).max(2048),
  allowedHosts: z.array(z.string().trim().min(1).max(253)).max(100),
  excludedHosts: z.array(z.string().trim().min(1).max(253)).max(100).default([]),
});

app.post("/api/scope/check", (req, res) => {
  const parsed = scopeInput.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid input", details: parsed.error.flatten() });
  }

  let url: URL;
  try {
    url = new URL(parsed.data.asset);
  } catch {
    return res.status(400).json({ error: "Asset must be a valid absolute URL." });
  }

  if (url.protocol !== "https:" && url.protocol !== "http:") {
    return res.status(400).json({ error: "Only HTTP and HTTPS URLs can be checked." });
  }
  if (url.username || url.password) {
    return res.status(400).json({ error: "URLs containing embedded credentials are not accepted." });
  }

  const decision = evaluateHostnameScope(url.hostname, parsed.data.allowedHosts, parsed.data.excludedHosts);
  return res.json({
    ...decision,
    note: "Local policy check only: no DNS lookup, network request, scan, or authorization verification is performed.",
  });
});

if (isProduction) {
  app.use(express.static(path.join(currentDir, "dist")));
  app.get("/{*splat}", (_req, res) => res.sendFile(path.join(currentDir, "dist", "index.html")));
} else {
  const vite = await createViteServer({
    configFile: path.join(currentDir, "vite.config.ts"),
    server: { middlewareMode: true },
    appType: "spa",
  });
  app.use(vite.middlewares);
}

app.listen(port, "127.0.0.1", () => {
  console.log(`AegisBounty running at http://127.0.0.1:${port}`);
});
