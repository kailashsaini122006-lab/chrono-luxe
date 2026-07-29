import React from "react";
import { Compass, ShieldCheck, MapPin, Globe, Award, Share2 } from "lucide-react";

export default function Footer() {
  return (
    <footer
      style={{
        background: "#07080B",
        borderTop: "1px solid var(--border-gold)",
        paddingTop: "5rem",
        paddingBottom: "2.5rem",
        color: "var(--text-secondary)",
        fontSize: "0.9rem",
      }}
    >
      <div
        style={{
          maxWidth: "1300px",
          margin: "0 auto",
          padding: "0 1.5rem",
          display: "grid",
          gridTemplateColumns: "1.5fr repeat(3, 1fr)",
          gap: "3rem",
          marginBottom: "4rem",
        }}
        className="footer-grid"
      >
        {/* Brand Column */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                background: "linear-gradient(135deg, rgba(212,175,55,0.2) 0%, rgba(18,22,32,0.8) 100%)",
                border: "1px solid var(--border-gold)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Compass size={20} color="var(--color-gold)" />
            </div>
            <span className="font-serif" style={{ fontSize: "1.3rem", fontWeight: 800, color: "#FFF", letterSpacing: "0.1em" }}>
              CHRONO<span style={{ color: "var(--color-gold)" }}>LUXE</span>
            </span>
          </div>

          <p style={{ maxWidth: "340px", lineHeight: 1.7, fontSize: "0.88rem" }}>
            Haute Horlogerie manufacture based in Geneva & Le Locle. Crafting timeless 
            mechanical timepieces for discerning collectors since 1894.
          </p>

          {/* Ateliers */}
          <div style={{ fontSize: "0.82rem", color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "0.4rem" }}>
            <MapPin size={15} color="var(--color-gold)" /> Flagship Ateliers: Geneva • Zurich • New York • Tokyo • Dubai
          </div>

          {/* Social Links */}
          <div style={{ display: "flex", gap: "1rem", marginTop: "0.5rem" }}>
            {[Globe, Award, Share2, ShieldCheck].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social Link"
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid var(--border-subtle)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--text-primary)",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--color-gold)";
                  e.currentTarget.style.color = "var(--color-gold)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--border-subtle)";
                  e.currentTarget.style.color = "var(--text-primary)";
                }}
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Column 1: Collections */}
        <div>
          <h4 style={{ fontSize: "0.95rem", fontWeight: 700, color: "#FFF", letterSpacing: "0.08em", marginBottom: "1.2rem", textTransform: "uppercase" }}>
            Collections
          </h4>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {["Grand Complications", "Skeleton Tourbillon", "Neptune Diver Series", "Heritage Classique", "Vanguard Smart Luxe", "Limited Editions"].map((link) => (
              <li key={link}>
                <a href="#collection" style={{ color: "var(--text-secondary)", textDecoration: "none", transition: "color 0.3s" }} onMouseEnter={(e) => (e.target.style.color = "var(--color-gold)")} onMouseLeave={(e) => (e.target.style.color = "var(--text-secondary)")}>
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 2: Atelier & Services */}
        <div>
          <h4 style={{ fontSize: "0.95rem", fontWeight: 700, color: "#FFF", letterSpacing: "0.08em", marginBottom: "1.2rem", textTransform: "uppercase" }}>
            Atelier Services
          </h4>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {["Bespoke Customizer", "Restoration & Servicing", "Certificate Verification", "Trade-In & Vault Storage", "Private Appointments", "Book Atelier Tour"].map((link) => (
              <li key={link}>
                <a href="#customizer" style={{ color: "var(--text-secondary)", textDecoration: "none", transition: "color 0.3s" }} onMouseEnter={(e) => (e.target.style.color = "var(--color-gold)")} onMouseLeave={(e) => (e.target.style.color = "var(--text-secondary)")}>
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Heritage & Legal */}
        <div>
          <h4 style={{ fontSize: "0.95rem", fontWeight: 700, color: "#FFF", letterSpacing: "0.08em", marginBottom: "1.2rem", textTransform: "uppercase" }}>
            Client Care
          </h4>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {["5-Year Global Warranty", "Insured Swiss Shipping", "Care & Maintenance", "Press & Media Kit", "Privacy Policy", "Terms of Horology"].map((link) => (
              <li key={link}>
                <a href="#" style={{ color: "var(--text-secondary)", textDecoration: "none", transition: "color 0.3s" }} onMouseEnter={(e) => (e.target.style.color = "var(--color-gold)")} onMouseLeave={(e) => (e.target.style.color = "var(--text-secondary)")}>
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div
        style={{
          maxWidth: "1300px",
          margin: "0 auto",
          padding: "1.5rem 1.5rem 0 1.5rem",
          borderTop: "1px solid var(--border-subtle)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1rem",
          fontSize: "0.8rem",
          color: "var(--text-muted)",
        }}
      >
        <div>
          © 2026 CHRONO LUXE SA. All rights reserved. Registered Swiss Watchmaker Federation.
        </div>
        <div style={{ display: "flex", gap: "1.5rem" }}>
          <span>Swiss Made Standard COSC</span>
          <span>Geneva Seal Certification</span>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 600px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
