// Tweaks controller — three expressive controls that reshape the whole feel.
// Mounts its own React root (#tweaks-root) and applies changes globally via
// CSS custom properties + data-attributes on <html>, so the entire site
// reacts without threading props through every component.

const { useEffect: useTweakEffect } = React;

// --- Accent moods: [blue, purple, pink, cyan] -------------------------------
// "Aurora" mirrors the native per-theme palette, so selecting it is a true
// no-op (we clear overrides and let the theme tokens show through).
const ACCENT_MOODS = {
  aurora:   { label: "Aurora",   palette: ["#4F7CFF", "#9B5CFF", "#FF7AB6", "#23C6FF"] },
  sunset:   { label: "Sunset",   palette: ["#FF7A3C", "#FF3F7E", "#FFB24C", "#FF6B6B"] },
  emerald:  { label: "Emerald",  palette: ["#10B981", "#0EA5E9", "#5EEAD4", "#22D3EE"] },
  platinum: { label: "Platinum", palette: ["#6470A0", "#94A0C0", "#C9D2E6", "#7C88AE"] },
};
const MOOD_KEYS = Object.keys(ACCENT_MOODS);
const moodKeyForPalette = (pal) => {
  if (!Array.isArray(pal)) return "aurora";
  const hit = MOOD_KEYS.find((k) => ACCENT_MOODS[k].palette[0].toLowerCase() === String(pal[0]).toLowerCase());
  return hit || "aurora";
};

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": ["#4F7CFF", "#9B5CFF", "#FF7AB6", "#23C6FF"],
  "atmosphere": "cinematic",
  "headline": "modern"
}/*EDITMODE-END*/;

const HEADLINE_FONTS = {
  modern:    "'Inter', system-ui, -apple-system, sans-serif",
  editorial: "'Newsreader', Georgia, 'Times New Roman', serif",
  display:   "'Bricolage Grotesque', 'Inter', system-ui, sans-serif",
};

function TweaksController() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const root = document.documentElement;

  // Accent mood → recolor the gradient/accent system + ambient glows
  useTweakEffect(() => {
    const accentVars = ["--blue", "--purple", "--pink", "--cyan"];
    const glowVars = ["--hero-glow-1", "--hero-glow-2", "--hero-glow-3"];
    const moodKey = moodKeyForPalette(t.accent);
    if (moodKey === "aurora") {
      // Restore native theme tokens
      [...accentVars, ...glowVars].forEach((v) => root.style.removeProperty(v));
    } else {
      const [b, p, pk, c] = ACCENT_MOODS[moodKey].palette;
      root.style.setProperty("--blue", b);
      root.style.setProperty("--purple", p);
      root.style.setProperty("--pink", pk);
      root.style.setProperty("--cyan", c);
      root.style.setProperty("--hero-glow-1", `color-mix(in srgb, ${b} 34%, transparent)`);
      root.style.setProperty("--hero-glow-2", `color-mix(in srgb, ${p} 30%, transparent)`);
      root.style.setProperty("--hero-glow-3", `color-mix(in srgb, ${c} 22%, transparent)`);
    }
  }, [t.accent]);

  // Atmosphere → ambient glow + depth intensity
  useTweakEffect(() => {
    root.setAttribute("data-atmosphere", t.atmosphere);
  }, [t.atmosphere]);

  // Headline character → display typeface for all headings
  useTweakEffect(() => {
    root.setAttribute("data-headline", t.headline);
    root.style.setProperty("--font-display", HEADLINE_FONTS[t.headline] || HEADLINE_FONTS.modern);
  }, [t.headline]);

  const setMood = (palette) => setTweak("accent", palette);
  const note = (text) => (
    <div style={{ fontSize: 11.5, lineHeight: 1.45, color: "var(--text-3, #78849A)", margin: "-2px 0 10px" }}>{text}</div>
  );

  return (
    <TweaksPanel title="Tweaks">
      <TweakSection label="Accent mood">
        {note("Recolors the whole gradient system — text, buttons, glows, accents.")}
      </TweakSection>
      <TweakColor
        label="Palette"
        value={t.accent}
        options={MOOD_KEYS.map((k) => ACCENT_MOODS[k].palette)}
        onChange={setMood}
      />

      <TweakSection label="Atmosphere">
        {note("From cinematic ambient light to flat, editorial calm.")}
      </TweakSection>
      <TweakRadio
        label="Depth"
        value={t.atmosphere}
        options={["cinematic", "calm", "flat"]}
        onChange={(v) => setTweak("atmosphere", v)}
      />

      <TweakSection label="Headline character">
        {note("Swaps the typeface behind every heading.")}
      </TweakSection>
      <TweakRadio
        label="Type"
        value={t.headline}
        options={["modern", "editorial", "display"]}
        onChange={(v) => setTweak("headline", v)}
      />
    </TweaksPanel>
  );
}

ReactDOM.createRoot(document.getElementById("tweaks-root")).render(<TweaksController />);
