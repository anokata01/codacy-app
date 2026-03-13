import { useState, useEffect, useCallback } from "react";

// ─── SALLA LIVE DATA ──────────────────────────────────────────────────────
const DEMO_DATA = {
  generated_at: "2026-03-11T19:37:29.271131+00:00",
  organization: "SallaApp",
  provider: "gh",
  total_repos: 34,
  total_developers: 20,
  lookback_days: 90,
  developers: [
    { name: "Ali Arsalan", email: "aliarsalan177@gmail.com", avatar: "AA", vulnsFixed: 0, issuesResolved: 0, codeQuality: 100, streak: 0, prCount: 0, reposContributed: 1, badges: [{ icon: "💎", label: "Quality Champion" }], weeklyTrend: [0,0,0,0,0,0,0], topCategory: "General" },
    { name: "Mohamed Ashraf", email: "mohammedamm@users.noreply.github.com", avatar: "MA", vulnsFixed: 0, issuesResolved: 0, codeQuality: 100, streak: 0, prCount: 0, reposContributed: 1, badges: [{ icon: "💎", label: "Quality Champion" }], weeklyTrend: [0,0,0,0,0,0,0], topCategory: "General" },
    { name: "Ashraf Reda", email: "ashraf.reda.m@gmail.com", avatar: "AR", vulnsFixed: 0, issuesResolved: 0, codeQuality: 100, streak: 0, prCount: 0, reposContributed: 1, badges: [{ icon: "💎", label: "Quality Champion" }], weeklyTrend: [0,0,0,0,0,0,0], topCategory: "General" },
    { name: "a-athamneh-salla", email: "147112391+a-athamneh-salla@users.noreply.github.com", avatar: "AS", vulnsFixed: 0, issuesResolved: 0, codeQuality: 100, streak: 0, prCount: 0, reposContributed: 1, badges: [{ icon: "💎", label: "Quality Champion" }], weeklyTrend: [0,0,0,0,0,0,0], topCategory: "General" },
    { name: "Abdelhak Djedaini", email: "163734824+adjedaini@users.noreply.github.com", avatar: "AD", vulnsFixed: 0, issuesResolved: 0, codeQuality: 100, streak: 0, prCount: 0, reposContributed: 1, badges: [{ icon: "💎", label: "Quality Champion" }], weeklyTrend: [0,0,0,0,0,0,0], topCategory: "General" },
    { name: "Ahmed Dhafer", email: "59390233+dhafer95@users.noreply.github.com", avatar: "AD", vulnsFixed: 0, issuesResolved: 0, codeQuality: 100, streak: 0, prCount: 0, reposContributed: 2, badges: [{ icon: "💎", label: "Quality Champion" }], weeklyTrend: [0,0,0,0,0,0,0], topCategory: "General" },
    { name: "Salah Alkhwlani", email: "yemenifree@yandex.com", avatar: "SA", vulnsFixed: 0, issuesResolved: 0, codeQuality: 100, streak: 0, prCount: 0, reposContributed: 2, badges: [{ icon: "💎", label: "Quality Champion" }], weeklyTrend: [0,0,0,0,0,0,0], topCategory: "General" },
    { name: "Nabil Mohammed", email: "nabil.alanssi19@gmail.com", avatar: "NM", vulnsFixed: 0, issuesResolved: 0, codeQuality: 100, streak: 0, prCount: 0, reposContributed: 1, badges: [{ icon: "💎", label: "Quality Champion" }], weeklyTrend: [0,0,0,0,0,0,0], topCategory: "General" },
    { name: "Hossam Elsawy", email: "159688313+hossamelsawi@users.noreply.github.com", avatar: "HE", vulnsFixed: 0, issuesResolved: 0, codeQuality: 99, streak: 0, prCount: 0, reposContributed: 1, badges: [{ icon: "💎", label: "Quality Champion" }], weeklyTrend: [0,0,0,0,0,0,0], topCategory: "General" },
    { name: "Salah Alkhwlani", email: "alkhwlani@yandex.com", avatar: "SA", vulnsFixed: 0, issuesResolved: 0, codeQuality: 99, streak: 0, prCount: 0, reposContributed: 2, badges: [{ icon: "💎", label: "Quality Champion" }], weeklyTrend: [0,0,0,0,0,0,0], topCategory: "General" },
    { name: "Anass A.Thani", email: "58435912+anass-at@users.noreply.github.com", avatar: "AT", vulnsFixed: 0, issuesResolved: 0, codeQuality: 96, streak: 0, prCount: 0, reposContributed: 6, badges: [{ icon: "💎", label: "Quality Champion" }, { icon: "🎯", label: "Cross-Repo Hero" }], weeklyTrend: [0,0,0,0,0,0,0], topCategory: "General" },
    { name: "Saif Arshad", email: "s.arshad@salla.sa", avatar: "SA", vulnsFixed: 0, issuesResolved: 0, codeQuality: 96, streak: 0, prCount: 0, reposContributed: 2, badges: [{ icon: "💎", label: "Quality Champion" }], weeklyTrend: [0,0,0,0,0,0,0], topCategory: "General" },
    { name: "Ahmed Mudhish", email: "77209195+anokata01@users.noreply.github.com", avatar: "AM", vulnsFixed: 0, issuesResolved: 0, codeQuality: 95, streak: 0, prCount: 0, reposContributed: 1, badges: [{ icon: "💎", label: "Quality Champion" }], weeklyTrend: [0,0,0,0,0,0,0], topCategory: "General" },
    { name: "Zaher Thaifani", email: "zaher@salla.sa", avatar: "ZT", vulnsFixed: 0, issuesResolved: 0, codeQuality: 95, streak: 0, prCount: 0, reposContributed: 1, badges: [{ icon: "💎", label: "Quality Champion" }], weeklyTrend: [0,0,0,0,0,0,0], topCategory: "General" },
    { name: "Ahmed M. Ammar", email: "ahmed3mar@outlook.com", avatar: "AA", vulnsFixed: 0, issuesResolved: 0, codeQuality: 94, streak: 0, prCount: 0, reposContributed: 1, badges: [{ icon: "💎", label: "Quality Champion" }], weeklyTrend: [0,0,0,0,0,0,0], topCategory: "General" },
    { name: "Naser", email: "82692921+naseroish@users.noreply.github.com", avatar: "NA", vulnsFixed: 0, issuesResolved: 0, codeQuality: 91, streak: 0, prCount: 0, reposContributed: 1, badges: [{ icon: "💎", label: "Quality Champion" }], weeklyTrend: [0,0,0,0,0,0,0], topCategory: "General" },
    { name: "Shamoon1997", email: "49757455+shamoon1997@users.noreply.github.com", avatar: "SH", vulnsFixed: 0, issuesResolved: 0, codeQuality: 89, streak: 0, prCount: 0, reposContributed: 1, badges: [], weeklyTrend: [0,0,0,0,0,0,0], topCategory: "General" },
    { name: "Ajibade Abd", email: "43596899+ajibadeabd@users.noreply.github.com", avatar: "AA", vulnsFixed: 0, issuesResolved: 0, codeQuality: 86, streak: 0, prCount: 0, reposContributed: 2, badges: [], weeklyTrend: [0,0,0,0,0,0,0], topCategory: "General" },
    { name: "Abdullah Al-taheri", email: "abdullahaltahery@gmail.com", avatar: "AA", vulnsFixed: 0, issuesResolved: 0, codeQuality: 83, streak: 0, prCount: 0, reposContributed: 1, badges: [], weeklyTrend: [0,0,0,0,0,0,0], topCategory: "General" },
    { name: "Mohammed Alsheikh", email: "m.alsheikh@salla.sa", avatar: "MA", vulnsFixed: 0, issuesResolved: 0, codeQuality: 66, streak: 0, prCount: 0, reposContributed: 2, badges: [], weeklyTrend: [0,0,0,0,0,0,0], topCategory: "General" },
  ],
};

