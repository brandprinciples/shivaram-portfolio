// Higher-fidelity product mockups for case study cards & detail heroes.
// All vector — no real assets — but designed to read as real product UI.

const Poster = ({ from, to, label, sub, tone = "light", size = 11 }) => (
  <div style={{
    position: "relative",
    aspectRatio: "2/3",
    borderRadius: 4,
    overflow: "hidden",
    background: `linear-gradient(160deg, ${from}, ${to})`,
    boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
  }}>
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 50%, rgba(0,0,0,0.7))" }}/>
    {label && <div style={{ position: "absolute", left: 5, bottom: 5, right: 5 }}>
      <div style={{ fontSize: size, fontWeight: 700, color: tone === "dark" ? "#111" : "#fff", letterSpacing: "-0.01em", lineHeight: 1.1 }}>{label}</div>
      {sub && <div style={{ fontSize: size - 3, color: tone === "dark" ? "rgba(0,0,0,0.65)" : "rgba(255,255,255,0.75)", marginTop: 2 }}>{sub}</div>}
    </div>}
  </div>
);

// 1. OTT — Streaming home screen
const MockOTT = ({ accent = "var(--blue)" }) => (
  <div style={{ position: "absolute", inset: 0, padding: 14, display: "flex", flexDirection: "column", gap: 10, background: "linear-gradient(180deg, #0A0E1A, #060812)" }}>
    {/* Top nav */}
    <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "0 4px" }}>
      <div style={{ fontSize: 12, fontWeight: 800, color: accent, letterSpacing: "-0.02em" }}>STREAM</div>
      <div style={{ display: "flex", gap: 10, fontSize: 9, color: "rgba(255,255,255,0.75)", fontWeight: 500 }}>
        <span style={{ color: "#fff" }}>Home</span>
        <span>Movies</span>
        <span>Shows</span>
        <span>Live</span>
        <span>My List</span>
      </div>
      <div style={{ marginLeft: "auto", display: "flex", gap: 6, alignItems: "center" }}>
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <div style={{ width: 12, height: 12, borderRadius: "50%", background: `linear-gradient(135deg, ${accent}, var(--purple))` }}/>
      </div>
    </div>

    {/* Hero banner */}
    <div style={{ position: "relative", aspectRatio: "16/7", borderRadius: 8, overflow: "hidden", background: `linear-gradient(110deg, ${accent} 0%, #1a1f3a 60%, #0A0E1A 100%)` }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 80% 50%, rgba(255,255,255,0.15), transparent 50%)" }}/>
      <div style={{ position: "absolute", left: 12, top: 10, right: 12, bottom: 10, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
        <div style={{ display: "inline-flex", gap: 4, marginBottom: 5 }}>
          <span style={{ padding: "2px 5px", borderRadius: 3, background: "rgba(255,255,255,0.18)", fontSize: 6.5, fontWeight: 600, color: "white", letterSpacing: "0.08em" }}>FEATURED</span>
          <span style={{ padding: "2px 5px", borderRadius: 3, border: "1px solid rgba(255,255,255,0.3)", fontSize: 6.5, fontWeight: 600, color: "white" }}>4K HDR</span>
        </div>
        <div style={{ fontSize: 14, fontWeight: 800, color: "white", letterSpacing: "-0.02em", lineHeight: 1 }}>Northern Lights</div>
        <div style={{ fontSize: 7, color: "rgba(255,255,255,0.7)", marginTop: 3 }}>Drama · 2026 · 8 Episodes</div>
        <div style={{ display: "flex", gap: 4, marginTop: 6 }}>
          <div style={{ padding: "4px 8px", borderRadius: 4, background: "white", color: "#111", fontSize: 7, fontWeight: 700, display: "flex", alignItems: "center", gap: 3 }}>
            <svg width="6" height="6" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20"/></svg>
            Play
          </div>
          <div style={{ padding: "4px 8px", borderRadius: 4, background: "rgba(255,255,255,0.18)", color: "white", fontSize: 7, fontWeight: 600 }}>+ My List</div>
        </div>
      </div>
    </div>

    {/* Rail 1 */}
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <div style={{ fontSize: 8, fontWeight: 700, color: "white", letterSpacing: "-0.01em" }}>Continue Watching</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 4 }}>
        <Poster from={accent} to="#1a1f3a" label="Skyline" sub="S2 · E4" size={7}/>
        <Poster from="#7c4dff" to="#1a0f3a" label="The Vault" sub="68%" size={7}/>
        <Poster from="#ff6b9d" to="#3a0f2a" label="Tide" sub="Movie" size={7}/>
        <Poster from="#23c6ff" to="#0a2a3a" label="Patrol" sub="S1" size={7}/>
        <Poster from="#f5b83d" to="#3a2a0a" label="Solstice" size={7}/>
      </div>
    </div>
  </div>
);

