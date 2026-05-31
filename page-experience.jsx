// Experience page — cinematic career timeline

const ExpStatChip = ({ value, label }) => (
  <div className="exp-chip">
    <span className="exp-chip-value">{value}</span>
    <span className="exp-chip-label">{label}</span>
  </div>
);

const ExpTagRow = ({ tags, accent }) => (
  <div className="exp-tags">
    {tags.map((t) => (
      <span key={t} className="exp-tag" style={{ "--tag-accent": accent }}>{t}</span>
    ))}
  </div>
);

const ExperienceCard = ({ job, side }) => {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { setShown(true); io.unobserve(e.target); }
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className={`tl-row ${shown ? "is-in" : ""}`} ref={ref}>
      <article
        className={`exp-card ${job.current ? "exp-card-current" : ""}`}
        style={{ "--card-accent": job.accent }}
        tabIndex={0}
      >
        <div className="exp-card-head">
          <div className="exp-card-org">
            <span className="exp-card-company">{job.org}</span>
            {job.current && <span className="exp-badge">Current Role</span>}
          </div>
          <span className="exp-card-dates">{job.dates}</span>
        </div>
        <h3 className="exp-card-role">{job.title}</h3>
        <div className="exp-card-meta">
          <span><Icon name="MapPin" size={13}/> {job.location}</span>
          <span className="exp-dot-sep">·</span>
          <span>{job.span}</span>
        </div>
        {job.type && <div className="exp-card-type">{job.type}</div>}
        <p className="exp-card-summary">{job.summary}</p>
        <ul className="exp-card-bullets">
          {job.bullets.map((b, i) => (
            <li key={i}><span className="exp-bullet-dot" style={{ background: job.accent }}/><span>{b}</span></li>
          ))}
        </ul>
        {job.tags && <ExpTagRow tags={job.tags} accent={job.accent} />}
      </article>
    </div>
  );
};

const ExperiencePage = () => {
  const slug = (org) => org.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  const [active, setActive] = useState(0);

  useEffect(() => {
    const sections = EXPERIENCE.map((j) => document.getElementById("exp-" + slug(j.org))).filter(Boolean);
    if (!sections.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const idx = sections.indexOf(e.target);
            if (idx >= 0) setActive(idx);
          }
        });
      },
      { threshold: 0.4, rootMargin: "-30% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <section className="exp-hero">
        <div className="exp-hero-glow" aria-hidden="true"/>
        <div className="container">
          <Reveal>
            <div className="eyebrow">Career Journey</div>
            <h1 className="exp-hero-title">
              Experience Across <span className="gradient-text">Product, UX, Video Platforms &amp; Brand Systems</span>
            </h1>
            <p className="lead exp-hero-lead">
              A leadership journey spanning product experience design, global UX transformation, OTT and interactive video platforms, enterprise branding, design systems, creative strategy, and scalable design operations across global markets.
            </p>
            <div className="exp-chips">
              <ExpStatChip value="25+ Years" label="Experience" />
              <ExpStatChip value="100M+" label="Users Impacted" />
              <ExpStatChip value="Global" label="Product Deployments" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="exp-timeline-section">
        <div className="container exp-layout">
          <aside className="exp-mininav" aria-label="Career navigation">
            <div className="exp-mininav-inner">
              <div className="exp-mininav-title">Timeline</div>
              {EXPERIENCE.map((j, i) => (
                <a
                  key={j.org}
                  href={`#exp-${slug(j.org)}`}
                  className={`exp-mininav-link ${active === i ? "is-active" : ""}`}
                  style={{ "--link-accent": j.accent }}
                  onClick={(e) => {
                    e.preventDefault();
                    const el = document.getElementById("exp-" + slug(j.org));
                    if (el) {
                      const y = el.getBoundingClientRect().top + window.scrollY - 96;
                      window.scrollTo({ top: y, behavior: "smooth" });
                    }
                  }}
                >
                  <span className="exp-mininav-dot"/>
                  <span className="exp-mininav-label">{j.org}</span>
                </a>
              ))}
            </div>
          </aside>

          <div className="exp-timeline">
            {EXPERIENCE.map((job, i) => (
              <div key={job.org} id={"exp-" + slug(job.org)}>
                <ExperienceCard job={job} side={i % 2 === 0 ? "left" : "right"} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="exp-cta">
        <div className="container">
          <Reveal>
            <div className="exp-cta-card">
              <h2>Let's build the next chapter together.</h2>
              <p>Open to leadership conversations around product experience, design strategy, and scaling global design teams.</p>
              <div className="exp-cta-actions">
                <a href="#/contact" className="btn btn-primary">Get in touch <Icon name="ArrowRight" size={16}/></a>
                <a className="btn btn-secondary" href="assets/Shivaram_Kotari_resume.pdf" download="Shivaram_Kotari_resume.pdf" target="_blank" rel="noopener"><Icon name="Download" size={16}/>Download Resume</a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};

window.ExperiencePage = ExperiencePage;
