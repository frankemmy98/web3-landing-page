export default function Navbar() {
  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: "rgba(5, 8, 22, 0.8)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid #1f2937",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 25px",
      }}
    >
      {/* Logo */}
      <div style={{ fontWeight: "bold", fontSize: "18px" }}>NovaChain</div>

      {/* Links */}
      <div style={{ display: "flex", gap: "20px", fontSize: "14px" }}>
        <a href="#about">About</a>
        <a href="#token">Token</a>
        <a href="#roadmap">Roadmap</a>
        <a href="#team">Team</a>
      </div>

      {/* CTA */}
      <button
        style={{
          padding: "8px 14px",
        }}
      >
        Connect Wallet
      </button>
    </nav>
  );
}
