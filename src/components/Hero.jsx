import React, { useState } from "react";
import { ArrowRight, ShieldCheck, Cpu, Droplets, Award, Sparkles } from "lucide-react";

export default function Hero({ onExploreClick }) {
  const [activeDial, setActiveDial] = useState({
    name: "Midnight Blue",
    hex: "#3B82F6",
    glow: "rgba(59, 130, 246, 0.35)",
    tagline: "Sunburst Midnight Blue Dial • Calibre 9012"
  });

  const dials = [
    { name: "Midnight Blue", hex: "#3B82F6", glow: "rgba(59, 130, 246, 0.35)", tagline: "Sunburst Midnight Blue Dial • Calibre 9012" },
    { name: "Imperial Gold", hex: "#D4AF37", glow: "rgba(212, 175, 55, 0.4)", tagline: "Hand-chased 18K Gold Sunray • Calibre 9012" },
    { name: "Onyx Black", hex: "#1E293B", glow: "rgba(148, 163, 184, 0.3)", tagline: "Guilloché Onyx Carbon Engine • Calibre 9012" },
    { name: "Royal Emerald", hex: "#10B981", glow: "rgba(16, 185, 129, 0.35)", tagline: "Luminous Royal Emerald Ceramic • Calibre 9012" }
  ];

  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        paddingTop: "6rem",
        paddingBottom: "4rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Dynamic Background Ambient Light Ring */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${activeDial.glow} 0%, transparent 70%)`,
          filter: "blur(60px)",
          pointerEvents: "none",
          transition: "all 0.8s ease",
        }}
      />

      <div
        style={{
          maxWidth: "1300px",
          width: "100%",
          margin: "0 auto",
          padding: "0 1.5rem",
          display: "grid",
          gridTemplateColumns: "1.1fr 1fr",
          gap: "4rem",
          alignItems: "center",
          position: "relative",
          zIndex: 10,
        }}
        className="hero-container"
      >
        {/* Left Column Text Content */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          {/* Top Pill Badge */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <span className="badge-gold" style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}>
              <Sparkles size={13} color="var(--color-gold)" />
              Swiss Haute Horlogerie • 2026 Collection
            </span>
          </div>

          {/* Main Title */}
          <h1
            style={{
              fontSize: "clamp(2.5rem, 5vw, 4.2rem)",
              lineHeight: 1.1,
              fontWeight: 800,
              textTransform: "uppercase",
              letterSpacing: "0.03em",
            }}
          >
            Engineering <br />
            <span className="gradient-text-gold">Perfection.</span> <br />
            Defining Time.
          </h1>

          {/* Subtitle */}
          <p
            style={{
              fontSize: "1.1rem",
              color: "var(--text-secondary)",
              maxWidth: "540px",
              lineHeight: 1.7,
              fontWeight: 400,
            }}
          >
            Experience the pinnacle of high watchmaking. Hand-assembled in Le Locle with 
            72-hour power reserve, solid sapphire exhibition glass, and COSC chronometer certification.
          </p>

          {/* Live Dial Selector Control */}
          <div
            style={{
              background: "rgba(255, 255, 255, 0.03)",
              border: "1px solid var(--border-subtle)",
              borderRadius: "var(--radius-md)",
              padding: "1rem 1.25rem",
              maxWidth: "480px",
              backdropFilter: "blur(12px)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "0.75rem",
              }}
            >
              <span style={{ fontSize: "0.78rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--text-muted)", fontWeight: 600 }}>
                Live Dial Preview
              </span>
              <span style={{ fontSize: "0.82rem", color: activeDial.hex, fontWeight: 700 }}>
                {activeDial.name}
              </span>
            </div>
            <div style={{ display: "flex", gap: "1rem" }}>
              {dials.map((dial) => (
                <button
                  key={dial.name}
                  onClick={() => setActiveDial(dial)}
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    backgroundColor: dial.hex,
                    border: activeDial.name === dial.name ? `2px solid #FFFFFF` : "2px solid transparent",
                    boxShadow: activeDial.name === dial.name ? `0 0 14px ${dial.hex}` : "none",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                  }}
                  title={dial.name}
                />
              ))}
            </div>
          </div>

          {/* CTA Buttons */}
          <div style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap", marginTop: "0.5rem" }}>
            <a href="#collection" className="btn-gold">
              Explore Collection
              <ArrowRight size={18} />
            </a>
            <a href="#customizer" className="btn-outline">
              Bespoke Customizer
            </a>
          </div>

          {/* Quick Metrics Bar */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "1.5rem",
              marginTop: "2rem",
              paddingTop: "1.5rem",
              borderTop: "1px solid var(--border-subtle)",
            }}
          >
            <div>
              <div style={{ fontSize: "1.6rem", fontWeight: 800, color: "var(--color-gold)", fontFamily: "var(--font-serif)" }}>
                72 Hours
              </div>
              <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>Power Reserve</div>
            </div>
            <div>
              <div style={{ fontSize: "1.6rem", fontWeight: 800, color: "#FFFFFF", fontFamily: "var(--font-serif)" }}>
                300 Meters
              </div>
              <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>Waterproof Seal</div>
            </div>
            <div>
              <div style={{ fontSize: "1.6rem", fontWeight: 800, color: "var(--color-rose-gold)", fontFamily: "var(--font-serif)" }}>
                5 Years
              </div>
              <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>Swiss Warranty</div>
            </div>
          </div>
        </div>

        {/* Right Column Hero Product Stage */}
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Outer Glowing Ring */}
          <div
            className="animate-spin-slow"
            style={{
              position: "absolute",
              width: "420px",
              height: "420px",
              borderRadius: "50%",
              border: "1px dashed rgba(212, 175, 55, 0.25)",
              pointerEvents: "none",
            }}
          />

          {/* Watch Hero Image Showcase */}
          <div
            style={{
              position: "relative",
              width: "100%",
              maxWidth: "460px",
              height: "520px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img
              src="/hero_watch.png"
              alt="CHRONO LUXE Sovereign Automatic"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                filter: `drop-shadow(0 20px 40px ${activeDial.glow})`,
                transition: "all 0.5s ease",
              }}
            />

            {/* Floating Badge 1: Movement */}
            <div
              className="glass-card"
              style={{
                position: "absolute",
                top: "12%",
                left: "-5%",
                padding: "0.75rem 1rem",
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
              }}
            >
              <div style={{ background: "rgba(212,175,55,0.15)", padding: "0.5rem", borderRadius: "50%" }}>
                <Cpu size={18} color="var(--color-gold)" />
              </div>
              <div>
                <div style={{ fontSize: "0.7rem", color: "var(--text-muted)", textTransform: "uppercase" }}>Calibre 9012</div>
                <div style={{ fontSize: "0.85rem", fontWeight: 700, color: "#FFF" }}>28,800 VPH Automatic</div>
              </div>
            </div>

            {/* Floating Badge 2: Waterproof */}
            <div
              className="glass-card"
              style={{
                position: "absolute",
                bottom: "15%",
                right: "-5%",
                padding: "0.75rem 1rem",
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
              }}
            >
              <div style={{ background: "rgba(16,185,129,0.15)", padding: "0.5rem", borderRadius: "50%" }}>
                <Droplets size={18} color="#10B981" />
              </div>
              <div>
                <div style={{ fontSize: "0.7rem", color: "var(--text-muted)", textTransform: "uppercase" }}>Pressure Seal</div>
                <div style={{ fontSize: "0.85rem", fontWeight: 700, color: "#FFF" }}>30 ATM / 300m Tested</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .hero-container {
            grid-template-columns: 1fr !important;
            text-align: center;
          }
          .hero-container > div {
            align-items: center !important;
          }
          .glass-card {
            position: relative !important;
            top: auto !important;
            left: auto !important;
            right: auto !important;
            bottom: auto !important;
            margin: 0.5rem !important;
          }
        }
      `}</style>
    </section>
  );
}