const SORT_OPTIONS = [
  { key: "issuesIntroduced", label: "Issues Found", icon: "🔍" },
  { key: "vulnsFixed", label: "Security Issues", icon: "🛡️" },
  { key: "codeQuality", label: "Code Quality", icon: "💎" },
  { key: "streak", label: "Streak", icon: "🔥" },
  { key: "prCount", label: "Pull Requests", icon: "🚀" },
  { key: "reposContributed", label: "Repos", icon: "📦" },
];

const ACCENT = ["#00ff88", "#00d4ff", "#ff6bff", "#ffb800", "#ff4757", "#7c5cfc", "#00ffd5", "#ff8c42"];

// ─── SPARKLINE ────────────────────────────────────────────────────────────
function Sparkline({ data, color }) {
  const max = Math.max(...data, 1);
  const min = Math.min(...data, 0);
  const range = max - min || 1;
  const w = 84, h = 30;
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / range) * (h - 4) - 2}`).join(" ");
  const last = data[data.length - 1];
  const cy = h - ((last - min) / range) * (h - 4) - 2;
  return (
    <svg width={w} height={h} style={{ display: "block" }}>
      <defs>
        <linearGradient id={`sg-${color.replace("#", "")}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polyline points={`0,${h} ${pts} ${w},${h}`} fill={`url(#sg-${color.replace("#", "")})`} />
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={w} cy={cy} r="3" fill={color} />
    </svg>
  );
}