// 2. Multi-platform devices
const MockDevices = ({ accent = "var(--purple)" }) => (
  <div style={{ position: "absolute", inset: 0, padding: 14, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, background: "radial-gradient(circle at 50% 60%, rgba(155,92,255,0.18), transparent 70%), #0A0E1A" }}>
    {/* TV */}
    <div style={{ width: "48%", aspectRatio: "16/10", flexShrink: 0 }}>
      <div style={{ width: "100%", height: "100%", borderRadius: 8, border: "2px solid #2a2f3e", background: "linear-gradient(180deg, #0d1226, #060812)", padding: 6, display: "flex", flexDirection: "column", gap: 4, boxShadow: "0 10px 30px rgba(0,0,0,0.5)" }}>
        {/* TV top */}
        <div style={{ display: "flex", alignItems: "center", gap: 5, padding: "0 2px" }}>
          <div style={{ fontSize: 6, fontWeight: 800, color: accent, letterSpacing: "-0.02em" }}>STREAM</div>
          <div style={{ display: "flex", gap: 5, fontSize: 5, color: "rgba(255,255,255,0.6)" }}>
            <span style={{ color: "white" }}>Home</span><span>Movies</span><span>Live</span>
          </div>
        </div>
        {/* TV hero */}
        <div style={{ aspectRatio: "16/7", borderRadius: 4, background: `linear-gradient(110deg, ${accent}, #1a1f3a)`, position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 5, bottom: 4 }}>
            <div style={{ fontSize: 7, fontWeight: 800, color: "white" }}>Aurora</div>
            <div style={{ fontSize: 4, color: "rgba(255,255,255,0.7)" }}>Drama · 2026</div>
          </div>
        </div>
        {/* TV rail */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 3 }}>
          {[
            ["#5566ff", "#2a1f6a"],
            ["#ff6b9d", "#3a0f2a"],
            ["#23c6ff", "#0a2a3a"],
            ["#f5b83d", "#3a2a0a"],
            ["#21c77a", "#0a2a1a"],
          ].map(([a, b], i) => <div key={i} style={{ aspectRatio: "2/3", borderRadius: 2, background: `linear-gradient(160deg, ${a}, ${b})` }}/>)}
        </div>
      </div>
      <div style={{ width: "30%", height: 4, background: "#2a2f3e", margin: "3px auto 0", borderRadius: "0 0 4px 4px" }}/>
    </div>

    {/* Tablet */}
    <div style={{ width: "20%", aspectRatio: "3/4.2", flexShrink: 0, borderRadius: 8, border: "2px solid #2a2f3e", background: "#060812", padding: 4, display: "flex", flexDirection: "column", gap: 3, boxShadow: "0 10px 30px rgba(0,0,0,0.5)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", padding: "0 2px" }}>
        <div style={{ fontSize: 5, fontWeight: 800, color: accent }}>STREAM</div>
        <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#1a1f3a" }}/>
      </div>
      <div style={{ aspectRatio: "16/10", borderRadius: 3, background: `linear-gradient(160deg, ${accent}, #1a1f3a)` }}/>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 2 }}>
        <Poster from="#5566ff" to="#1a1f3a" size={5}/>
        <Poster from="#ff6b9d" to="#3a0f2a" size={5}/>
        <Poster from="#23c6ff" to="#0a2a3a" size={5}/>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 2 }}>
        <Poster from="#21c77a" to="#0a2a1a" size={5}/>
        <Poster from="#f5b83d" to="#3a2a0a" size={5}/>
        <Poster from="#9b5cff" to="#1a0f3a" size={5}/>
      </div>
    </div>

    {/* Phone */}
    <div style={{ width: "13%", aspectRatio: "9/19", flexShrink: 0, borderRadius: 10, border: "2px solid #2a2f3e", background: "#060812", padding: 3, display: "flex", flexDirection: "column", gap: 2.5, boxShadow: "0 10px 30px rgba(0,0,0,0.5)" }}>
      <div style={{ height: 3, background: "#1a1f3a", borderRadius: 2, width: "50%", margin: "0 auto" }}/>
      <div style={{ aspectRatio: "9/12", borderRadius: 3, background: `linear-gradient(180deg, ${accent}, #1a1f3a)`, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 3, bottom: 3, right: 3 }}>
          <div style={{ fontSize: 5, fontWeight: 700, color: "white" }}>Stream</div>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}>
        <Poster from="#5566ff" to="#1a1f3a" size={5}/>
        <Poster from="#ff6b9d" to="#3a0f2a" size={5}/>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 2 }}>
        <Poster from="#23c6ff" to="#0a2a3a" size={5}/>
        <Poster from="#21c77a" to="#0a2a1a" size={5}/>
      </div>
      <div style={{ marginTop: "auto", display: "flex", justifyContent: "space-around", padding: 2 }}>
        {[0,1,2,3].map(i => <div key={i} style={{ width: 4, height: 4, borderRadius: "50%", background: i === 0 ? accent : "#2a2f3e" }}/>)}
      </div>
    </div>
  </div>
);

