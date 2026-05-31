// Shared components: Header, Footer, ThemeToggle, MobileMenu, Reveal, ScrollProgress

const { useState, useEffect, useRef, useCallback } = React;

// Hash-based router state
const useRoute = () => {
  const [route, setRoute] = useState(() => window.location.hash.replace(/^#\/?/, "") || "");
  useEffect(() => {
    const onHash = () => {
      setRoute(window.location.hash.replace(/^#\/?/, "") || "");
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  return route;
};
window.useRoute = useRoute;

const navigate = (path) => {
  window.location.hash = "/" + path;
};
window.navigate = navigate;

// Theme toggle
const ThemeToggle = () => {
  const [theme, setTheme] = useState(() => localStorage.getItem("sk-theme") || "dark");
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("sk-theme", theme);
  }, [theme]);
  return (
    <button className="theme-toggle" onClick={() => setTheme(t => t === "dark" ? "light" : "dark")} aria-label="Toggle theme">
      <Icon name={theme === "dark" ? "Sun" : "Moon"} size={16} />
    </button>
  );
};

// Header
const Header = () => {
  const route = useRoute();
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => { setMenuOpen(false); }, [route]);

  const navItem = (path, label) => {
    const active = (path === "case-studies" && route.startsWith("case-studies")) || route === path;
    return (
      <a key={path} href={`#/${path}`} className={active ? "active" : ""}>{label}</a>
    );
  };

  return (
    <>
      <header className="header">
        <div className="container header-inner">
          <a href="#/about" className="logo">
            <div className="logo-mark">SK</div>
            <span>Shivaram Kotari</span>
          </a>
          <nav className="nav">
            {navItem("about", "About")}
            {navItem("case-studies", "Case Studies")}
            {navItem("leadership", "Leadership")}
            {navItem("experience", "Experience")}
            {navItem("contact", "Contact")}
          </nav>
          <div className="header-cta">
            <ThemeToggle />
            <a className="btn btn-secondary btn-sm" href="assets/Shivaram_Kotari_resume.pdf" download="Shivaram_Kotari_resume.pdf" target="_blank" rel="noopener">
              <Icon name="Download" size={14} />
              Resume
            </a>
            <button className="menu-btn" onClick={() => setMenuOpen(o => !o)} aria-label="Menu">
              <Icon name={menuOpen ? "X" : "Menu"} size={18} />
            </button>
          </div>
        </div>
      </header>
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <a href="#/about">About <Icon name="ArrowRight" size={16} /></a>
        <a href="#/case-studies">Case Studies <Icon name="ArrowRight" size={16} /></a>
        <a href="#/leadership">Leadership <Icon name="ArrowRight" size={16} /></a>
        <a href="#/experience">Experience <Icon name="ArrowRight" size={16} /></a>
        <a href="#/contact">Contact <Icon name="ArrowRight" size={16} /></a>
        <div style={{ marginTop: 16, display: "flex", gap: 10, flexDirection: "column" }}>
          <a className="btn btn-primary" href="assets/Shivaram_Kotari_resume.pdf" download="Shivaram_Kotari_resume.pdf" target="_blank" rel="noopener"><Icon name="Download" size={16} />Download Resume</a>
          <button className="btn btn-secondary" onClick={() => { navigate("case-studies"); setMenuOpen(false); }}>View Case Studies</button>
        </div>
      </div>
    </>
  );
};

const Footer = () => (
  <footer className="footer">
    <div className="container footer-inner">
      <div>© 2026 Shivaram Kotari · Bengaluru, India</div>
      <div className="footer-links">
        <a href="#/about">About</a>
        <a href="#/case-studies">Case Studies</a>
        <a href="#/leadership">Leadership</a>
        <a href="#/experience">Experience</a>
        <a href="#/contact">Contact</a>
      </div>
    </div>
  </footer>
);

// Scroll-progress + reveal
const ScrollProgress = () => {
  const [w, setW] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setW(max > 0 ? (h.scrollTop / max) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <div className="scroll-progress" style={{ width: `${w}%` }} />;
};

const Reveal = ({ children, delay = 0, as: As = "div", ...rest }) => {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setTimeout(() => setShown(true), delay);
        obs.disconnect();
      }
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return <As ref={ref} className={`reveal ${shown ? "in" : ""}`} {...rest}>{children}</As>;
};

// Counting metric
const CountUp = ({ value }) => {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  // parse trailing + or M etc
  const m = value.match(/^(\d+)(.*)$/);
  const target = m ? parseInt(m[1], 10) : 0;
  const suffix = m ? m[2] : "";
  const [n, setN] = useState(target > 0 ? 0 : target);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !shown) {
        setShown(true);
        obs.disconnect();
      }
    }, { threshold: 0.3 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [shown]);

  useEffect(() => {
    if (!shown || target === 0) return;
    const start = performance.now();
    const dur = 1100;
    let raf;
    const tick = (t) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [shown, target]);

  return <span ref={ref}>{shown ? n : 0}{suffix}</span>;
};

// Metric card
const Metric = ({ value, label, icon }) => (
  <div className="metric">
    <div className="metric-icon"><Icon name={icon} size={18}/></div>
    <div className="metric-value"><CountUp value={value}/></div>
    <div className="metric-label">{label}</div>
  </div>
);

// Case study card
const CaseStudyCard = ({ cs, featured = false, hideSummary = false }) => {
  const ref = useRef(null);
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    ref.current.style.setProperty("--mx", `${x}%`);
    ref.current.style.setProperty("--my", `${y}%`);
  };
  return (
    <a ref={ref} className={`cs-card ${featured ? "cs-card-featured" : ""}`} href={`#/case-studies/${cs.slug}`} style={{ "--accent": cs.accent }} onMouseMove={onMove}>
      <div className="cs-card-visual" style={{ background: `linear-gradient(135deg, color-mix(in oklab, ${cs.accent} 12%, var(--bg-2)), var(--surface-2))` }}>
        <VisualMock type={cs.visual} accent={cs.accent} image={cs.image} />
      </div>
      <div className="cs-card-body">
        <div className="cs-card-cat" style={{ color: cs.accent }}>{cs.cat}</div>
        <h3>{cs.title}</h3>
        {!hideSummary && <p className="cs-card-summary">{cs.summary}</p>}
        <div className="cs-card-meta">{cs.meta}</div>
        <div className="cs-card-chips">
          {cs.chips.map(c => <span key={c} className="chip">{c}</span>)}
        </div>
        <div className="cs-card-cta">
          <span>View case study</span>
          <span className="arrow"><Icon name="ArrowRight" size={14}/></span>
        </div>
      </div>
    </a>
  );
};

// Capability card
const CapabilityCard = ({ c }) => {
  const ref = useRef(null);
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
    ref.current.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
  };
  return (
    <div ref={ref} className="cap-card" style={{ "--accent": c.accent }} onMouseMove={onMove}>
      <div className="cap-icon"><Icon name={c.icon} size={20} /></div>
      <h3 style={{ fontSize: 17, fontWeight: 600 }}>{c.title}</h3>
      <p style={{ fontSize: 14, color: "var(--text-2)", lineHeight: 1.55 }}>{c.desc}</p>
    </div>
  );
};

window.Header = Header;
window.Footer = Footer;
window.ScrollProgress = ScrollProgress;
window.Reveal = Reveal;
window.CountUp = CountUp;
window.Metric = Metric;
// Compact poster-style case study card (image-dominant, hover-to-reveal)
const CaseStudyPosterCard = ({ cs }) => {
  return (
    <a className="cs-poster" href={`#/case-studies/${cs.slug}`} style={{ "--accent": cs.accent }}>
      <div className="cs-poster-media" style={{
        background: cs.image
          ? `url("${cs.image}") center/cover no-repeat`
          : `linear-gradient(135deg, color-mix(in oklab, ${cs.accent} 14%, var(--bg-2)), var(--surface-2))`,
      }}>
        {!cs.image && <VisualMock type={cs.visual} accent={cs.accent} />}
      </div>
      <div className="cs-poster-scrim"/>
      <div className="cs-poster-accent">{cs.cat}</div>
      <div className="cs-poster-content">
        <h3>{cs.title}</h3>
        <div className="cs-poster-reveal">
          <div className="cs-poster-meta">{cs.meta}</div>
          <div className="cs-poster-chips">
            {cs.chips.map(c => <span key={c} className="chip">{c}</span>)}
          </div>
          <div className="cs-poster-cta">
            <span>View case study</span>
            <span className="arrow"><Icon name="ArrowRight" size={14}/></span>
          </div>
        </div>
      </div>
    </a>
  );
};

window.CaseStudyCard = CaseStudyCard;
window.CaseStudyPosterCard = CaseStudyPosterCard;
window.CapabilityCard = CapabilityCard;
window.ThemeToggle = ThemeToggle;