// ─── COUNTER ──────────────────────────────────────────────────────────────
function Counter({ value, suffix = "" }) {
  const [d, setD] = useState(0);
  useEffect(() => {
    const t0 = Date.now();
    const tick = () => {
      const p = Math.min((Date.now() - t0) / 1200, 1);
      setD(Math.round((1 - Math.pow(1 - p, 3)) * value));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [value]);
  return <span>{d}{suffix}</span>;
}

// ─── RANK BADGE ───────────────────────────────────────────────────────────
function RankBadge({ rank }) {
  const styles = {
    1: { bg: "linear-gradient(135deg, #FFD700, #FFA500)", shadow: "0 0 18px rgba(255,215,0,0.5)", color: "#1a1000" },
    2: { bg: "linear-gradient(135deg, #C0C0C0, #8a8a8a)", shadow: "0 0 14px rgba(192,192,192,0.4)", color: "#1a1a1a" },
    3: { bg: "linear-gradient(135deg, #CD7F32, #A0522D)", shadow: "0 0 12px rgba(205,127,50,0.4)", color: "#1a0a00" },
  };
  const s = styles[rank] || { bg: "rgba(255,255,255,0.05)", shadow: "none", color: "rgba(255,255,255,0.35)" };
  return (
    <div style={{
      width: 38, height: 38, borderRadius: "50%", background: s.bg, boxShadow: s.shadow,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "'Orbitron',sans-serif", fontWeight: 900, fontSize: rank <= 3 ? 15 : 13, color: s.color, flexShrink: 0,
    }}>{rank}</div>
  );
}

// ─── CONFIG PANEL ─────────────────────────────────────────────────────────
function ConfigPanel({ config, setConfig, onLoad, onClose, dataSource }) {
  return (
    <div onClick={onClose} style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", backdropFilter: "blur(10px)",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000,
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        background: "#0d1117", border: "1px solid rgba(0,255,136,0.15)", borderRadius: 16,
        padding: 32, maxWidth: 520, width: "92%", boxShadow: "0 0 80px rgba(0,255,136,0.08)",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h2 style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 16, color: "#00ff88", margin: 0 }}>⚙ Data Source</h2>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.4)", fontSize: 22, cursor: "pointer" }}>×</button>
        </div>

        <div style={{
          background: dataSource === "live" ? "rgba(0,255,136,0.08)" : "rgba(0,212,255,0.08)",
          border: `1px solid ${dataSource === "live" ? "rgba(0,255,136,0.2)" : "rgba(0,212,255,0.2)"}`,
          borderRadius: 8, padding: "10px 14px", marginBottom: 24,
          fontFamily: "'IBM Plex Mono',monospace", fontSize: 12,
          color: dataSource === "live" ? "#00ff88" : "#00d4ff",
        }}>
          {dataSource === "live" ? "● SallaApp data loaded" : "● Loaded from file"}
        </div>

        {/* How to run */}
        <div style={{ marginBottom: 20, padding: 16, background: "rgba(0,212,255,0.04)", border: "1px solid rgba(0,212,255,0.1)", borderRadius: 10 }}>
          <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 11, color: "#00d4ff", marginBottom: 8, letterSpacing: 1 }}>HOW TO GET YOUR DATA</div>
          <pre style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 11, color: "rgba(255,255,255,0.5)", margin: 0, whiteSpace: "pre-wrap", lineHeight: 1.6 }}>
{`# Step 1: Install dependency
pip install requests

# Step 2: Run the aggregator
python codacy_aggregator.py \\
  --token YOUR_CODACY_API_TOKEN \\
  --provider gh \\
  --org your-org-name \\
  --output leaderboard.json

# Step 3: Load leaderboard.json below`}
          </pre>
        </div>

        {/* Upload JSON */}
        <div style={{ marginBottom: 20 }}>
          <label style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 12, color: "#00ff88", letterSpacing: 1, display: "block", marginBottom: 8 }}>
            LOAD JSON FILE
          </label>
          <input
            type="file"
            accept=".json"
            onChange={e => {
              const file = e.target.files[0];
              if (file) {
                const reader = new FileReader();
                reader.onload = ev => {
                  try { onLoad(JSON.parse(ev.target.result), "json"); }
                  catch { alert("Invalid JSON file"); }
                };
                reader.readAsText(file);
              }
            }}
            style={{
              fontFamily: "'IBM Plex Mono',monospace", fontSize: 12, color: "rgba(255,255,255,0.6)",
              background: "rgba(0,255,136,0.05)", border: "1px solid rgba(0,255,136,0.15)",
              borderRadius: 8, padding: 10, width: "100%", boxSizing: "border-box",
            }}
          />
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
          <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.06)" }} />
          <span style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 10, color: "rgba(255,255,255,0.15)" }}>OR PASTE</span>
          <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.06)" }} />
        </div>

        <textarea
          value={config.rawJson}
          onChange={e => setConfig(c => ({ ...c, rawJson: e.target.value }))}
          placeholder='Paste contents of leaderboard.json here...'
          rows={4}
          style={{
            fontFamily: "'IBM Plex Mono',monospace", fontSize: 11, color: "rgba(255,255,255,0.6)",
            background: "rgba(124,92,252,0.04)", border: "1px solid rgba(124,92,252,0.12)",
            borderRadius: 8, padding: 12, width: "100%", boxSizing: "border-box", resize: "vertical",
          }}
        />
        <button
          onClick={() => {
            try { onLoad(JSON.parse(config.rawJson), "json"); }
            catch { alert("Invalid JSON"); }
          }}
          style={{
            marginTop: 8, fontFamily: "'IBM Plex Mono',monospace", fontSize: 12,
            padding: "10px 20px", borderRadius: 8, border: "1px solid rgba(124,92,252,0.25)",
            background: "rgba(124,92,252,0.1)", color: "#7c5cfc", cursor: "pointer",
            letterSpacing: 1, width: "100%",
          }}
        >LOAD PASTED DATA</button>
      </div>
    </div>
  );
}

