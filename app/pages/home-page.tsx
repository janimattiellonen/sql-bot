import * as stylex from "@stylexjs/stylex";

export function HomePage() {
  return (
    <main {...stylex.props(styles.page)}>
      <section {...stylex.props(styles.card)}>
        <span {...stylex.props(styles.badge)}>Stylex is working</span>
        <h1 {...stylex.props(styles.title)}>SQL Bot</h1>
        <p {...stylex.props(styles.tagline)}>
          Iteratively design a database from scratch: generate a schema, produce DDL, and craft SQL
          queries with an LLM guiding each step.
        </p>
      </section>
    </main>
  );
}

const styles = stylex.create({
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#0f172a",
    color: "#e2e8f0",
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
    padding: "2rem",
  },
  card: {
    maxWidth: "640px",
    width: "100%",
    padding: "2.5rem",
    borderRadius: "16px",
    backgroundColor: "#1e293b",
    boxShadow: "0 20px 50px rgba(0, 0, 0, 0.4)",
    border: "1px solid #334155",
  },
  title: {
    margin: 0,
    fontSize: "2.25rem",
    fontWeight: 700,
    color: "#38bdf8",
  },
  tagline: {
    marginTop: "0.75rem",
    marginBottom: "1.5rem",
    fontSize: "1.05rem",
    lineHeight: 1.5,
    color: "#94a3b8",
  },
  badge: {
    display: "inline-block",
    padding: "0.25rem 0.75rem",
    borderRadius: "999px",
    backgroundColor: "#0ea5e9",
    color: "#0f172a",
    fontSize: "0.8rem",
    fontWeight: 600,
    letterSpacing: "0.04em",
    textTransform: "uppercase",
  },
});
