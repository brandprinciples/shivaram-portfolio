// Home page

const HeroVisual = () => {
  // Parallax floating cards
  const ref = useRef(null);
  useEffect(() => {
    let raf;
    const onScroll = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        const els = ref.current?.querySelectorAll("[data-depth]") || [];
        els.forEach(el => {
          const d = parseFloat(el.dataset.depth);
          el.style.transform = `translate3d(0, ${y * d}px, 0)`;
        });
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div ref={ref} className="hero-visual">
      {/* Backdrop frame */}
      <div className="hero-visual-card" data-depth="-0.04" style={{
        inset: "8% 8% 8% 8%",
        background: "linear-gradient(160deg, var(--surface), var(--bg-2))",
        zIndex: 1,
      }}>
        <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--red)", opacity: 0.7 }}/>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--amber)", opacity: 0.7 }}/>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--green)", opacity: 0.7 }}/>
        </div>
        <div style={{ display: "flex", gap: 8, flex: 1 }}>
          <div style={{ width: "30%", display: "flex", flexDirection: "column", gap: 6 }}>
            {[0,1,2,3,4].map(i => (
              <div key={i} style={{ height: 9, borderRadius: 4, background: i === 1 ? "color-mix(in oklab, var(--blue) 30%, transparent)" : "var(--surface-2)", border: "1px solid var(--border)" }}/>
            ))}
          </div>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ flex: 1.4, borderRadius: 10, background: "linear-gradient(135deg, var(--blue), var(--purple))", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", left: 14, top: 14, width: 40, height: 5, borderRadius: 3, background: "rgba(255,255,255,0.5)" }}/>
              <div style={{ position: "absolute", left: 14, top: 24, width: 70, height: 4, borderRadius: 2, background: "rgba(255,255,255,0.3)" }}/>
              <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", width: 44, height: 44, borderRadius: "50%", background: "rgba(255,255,255,0.92)", display: "grid", placeItems: "center" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="var(--blue)"><polygon points="6 4 20 12 6 20"/></svg>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 6 }}>
              {[0,1,2].map(i => <div key={i} style={{ aspectRatio: "3/4", borderRadius: 6, background: `linear-gradient(160deg, color-mix(in oklab, var(--purple) ${30-i*8}%, transparent), var(--surface))`, border: "1px solid var(--border)" }}/>)}
            </div>
          </div>
        </div>
      </div>

      {/* Floating card 1, AI */}
      <div className="hero-visual-card" data-depth="-0.08" style={{ top: "10%", right: "-4%", width: "44%", zIndex: 3, padding: 14, background: "linear-gradient(160deg, var(--elevated), var(--surface-2))" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
          <div style={{ width: 24, height: 24, borderRadius: 6, background: "color-mix(in oklab, var(--pink) 20%, transparent)", color: "var(--pink)", display: "grid", placeItems: "center" }}>
            <Icon name="Sparkles" size={12} />
          </div>
          <div style={{ fontSize: 11, fontWeight: 600, color: "var(--text)" }}>AI Personalization</div>
        </div>
        <div style={{ height: 6, background: "var(--surface-2)", borderRadius: 3, marginBottom: 4 }}/>
        <div style={{ height: 6, background: "var(--surface-2)", borderRadius: 3, width: "70%", marginBottom: 8 }}/>
        <div style={{ display: "flex", gap: 4 }}>
          {[0,1,2,3].map(i => (
            <div key={i} style={{ flex: 1, height: 24, borderRadius: 4, background: `linear-gradient(180deg, var(--pink), transparent)`, opacity: 0.8 - i * 0.18 }}/>
          ))}
        </div>
      </div>

      {/* Floating card 2, Design System */}
      <div className="hero-visual-card" data-depth="-0.05" style={{ bottom: "8%", left: "-2%", width: "42%", zIndex: 3, padding: 14, background: "linear-gradient(160deg, var(--elevated), var(--surface-2))" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
          <div style={{ width: 24, height: 24, borderRadius: 6, background: "color-mix(in oklab, var(--green) 20%, transparent)", color: "var(--green)", display: "grid", placeItems: "center" }}>
            <Icon name="Layers" size={12} />
          </div>
          <div style={{ fontSize: 11, fontWeight: 600, color: "var(--text)" }}>Design System</div>
        </div>
        <div style={{ display: "flex", gap: 4 }}>
          {["var(--blue)","var(--purple)","var(--cyan)","var(--green)","var(--amber)","var(--pink)"].map((c, i) => (
            <div key={i} style={{ width: 18, height: 18, borderRadius: 5, background: c }}/>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 4, marginTop: 8 }}>
          {[0,1,2].map(i => (
            <div key={i} style={{ height: 22, background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 4 }}/>
          ))}
        </div>
      </div>

      {/* Floating chip, Global */}
      <div className="hero-visual-card" data-depth="-0.10" style={{ top: "0%", left: "5%", padding: "10px 14px", zIndex: 4, background: "var(--elevated)", display: "flex", alignItems: "center", gap: 8, flexDirection: "row" }}>
        <Icon name="Globe" size={14} />
        <span style={{ fontSize: 12, fontWeight: 500 }}>10+ Markets</span>
      </div>
      <div className="hero-visual-card" data-depth="-0.06" style={{ bottom: "-2%", right: "8%", padding: "10px 14px", zIndex: 4, background: "var(--elevated)", display: "flex", alignItems: "center", gap: 8, flexDirection: "row" }}>
        <Icon name="Users" size={14} />
        <span style={{ fontSize: 12, fontWeight: 500 }}>100M+ Users</span>
      </div>
    </div>
  );
};

const HomePage = () => {
  return (
    <>
      <section className="hero">
        <div className="hero-glow"/>
        <div className="hero-glow-3"/>
        <div className="container">
          <div className="hero-inner">
            <div>
              <Reveal>
                <div className="eyebrow">Senior Product Experience Design Leader</div>
                <h1 className="hero-title">
                  Shivaram <br/>
                  <span className="gradient-text">Kotari</span>
                </h1>
                <p className="hero-tagline">Design Executive. Experience Architect. Strategic Leader.</p>
                <p className="hero-intro">
                  Senior product experience design leader shaping OTT, enterprise, and AI-driven digital products across TV, mobile, web, and operator ecosystems. I connect product strategy, design systems, personalization, research, and global design operations to create scalable experiences used by millions worldwide.
                </p>
                <div className="hero-cta">
                  <a href="#/case-studies" className="btn btn-primary">View Case Studies <Icon name="ArrowRight" size={16}/></a>
                  <a className="btn btn-secondary" href="assets/Shivaram_Kotari_resume.pdf" download="Shivaram_Kotari_resume.pdf" target="_blank" rel="noopener"><Icon name="Download" size={16}/>Download Resume</a>
                  <a href="#/contact" className="btn btn-ghost">Contact <Icon name="ArrowUpRight" size={14}/></a>
                </div>
              </Reveal>
            </div>
            <Reveal delay={140}><HeroVisual /></Reveal>
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section style={{ padding: "0 0 32px" }}>
        <div className="container">
          <Reveal>
            <div className="grid grid-5">
              {METRICS.map(m => <Metric key={m.label} {...m} />)}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Positioning */}
      <section>
        <div className="container">
          <div className="section-head">
            <Reveal>
              <div className="eyebrow">Positioning</div>
              <h2 style={{ marginTop: 12 }}>Design Executive. <span className="gradient-text">Experience Architect.</span> Strategic Leader.</h2>
              <p className="lead" style={{ marginTop: 16 }}>
                I help product organizations move from feature-led delivery to experience-led transformation. My work spans interactive video platforms, AI-powered personalization, scalable UI frameworks, global design systems, and cross-functional design leadership across enterprise and entertainment ecosystems.
              </p>
            </Reveal>
          </div>
          <div className="grid grid-3">
            {CAPABILITIES.map((c, i) => (
              <Reveal key={c.title} delay={i * 40}>
                <CapabilityCard c={c}/>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured case studies */}
      <section>
        <div className="container">
          <div className="section-head" style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 24, maxWidth: "none" }}>
            <Reveal>
              <div style={{ maxWidth: 640 }}>
                <div className="eyebrow">Case Studies</div>
                <h2 style={{ marginTop: 12 }}>Transformation Case Studies</h2>
                <p className="lead" style={{ marginTop: 14 }}>
                  Selected product and design leadership work across OTT, AI, design systems, global UX, and enterprise learning.
                </p>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <a href="#/case-studies" className="btn btn-secondary">All case studies <Icon name="ArrowRight" size={16}/></a>
            </Reveal>
          </div>

          {/* Featured 4, poster style */}
          <div className="grid grid-2" style={{ marginBottom: 18 }}>
            {CASE_STUDIES.filter(cs => cs.featured).map((cs, i) => (
              <Reveal key={cs.slug} delay={i * 60}>
                <CaseStudyPosterCard cs={cs} />
              </Reveal>
            ))}
          </div>
          {/* Remaining 4, poster style */}
          <div className="grid grid-2">
            {CASE_STUDIES.filter(cs => !cs.featured).map((cs, i) => (
              <Reveal key={cs.slug} delay={i * 50}>
                <CaseStudyPosterCard cs={cs} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How I build */}
      <section>
        <div className="container">
          <div className="section-head">
            <Reveal>
              <div className="eyebrow">Method</div>
              <h2 style={{ marginTop: 12 }}>How I build world-class design</h2>
            </Reveal>
          </div>
          <div className="grid grid-3">
            {STEPS.map((s, i) => (
              <Reveal key={i} delay={i * 50}>
                <div className="step">
                  <div className="step-num">{String(i + 1).padStart(2, "0")}</div>
                  <h3 style={{ fontSize: 17, fontWeight: 600 }}>{s}</h3>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Career journey */}
      <section>
        <div className="container">
          <div className="section-head">
            <Reveal>
              <div className="eyebrow">Journey</div>
              <h2 style={{ marginTop: 12 }}>Career journey</h2>
            </Reveal>
          </div>
          <Reveal>
            <div className="timeline">
              {CAREER.map((c, i) => (
                <div key={i} className="tl-item">
                  <div className="tl-date">{c.date}</div>
                  <div className="tl-title">{c.title}</div>
                  <div className="tl-desc">{c.desc}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Awards */}
      <section>
        <div className="container">
          <div className="section-head">
            <Reveal>
              <div className="eyebrow">Recognition</div>
              <h2 style={{ marginTop: 12 }}>Awards & recognition</h2>
              <p className="lead" style={{ marginTop: 14 }}>
                Contributed to award-winning product initiatives and recognized design, UX, and brand transformation programs across Synamedia, Cisco/NDS, and SumTotal.
              </p>
            </Reveal>
          </div>
          <div className="grid grid-3">
            {AWARDS.map((a, i) => (
              <Reveal key={a.title} delay={i * 40}>
                <div className="card" style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: "color-mix(in oklab, var(--amber) 16%, transparent)", color: "var(--amber)", display: "grid", placeItems: "center", flexShrink: 0 }}>
                    <Icon name={a.icon} size={18}/>
                  </div>
                  <div>
                    <h3 style={{ fontSize: 16, fontWeight: 600 }}>{a.title}</h3>
                    <p style={{ fontSize: 14, color: "var(--text-2)", marginTop: 6, lineHeight: 1.55 }}>{a.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Insights */}
      <section>
        <div className="container">
          <div className="section-head">
            <Reveal>
              <div className="eyebrow">Writing</div>
              <h2 style={{ marginTop: 12 }}>Insights & articles</h2>
            </Reveal>
          </div>
          <div className="grid grid-3">
            {INSIGHTS.map((ins, i) => (
              <Reveal key={ins.title} delay={i * 50}>
                <div className="insight">
                  <div className="insight-img">
                    <div style={{ position: "absolute", inset: 0, background: `linear-gradient(135deg, color-mix(in oklab, ${["var(--blue)","var(--purple)","var(--cyan)"][i]} 30%, transparent), transparent)` }}/>
                    <div style={{ position: "absolute", inset: 24, display: "flex", flexDirection: "column", gap: 6, justifyContent: "flex-end" }}>
                      <div className="mock-row mid"/>
                      <div className="mock-row short"/>
                    </div>
                  </div>
                  <div className="chip" style={{ alignSelf: "flex-start" }}>{ins.tag}</div>
                  <h3 style={{ fontSize: 18 }}>{ins.title}</h3>
                  <div className="insight-link">Read insight <Icon name="ArrowRight" size={14}/></div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container">
          <Reveal>
            <div className="cta-card">
              <div className="cta-card-inner">
                <div className="eyebrow">Let's connect</div>
                <h2 style={{ marginTop: 12, maxWidth: 700 }}>Let's build <span className="gradient-text">transformative experiences.</span></h2>
                <p className="lead" style={{ marginTop: 14, textAlign: "center" }}>
                  Open to conversations about product experience strategy, AI-driven personalization, OTT platforms, design leadership, and global UX transformation.
                </p>
                <div style={{ display: "flex", gap: 12, marginTop: 18, flexWrap: "wrap", justifyContent: "center" }}>
                  <a href="#/contact" className="btn btn-primary">Get in touch <Icon name="ArrowRight" size={16}/></a>
                  <a href="#/case-studies" className="btn btn-secondary">View case studies</a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};

window.HomePage = HomePage;