// ─── DETAIL PANEL ─────────────────────────────────────────────────────────
function DetailPanel({ dev, color, onClose }) {
  if (!dev) return null;
  return (
    <div onClick={onClose} style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", backdropFilter: "blur(10px)",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000,
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        background: "#0d1117", border: `1px solid ${color}22`, borderRadius: 16,
        padding: 32, maxWidth: 480, width: "92%", boxShadow: `0 0 60px ${color}15`,
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
          <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
            <div style={{
              width: 52, height: 52, borderRadius: "50%",
              background: `linear-gradient(135deg,${color}40,${color}15)`, border: `2px solid ${color}50`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: "'Orbitron',sans-serif", fontSize: 16, fontWeight: 700, color,
            }}>{dev.avatar}</div>
            <div>
              <h3 style={{ margin: 0, fontSize: 18, color: "#fff" }}>{dev.name}</h3>
              <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 11, color: "rgba(255,255,255,0.3)", marginTop: 2 }}>{dev.email}</div>
            </div>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.4)", fontSize: 22, cursor: "pointer" }}>×</button>
        </div>

        {dev.badges?.length > 0 && (
          <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
            {dev.badges.map((b, i) => (
              <span key={i} style={{
                background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 20, padding: "4px 12px",
                fontFamily: "'IBM Plex Mono',monospace", fontSize: 11, color: "rgba(255,255,255,0.6)",
              }}>{b.icon} {b.label}</span>
            ))}
          </div>
        )}

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
          {[
            { label: "Issues Found", val: dev.issuesIntroduced || 0, c: "#00ff88" },
            { label: "Security Issues", val: dev.vulnsFixed || 0, c: "#ff4757" },
            { label: "Code Quality", val: `${dev.codeQuality || 0}%`, c: "#7c5cfc" },
            { label: "Streak", val: `${dev.streak}d`, c: "#ffb800" },
            { label: "PRs", val: dev.prCount, c: "#ff6bff" },
            { label: "Repos", val: dev.reposContributed, c: "#00d4ff" },
          ].map((s, i) => (
            <div key={i} style={{
              background: `${s.c}08`, border: `1px solid ${s.c}15`, borderRadius: 10, padding: "12px 10px", textAlign: "center",
            }}>
              <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 20, fontWeight: 800, color: s.c }}>{s.val}</div>
              <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 10, color: "rgba(255,255,255,0.3)", marginTop: 4, letterSpacing: .5 }}>{s.label}</div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 20 }}>
          <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 11, color: "rgba(255,255,255,0.3)", marginBottom: 8, letterSpacing: 1 }}>WEEKLY ACTIVITY</div>
          <Sparkline data={dev.weeklyTrend || [0,0,0,0,0,0,0]} color={color} />
        </div>
      </div>
    </div>
  );
}