// 3. EPG — Detailed program grid
const MockEPG = ({ accent = "var(--cyan)" }) => {
  const channels = [
    { name: "BBC One", color: "#cc0000" },
    { name: "Sky News", color: "#0073cf" },
    { name: "Discovery", color: "#0073e6" },
    { name: "ESPN", color: "#c8102e" },
    { name: "HBO", color: "#000" },
    { name: "Disney", color: "#1d3b94" },
  ];
  const programs = [
    ["The Morning Show", "Breaking News", "Wildlife", "Premier League", "House Dragon", "Mandalorian"],
    ["Tide", "Markets Live", "Cosmos", "Champions", "Succession", "Bluey"],
    ["Sport Hour", "Tech Today", "Oceans", "NBA Tonight", "Last of Us", "Loki"],
  ];
  return (
    <div style={{ position: "absolute", inset: 0, padding: 14, display: "flex", flexDirection: "column", gap: 6, background: "#0A0E1A" }}>
      {/* Top bar */}
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <div style={{ fontSize: 9, fontWeight: 700, color: "white" }}>TV Guide</div>
        <div style={{ marginLeft: "auto", display: "flex", gap: 4 }}>
          <div style={{ padding: "2px 6px", borderRadius: 3, background: accent, fontSize: 6, fontWeight: 700, color: "#0A0E1A" }}>NOW</div>
          <div style={{ padding: "2px 6px", borderRadius: 3, background: "#1a1f2e", fontSize: 6, color: "rgba(255,255,255,0.6)" }}>+30m</div>
          <div style={{ padding: "2px 6px", borderRadius: 3, background: "#1a1f2e", fontSize: 6, color: "rgba(255,255,255,0.6)" }}>+1h</div>
        </div>
      </div>
      {/* Time header */}
      <div style={{ display: "grid", gridTemplateColumns: "44px 1fr 1fr 1fr", gap: 3, paddingLeft: 0 }}>
        <div/>
        <div style={{ fontSize: 6, color: "rgba(255,255,255,0.5)", fontWeight: 600 }}>8:00 PM</div>
        <div style={{ fontSize: 6, color: "rgba(255,255,255,0.5)", fontWeight: 600 }}>8:30 PM</div>
        <div style={{ fontSize: 6, color: "rgba(255,255,255,0.5)", fontWeight: 600 }}>9:00 PM</div>
      </div>
      {/* Rows */}
      <div style={{ display: "flex", flexDirection: "column", gap: 3, flex: 1 }}>
        {channels.map((ch, r) => (
          <div key={r} style={{ display: "grid", gridTemplateColumns: "44px 1fr 1fr 1fr", gap: 3, alignItems: "stretch" }}>
            <div style={{ borderRadius: 3, background: "#10162a", padding: "3px 5px", display: "flex", alignItems: "center", gap: 3, border: "1px solid #1a1f2e" }}>
              <div style={{ width: 8, height: 8, borderRadius: 1.5, background: ch.color, flexShrink: 0 }}/>
              <div style={{ fontSize: 5.5, fontWeight: 600, color: "white", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{ch.name.split(" ")[0]}</div>
            </div>
            {programs.map((slot, c) => {
              const isLive = r === 1 && c === 0;
              return (
                <div key={c} style={{
                  borderRadius: 3,
                  background: isLive ? accent : "#10162a",
                  border: isLive ? "1px solid " + accent : "1px solid #1a1f2e",
                  padding: "3px 5px",
                  fontSize: 5.5,
                  fontWeight: isLive ? 700 : 500,
                  color: isLive ? "#0A0E1A" : "rgba(255,255,255,0.85)",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                  display: "flex",
                  alignItems: "center",
                }}>{slot[r]}</div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

// 4. Design system — Tokens, components, patterns
const MockSystem = ({ accent = "var(--green)" }) => (
  <div style={{ position: "absolute", inset: 0, padding: 14, display: "flex", flexDirection: "column", gap: 8, background: "linear-gradient(180deg, #0d1422, #060812)" }}>
    {/* Header */}
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <div>
        <div style={{ fontSize: 8, fontWeight: 700, color: "white" }}>Design System</div>
        <div style={{ fontSize: 6, color: "rgba(255,255,255,0.5)" }}>v3.2.0 · 142 components</div>
      </div>
      <div style={{ padding: "3px 6px", borderRadius: 3, background: accent, fontSize: 6, fontWeight: 700, color: "#0A0E1A" }}>STABLE</div>
    </div>

    {/* Color tokens */}
    <div>
      <div style={{ fontSize: 6, fontWeight: 600, color: "rgba(255,255,255,0.5)", letterSpacing: "0.08em", marginBottom: 4 }}>COLOR / PRIMARY</div>
      <div style={{ display: "flex", gap: 3 }}>
        {["#1a4dff", "#3d6bff", "#5e85ff", "#7f9eff", "#a3b8ff", "#c7d4ff", "#e3eaff"].map((c, i) => (
          <div key={i} style={{ flex: 1, height: 18, borderRadius: 3, background: c, position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", left: 2, top: 2, fontSize: 5, fontWeight: 700, color: i < 3 ? "white" : "#0a0e1a" }}>{(i+1)*100}</div>
          </div>
        ))}
      </div>
    </div>

    {/* Type ramp */}
    <div>
      <div style={{ fontSize: 6, fontWeight: 600, color: "rgba(255,255,255,0.5)", letterSpacing: "0.08em", marginBottom: 4 }}>TYPOGRAPHY</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <div style={{ fontSize: 12, fontWeight: 800, color: "white", letterSpacing: "-0.02em", lineHeight: 1 }}>Heading XL</div>
        <div style={{ fontSize: 8, fontWeight: 600, color: "rgba(255,255,255,0.85)", letterSpacing: "-0.01em", lineHeight: 1 }}>Heading Medium</div>
        <div style={{ fontSize: 6, color: "rgba(255,255,255,0.6)", lineHeight: 1 }}>Body text · 14/20 · regular weight</div>
      </div>
    </div>

    {/* Components */}
    <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 5 }}>
      <div style={{ padding: 6, border: "1px solid #1f2538", borderRadius: 4, background: "#10162a" }}>
        <div style={{ fontSize: 5, color: "rgba(255,255,255,0.4)", letterSpacing: "0.08em", marginBottom: 3 }}>BUTTON</div>
        <div style={{ display: "flex", gap: 3, flexWrap: "wrap" }}>
          <div style={{ padding: "3px 6px", borderRadius: 3, background: accent, fontSize: 5.5, fontWeight: 600, color: "#0A0E1A" }}>Primary</div>
          <div style={{ padding: "3px 6px", borderRadius: 3, background: "#1f2538", fontSize: 5.5, fontWeight: 600, color: "white" }}>Secondary</div>
        </div>
      </div>
      <div style={{ padding: 6, border: "1px solid #1f2538", borderRadius: 4, background: "#10162a" }}>
        <div style={{ fontSize: 5, color: "rgba(255,255,255,0.4)", letterSpacing: "0.08em", marginBottom: 3 }}>INPUT</div>
        <div style={{ padding: "3px 5px", borderRadius: 3, border: "1px solid " + accent, background: "#0a0e1a", fontSize: 5.5, color: "rgba(255,255,255,0.6)" }}>Search…</div>
      </div>
    </div>
  </div>
);

// 5. AI Personalization
const MockAI = ({ accent = "var(--pink)" }) => (
  <div style={{ position: "absolute", inset: 0, padding: 14, display: "flex", flexDirection: "column", gap: 6, background: "radial-gradient(ellipse at 0% 0%, rgba(255,122,182,0.15), transparent 50%), #0A0E1A" }}>
    {/* Header with sparkle */}
    <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
      <div style={{ width: 14, height: 14, borderRadius: 4, background: `linear-gradient(135deg, ${accent}, var(--purple))`, display: "grid", placeItems: "center" }}>
        <svg width="8" height="8" viewBox="0 0 24 24" fill="white"><path d="M12 3l1.9 5.8L20 10.5l-5.8 1.9L12 18l-1.9-5.8L4 10.5l5.8-1.7z"/></svg>
      </div>
      <div>
        <div style={{ fontSize: 7.5, fontWeight: 700, color: "white" }}>For You</div>
        <div style={{ fontSize: 5.5, color: "rgba(255,255,255,0.5)" }}>Based on what you've watched this week</div>
      </div>
      <div style={{ marginLeft: "auto", display: "flex", gap: 3 }}>
        <div style={{ padding: "2px 4px", borderRadius: 2, background: "#1a1f2e", fontSize: 5, color: "rgba(255,255,255,0.6)" }}>Movies</div>
        <div style={{ padding: "2px 4px", borderRadius: 2, background: accent, fontSize: 5, fontWeight: 700, color: "#0a0e1a" }}>All</div>
      </div>
    </div>

    {/* Top pick card */}
    <div style={{ position: "relative", aspectRatio: "16/6", borderRadius: 5, background: `linear-gradient(110deg, ${accent}, #2a0a1f 80%)`, overflow: "hidden", padding: "6px 8px", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
      <div style={{ display: "flex", gap: 3, marginBottom: 3 }}>
        <span style={{ padding: "1.5px 4px", borderRadius: 2, background: "rgba(255,255,255,0.2)", fontSize: 5, fontWeight: 700, color: "white" }}>96% MATCH</span>
        <span style={{ padding: "1.5px 4px", borderRadius: 2, border: "1px solid rgba(255,255,255,0.4)", fontSize: 5, fontWeight: 600, color: "white" }}>NEW</span>
      </div>
      <div style={{ fontSize: 11, fontWeight: 800, color: "white", letterSpacing: "-0.02em" }}>The Last Light</div>
      <div style={{ fontSize: 5.5, color: "rgba(255,255,255,0.75)" }}>Because you watched Aurora · Thriller</div>
    </div>

    {/* Recommendations grid */}
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 4 }}>
      {[
        { from: "#5566ff", to: "#1a1f3a", label: "Skyfall", match: 94 },
        { from: "#23c6ff", to: "#0a2a3a", label: "Drift", match: 91 },
        { from: "#f5b83d", to: "#3a2a0a", label: "Sol", match: 88 },
        { from: "#21c77a", to: "#0a2a1a", label: "Wild", match: 85 },
      ].map((p, i) => (
        <div key={i} style={{ position: "relative", aspectRatio: "2/3", borderRadius: 3, background: `linear-gradient(160deg, ${p.from}, ${p.to})`, overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 3, top: 3, padding: "1px 3px", borderRadius: 2, background: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)", fontSize: 4.5, fontWeight: 700, color: accent }}>{p.match}%</div>
          <div style={{ position: "absolute", left: 3, bottom: 3, fontSize: 5.5, fontWeight: 700, color: "white" }}>{p.label}</div>
        </div>
      ))}
    </div>

    {/* Signal bar */}
    <div style={{ padding: "6px 8px", borderRadius: 4, background: "#10162a", border: "1px solid #1a1f2e", display: "flex", alignItems: "center", gap: 6 }}>
      <div style={{ width: 14, height: 14, borderRadius: "50%", background: `radial-gradient(circle, ${accent}, transparent 70%)`, position: "relative" }}>
        <div style={{ position: "absolute", inset: 4, borderRadius: "50%", background: accent }}/>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 6, fontWeight: 600, color: "white" }}>Learning your taste</div>
        <div style={{ fontSize: 5, color: "rgba(255,255,255,0.5)" }}>24 signals this week · 142 total</div>
      </div>
      <div style={{ fontSize: 5.5, fontWeight: 700, color: accent }}>Tune →</div>
    </div>
  </div>
);

// 6. Framework — Layered architecture
const MockFramework = ({ accent = "var(--amber)" }) => {
  const layers = [
    { name: "Documentation", count: "Usage · Rules · Examples", icon: "📖" },
    { name: "Templates", count: "TV · Mobile · Web · Operator", emphasis: false },
    { name: "Components", count: "142 versioned · 8 platforms", emphasis: true },
    { name: "Patterns", count: "Discovery · Playback · Auth", emphasis: false },
    { name: "Foundations", count: "Color · Type · Space · Motion", emphasis: false },
  ];
  return (
    <div style={{ position: "absolute", inset: 0, padding: 14, background: "linear-gradient(180deg, #0d1422, #060812)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 10 }}>
        <div style={{ width: 14, height: 14, borderRadius: 4, background: `linear-gradient(135deg, ${accent}, #c87a00)`, display: "grid", placeItems: "center", color: "#0A0E1A", fontWeight: 800, fontSize: 9 }}>P</div>
        <div>
          <div style={{ fontSize: 8, fontWeight: 700, color: "white" }}>Product Evolution UI</div>
          <div style={{ fontSize: 5.5, color: "rgba(255,255,255,0.5)" }}>30+ client platforms · 100M+ users</div>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
        {layers.map((l, i) => (
          <div key={i} style={{
            padding: "7px 9px",
            borderRadius: 5,
            background: l.emphasis ? `linear-gradient(90deg, ${accent}, color-mix(in oklab, ${accent} 50%, #1a1f2e))` : "#10162a",
            border: l.emphasis ? "1px solid " + accent : "1px solid #1a1f2e",
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginLeft: Math.abs(i - 2) * 6,
            marginRight: Math.abs(i - 2) * 6,
            boxShadow: l.emphasis ? `0 4px 12px color-mix(in oklab, ${accent} 30%, transparent)` : "none",
          }}>
            <div style={{ width: 14, height: 14, borderRadius: 3, background: l.emphasis ? "rgba(0,0,0,0.25)" : "#1a1f2e", display: "grid", placeItems: "center" }}>
              <div style={{ width: 6, height: 6, borderRadius: 1.5, background: l.emphasis ? "#0a0e1a" : accent }}/>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 7, fontWeight: 700, color: l.emphasis ? "#0a0e1a" : "white" }}>{l.name}</div>
              <div style={{ fontSize: 5.5, color: l.emphasis ? "rgba(0,0,0,0.65)" : "rgba(255,255,255,0.5)", marginTop: 1 }}>{l.count}</div>
            </div>
            <div style={{ fontSize: 5.5, fontWeight: 700, color: l.emphasis ? "#0a0e1a" : "rgba(255,255,255,0.4)", letterSpacing: "0.08em" }}>L{5 - i}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

// 7. Global UX — World map with regions
const MockGlobe = ({ accent = "var(--cyan)" }) => {
  const regions = [
    { x: 22, y: 36, label: "US", count: 12, size: 11 },
    { x: 30, y: 60, label: "LATAM", count: 5, size: 7 },
    { x: 50, y: 32, label: "EU", count: 18, size: 12 },
    { x: 55, y: 50, label: "EMEA", count: 9, size: 9 },
    { x: 75, y: 42, label: "APAC", count: 14, size: 11 },
    { x: 82, y: 65, label: "ANZ", count: 4, size: 6 },
  ];
  return (
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 50%, rgba(35,198,255,0.12), transparent 70%), #0A0E1A", padding: 14 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
        <div>
          <div style={{ fontSize: 8, fontWeight: 700, color: "white" }}>Global Coverage</div>
          <div style={{ fontSize: 5.5, color: "rgba(255,255,255,0.5)" }}>62 active deployments · 10 markets</div>
        </div>
        <div style={{ display: "flex", gap: 3 }}>
          <div style={{ padding: "2px 5px", borderRadius: 2, background: accent, fontSize: 5, fontWeight: 700, color: "#0A0E1A" }}>LIVE</div>
        </div>
      </div>
      <div style={{ position: "relative", aspectRatio: "16/9", borderRadius: 6, background: "linear-gradient(180deg, #0a1224, #060812)", border: "1px solid #1a1f2e", overflow: "hidden" }}>
        <svg viewBox="0 0 100 60" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
          {/* Latitude grid */}
          {[10, 20, 30, 40, 50].map(y => <line key={y} x1="0" y1={y} x2="100" y2={y} stroke="rgba(255,255,255,0.05)" strokeWidth="0.2"/>)}
          {[10, 25, 40, 55, 70, 85].map(x => <line key={x} x1={x} y1="0" x2={x} y2="60" stroke="rgba(255,255,255,0.05)" strokeWidth="0.2"/>)}

          {/* Approx continent shapes */}
          <path d="M15,18 L28,15 L32,22 L30,30 L20,32 L13,28 Z" fill={`color-mix(in oklab, ${accent} 14%, transparent)`} stroke={`color-mix(in oklab, ${accent} 30%, transparent)`} strokeWidth="0.3"/>
          <path d="M25,38 L32,36 L36,45 L33,52 L26,50 Z" fill={`color-mix(in oklab, ${accent} 14%, transparent)`} stroke={`color-mix(in oklab, ${accent} 30%, transparent)`} strokeWidth="0.3"/>
          <path d="M44,16 L58,15 L62,22 L55,28 L46,26 Z" fill={`color-mix(in oklab, ${accent} 14%, transparent)`} stroke={`color-mix(in oklab, ${accent} 30%, transparent)`} strokeWidth="0.3"/>
          <path d="M48,30 L62,32 L66,40 L60,48 L52,46 L48,38 Z" fill={`color-mix(in oklab, ${accent} 14%, transparent)`} stroke={`color-mix(in oklab, ${accent} 30%, transparent)`} strokeWidth="0.3"/>
          <path d="M66,18 L84,20 L88,32 L80,42 L72,38 L68,28 Z" fill={`color-mix(in oklab, ${accent} 14%, transparent)`} stroke={`color-mix(in oklab, ${accent} 30%, transparent)`} strokeWidth="0.3"/>
          <path d="M78,52 L86,52 L88,58 L80,58 Z" fill={`color-mix(in oklab, ${accent} 14%, transparent)`} stroke={`color-mix(in oklab, ${accent} 30%, transparent)`} strokeWidth="0.3"/>

          {/* Connections */}
          {regions.map((a, i) => regions.slice(i+1).map((b, j) => (
            <line key={`${i}-${j}`} x1={a.x*0.6} y1={a.y*0.6} x2={b.x*0.6} y2={b.y*0.6} stroke={accent} strokeWidth="0.15" strokeOpacity="0.4" strokeDasharray="0.6 0.8"/>
          )))}
        </svg>
        {/* Nodes */}
        {regions.map((r, i) => (
          <div key={i} style={{ position: "absolute", left: `${r.x}%`, top: `${r.y}%`, transform: "translate(-50%, -50%)", display: "flex", alignItems: "center", gap: 3 }}>
            <div style={{ position: "relative", width: r.size, height: r.size }}>
              <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: accent, opacity: 0.2 }}/>
              <div style={{ position: "absolute", inset: r.size * 0.25 + "px", borderRadius: "50%", background: accent, boxShadow: `0 0 8px ${accent}` }}/>
            </div>
            <div style={{ padding: "1px 3px", borderRadius: 2, background: "rgba(10,14,26,0.85)", border: "1px solid " + accent, fontSize: 4.5, fontWeight: 700, color: "white", whiteSpace: "nowrap" }}>
              {r.label} · {r.count}
            </div>
          </div>
        ))}
      </div>
      {/* Bottom stat row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 4, marginTop: 8 }}>
        {[["Markets","10+"],["Teams","6"],["Languages","14"]].map(([k,v],i)=>(
          <div key={i} style={{ padding: "5px 7px", borderRadius: 3, background: "#10162a", border: "1px solid #1a1f2e" }}>
            <div style={{ fontSize: 4.5, color: "rgba(255,255,255,0.4)", letterSpacing: "0.08em" }}>{k.toUpperCase()}</div>
            <div style={{ fontSize: 8, fontWeight: 700, color: "white" }}>{v}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

// 8. Enterprise Learning dashboard
const MockEnterprise = ({ accent = "var(--red)" }) => (
  <div style={{ position: "absolute", inset: 0, padding: 14, display: "flex", flexDirection: "column", gap: 6, background: "linear-gradient(180deg, #11141c, #060812)" }}>
    {/* Header */}
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <div>
        <div style={{ fontSize: 8, fontWeight: 700, color: "white" }}>Learning Platform</div>
        <div style={{ fontSize: 5.5, color: "rgba(255,255,255,0.5)" }}>Q4 2026 · Enterprise Edition</div>
      </div>
      <div style={{ display: "flex", gap: 3 }}>
        <div style={{ width: 14, height: 14, borderRadius: 3, background: "#1a1f2e" }}/>
        <div style={{ width: 14, height: 14, borderRadius: "50%", background: `linear-gradient(135deg, ${accent}, #c8102e)` }}/>
      </div>
    </div>

    {/* KPI cards */}
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 4 }}>
      {[
        { label: "Active Learners", value: "12,847", delta: "+8.4%", up: true },
        { label: "Completion", value: "94%", delta: "+2.1%", up: true },
        { label: "Avg Time", value: "23m", delta: "-3.2%", up: false },
      ].map((k, i) => (
        <div key={i} style={{ padding: 6, borderRadius: 4, background: "#10162a", border: "1px solid #1a1f2e" }}>
          <div style={{ fontSize: 5, color: "rgba(255,255,255,0.45)", letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 600 }}>{k.label}</div>
          <div style={{ fontSize: 10, fontWeight: 800, color: "white", letterSpacing: "-0.02em", marginTop: 2 }}>{k.value}</div>
          <div style={{ fontSize: 5, fontWeight: 600, color: k.up ? "#21c77a" : accent, marginTop: 1 }}>{k.delta}</div>
        </div>
      ))}
    </div>

    {/* Chart */}
    <div style={{ flex: 1, padding: 8, borderRadius: 4, background: "#10162a", border: "1px solid #1a1f2e", display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
        <div style={{ fontSize: 6, fontWeight: 600, color: "white" }}>Completions / Week</div>
        <div style={{ display: "flex", gap: 4, fontSize: 4.5, color: "rgba(255,255,255,0.5)" }}>
          <span style={{ display: "flex", alignItems: "center", gap: 2 }}><span style={{ width: 4, height: 4, borderRadius: "50%", background: accent }}/>Required</span>
          <span style={{ display: "flex", alignItems: "center", gap: 2 }}><span style={{ width: 4, height: 4, borderRadius: "50%", background: "#5566ff" }}/>Elective</span>
        </div>
      </div>
      <div style={{ flex: 1, display: "flex", alignItems: "flex-end", gap: 3 }}>
        {[
          [55, 30], [70, 40], [60, 50], [80, 55], [65, 45], [90, 60], [75, 70], [85, 75]
        ].map(([a, b], i) => (
          <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", gap: 1, alignItems: "stretch" }}>
            <div style={{ height: `${a}%`, background: accent, borderRadius: "2px 2px 0 0", opacity: 0.95 }}/>
            <div style={{ height: `${b}%`, background: "#5566ff", borderRadius: "0 0 2px 2px", opacity: 0.85 }}/>
          </div>
        ))}
      </div>
    </div>

    {/* Course list row */}
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 4 }}>
      {[
        { title: "Leadership 101", prog: 78, color: accent },
        { title: "Compliance", prog: 92, color: "#5566ff" },
      ].map((c, i) => (
        <div key={i} style={{ padding: 5, borderRadius: 3, background: "#10162a", border: "1px solid #1a1f2e" }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <div style={{ fontSize: 5.5, fontWeight: 600, color: "white" }}>{c.title}</div>
            <div style={{ fontSize: 5, color: c.color, fontWeight: 700 }}>{c.prog}%</div>
          </div>
          <div style={{ height: 2, borderRadius: 1, background: "#1a1f2e", marginTop: 3, overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${c.prog}%`, background: c.color }}/>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const VISUALS = { ott: MockOTT, devices: MockDevices, epg: MockEPG, system: MockSystem, ai: MockAI, framework: MockFramework, globe: MockGlobe, enterprise: MockEnterprise };

const VisualMock = ({ type, accent, image }) => {
  if (image) {
    return (
      <div style={{
        position: "absolute",
        inset: 0,
        backgroundImage: `url("${image}")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}/>
    );
  }
  const Comp = VISUALS[type] || MockOTT;
  return <Comp accent={accent} />;
};

window.VisualMock = VisualMock;
