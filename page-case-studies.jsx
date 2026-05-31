// Case Studies index page

const FILTERS = [
  { id: "all", label: "All" },
  { id: "ott", label: "OTT Platforms", match: cs => /OTT|EPG|Video|Multi|Interactive|AI-Powered/i.test(cs.title) },
  { id: "ai", label: "AI & Personalization", match: cs => /AI-Powered/i.test(cs.title) },
  { id: "ds", label: "Design Systems", match: cs => /Design System|Framework/i.test(cs.title) },
  { id: "leadership", label: "Leadership", match: cs => /Global UX/i.test(cs.title) },
  { id: "enterprise", label: "Enterprise UX", match: cs => /Enterprise/i.test(cs.title) },
];

const CaseStudiesPage = () => {
  const [filter, setFilter] = useState("all");
  const filtered = filter === "all" ? CASE_STUDIES : CASE_STUDIES.filter(FILTERS.find(f => f.id === filter).match);
  return (
    <>
      <section style={{ padding: "56px 0 24px" }}>
        <div className="container">
          <Reveal>
            <div className="eyebrow">Portfolio / Case Studies</div>
            <h1 style={{ marginTop: 18, fontSize: "clamp(40px, 5.5vw, 64px)" }}>Case <span className="gradient-text">Studies</span></h1>
            <p className="lead" style={{ marginTop: 18, fontSize: "clamp(16px, 1.4vw, 19px)" }}>
              A curated set of product experience, design system, personalization, and leadership case studies across global video entertainment, enterprise platforms, and AI-enabled digital experiences.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <div className="grid grid-4" style={{ marginTop: 40, marginBottom: 48 }}>
              <Metric value="100M+" label="Users impacted" icon="Users"/>
              <Metric value="70+" label="Deployments" icon="Rocket"/>
              <Metric value="30+" label="Client platforms" icon="Server"/>
              <Metric value="20+" label="Years of experience" icon="Award"/>
            </div>
          </Reveal>
          <Reveal>
            <div className="filter-row">
              {FILTERS.map(f => (
                <button key={f.id} className={`filter-chip ${filter === f.id ? "active" : ""}`} onClick={() => setFilter(f.id)}>
                  {f.label}
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="grid grid-2">
            {filtered.map((cs, i) => (
              <Reveal key={cs.slug} delay={i * 40}>
                <CaseStudyPosterCard cs={cs} />
              </Reveal>
            ))}
          </div>
          {filtered.length === 0 && (
            <div style={{ textAlign: "center", padding: "60px 0", color: "var(--text-3)" }}>No case studies match this filter.</div>
          )}
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <Reveal>
            <div className="cta-card">
              <div className="cta-card-inner">
                <h2 style={{ marginTop: 0 }}>Have a similar challenge?</h2>
                <p className="lead" style={{ textAlign: "center", marginTop: 12 }}>
                  I'd be glad to share more details, walk through process, or discuss how these patterns might apply to your product.
                </p>
                <div style={{ display: "flex", gap: 12, marginTop: 18, flexWrap: "wrap", justifyContent: "center" }}>
                  <a href="#/contact" className="btn btn-primary">Get in touch <Icon name="ArrowRight" size={16}/></a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};

// Case Study Detail
const CaseStudyDetail = ({ slug }) => {
  const cs = CASE_STUDIES.find(c => c.slug === slug);
  if (!cs) return (
    <section style={{ padding: "96px 0" }}>
      <div className="container" style={{ textAlign: "center" }}>
        <h2>Case study not found</h2>
        <a href="#/case-studies" className="btn btn-secondary" style={{ marginTop: 20 }}>Back to case studies</a>
      </div>
    </section>
  );

  const idx = CASE_STUDIES.findIndex(c => c.slug === slug);
  const prev = idx > 0 ? CASE_STUDIES[idx - 1] : CASE_STUDIES[CASE_STUDIES.length - 1];
  const next = idx < CASE_STUDIES.length - 1 ? CASE_STUDIES[idx + 1] : CASE_STUDIES[0];

  return (
    <>
      <section className="cs-hero">
        <div className="hero-glow" style={{ opacity: 0.4 }}/>
        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <Reveal>
            <a href="#/case-studies" className="back-link">
              <Icon name="ArrowLeft" size={14}/> All case studies
            </a>
            <div className="cs-hero-grid">
              <div>
                <div className="eyebrow" style={{ color: cs.accent }}>
                  <span style={{ background: cs.accent, width: 18, height: 1, display: "inline-block" }}/>
                  {cs.cat}
                </div>
                <h1 className="cs-hero-title" style={{ marginTop: 18 }}>{cs.title}</h1>
                <p className="cs-hero-summary">{cs.summary}</p>
                <p className="cs-hero-meta">{cs.role}</p>
                <div style={{ display: "flex", gap: 8, marginTop: 22, flexWrap: "wrap" }}>
                  {cs.chips.map(c => <span key={c} className="chip">{c}</span>)}
                </div>
              </div>
              <div style={{
                aspectRatio: "4/3",
                borderRadius: 20,
                border: "1px solid var(--border-strong)",
                background: `linear-gradient(135deg, color-mix(in oklab, ${cs.accent} 20%, var(--bg-2)), var(--surface-2))`,
                position: "relative",
                overflow: "hidden",
                boxShadow: "var(--shadow-card)",
              }}>
                <VisualMock type={cs.visual} accent={cs.accent} image={cs.image} />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section style={{ padding: "16px 0 0" }}>
        <div className="container">
          <Reveal>
            <div className="snapshot-grid">
              {cs.snapshot.map((s, i) => (
                <div key={i} className="snapshot">
                  <div className="snapshot-label">{s.label}</div>
                  <div className="snapshot-value">{s.value}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Problem */}
      <section className="cs-section" style={{ "--accent": cs.accent }}>
        <div className="container">
          <Reveal>
            <div className="cs-section-title-row">
              <h2 style={{ marginBottom: 0 }}>The challenge</h2>
              <span className="cs-section-tag">Problem</span>
            </div>
          </Reveal>
          <div className="cs-prose" style={{ maxWidth: 820 }}>
            <Reveal delay={60}><p>{cs.problem}</p></Reveal>
          </div>
        </div>
      </section>

      {/* My Role */}
      <section className="cs-section" style={{ "--accent": cs.accent }}>
        <div className="container">
          <Reveal>
            <div className="cs-section-title-row">
              <h2 style={{ marginBottom: 0 }}>My role</h2>
              <span className="cs-section-tag">Role</span>
            </div>
          </Reveal>
          <Reveal delay={60}>
            <div className="cs-list" style={{ marginTop: 4 }}>
              {cs.myRole.map((r, i) => (
                <div key={i} className="cs-list-item">
                  <div className="dot"/>
                  <div style={{ fontSize: 15, color: "var(--text)", lineHeight: 1.55 }}>{r}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Strategy */}
      <section className="cs-section" style={{ "--accent": cs.accent }}>
        <div className="container">
          <Reveal>
            <div className="cs-section-title-row">
              <h2 style={{ marginBottom: 0 }}>{cs.strategyTitle}</h2>
              <span className="cs-section-tag">Approach</span>
            </div>
          </Reveal>
          <div className="grid grid-2">
            {cs.strategy.map((s, i) => (
              <Reveal key={i} delay={i * 50}>
                <div className="card" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 28, height: 28, borderRadius: 8, background: `color-mix(in oklab, ${cs.accent} 18%, transparent)`, color: cs.accent, display: "grid", placeItems: "center", fontWeight: 700, fontSize: 12 }}>{String(i+1).padStart(2,"0")}</div>
                    <h3 style={{ fontSize: 17, fontWeight: 600 }}>{s.title}</h3>
                  </div>
                  <p style={{ fontSize: 14.5, color: "var(--text-2)", lineHeight: 1.6 }}>{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="cs-section" style={{ "--accent": cs.accent }}>
        <div className="container">
          <Reveal>
            <div className="cs-section-title-row">
              <h2 style={{ marginBottom: 0 }}>Solution highlights</h2>
              <span className="cs-section-tag">Solution</span>
            </div>
          </Reveal>
          <Reveal delay={60}>
            <div className="cs-list" style={{ marginTop: 4 }}>
              {cs.highlights.map((h, i) => (
                <div key={i} className="cs-list-item">
                  <div style={{ width: 22, height: 22, borderRadius: "50%", background: `color-mix(in oklab, ${cs.accent} 18%, transparent)`, color: cs.accent, display: "grid", placeItems: "center", flexShrink: 0 }}>
                    <Icon name="CheckCircle" size={14}/>
                  </div>
                  <div style={{ fontSize: 15, color: "var(--text)", lineHeight: 1.55 }}>{h}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Impact */}
      <section className="cs-section" style={{ "--accent": cs.accent }}>
        <div className="container">
          <Reveal>
            <div className="cs-section-title-row">
              <h2 style={{ marginBottom: 0 }}>Impact</h2>
              <span className="cs-section-tag">Outcomes</span>
            </div>
          </Reveal>
          <div className="grid grid-2">
            {cs.impact.map((im, i) => (
              <Reveal key={i} delay={i * 50}>
                <div className="card" style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: `color-mix(in oklab, ${cs.accent} 18%, transparent)`, color: cs.accent, display: "grid", placeItems: "center", flexShrink: 0 }}>
                    <Icon name="Zap" size={16}/>
                  </div>
                  <div style={{ fontSize: 15, color: "var(--text)", lineHeight: 1.55, paddingTop: 6 }}>{im}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Reflection */}
      <section className="cs-section" style={{ "--accent": cs.accent }}>
        <div className="container">
          <Reveal>
            <div style={{
              position: "relative",
              padding: "32px 36px",
              borderRadius: 16,
              borderLeft: `3px solid ${cs.accent}`,
              background: `linear-gradient(100deg, color-mix(in oklab, ${cs.accent} 8%, var(--surface)) 0%, var(--surface-2) 60%)`,
              display: "flex",
              gap: 28,
              alignItems: "center",
              flexWrap: "wrap",
            }}>
              <div style={{
                flexShrink: 0,
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: cs.accent,
                writingMode: "horizontal-tb",
              }}>
                <Icon name="Sparkles" size={14} style={{ verticalAlign: "-2px", marginRight: 6 }}/>
                Reflection
              </div>
              <p style={{
                margin: 0,
                flex: 1,
                minWidth: 280,
                fontSize: "clamp(16px, 1.5vw, 19px)",
                color: "var(--text)",
                lineHeight: 1.55,
                letterSpacing: "-0.005em",
                fontWeight: 500,
                fontStyle: "italic",
              }}>
                "{cs.reflection}"
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Prev / Next */}
      <section style={{ padding: "24px 0 16px" }}>
        <div className="container">
          <div className="next-prev">
            <a href={`#/case-studies/${prev.slug}`} className="np-card">
              <div className="np-card-label" style={{ display: "flex", alignItems: "center", gap: 8 }}><Icon name="ArrowLeft" size={12}/>Previous</div>
              <h4>{prev.title}</h4>
            </a>
            <a href={`#/case-studies/${next.slug}`} className="np-card" style={{ textAlign: "right" }}>
              <div className="np-card-label" style={{ display: "flex", alignItems: "center", gap: 8, justifyContent: "flex-end" }}>Next <Icon name="ArrowRight" size={12}/></div>
              <h4>{next.title}</h4>
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

window.CaseStudiesPage = CaseStudiesPage;
window.CaseStudyDetail = CaseStudyDetail;
