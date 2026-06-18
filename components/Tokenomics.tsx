export default function Tokenomics() {
  return (
    <section id="token" style={{ padding: "80px 20px" }}>
      <h2>Tokenomics</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        {[
          ["Symbol", "NOVA"],
          ["Supply", "1B"],
          ["Network", "Ethereum"],
          ["Tax", "0%"],
        ].map(([title, value]) => (
          <div
            key={title}
            style={{
              background: "#0f172a",
              padding: "20px",
              borderRadius: "12px",
              border: "1px solid #1f2937",
            }}
          >
            <p style={{ opacity: 0.6 }}>{title}</p>
            <h3>{value}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
