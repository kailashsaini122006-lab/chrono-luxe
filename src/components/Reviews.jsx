import React, { useState } from "react";
import { REVIEWS_DATA } from "../data/watches";
import { Star, ShieldCheck, Mail, CheckCircle } from "lucide-react";

export default function Reviews() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail("");
      }, 500);
    }
  };

  return (
    <section id="reviews" className="section-padding">
      {/* Testimonials Header */}
      <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
        <span className="badge-gold">Collector Testimonials</span>
        <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", marginTop: "0.8rem", marginBottom: "1rem" }}>
          Trusted By <span className="gradient-text-gold">Connoisseurs</span> World-Wide
        </h2>
        <p style={{ color: "var(--text-secondary)", maxWidth: "580px", margin: "0 auto" }}>
          Read verified experiences from collectors, horology journalists, and ocean navigators.
        </p>
      </div>

      {/* Reviews Cards Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "2rem",
          marginBottom: "5rem",
        }}
      >
        {REVIEWS_DATA.map((rev) => (
          <div
            key={rev.id}
            className="glass-card"
            style={{
              padding: "2rem",
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div style={{ display: "flex", gap: "3px", marginBottom: "0.8rem" }}>
                {[...Array(rev.rating)].map((_, i) => (
                  <Star key={i} size={16} color="var(--color-gold)" fill="var(--color-gold)" />
                ))}
              </div>
              <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#FFFFFF", marginBottom: "0.5rem" }}>
                "{rev.title}"
              </h3>
              <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", lineHeight: 1.6, fontStyle: "italic" }}>
                {rev.comment}
              </p>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "1rem", borderTop: "1px solid var(--border-subtle)" }}>
              <div>
                <div style={{ fontSize: "0.92rem", fontWeight: 700, color: "#FFF" }}>{rev.name}</div>
                <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>{rev.role}</div>
              </div>
              <span style={{ fontSize: "0.75rem", color: "var(--color-gold)", display: "flex", alignItems: "center", gap: "0.2rem" }}>
                <ShieldCheck size={14} /> Verified Buyer
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* VIP Collector's Club Newsletter Callout */}
      <div
        className="glass-card"
        style={{
          padding: "3.5rem 2rem",
          textAlign: "center",
          background: "linear-gradient(135deg, rgba(212,175,55,0.12) 0%, rgba(18,22,32,0.9) 100%)",
          border: "1px solid var(--border-gold)",
          borderRadius: "var(--radius-lg)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ maxWidth: "600px", margin: "0 auto", position: "relative", zIndex: 5 }}>
          <span className="badge-gold">Private Access</span>
          <h2 className="font-serif" style={{ fontSize: "2.2rem", marginTop: "0.8rem", color: "#FFF" }}>
            Join the Collector's Guild
          </h2>
          <p style={{ color: "var(--text-secondary)", margin: "0.8rem 0 2rem 0", fontSize: "0.98rem" }}>
            Receive private invitations to limited allocation releases, VIP horology galas, 
            and priority access to custom calibre builds.
          </p>

          {subscribed ? (
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.6rem",
                padding: "0.85rem 1.8rem",
                background: "rgba(16, 185, 129, 0.15)",
                border: "1px solid #10B981",
                borderRadius: "var(--radius-full)",
                color: "#10B981",
                fontWeight: 700,
              }}
            >
              <CheckCircle size={20} /> Welcome to the Guild. Check your inbox for your private key.
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              style={{
                display: "flex",
                gap: "0.8rem",
                justifyContent: "center",
                maxWidth: "480px",
                margin: "0 auto",
                flexWrap: "wrap",
              }}
            >
              <div style={{ position: "relative", flexGrow: 1, minWidth: "260px" }}>
                <Mail size={18} color="var(--text-muted)" style={{ position: "absolute", left: "1rem", top: "50%", transform: "translateY(-50%)" }} />
                <input
                  type="email"
                  required
                  placeholder="Enter your VIP email address..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{
                    width: "100%",
                    background: "var(--bg-surface-elevated)",
                    border: "1px solid var(--border-gold)",
                    borderRadius: "var(--radius-full)",
                    padding: "0.85rem 1rem 0.85rem 2.8rem",
                    color: "#FFF",
                    fontSize: "0.95rem",
                    outline: "none",
                  }}
                />
              </div>
              <button type="submit" className="btn-gold">
                Request Invitation
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
