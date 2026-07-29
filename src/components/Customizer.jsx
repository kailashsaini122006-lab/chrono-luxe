import React, { useState } from "react";
import { CUSTOMIZER_OPTIONS } from "../data/watches";
import { Sliders, Sparkles, Check, ShoppingBag, ShieldCheck, RefreshCw } from "lucide-react";

export default function Customizer({ onAddToCart }) {
  const [selectedCase, setSelectedCase] = useState(CUSTOMIZER_OPTIONS.cases[0]);
  const [selectedDial, setSelectedDial] = useState(CUSTOMIZER_OPTIONS.dials[0]);
  const [selectedStrap, setSelectedStrap] = useState(CUSTOMIZER_OPTIONS.straps[0]);
  const [engraving, setEngraving] = useState("CHRONO LUXE N° 001");
  const [orderedSuccess, setOrderedSuccess] = useState(false);

  // Total price calculation
  const basePrice = 6500;
  const totalPrice = basePrice + selectedCase.price + selectedDial.price + selectedStrap.price;

  const handleOrderCustom = () => {
    const customWatchItem = {
      id: `custom-${Date.now()}`,
      name: `Bespoke ${selectedCase.name} Timepiece`,
      subtitle: `${selectedDial.name} Dial • ${selectedStrap.name}`,
      category: "Bespoke Custom",
      price: totalPrice,
      image: "/hero_watch.png",
      specs: {
        movement: "In-House Swiss Calibre 9012 Custom",
        caseMaterial: selectedCase.name,
        dialFinish: selectedDial.name,
        strapType: selectedStrap.name,
        engraving: engraving || "None"
      },
      isCustom: true
    };

    onAddToCart(customWatchItem);
    setOrderedSuccess(true);
    setTimeout(() => setOrderedSuccess(false), 3000);
  };

  const handleReset = () => {
    setSelectedCase(CUSTOMIZER_OPTIONS.cases[0]);
    setSelectedDial(CUSTOMIZER_OPTIONS.dials[0]);
    setSelectedStrap(CUSTOMIZER_OPTIONS.straps[0]);
    setEngraving("CHRONO LUXE N° 001");
  };

  return (
    <section id="customizer" className="section-padding" style={{ background: "rgba(11, 13, 18, 0.6)" }}>
      {/* Section Header */}
      <div style={{ textAlign: "center", marginBottom: "3rem" }}>
        <span className="badge-gold">Atelier Configurator</span>
        <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", marginTop: "0.8rem", marginBottom: "1rem" }}>
          Craft Your <span className="gradient-text-gold">Bespoke</span> Timepiece
        </h2>
        <p style={{ color: "var(--text-secondary)", maxWidth: "600px", margin: "0 auto" }}>
          Tailor every detail to your personal legacy. Select case precious metals, hand-finished dials, 
          strap materials, and bespoke caseback engravings.
        </p>
      </div>

      {/* Configurator Grid Layout */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.1fr 1fr",
          gap: "3rem",
          alignItems: "center",
        }}
        className="customizer-grid"
      >
        {/* Left Column: Live Visual Preview Box */}
        <div
          className="glass-card"
          style={{
            padding: "2.5rem",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            minHeight: "520px",
            background: `radial-gradient(circle at 50% 50%, ${selectedDial.hexHighlight}22 0%, rgba(18,22,32,0.9) 75%)`,
            border: `1px solid ${selectedCase.color}55`,
          }}
        >
          {/* Top Reset Button */}
          <button
            onClick={handleReset}
            style={{
              position: "absolute",
              top: "1.25rem",
              right: "1.25rem",
              background: "transparent",
              border: "none",
              color: "var(--text-muted)",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "0.4rem",
              fontSize: "0.8rem",
            }}
          >
            <RefreshCw size={14} /> Reset Options
          </button>

          {/* Interactive Watch Display Frame */}
          <div
            style={{
              position: "relative",
              width: "320px",
              height: "360px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Watch Base Image with Filter Enhancements */}
            <img
              src="/hero_watch.png"
              alt="Bespoke Watch Preview"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                filter: `drop-shadow(0 15px 30px ${selectedDial.hexHighlight}66)`,
                transition: "all 0.5s ease",
              }}
            />

            {/* Simulated Case Metal Color Glow Ring */}
            <div
              style={{
                position: "absolute",
                width: "210px",
                height: "210px",
                borderRadius: "50%",
                border: `3px solid ${selectedCase.color}`,
                boxShadow: `0 0 25px ${selectedCase.color}88`,
                pointerEvents: "none",
                opacity: 0.6,
                transition: "all 0.4s ease",
              }}
            />
          </div>

          {/* Live Engraving Preview Tag */}
          {engraving && (
            <div
              style={{
                marginTop: "1.5rem",
                padding: "0.5rem 1rem",
                background: "rgba(11, 13, 18, 0.8)",
                border: "1px dashed var(--border-gold)",
                borderRadius: "var(--radius-sm)",
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: "0.68rem", textTransform: "uppercase", color: "var(--text-muted)", letterSpacing: "0.1em" }}>
                Caseback Laser Engraving Preview
              </div>
              <div className="font-serif" style={{ fontSize: "0.95rem", color: "var(--color-gold-light)", fontWeight: 700, letterSpacing: "0.15em" }}>
                "{engraving}"
              </div>
            </div>
          )}

          {/* Live Spec Summary Pills */}
          <div
            style={{
              display: "flex",
              gap: "0.6rem",
              marginTop: "1.2rem",
              flexWrap: "wrap",
              justifyContent: "center",
            }}
          >
            <span style={{ fontSize: "0.75rem", background: "rgba(255,255,255,0.06)", padding: "0.25rem 0.6rem", borderRadius: "4px" }}>
              Case: {selectedCase.name}
            </span>
            <span style={{ fontSize: "0.75rem", background: "rgba(255,255,255,0.06)", padding: "0.25rem 0.6rem", borderRadius: "4px" }}>
              Dial: {selectedDial.name}
            </span>
            <span style={{ fontSize: "0.75rem", background: "rgba(255,255,255,0.06)", padding: "0.25rem 0.6rem", borderRadius: "4px" }}>
              Strap: {selectedStrap.name}
            </span>
          </div>
        </div>

        {/* Right Column: Customization Controls */}
        <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
          {/* Step 1: Case Material */}
          <div>
            <label style={{ fontSize: "0.9rem", fontWeight: 700, letterSpacing: "0.05em", color: "#FFFFFF", display: "flex", justifyContent: "space-between", marginBottom: "0.75rem" }}>
              <span>1. SELECT CASE MATERIAL</span>
              <span style={{ color: "var(--color-gold)", fontWeight: 600 }}>+${selectedCase.price}</span>
            </label>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
              {CUSTOMIZER_OPTIONS.cases.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setSelectedCase(c)}
                  style={{
                    background: selectedCase.id === c.id ? "rgba(212,175,55,0.15)" : "var(--bg-surface)",
                    border: selectedCase.id === c.id ? `1px solid ${c.color}` : "1px solid var(--border-subtle)",
                    borderRadius: "var(--radius-sm)",
                    padding: "0.85rem 1rem",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    color: "#FFFFFF",
                    cursor: "pointer",
                    textAlign: "left",
                    transition: "all 0.3s ease",
                  }}
                >
                  <span
                    style={{
                      width: "16px",
                      height: "16px",
                      borderRadius: "50%",
                      backgroundColor: c.color,
                      display: "inline-block",
                      border: "1px solid rgba(255,255,255,0.3)",
                    }}
                  />
                  <div>
                    <div style={{ fontSize: "0.85rem", fontWeight: 600 }}>{c.name}</div>
                    <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>+${c.price}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Dial Style */}
          <div>
            <label style={{ fontSize: "0.9rem", fontWeight: 700, letterSpacing: "0.05em", color: "#FFFFFF", display: "flex", justifyContent: "space-between", marginBottom: "0.75rem" }}>
              <span>2. SELECT DIAL FINISH</span>
              <span style={{ color: "var(--color-gold)", fontWeight: 600 }}>+${selectedDial.price}</span>
            </label>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(130px, 1fr))", gap: "0.6rem" }}>
              {CUSTOMIZER_OPTIONS.dials.map((d) => (
                <button
                  key={d.id}
                  onClick={() => setSelectedDial(d)}
                  style={{
                    background: selectedDial.id === d.id ? "rgba(212,175,55,0.15)" : "var(--bg-surface)",
                    border: selectedDial.id === d.id ? "1px solid var(--color-gold)" : "1px solid var(--border-subtle)",
                    borderRadius: "var(--radius-sm)",
                    padding: "0.65rem 0.8rem",
                    fontSize: "0.8rem",
                    color: "#FFFFFF",
                    cursor: "pointer",
                    textAlign: "center",
                    transition: "all 0.3s ease",
                  }}
                >
                  <div style={{ fontWeight: 600, color: d.hexHighlight }}>{d.name.split(" ")[0]}</div>
                  <div style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>+${d.price}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Step 3: Strap Type */}
          <div>
            <label style={{ fontSize: "0.9rem", fontWeight: 700, letterSpacing: "0.05em", color: "#FFFFFF", display: "flex", justifyContent: "space-between", marginBottom: "0.75rem" }}>
              <span>3. SELECT STRAP TYPE</span>
              <span style={{ color: "var(--color-gold)", fontWeight: 600 }}>+${selectedStrap.price}</span>
            </label>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
              {CUSTOMIZER_OPTIONS.straps.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setSelectedStrap(s)}
                  style={{
                    background: selectedStrap.id === s.id ? "rgba(212,175,55,0.15)" : "var(--bg-surface)",
                    border: selectedStrap.id === s.id ? "1px solid var(--color-gold)" : "1px solid var(--border-subtle)",
                    borderRadius: "var(--radius-sm)",
                    padding: "0.75rem 1rem",
                    fontSize: "0.85rem",
                    color: "#FFFFFF",
                    cursor: "pointer",
                    textAlign: "left",
                    transition: "all 0.3s ease",
                  }}
                >
                  <div style={{ fontWeight: 600 }}>{s.name}</div>
                  <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>+${s.price}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Step 4: Laser Engraving */}
          <div>
            <label style={{ fontSize: "0.9rem", fontWeight: 700, letterSpacing: "0.05em", color: "#FFFFFF", display: "block", marginBottom: "0.5rem" }}>
              4. COMPLIMENTARY LASER ENGRAVING
            </label>
            <input
              type="text"
              value={engraving}
              onChange={(e) => setEngraving(e.target.value)}
              placeholder="e.g., A.V.B. 2026 or Initials"
              maxLength={24}
              style={{
                width: "100%",
                background: "var(--bg-surface-elevated)",
                border: "1px solid var(--border-subtle)",
                borderRadius: "var(--radius-sm)",
                padding: "0.75rem 1rem",
                color: "#FFFFFF",
                fontSize: "0.9rem",
                outline: "none",
              }}
            />
          </div>

          {/* Bespoke Price Summary & CTA */}
          <div
            style={{
              padding: "1.5rem",
              background: "var(--bg-glass-card)",
              borderRadius: "var(--radius-md)",
              border: "1px solid var(--border-gold)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div style={{ fontSize: "0.75rem", textTransform: "uppercase", color: "var(--text-muted)" }}>
                Total Custom Investment
              </div>
              <div className="font-serif" style={{ fontSize: "1.8rem", fontWeight: 800, color: "var(--color-gold)" }}>
                ${totalPrice.toLocaleString()}
              </div>
            </div>

            <button
              onClick={handleOrderCustom}
              className="btn-gold"
              style={{ padding: "0.85rem 1.6rem" }}
            >
              {orderedSuccess ? (
                <>
                  <Check size={18} /> Added to Cart!
                </>
              ) : (
                <>
                  <ShoppingBag size={18} /> Order Bespoke
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .customizer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
