export default function Team() {
  const team = [
    { name: "Alex Carter", role: "Founder" },
    { name: "Sarah Kim", role: "Lead Dev" },
    { name: "David Lee", role: "Marketing" },
  ];

  return (
    <section id="team" style={{ padding: "80px 20px" }}>
      <h2>Team</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        {team.map((t) => (
          <div
            key={t.name}
            style={{
              background: "#0f172a",
              padding: "20px",
              borderRadius: "12px",
              textAlign: "center",
            }}
          >
            <div
              style={{
                width: "60px",
                height: "60px",
                borderRadius: "50%",
                background: "#7c3aed",
                margin: "auto",
                marginBottom: "10px",
              }}
            />

            <h3>{t.name}</h3>
            <p style={{ opacity: 0.6 }}>{t.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
