import React, { useState } from "react";
import { CRAFTSMANSHIP_STEPS } from "../data/watches";
import { ShieldCheck, Cpu, Play, Pause, Award, CheckCircle2, RotateCw } from "lucide-react";

export default function Craftsmanship() {
  const [activeStep, setActiveStep] = useState(0);
  const [isRotating, setIsRotating] = useState(true);

  return (
    <section id="craftsmanship" className="section-padding">
      {/* Section Header */}
      <div style={{ textAlign: "center", marginBottom: "4rem" }}>
        <span className="badge-gold">Swiss Heritage</span>
        <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", marginTop: "0.8rem", marginBottom: "1rem" }}>
          Uncompromising <span className="gradient-text-gold">Horology</span>
        </h2>
        <p style={{ color: "var(--text-secondary)", maxWidth: "620px", margin: "0 auto" }}>
          Every CHRONO LUXE movement undergoes over 300 hours of meticulous hand-finishing, 
          beveling, perlage decoration, and rigorous chronometric testing.
        </p>
      </div>

      {/* Main Craftsmanship Interactive Stage */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1.1fr",
          gap: "3.5rem",
          alignItems: "center",
        }}
        className="craftsmanship-grid"
      >
        {/* Left Column: Interactive Component Visualizer */}
        <div
          className="glass-card"
          style={{
            padding: "3rem 2rem",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            minHeight: "440px",
            background: "radial-gradient(circle at 50% 50%, rgba(212,175,55,0.08) 0%, rgba(18,22,32,0.85) 100%)",
          }}
        >
          {/* Animated Movement Rotor Simulation */}
          <div
            style={{
              position: "relative",
              width: "260px",
              height: "260px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Outer Stationary Gear Ring */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: "50%",
                border: "2px solid rgba(212, 175, 55, 0.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            />

            {/* Rotating Rotor Weight */}
            <div
              style={{
                width: "220px",
                height: "220px",
                borderRadius: "50%",
                border: "3px dashed var(--color-gold)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                animation: isRotating ? "spinSlow 12s linear infinite" : "none",
              }}
            >
              <RotateCw size={48} color="var(--color-gold)" style={{ opacity: 0.7 }} />
            </div>

            {/* Center Jewel Pivot */}
            <div
              style={{
                position: "absolute",
                width: "48px",
                height: "48px",
                borderRadius: "50%",
                background: "radial-gradient(circle, #EF4444 0%, #B91C1C 70%)",
                border: "2px solid #FFFFFF",
                boxShadow: "0 0 20px rgba(239, 68, 68, 0.6)",
              }}
            />
          </div>

          {/* Rotor Rotation Control */}
          <button
            onClick={() => setIsRotating(!isRotating)}
            style={{
              marginTop: "2rem",
              background: "rgba(255, 255, 255, 0.05)",
              border: "1px solid var(--border-gold)",
              color: "var(--color-gold-light)",
              borderRadius: "var(--radius-full)",
              padding: "0.5rem 1.25rem",
              fontSize: "0.85rem",
              fontWeight: 600,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
            }}
          >
            {isRotating ? <Pause size={16} /> : <Play size={16} />}
            {isRotating ? "Pause Calibre Simulation" : "Start Calibre Simulation"}
          </button>
        </div>

        {/* Right Column: Step Breakdown Tabs */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          {CRAFTSMANSHIP_STEPS.map((step, idx) => (
            <div
              key={step.title}
              onClick={() => setActiveStep(idx)}
              className="glass-card"
              style={{
                padding: "1.5rem",
                cursor: "pointer",
                borderColor: activeStep === idx ? "var(--color-gold)" : "var(--border-subtle)",
                background: activeStep === idx ? "rgba(24, 30, 44, 0.85)" : "var(--bg-glass-card)",
                transform: activeStep === idx ? "translateX(10px)" : "none",
                transition: "all 0.4s var(--transition-smooth)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
                <span
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    color: activeStep === idx ? "var(--color-gold)" : "var(--text-muted)",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                  }}
                >
                  Phase 0{idx + 1}
                </span>

                <span
                  className="badge-gold"
                  style={{
                    background: activeStep === idx ? "rgba(212,175,55,0.2)" : "rgba(255,255,255,0.05)",
                  }}
                >
                  {step.metric}
                </span>
              </div>

              <h3 style={{ fontSize: "1.15rem", fontWeight: 700, color: "#FFFFFF", marginBottom: "0.4rem" }}>
                {step.title}
              </h3>

              <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
                {step.desc}
              </p>

              {activeStep === idx && (
                <div
                  style={{
                    marginTop: "0.8rem",
                    paddingTop: "0.8rem",
                    borderTop: "1px solid rgba(212, 175, 55, 0.2)",
                    fontSize: "0.82rem",
                    color: "var(--color-gold-light)",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.4rem",
                  }}
                >
                  <CheckCircle2 size={16} color="var(--color-gold)" />
                  {step.detail}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .craftsmanship-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
