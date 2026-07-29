import React from "react";
import { WATCHES } from "../data/watches";
import { X, Heart, ShoppingBag, Trash2 } from "lucide-react";

export default function WishlistDrawer({ isOpen, onClose, wishlistIds, onToggleWishlist, onAddToCart }) {
  if (!isOpen) return null;

  const wishedWatches = WATCHES.filter((w) => wishlistIds.includes(w.id));

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="glass-card"
        onClick={(e) => e.stopPropagation()}
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          bottom: 0,
          width: "100%",
          maxWidth: "420px",
          background: "var(--bg-surface)",
          borderLeft: "1px solid var(--border-gold)",
          borderRadius: 0,
          display: "flex",
          flexDirection: "column",
          zIndex: 1100,
          animation: "slideInRight 0.35s var(--transition-smooth)",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "1.5rem 1.8rem",
            borderBottom: "1px solid var(--border-subtle)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <Heart color="var(--color-rose-gold)" fill="var(--color-rose-gold)" size={22} />
            <h3 style={{ fontSize: "1.2rem", fontWeight: 700, color: "#FFF" }}>
              Saved Vault Wishlist
            </h3>
          </div>

          <button
            onClick={onClose}
            aria-label="Close Wishlist"
            style={{ background: "transparent", border: "none", color: "var(--text-primary)", cursor: "pointer" }}
          >
            <X size={24} />
          </button>
        </div>

        {/* Wishlist Items List */}
        <div
          style={{
            flexGrow: 1,
            overflowY: "auto",
            padding: "1.5rem 1.8rem",
            display: "flex",
            flexDirection: "column",
            gap: "1.2rem",
          }}
        >
          {wishedWatches.length === 0 ? (
            <div style={{ textAlign: "center", padding: "4rem 1rem", color: "var(--text-muted)" }}>
              <Heart size={48} strokeWidth={1} style={{ marginBottom: "1rem", opacity: 0.5 }} />
              <p style={{ fontSize: "1.1rem", color: "var(--text-secondary)" }}>No saved timepieces</p>
              <p style={{ fontSize: "0.85rem", marginTop: "0.4rem" }}>Click the heart icon on any model to save to your collection wishlist.</p>
            </div>
          ) : (
            wishedWatches.map((item) => (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  gap: "1rem",
                  paddingBottom: "1.2rem",
                  borderBottom: "1px solid var(--border-subtle)",
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    width: "70px",
                    height: "70px",
                    borderRadius: "var(--radius-sm)",
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid var(--border-subtle)",
                    padding: "0.4rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <img src={item.image} alt={item.name} style={{ maxHeight: "100%", maxWidth: "100%", objectFit: "contain" }} />
                </div>

                <div style={{ flexGrow: 1 }}>
                  <h4 style={{ fontSize: "0.92rem", fontWeight: 700, color: "#FFF" }}>{item.name}</h4>
                  <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>{item.subtitle}</div>
                  <div style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--color-gold)", marginTop: "0.3rem" }}>
                    ${item.price.toLocaleString()}
                  </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                  <button
                    onClick={() => {
                      onAddToCart(item);
                      onToggleWishlist(item.id);
                    }}
                    style={{
                      background: "rgba(212,175,55,0.15)",
                      border: "1px solid var(--border-gold)",
                      borderRadius: "50%",
                      width: "34px",
                      height: "34px",
                      color: "var(--color-gold)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                    }}
                    title="Move to Cart"
                  >
                    <ShoppingBag size={16} />
                  </button>

                  <button
                    onClick={() => onToggleWishlist(item.id)}
                    style={{ background: "transparent", border: "none", color: "var(--text-muted)", cursor: "pointer", textAlign: "center" }}
                    title="Remove"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
