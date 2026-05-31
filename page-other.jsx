// Leadership, About, Contact pages

const LeadershipPage = () => (
  <>
    <section style={{ padding: "56px 0 32px", position: "relative", overflow: "hidden" }}>
      <div className="hero-glow"/>
      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        <Reveal>
          <div className="eyebrow">Leadership</div>
          <h1 style={{ marginTop: 18, fontSize: "clamp(40px, 6vw, 68px)" }}>Leadership <span className="gradient-text">philosophy</span></h1>
          <p className="lead" style={{ marginTop: 22, fontSize: "clamp(16px, 1.4vw, 20px)" }}>
            My leadership approach is built around clarity, trust, design maturity, and measurable product outcomes. I help teams move from delivery execution to strategic experience impact.
          </p>
        </Reveal>
      </div>
    </section>

    <section>
      <div className="container">
        <div className="section-head">
          <Reveal><div className="eyebrow">Principles</div><h2 style={{ marginTop: 12 }}>Principles that guide my work</h2></Reveal>
        </div>
        <div className="grid grid-3">
          {LEADERSHIP_PRINCIPLES.map((p, i) => (
            <Reveal key={p.n} delay={i * 40}>
              <div className="step">
                <div className="step-num">{p.n}</div>
                <h3 style={{ fontSize: 17, fontWeight: 600 }}>{p.title}</h3>
                <p style={{ fontSize: 14, color: "var(--text-2)", lineHeight: 1.55 }}>{p.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section>
      <div className="container">
        <div className="section-head">
          <Reveal><div className="eyebrow">People</div><h2 style={{ marginTop: 12 }}>Growing design capability</h2></Reveal>
        </div>
        <div className="grid grid-2">
          {[
            { title: "The player-coach model", desc: "I lead by doing, designing alongside the team while coaching, reviewing, and removing blockers. Strategy stays grounded in craft.", icon: "Users" },
            { title: "Hiring philosophy", desc: "Hire for taste, curiosity, and collaboration. Strong portfolios matter, but the ability to think clearly with others matters more.", icon: "Plus" },
            { title: "Team development", desc: "Career frameworks, structured feedback, paired design reviews, and stretch assignments that grow people into senior practitioners.", icon: "GraduationCap" },
            { title: "Building design culture", desc: "Rituals, critique, research shares, design jams, that make excellent work the default, not the exception.", icon: "Heart" },
          ].map((c, i) => (
            <Reveal key={c.title} delay={i * 50}>
              <div className="card" style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: "color-mix(in oklab, var(--blue) 16%, transparent)", color: "var(--blue)", display: "grid", placeItems: "center", flexShrink: 0 }}>
                  <Icon name={c.icon} size={20}/>
                </div>
                <div>
                  <h3 style={{ fontSize: 18, fontWeight: 600 }}>{c.title}</h3>
                  <p style={{ fontSize: 14.5, color: "var(--text-2)", marginTop: 8, lineHeight: 1.6 }}>{c.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section>
      <div className="container">
        <div className="section-head">
          <Reveal><div className="eyebrow">Operations</div><h2 style={{ marginTop: 12 }}>Scaling design effectively</h2></Reveal>
        </div>
        <div className="grid grid-3">
          {[
            { title: "DesignOps challenges", desc: "Tooling, governance, hiring, and rituals, the unglamorous work that determines whether design scales or fragments.", icon: "Workflow", accent: "var(--blue)" },
            { title: "Design system as infrastructure", desc: "Components and tokens are product code, not a side project. Treat them with the same rigor as backend services.", icon: "Layers", accent: "var(--green)" },
            { title: "AI in design operations", desc: "Using AI to accelerate research synthesis, content variations, and design QA, augmenting craft, not replacing judgment.", icon: "BrainCircuit", accent: "var(--pink)" },
          ].map((c, i) => (
            <Reveal key={c.title} delay={i * 60}>
              <div className="cap-card" style={{ "--accent": c.accent }}>
                <div className="cap-icon"><Icon name={c.icon} size={20}/></div>
                <h3 style={{ fontSize: 17, fontWeight: 600 }}>{c.title}</h3>
                <p style={{ fontSize: 14, color: "var(--text-2)", lineHeight: 1.55 }}>{c.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section>
      <div className="container">
        <div className="section-head">
          <Reveal><div className="eyebrow">Point of view</div><h2 style={{ marginTop: 12 }}>Where video experience is going</h2></Reveal>
        </div>
        <div className="grid grid-2">
          {[
            { from: "Channels", to: "Personal content streams", desc: "Linear schedules give way to viewer-shaped streams blending live, on-demand, and social signals." },
            { from: "Search", to: "Predictive discovery", desc: "The next great content surface anticipates intent, the search box becomes a fallback, not the front door." },
            { from: "Passive viewing", to: "Interactive experiences", desc: "Live polls, choose-your-own-narrative, watch parties, and second-screen layers reshape what 'watching' means." },
            { from: "Manual journeys", to: "AI-assisted journeys", desc: "Assistants help viewers find, schedule, summarize, and continue content across devices with minimal effort." },
          ].map((s, i) => (
            <Reveal key={i} delay={i * 50}>
              <div className="card" style={{ padding: 28 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
                  <span style={{ fontSize: 13, padding: "6px 12px", borderRadius: 999, background: "var(--surface-2)", border: "1px solid var(--border)", color: "var(--text-3)" }}>{s.from}</span>
                  <Icon name="ArrowRight" size={16}/>
                  <span className="chip chip-accent">{s.to}</span>
                </div>
                <p style={{ fontSize: 15, color: "var(--text-2)", lineHeight: 1.6 }}>{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section className="cta-section">
      <div className="container">
        <Reveal>
          <div className="cta-card">
            <div className="cta-card-inner">
              <div style={{ fontSize: 80, lineHeight: 1, background: "linear-gradient(135deg, var(--blue), var(--purple))", WebkitBackgroundClip: "text", backgroundClip: "text", WebkitTextFillColor: "transparent", fontFamily: "serif", marginBottom: -16 }}>"</div>
              <h2 style={{ maxWidth: 800, fontSize: "clamp(24px, 3vw, 36px)", fontWeight: 500, letterSpacing: "-0.01em", lineHeight: 1.3 }}>
                The future of video UX is not more features. It is smarter experiences that feel effortless, relevant, and human.
              </h2>
              <div style={{ marginTop: 18, fontSize: 14, color: "var(--text-3)" }}>,  Shivaram Kotari</div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  </>
);

const AboutPage = () => (
  <>
    <section style={{ padding: "24px 0 0", position: "relative", overflow: "hidden" }}>
      <div className="hero-glow"/>
      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        <div className="about-grid">
          <Reveal style={{ alignSelf: "start", paddingTop: 8 }}>
            <div className="eyebrow">About</div>
            <h1 style={{ marginTop: 18, fontSize: "clamp(40px, 5.5vw, 64px)" }}>Shivaram <span className="gradient-text">Kotari</span></h1>
            <div style={{ marginTop: 12, fontSize: 17, color: "var(--text-2)", fontWeight: 500 }}>Senior Manager, Product Experience Design</div>
            <p className="lead" style={{ marginTop: 20 }}>
              I am a product experience design leader with 20+ years of experience across OTT, enterprise platforms, AI-driven personalization, global UX leadership, and scalable design systems. My work connects business strategy, customer insight, design craft, and technology execution.
            </p>
            <div style={{ display: "flex", gap: 12, marginTop: 28, flexWrap: "wrap" }}>
              <a href="#/contact" className="btn btn-primary">Get in touch <Icon name="ArrowRight" size={16}/></a>
              <a className="btn btn-secondary" href="assets/Shivaram_Kotari_resume.pdf" download="Shivaram_Kotari_resume.pdf" target="_blank" rel="noopener"><Icon name="Download" size={16}/>Download Resume</a>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <img
              src="assets/Shivaram-photo-5.png"
              alt="Shivaram Kotari"
              className="about-photo"
            />
          </Reveal>
        </div>
      </div>
    </section>

    <section>
      <div className="container">
        <div className="section-head">
          <Reveal><div className="eyebrow">Expertise</div><h2 style={{ marginTop: 12 }}>Core expertise</h2></Reveal>
        </div>
        <div className="grid grid-3">
          {CAPABILITIES.map((c, i) => (
            <Reveal key={c.title} delay={i * 40}><CapabilityCard c={c}/></Reveal>
          ))}
        </div>
      </div>
    </section>

    <section>
      <div className="container">
        <div className="section-head">
          <Reveal><div className="eyebrow">Tools</div><h2 style={{ marginTop: 12 }}>Tools of the trade</h2></Reveal>
        </div>
        <Reveal>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {["Figma", "Sketch", "Adobe Creative Suite", "Axure", "Balsamiq", "Whimsical", "GlyphsApp", "Jira", "Confluence", "Miro", "FigJam", "Notion"].map(t => (
              <span key={t} className="chip" style={{ padding: "10px 18px", fontSize: 13 }}>{t}</span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>

    <section>
      <div className="container">
        <div className="section-head">
          <Reveal><div className="eyebrow">Human side</div><h2 style={{ marginTop: 12 }}>Beyond the screen</h2></Reveal>
        </div>
        <div className="grid grid-4">
          {[
            { title: "Visual arts", desc: "Sketching, photography, and visual experimentation as a personal practice.", icon: "Eye", accent: "var(--purple)" },
            { title: "Technology", desc: "Staying close to emerging platforms, AI tools, and product innovation.", icon: "Code", accent: "var(--blue)" },
            { title: "Mentorship", desc: "Coaching designers and supporting community programs.", icon: "GraduationCap", accent: "var(--green)" },
            { title: "Industry engagement", desc: "Speaking, writing, and contributing to design conversations.", icon: "Lightbulb", accent: "var(--amber)" },
          ].map((h, i) => (
            <Reveal key={h.title} delay={i * 50}>
              <div className="cap-card" style={{ "--accent": h.accent }}>
                <div className="cap-icon"><Icon name={h.icon} size={18}/></div>
                <h3 style={{ fontSize: 16, fontWeight: 600 }}>{h.title}</h3>
                <p style={{ fontSize: 13.5, color: "var(--text-2)", lineHeight: 1.55 }}>{h.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <ContactBlock/>
  </>
);

const ContactBlock = () => (
  <section>
    <div className="container">
      <div className="section-head">
        <Reveal><div className="eyebrow">Contact</div><h2 style={{ marginTop: 12 }}>Get in touch</h2></Reveal>
      </div>
      <div className="grid grid-4">
        {[
          { label: "Email", value: CONTACT.email, icon: "Mail", href: `mailto:${CONTACT.email}` },
          { label: "Phone", value: CONTACT.phone, icon: "Phone", href: `tel:${CONTACT.phone.replace(/\s/g,"")}` },
          { label: "Location", value: CONTACT.location, icon: "MapPin", href: "#" },
          { label: "LinkedIn", value: "linkedin.com/in/shivaramk", icon: "Linkedin", href: "https://www.linkedin.com/in/shivaramk/", external: true },
        ].map((c, i) => (
          <Reveal key={c.label} delay={i * 40}>
            <a href={c.href} className="contact-card" {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              <div className="contact-icon"><Icon name={c.icon} size={18}/></div>
              <div>
                <div className="contact-label">{c.label}</div>
                <div className="contact-value">{c.value}</div>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

const ContactPage = () => (
  <>
    <section style={{ padding: "56px 0 24px", position: "relative", overflow: "hidden" }}>
      <div className="hero-glow"/>
      <div className="container" style={{ position: "relative", zIndex: 2, textAlign: "center" }}>
        <Reveal>
          <div className="eyebrow" style={{ justifyContent: "center" }}>Contact</div>
          <h1 style={{ marginTop: 18, fontSize: "clamp(40px, 6vw, 72px)", maxWidth: 900, margin: "18px auto 0" }}>
            Let's build <span className="gradient-text">transformative experiences.</span>
          </h1>
          <p className="lead" style={{ marginTop: 22, fontSize: "clamp(16px, 1.4vw, 19px)", margin: "22px auto 0" }}>
            Interested in discussing product experience strategy, design leadership, OTT platforms, AI-driven personalization, or global UX transformation? I would be happy to connect.
          </p>
          <div style={{ display: "flex", gap: 12, marginTop: 32, justifyContent: "center", flexWrap: "wrap" }}>
            <a className="btn btn-primary" href="assets/Shivaram_Kotari_resume.pdf" download="Shivaram_Kotari_resume.pdf" target="_blank" rel="noopener"><Icon name="Download" size={16}/>Download Resume</a>
          </div>
        </Reveal>
      </div>
    </section>

    <ContactBlock/>

    <section>
      <div className="container">
        <Reveal>
          <div style={{
            padding: "clamp(32px, 5vw, 64px)",
            borderRadius: 24,
            border: "1px solid var(--border)",
            background: "linear-gradient(160deg, var(--surface), var(--surface-2))",
          }}>
            <div className="grid grid-2">
              <div>
                <h3 style={{ fontSize: 22, fontWeight: 600 }}>Available for</h3>
                <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 10 }}>
                  {[
                    "Design leadership consulting",
                    "Product experience strategy",
                    "OTT and video platform UX",
                    "AI-driven personalization",
                    "Design system audits and roadmaps",
                    "Speaking and workshops",
                  ].map(a => (
                    <div key={a} style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 15, color: "var(--text)" }}>
                      <Icon name="CheckCircle" size={16} stroke="var(--green)"/>
                      <span>{a}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 style={{ fontSize: 22, fontWeight: 600 }}>Response time</h3>
                <p style={{ marginTop: 18, fontSize: 15, color: "var(--text-2)", lineHeight: 1.65 }}>
                  I typically reply within 1–2 business days. For urgent matters, phone or LinkedIn is the fastest way to reach me.
                </p>
                <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 8 }}>
                  <div style={{ fontSize: 12, color: "var(--text-3)", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 600 }}>Currently</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 15, color: "var(--text)" }}>
                    <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--green)", boxShadow: "0 0 12px var(--green)" }}/>
                    Open to senior design leadership conversations
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  </>
);

window.LeadershipPage = LeadershipPage;
window.AboutPage = AboutPage;
window.ContactPage = ContactPage;
