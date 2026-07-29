import React, { useState } from "react";
import { WATCHES } from "../data/watches";
import { Search, X, Eye } from "lucide-react";

export default function SearchModal({ isOpen, onClose, onQuickView }) {
  const [query, setQuery] = useState("");

  if (!isOpen) return null;

  const results = query.trim() === ""
    ? WATCHES.slice(0, 3)
    : WATCHES.filter((w) =>
        w.name.toLowerCase().includes(query.toLowerCase()) ||
        w.category.toLowerCase().includes(query.toLowerCase()) ||
        w.specs.movement.toLowerCase().includes(query.toLowerCase()) ||
        w.specs.caseMaterial.toLowerCase().includes(query.toLowerCase())
      );

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="glass-card"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: "600px",
          padding: "2rem",
          background: "var(--bg-surface)",
          border: "1px solid var(--border-gold)",
          animation: "slideUp 0.25s ease-out",
        }}
      >
        {/* Search Input Field */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.8rem",
            background: "var(--bg-surface-elevated)",
            border: "1px solid var(--border-gold)",
            borderRadius: "var(--radius-md)",
            padding: "0.8rem 1.2rem",
            marginBottom: "1.5rem",
          }}
        >
          <Search size={20} color="var(--color-gold)" />
          <input
            type="text"
            placeholder="Search by model, movement, or material (e.g. Tourbillon, Rose Gold)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            style={{
              width: "100%",
              background: "transparent",
              border: "none",
              color: "#FFF",
              fontSize: "1rem",
              outline: "none",
            }}
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              style={{ background: "transparent", border: "none", color: "var(--text-muted)", cursor: "pointer" }}
            >
              <X size={18} />
            </button>
          )}
        </div>

        {/* Results Header */}
        <div style={{ fontSize: "0.8rem", textTransform: "uppercase", color: "var(--text-muted)", letterSpacing: "0.1em", marginBottom: "1rem" }}>
          {query ? `Search Results (${results.length})` : "Featured Showcase Timepieces"}
        </div>

        {/* Results List */}
        <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem", maxHeight: "360px", overflowY: "auto" }}>
          {results.length === 0 ? (
            <div style={{ padding: "2rem", textAlign: "center", color: "var(--text-secondary)" }}>
              No timepieces found matching "{query}".
            </div>
          ) : (
            results.map((w) => (
              <div
                key={w.id}
                onClick={() => {
                  onQuickView(w);
                  onClose();
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "0.85rem 1rem",
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "var(--radius-sm)",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--border-gold)";
                  e.currentTarget.style.background = "rgba(212,175,55,0.06)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--border-subtle)";
                  e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                  <img src={w.image} alt={w.name} style={{ width: "45px", height: "45px", objectFit: "contain" }} />
                  <div>
                    <div style={{ fontWeight: 700, color: "#FFF", fontSize: "0.95rem" }}>{w.name}</div>
                    <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>{w.specs.movement}</div>
                  </div>
                </div>

                <div style={{ textAlign: "right" }}>
                  <div className="font-serif" style={{ fontWeight: 800, color: "var(--color-gold)" }}>
                    ${w.price.toLocaleString()}
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "var(--color-rose-gold)", display: "flex", alignItems: "center", gap: "0.2rem", justifyContent: "flex-end" }}>
                    <Eye size={12} /> Inspect
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
