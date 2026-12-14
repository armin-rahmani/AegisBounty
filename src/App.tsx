import { useState } from "react";

type ScopeResult = {
  eligible: boolean;
  hostname?: string;
  reason: string;
  note?: string;
  error?: string;
};

const navigation = ["Overview", "Scope Guard", "Research Log"];

export default function App() {
  const [active, setActive] = useState("Overview");
  const [asset, setAsset] = useState("https://app.example.com");
  const [rules, setRules] = useState("example.com\n*.example.org");
  const [excludedRules, setExcludedRules] = useState("");
  const [result, setResult] = useState<ScopeResult | null>(null);
  const [checking, setChecking] = useState(false);

  async function checkScope() {
    setChecking(true);
    setResult(null);
    try {
      const response = await fetch("/api/scope/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          asset,
          allowedHosts: rules.split("\n").map((item) => item.trim()).filter(Boolean),
          excludedHosts: excludedRules.split("\n").map((item) => item.trim()).filter(Boolean),
        }),
      });
      const data = await response.json();
      setResult(response.ok ? data : { eligible: false, reason: data.error ?? "Request failed." });
    } catch {
      setResult({ eligible: false, reason: "Could not reach the local API." });
    } finally {
      setChecking(false);
    }
  }

  return (
    <main className="shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">A</div>
          <div><strong>AegisBounty</strong><span>SECURITY WORKSPACE</span></div>
        </div>
        <div className="side-label">WORKSPACE</div>
        <nav>
          {navigation.map((item) => (
            <button key={item} className={active === item ? "nav-item active" : "nav-item"} onClick={() => setActive(item)}>
              <span className="nav-dot" />{item}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <span className="status-dot" /> PASSIVE MODE ENABLED
        </div>
      </aside>

      <section className="main-panel">
        <header className="topbar">
          <div><span className="eyebrow">DEFENSIVE RESEARCH / WORKSPACE</span><h1>{active}</h1></div>
          <div className="top-status"><span className="status-dot" /> SYSTEM READY</div>
        </header>

        {active === "Overview" && (
          <>
            <section className="welcome">
              <div>
                <span className="eyebrow">WELCOME TO YOUR WORKSPACE</span>
                <h2>Research with evidence.<br /><em>Operate with permission.</em></h2>
                <p>A focused environment for authorized security research, careful validation, and useful findings.</p>
              </div>
              <div className="shield-art"><div className="shield">A</div><span>AUTHORIZATION FIRST</span></div>
            </section>
            <div className="section-heading"><div><span className="eyebrow">WORKSPACE MODULES</span><h3>Research operations</h3></div><span className="muted">VERSION 0.1.0</span></div>
            <div className="module-grid">
              <button className="module-card" onClick={() => setActive("Scope Guard")}><span className="module-icon">◎</span><strong>Scope Guard</strong><p>Check whether a hostname matches your explicitly supplied program rules.</p><span className="module-link">OPEN MODULE ↗</span></button>
              <div className="module-card muted-card"><span className="module-icon">⌕</span><strong>Code Auditor</strong><p>Defensive source-code review and finding triage.</p><span className="module-link">PLANNED</span></div>
              <div className="module-card muted-card"><span className="module-icon">▤</span><strong>Report Builder</strong><p>Evidence-backed reports with clear validation status.</p><span className="module-link">PLANNED</span></div>
              <div className="module-card muted-card"><span className="module-icon">◷</span><strong>Research Memory</strong><p>Track attempts, outcomes, and lessons without overgeneralizing.</p><span className="module-link">PLANNED</span></div>
            </div>
            <div className="notice"><strong>Safety boundary</strong><span>This starter build performs local checks only. It does not scan, probe, or contact any target.</span></div>
          </>
        )}

        {active === "Scope Guard" && (
          <section className="workspace-card">
            <span className="eyebrow">AUTHORIZATION CONTROL</span>
            <h2>Hostname scope check</h2>
            <p className="muted">Compare a URL against rules you enter. This check is local and never contacts the target.</p>
            <label>ASSET URL</label>
            <input value={asset} onChange={(event) => setAsset(event.target.value)} placeholder="https://app.example.com" />
            <label>ALLOWED HOST RULES <small>One per line · exact host or *.subdomain pattern</small></label>
            <textarea value={rules} onChange={(event) => setRules(event.target.value)} rows={4} />
            <label>EXCLUDED HOST RULES <small>Optional · exclusions always override allowed rules</small></label>
            <textarea value={excludedRules} onChange={(event) => setExcludedRules(event.target.value)} rows={3} placeholder="admin.example.com" />
            <button className="primary-button" onClick={checkScope} disabled={checking}>{checking ? "CHECKING..." : "CHECK SCOPE →"}</button>
            {result && <div className={result.eligible ? "result success" : "result blocked"}>
              <strong>{result.eligible ? "MATCH FOUND — HOST RULE MATCHED" : "NOT IN SCOPE / BLOCKED"}</strong>
              <p>{result.reason}</p>{result.note && <small>{result.note}</small>}
            </div>}
          </section>
        )}

        {active === "Research Log" && (
          <section className="workspace-card">
            <span className="eyebrow">RESEARCH MEMORY</span>
            <h2>Evidence before conclusions.</h2>
            <p className="muted">The research log is planned around a traceable workflow:</p>
            <div className="workflow">
              {["Discovery", "Validation", "Outcome", "Lesson extraction", "Knowledge update"].map((step, index) => <div key={step}><span>0{index + 1}</span><strong>{step}</strong></div>)}
            </div>
            <div className="notice"><strong>Important distinction</strong><span>Technically invalid findings and technically possible but out-of-scope findings must remain separate outcomes.</span></div>
          </section>
        )}

        <footer>AEGISBOUNTY <span>•</span> BUILT FOR RESPONSIBLE SECURITY RESEARCH</footer>
      </section>
    </main>
  );
}
