"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function Hero() {
  const [open, setOpen] = useState(false);

  return (
    <section style={{ padding: "120px 20px", textAlign: "center" }}>
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{ fontSize: "60px", fontWeight: "bold" }}
      >
        NovaChain
      </motion.h1>

      <p style={{ opacity: 0.7, fontSize: "18px" }}>
        The Future of Decentralized Innovation
      </p>

      <button
        onClick={() => setOpen(true)}
        style={{ padding: "12px 24px", marginTop: "20px" }}
      >
        Connect Wallet
      </button>

      {open && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.6)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              background: "#111827",
              padding: "30px",
              borderRadius: "12px",
              width: "300px",
            }}
          >
            <h3>Connect Wallet</h3>

            <button
              style={{ width: "100%", padding: "10px", marginTop: "10px" }}
              onClick={() => setOpen(false)}
            >
              MetaMask (UI Only)
            </button>

            <button
              style={{
                width: "100%",
                padding: "10px",
                marginTop: "10px",
                background: "#374151",
              }}
              onClick={() => setOpen(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
