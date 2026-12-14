import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createServer as createViteServer } from "vite";
import { z } from "zod";

const app = express();
const port = Number(process.env.PORT ?? 3000);
const isProduction = process.env.NODE_ENV === "production";
const currentDir = path.dirname(fileURLToPath(import.meta.url));

app.disable("x-powered-by");
app.use(express.json({ limit: "32kb" }));

app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    app: "AegisBounty",
    version: "0.1.0",
    mode: "passive",
  });
});

const scopeInput = z.object({
  asset: z.string().trim().min(1).max(2048),
  allowedHosts: z.array(z.string().trim().min(1).max(253)).max(100),
});

function normalizeHostname(host: string): string {
  return host.toLowerCase().replace(/^\*\./, "").replace(/\.$/, "");
}

function isPrivateOrLocalHostname(hostname: string): boolean {
  const host = hostname.toLowerCase();
  if (host === "localhost" || host.endsWith(".localhost") || host.endsWith(".local")) return true;
  if (host === "0.0.0.0" || host === "127.0.0.1" || host === "::1" || host === "[::1]") return true;
  const octets = host.split(".");
  if (octets.length === 4 && octets.every((part) => /^\d+$/.test(part))) {
    const [a, b] = octets.map(Number);
    if (a === 0 || a === 10 || a === 127 || (a === 169 && b === 254) ||
        (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) ||
        (a >= 224 && a <= 255)) return true;
  }
  return false;
}

function hostMatches(hostname: string, rule: string): boolean {
  const candidate = normalizeHostname(hostname);
  const normalizedRule = rule.toLowerCase().trim().replace(/\.$/, "");
  if (normalizedRule.startsWith("*.")) {
    const suffix = normalizedRule.slice(2);
    return candidate !== suffix && candidate.endsWith("." + suffix);
  }
  return candidate === normalizedRule;
}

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

  const hostname = url.hostname.toLowerCase();
  if (isPrivateOrLocalHostname(hostname)) {
    return res.json({ eligible: false, reason: "Private or local destinations are blocked." });
  }

  const eligible = parsed.data.allowedHosts.some((rule) => hostMatches(hostname, rule));
  return res.json({
    eligible,
    hostname,
    reason: eligible ? "Exact host or permitted subdomain match." : "No matching in-scope hostname rule.",
    note: "This is a local policy check only. It does not contact the asset or authorize testing.",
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
