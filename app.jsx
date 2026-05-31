// App router & mount

const App = () => {
  const route = useRoute();

  let content;
  if (route === "" || route === "/" || route === "about") {
    content = <AboutPage />;
  } else if (route === "case-studies") {
    content = <CaseStudiesPage />;
  } else if (route.startsWith("case-studies/")) {
    const slug = route.replace("case-studies/", "");
    content = <CaseStudyDetail slug={slug} />;
  } else if (route === "leadership") {
    content = <LeadershipPage />;
  } else if (route === "experience") {
    content = <ExperiencePage />;
  } else if (route === "contact") {
    content = <ContactPage />;
  } else {
    content = (
      <section style={{ padding: "96px 0" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <div className="eyebrow" style={{ justifyContent: "center" }}>404</div>
          <h1 style={{ marginTop: 18 }}>Page not found</h1>
          <a href="#/" className="btn btn-primary" style={{ marginTop: 24 }}>Back to home</a>
        </div>
      </section>
    );
  }

  return (
    <>
      <ScrollProgress />
      <Header />
      {content}
      <Footer />
    </>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
