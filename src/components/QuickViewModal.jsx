import React, { useState } from "react";
import { X, Star, ShoppingBag, ShieldCheck, Check, Truck, Clock } from "lucide-react";

export default function QuickViewModal({ watch, onClose, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!watch) return null;

  const handleAdd = () => {
    onAddToCart(watch, quantity);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="glass-card"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: "860px",
          maxHeight: "90vh",
          overflowY: "auto",
          padding: "2.5rem",
          position: "relative",
          background: "var(--bg-surface)",
          border: "1px solid var(--border-gold)",
          animation: "slideUp 0.3s ease-out",
        }}
      >
        {/* Close Modal Button */}
        <button
          onClick={onClose}
          aria-label="Close"
          style={{
            position: "absolute",
            top: "1.25rem",
            right: "1.25rem",
            background: "rgba(255, 255, 255, 0.05)",
            border: "none",
            borderRadius: "50%",
            width: "36px",
            height: "36px",
            color: "var(--text-primary)",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <X size={20} />
        </button>

        {/* Grid Content */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1.1fr",
            gap: "2.5rem",
            alignItems: "center",
          }}
          className="quickview-grid"
        >
          {/* Left Column Image Display */}
          <div
            style={{
              background: "radial-gradient(circle at 50% 50%, rgba(212,175,55,0.08) 0%, rgba(18,22,32,0.9) 100%)",
              borderRadius: "var(--radius-md)",
              padding: "2rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              minHeight: "340px",
            }}
          >
            <img
              src={watch.image}
              alt={watch.name}
              style={{
                maxHeight: "320px",
                maxWidth: "100%",
                objectFit: "contain",
                filter: "drop-shadow(0 15px 30px rgba(0,0,0,0.6))",
              }}
            />
          </div>

          {/* Right Column Details */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div>
              <span className="badge-gold">{watch.badge}</span>
              <h2
                style={{
                  fontSize: "1.6rem",
                  fontWeight: 700,
                  color: "#FFFFFF",
                  margin: "0.5rem 0 0.2rem 0",
                }}
              >
                {watch.name}
              </h2>
              <div style={{ fontSize: "0.9rem", color: "var(--text-secondary)" }}>
                {watch.subtitle}
              </div>
            </div>

            {/* Rating */}
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.9rem" }}>
              <div style={{ display: "flex", gap: "2px" }}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={15} color="var(--color-gold)" fill="var(--color-gold)" />
                ))}
              </div>
              <span style={{ fontWeight: 700, color: "#FFF" }}>{watch.rating}</span>
              <span style={{ color: "var(--text-muted)" }}>({watch.reviewsCount} verified reviews)</span>
            </div>

            {/* Price */}
            <div style={{ display: "flex", alignItems: "baseline", gap: "1rem" }}>
              <span className="font-serif" style={{ fontSize: "2rem", fontWeight: 800, color: "var(--color-gold)" }}>
                ${watch.price.toLocaleString()}
              </span>
              {watch.originalPrice && (
                <span style={{ fontSize: "1rem", color: "var(--text-muted)", textDecoration: "line-through" }}>
                  ${watch.originalPrice.toLocaleString()}
                </span>
              )}
            </div>

            {/* Specs Table */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "0.6rem 1.2rem",
                padding: "1rem",
                background: "rgba(255, 255, 255, 0.03)",
                borderRadius: "var(--radius-sm)",
                border: "1px solid var(--border-subtle)",
                fontSize: "0.82rem",
              }}
            >
              <div>
                <span style={{ color: "var(--text-muted)" }}>Calibre:</span>
                <div style={{ fontWeight: 600, color: "#FFF" }}>{watch.specs.movement}</div>
              </div>
              <div>
                <span style={{ color: "var(--text-muted)" }}>Case:</span>
                <div style={{ fontWeight: 600, color: "#FFF" }}>{watch.specs.caseMaterial}</div>
              </div>
              <div>
                <span style={{ color: "var(--text-muted)" }}>Power Reserve:</span>
                <div style={{ fontWeight: 600, color: "#FFF" }}>{watch.specs.powerReserve}</div>
              </div>
              <div>
                <span style={{ color: "var(--text-muted)" }}>Water Resistance:</span>
                <div style={{ fontWeight: 600, color: "#FFF" }}>{watch.specs.waterResistance}</div>
              </div>
            </div>

            <p style={{ fontSize: "0.88rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
              {watch.description}
            </p>

            {/* Quantity Picker & Add to Cart */}
            <div style={{ display: "flex", gap: "1rem", alignItems: "center", marginTop: "0.5rem" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  background: "var(--bg-surface-elevated)",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "var(--radius-full)",
                  padding: "0.2rem 0.6rem",
                }}
              >
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "#FFF",
                    fontSize: "1.2rem",
                    cursor: "pointer",
                    padding: "0.2rem 0.6rem",
                  }}
                >
                  -
                </button>
                <span style={{ padding: "0 0.8rem", fontWeight: 700, fontSize: "0.95rem" }}>
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "#FFF",
                    fontSize: "1.2rem",
                    cursor: "pointer",
                    padding: "0.2rem 0.6rem",
                  }}
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAdd}
                className="btn-gold"
                style={{ flexGrow: 1, justifyContent: "center" }}
              >
                {added ? (
                  <>
                    <Check size={18} /> Added to Cart
                  </>
                ) : (
                  <>
                    <ShoppingBag size={18} /> Add {quantity} to Cart
                  </>
                )}
              </button>
            </div>

            {/* Guarantees */}
            <div
              style={{
                display: "flex",
                gap: "1.5rem",
                fontSize: "0.78rem",
                color: "var(--text-muted)",
                marginTop: "0.5rem",
              }}
            >
              <span style={{ display: "flex", alignItems: "center", gap: "0.3rem" }}>
                <Truck size={14} color="var(--color-gold)" /> Free Insured Swiss Shipping
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: "0.3rem" }}>
                <ShieldCheck size={14} color="var(--color-gold)" /> 5-Year Global Warranty
              </span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .quickview-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
