export default function Roadmap() {
  const phases = [
    "Website Launch",
    "Token Creation",
    "DEX Listing",
    "DAO Governance",
  ];

  return (
    <section id="roadmap" style={{ padding: "80px 20px" }}>
      <h2>Roadmap</h2>

      <div
        style={{
          display: "grid",
          gap: "15px",
          marginTop: "20px",
        }}
      >
        {phases.map((p, i) => (
          <div
            key={i}
            style={{
              background: "#0f172a",
              padding: "15px",
              borderRadius: "10px",
              border: "1px solid #1f2937",
            }}
          >
            Phase {i + 1}: {p}
          </div>
        ))}
      </div>
    </section>
  );
}