// ─── MAIN COMPONENT ───────────────────────────────────────────────────────
export default function CodacyLeaderboard() {
  const [data, setData] = useState(DEMO_DATA);
  const [dataSource, setDataSource] = useState("live");
  const [sortBy, setSortBy] = useState("issuesIntroduced");
  const [showConfig, setShowConfig] = useState(false);
  const [selectedDev, setSelectedDev] = useState(null);
  const [selectedColor, setSelectedColor] = useState("#00ff88");
  const [config, setConfig] = useState({ rawJson: "" });
  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => { setMounted(true); }, []);

  const handleLoad = useCallback((newData, source) => {
    if (newData && newData.developers) {
      setData(newData);
      setDataSource(source);
      setShowConfig(false);
    }
  }, []);

  const devs = data.developers || [];
  const filtered = devs
    .filter(d => !searchQuery || d.name.toLowerCase().includes(searchQuery.toLowerCase()) || (d.email || "").toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => (b[sortBy] || 0) - (a[sortBy] || 0));

  const totalIssues = devs.reduce((s, d) => s + (d.issuesIntroduced || 0), 0);
  const totalSecurity = devs.reduce((s, d) => s + (d.vulnsFixed || 0), 0);
  const avgQuality = devs.length ? Math.round(devs.reduce((s, d) => s + (d.codeQuality || 0), 0) / devs.length) : 0;
  const totalPRs = devs.reduce((s, d) => s + (d.prCount || 0), 0);

  return (
    <>
      <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&family=IBM+Plex+Mono:wght@400;500;600&family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      <style>{`
        @keyframes slideUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}
        ::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:rgba(0,255,136,.15);border-radius:3px}
        input::placeholder,textarea::placeholder{color:rgba(255,255,255,0.2)}
      `}</style>

      <div style={{
        minHeight: "100vh", background: "#060b10", color: "#e0e0e0",
        fontFamily: "'Space Grotesk',sans-serif", position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "fixed", inset: 0, pointerEvents: "none",
          backgroundImage: "linear-gradient(rgba(0,255,136,.025) 1px,transparent 1px),linear-gradient(90deg,rgba(0,255,136,.025) 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }} />
        <div style={{
          position: "fixed", inset: 0, pointerEvents: "none", zIndex: 2,
          background: "linear-gradient(transparent 50%,rgba(0,0,0,.02) 50%)", backgroundSize: "100% 4px",
        }} />

        <div style={{ position: "relative", zIndex: 1, maxWidth: 1000, margin: "0 auto", padding: "28px 20px" }}>

          {/* HEADER */}
          <div style={{ textAlign: "center", marginBottom: 32, animation: mounted ? "slideUp .5s ease" : "none", opacity: mounted ? 1 : 0 }}>
            <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 11, letterSpacing: 6, color: "rgba(0,255,136,.45)", textTransform: "uppercase", marginBottom: 10 }}>
              Codacy Security Dashboard
            </div>
            <h1 style={{
              fontFamily: "'Orbitron',sans-serif", fontSize: "clamp(26px,5vw,44px)", fontWeight: 900, margin: 0,
              background: "linear-gradient(135deg,#00ff88,#00d4ff,#7c5cfc)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              lineHeight: 1.1, letterSpacing: -1,
            }}>DEV LEADERBOARD</h1>
            <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 11, color: "rgba(255,255,255,.25)", marginTop: 8, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, flexWrap: "wrap" }}>
              <span style={{
                display: "inline-block", width: 6, height: 6, borderRadius: "50%",
                background: "#00ff88", animation: "pulse 2s infinite",
              }} />
              {dataSource === "live" ? "SALLAAPP LIVE" : "LOADED FROM FILE"}
              <span style={{ margin: "0 4px" }}>·</span>
              {data.total_repos || 0} repos · {data.total_developers || devs.length} devs · {data.lookback_days || 90}d window
            </div>
          </div>

          {/* STAT CARDS */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(155px,1fr))", gap: 12, marginBottom: 28 }}>
            {[
              { label: "Total Issues", value: totalIssues, color: "#00ff88", icon: "🔍" },
              { label: "Security Issues", value: totalSecurity, color: "#ff4757", icon: "🛡️" },
              { label: "Avg Quality", value: avgQuality, color: "#7c5cfc", icon: "💎", suffix: "%" },
              { label: "Total PRs", value: totalPRs, color: "#ffb800", icon: "🚀" },
            ].map((s, i) => (
              <div key={i} style={{
                background: `linear-gradient(135deg,${s.color}0d,transparent)`,
                border: `1px solid ${s.color}18`, borderRadius: 12, padding: "16px 18px",
                animation: mounted ? `slideUp ${.35 + i * .1}s ease` : "none", opacity: mounted ? 1 : 0,
              }}>
                <div style={{ fontSize: 18, marginBottom: 6 }}>{s.icon}</div>
                <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 28, fontWeight: 800, color: s.color }}>
                  <Counter value={s.value} suffix={s.suffix || ""} />
                </div>
                <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 10, color: "rgba(255,255,255,.3)", letterSpacing: 1, textTransform: "uppercase", marginTop: 3 }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* CONTROLS */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, gap: 12, flexWrap: "wrap" }}>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", flex: 1 }}>
              {SORT_OPTIONS.map(opt => (
                <button key={opt.key} onClick={() => setSortBy(opt.key)} style={{
                  fontFamily: "'IBM Plex Mono',monospace", fontSize: 11, padding: "7px 12px", borderRadius: 8,
                  border: sortBy === opt.key ? "1px solid #00ff88" : "1px solid rgba(255,255,255,.06)",
                  background: sortBy === opt.key ? "rgba(0,255,136,.1)" : "rgba(255,255,255,.02)",
                  color: sortBy === opt.key ? "#00ff88" : "rgba(255,255,255,.4)", cursor: "pointer",
                  transition: "all .2s ease", letterSpacing: .5,
                }}>
                  {opt.icon} {opt.label}
                </button>
              ))}
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <input type="text" placeholder="Search dev..." value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                style={{
                  fontFamily: "'IBM Plex Mono',monospace", fontSize: 12, padding: "7px 12px",
                  borderRadius: 8, border: "1px solid rgba(255,255,255,.08)", background: "rgba(255,255,255,.03)",
                  color: "rgba(255,255,255,.7)", outline: "none", width: 140,
                }}
              />
              <button onClick={() => setShowConfig(true)} style={{
                fontFamily: "'IBM Plex Mono',monospace", fontSize: 11, padding: "7px 14px", borderRadius: 8,
                border: "1px solid rgba(124,92,252,.25)", background: "rgba(124,92,252,.08)",
                color: "#7c5cfc", cursor: "pointer", letterSpacing: 1, whiteSpace: "nowrap",
              }}>⚙ DATA</button>
            </div>
          </div>

          {/* LEADERBOARD ROWS */}
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {filtered.map((dev, idx) => {
              const rank = idx + 1;
              const color = ACCENT[idx % ACCENT.length];
              const isTop3 = rank <= 3;
              return (
                <div key={dev.email || idx}
                  onClick={() => { setSelectedDev(dev); setSelectedColor(color); }}
                  style={{
                    display: "grid", gridTemplateColumns: "44px 1fr auto", alignItems: "center", gap: 14,
                    padding: "14px 18px", borderRadius: 12, cursor: "pointer",
                    background: isTop3 ? "rgba(255,255,255,.018)" : "transparent",
                    border: isTop3 ? `1px solid ${color}12` : "1px solid transparent",
                    transition: "all .2s ease",
                    animation: mounted ? `slideUp ${.4 + idx * .07}s ease` : "none", opacity: mounted ? 1 : 0,
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,.035)"; e.currentTarget.style.transform = "translateX(3px)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = isTop3 ? "rgba(255,255,255,.018)" : "transparent"; e.currentTarget.style.transform = "none"; }}
                >
                  <RankBadge rank={rank} />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                      <div style={{
                        width: 34, height: 34, borderRadius: "50%",
                        background: `linear-gradient(135deg,${color}40,${color}12)`, border: `1.5px solid ${color}45`,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontFamily: "'Orbitron',sans-serif", fontSize: 10, fontWeight: 700, color, flexShrink: 0,
                      }}>{dev.avatar}</div>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 14, color: isTop3 ? "#fff" : "rgba(255,255,255,.8)" }}>
                          {dev.name}
                          {dev.badges?.length > 0 && <span style={{ marginLeft: 8, fontSize: 13 }}>{dev.badges.map(b => b.icon).join(" ")}</span>}
                        </div>
                        <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 10, color: "rgba(255,255,255,.25)", marginTop: 2 }}>
                          {dev.topCategory} · {dev.streak}d streak{dev.streak >= 7 ? " 🔥" : ""} · {dev.reposContributed} repos
                        </div>
                      </div>
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 20, justifyContent: "flex-end" }}>
                    <Sparkline data={dev.weeklyTrend || [0,0,0,0,0,0,0]} color={color} />
                    <div style={{ textAlign: "right", minWidth: 64 }}>
                      <div style={{ fontFamily: "'Orbitron',sans-serif", fontSize: 20, fontWeight: 800, color, lineHeight: 1 }}>
                        {dev[sortBy] || 0}{sortBy === "codeQuality" ? "%" : ""}
                      </div>
                      <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 9, color: "rgba(255,255,255,.25)", letterSpacing: .5, marginTop: 3 }}>
                        {SORT_OPTIONS.find(s => s.key === sortBy)?.label}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
            {filtered.length === 0 && (
              <div style={{ textAlign: "center", padding: 40, color: "rgba(255,255,255,.25)", fontFamily: "'IBM Plex Mono',monospace", fontSize: 13 }}>
                {searchQuery ? `No developers matching "${searchQuery}"` : "No data loaded. Click ⚙ DATA to connect."}
              </div>
            )}
          </div>

          {/* FOOTER */}
          <div style={{
            marginTop: 36, paddingTop: 18, borderTop: "1px solid rgba(255,255,255,.05)",
            display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10,
          }}>
            <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 10, color: "rgba(255,255,255,.18)", letterSpacing: 1 }}>
              POWERED BY CODACY API v3
            </div>
            <div style={{ fontFamily: "'IBM Plex Mono',monospace", fontSize: 10, color: "rgba(255,255,255,.18)" }}>
              {data.generated_at ? `Generated: ${new Date(data.generated_at).toLocaleString()}` : ""}
            </div>
          </div>
        </div>

        {showConfig && <ConfigPanel config={config} setConfig={setConfig} onLoad={handleLoad} onClose={() => setShowConfig(false)} dataSource={dataSource} />}
        {selectedDev && <DetailPanel dev={selectedDev} color={selectedColor} onClose={() => setSelectedDev(null)} />}
      </div>
    </>
  );
}
