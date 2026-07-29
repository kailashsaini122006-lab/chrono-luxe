import React, { useState } from "react";
import { X, Trash2, ShoppingBag, ArrowRight, ShieldCheck, Check, Tag } from "lucide-react";

export default function CartDrawer({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem, onClearCart }) {
  const [promoCode, setPromoCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoApplied, setPromoApplied] = useState(false);
  const [checkingOut, setCheckingOut] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  if (!isOpen) return null;

  // Subtotal calculation
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * (item.quantity || 1), 0);
  const discountAmount = (subtotal * discountPercent) / 100;
  const shipping = subtotal > 15000 || subtotal === 0 ? 0 : 250;
  const grandTotal = Math.max(0, subtotal - discountAmount + shipping);

  // Free shipping threshold ($15,000)
  const freeShippingThreshold = 15000;
  const progressPercent = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === "LUXE10" || promoCode.trim().toUpperCase() === "VIP") {
      setDiscountPercent(10);
      setPromoApplied(true);
    } else {
      alert("Invalid Code. Try 'LUXE10' for 10% VIP Collector discount!");
    }
  };

  const handleCheckout = () => {
    setCheckingOut(true);
    setTimeout(() => {
      setCheckingOut(false);
      setOrderComplete(true);
    }, 1800);
  };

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
          maxWidth: "460px",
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
            <ShoppingBag color="var(--color-gold)" size={22} />
            <h3 style={{ fontSize: "1.2rem", fontWeight: 700, color: "#FFF" }}>
              Bespoke Vault Cart
            </h3>
            <span
              style={{
                fontSize: "0.75rem",
                background: "rgba(212,175,55,0.15)",
                color: "var(--color-gold-light)",
                padding: "0.2rem 0.6rem",
                borderRadius: "var(--radius-full)",
                fontWeight: 700,
              }}
            >
              {cartItems.length} items
            </span>
          </div>

          <button
            onClick={onClose}
            aria-label="Close Cart"
            style={{
              background: "transparent",
              border: "none",
              color: "var(--text-primary)",
              cursor: "pointer",
            }}
          >
            <X size={24} />
          </button>
        </div>

        {/* Free Shipping Progress Indicator */}
        <div
          style={{
            padding: "0.85rem 1.8rem",
            background: "rgba(212, 175, 55, 0.06)",
            borderBottom: "1px solid var(--border-subtle)",
          }}
        >
          <div style={{ fontSize: "0.78rem", color: "var(--text-secondary)", marginBottom: "0.4rem", display: "flex", justifyContent: "space-between" }}>
            <span>
              {subtotal >= freeShippingThreshold ? (
                <strong style={{ color: "#10B981" }}>✓ Complimentary Insured Express Shipping Unlocked</strong>
              ) : (
                `Add $${(freeShippingThreshold - subtotal).toLocaleString()} for Free Express Shipping`
              )}
            </span>
          </div>
          <div
            style={{
              width: "100%",
              height: "5px",
              background: "rgba(255, 255, 255, 0.08)",
              borderRadius: "3px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${progressPercent}%`,
                height: "100%",
                background: "linear-gradient(90deg, var(--color-gold) 0%, #F3E5AB 100%)",
                transition: "width 0.4s ease",
              }}
            />
          </div>
        </div>

        {/* Order Complete Modal Overlay inside Drawer */}
        {orderComplete ? (
          <div
            style={{
              padding: "3rem 2rem",
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "1.5rem",
              flexGrow: 1,
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: "70px",
                height: "70px",
                borderRadius: "50%",
                background: "rgba(16, 185, 129, 0.15)",
                border: "2px solid #10B981",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Check size={36} color="#10B981" />
            </div>

            <div>
              <h2 className="font-serif" style={{ fontSize: "1.6rem", color: "#FFFFFF", marginBottom: "0.5rem" }}>
                Order Confirmed!
              </h2>
              <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", maxWidth: "320px", margin: "0 auto" }}>
                Your timepiece acquisition is being prepared in our Geneva atelier. 
                Tracking ID: <strong style={{ color: "var(--color-gold)" }}>#CHRONO-2026-9481</strong>
              </p>
            </div>

            <div
              style={{
                padding: "1rem",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid var(--border-gold)",
                borderRadius: "var(--radius-sm)",
                fontSize: "0.82rem",
                color: "var(--color-gold-light)",
              }}
            >
              <ShieldCheck size={18} style={{ verticalAlign: "middle", marginRight: "0.4rem" }} />
              Includes Swiss Official Chronometer Certificate & 5-Year Vault Warranty
            </div>

            <button
              onClick={() => {
                onClearCart();
                setOrderComplete(false);
                onClose();
              }}
              className="btn-gold"
            >
              Back to Showroom
            </button>
          </div>
        ) : (
          <>
            {/* Cart Items List */}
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
              {cartItems.length === 0 ? (
                <div style={{ textAlign: "center", padding: "4rem 1rem", color: "var(--text-muted)" }}>
                  <ShoppingBag size={48} strokeWidth={1} style={{ marginBottom: "1rem", opacity: 0.5 }} />
                  <p style={{ fontSize: "1.1rem", color: "var(--text-secondary)" }}>Your vault is empty</p>
                  <p style={{ fontSize: "0.85rem", marginTop: "0.4rem" }}>Select a timepiece from our collection to begin.</p>
                </div>
              ) : (
                cartItems.map((item) => (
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
                        width: "75px",
                        height: "75px",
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
                      <h4 style={{ fontSize: "0.95rem", fontWeight: 700, color: "#FFF" }}>{item.name}</h4>
                      <div style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>{item.subtitle}</div>
                      {item.specs?.engraving && (
                        <div style={{ fontSize: "0.72rem", color: "var(--color-gold)", fontStyle: "italic" }}>
                          Engraving: "{item.specs.engraving}"
                        </div>
                      )}
                      <div style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--color-gold)", marginTop: "0.3rem" }}>
                        ${item.price.toLocaleString()}
                      </div>
                    </div>

                    {/* Quantity Controls & Remove */}
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "0.5rem" }}>
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        style={{ background: "transparent", border: "none", color: "var(--text-muted)", cursor: "pointer" }}
                        title="Remove"
                      >
                        <Trash2 size={16} />
                      </button>

                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          background: "var(--bg-surface-elevated)",
                          borderRadius: "var(--radius-full)",
                          padding: "0.1rem 0.4rem",
                          border: "1px solid var(--border-subtle)",
                        }}
                      >
                        <button
                          onClick={() => onUpdateQuantity(item.id, Math.max(1, (item.quantity || 1) - 1))}
                          style={{ background: "transparent", border: "none", color: "#FFF", cursor: "pointer", padding: "0 0.4rem" }}
                        >
                          -
                        </button>
                        <span style={{ fontSize: "0.82rem", fontWeight: 700, padding: "0 0.4rem" }}>
                          {item.quantity || 1}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, (item.quantity || 1) + 1)}
                          style={{ background: "transparent", border: "none", color: "#FFF", cursor: "pointer", padding: "0 0.4rem" }}
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Breakdown & Checkout Action */}
            {cartItems.length > 0 && (
              <div
                style={{
                  padding: "1.5rem 1.8rem",
                  borderTop: "1px solid var(--border-subtle)",
                  background: "rgba(18, 22, 32, 0.8)",
                }}
              >
                {/* Promo Code Box */}
                <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1.2rem" }}>
                  <div style={{ position: "relative", flexGrow: 1 }}>
                    <Tag size={16} color="var(--text-muted)" style={{ position: "absolute", left: "0.8rem", top: "50%", transform: "translateY(-50%)" }} />
                    <input
                      type="text"
                      placeholder="Promo Code (e.g. LUXE10)"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      style={{
                        width: "100%",
                        background: "var(--bg-surface-elevated)",
                        border: promoApplied ? "1px solid #10B981" : "1px solid var(--border-subtle)",
                        borderRadius: "var(--radius-sm)",
                        padding: "0.6rem 0.6rem 0.6rem 2.4rem",
                        color: "#FFF",
                        fontSize: "0.82rem",
                        outline: "none",
                      }}
                    />
                  </div>
                  <button
                    onClick={handleApplyPromo}
                    style={{
                      background: promoApplied ? "#10B981" : "var(--bg-surface-elevated)",
                      border: "1px solid var(--border-gold)",
                      color: "#FFF",
                      padding: "0 1rem",
                      borderRadius: "var(--radius-sm)",
                      fontSize: "0.8rem",
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    {promoApplied ? "Applied" : "Apply"}
                  </button>
                </div>

                {/* Pricing Summary */}
                <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem", fontSize: "0.88rem", marginBottom: "1.2rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", color: "var(--text-secondary)" }}>
                    <span>Subtotal</span>
                    <span>${subtotal.toLocaleString()}</span>
                  </div>

                  {promoApplied && (
                    <div style={{ display: "flex", justifyContent: "space-between", color: "#10B981" }}>
                      <span>VIP Discount (10%)</span>
                      <span>-${discountAmount.toLocaleString()}</span>
                    </div>
                  )}

                  <div style={{ display: "flex", justifyContent: "space-between", color: "var(--text-secondary)" }}>
                    <span>Express Insured Shipping</span>
                    <span>{shipping === 0 ? "Complimentary" : `$${shipping}`}</span>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontWeight: 800,
                      fontSize: "1.3rem",
                      color: "#FFFFFF",
                      paddingTop: "0.6rem",
                      borderTop: "1px solid var(--border-subtle)",
                      marginTop: "0.2rem",
                    }}
                  >
                    <span>Total</span>
                    <span className="font-serif" style={{ color: "var(--color-gold)" }}>
                      ${grandTotal.toLocaleString()}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  disabled={checkingOut}
                  className="btn-gold"
                  style={{ width: "100%", justifyContent: "center" }}
                >
                  {checkingOut ? (
                    "Processing Swiss Vault Order..."
                  ) : (
                    <>
                      Proceed to Secure Checkout <ArrowRight size={18} />
                    </>
                  )}
                </button>
              </div>
            )}
          </>
        )}
      </div>

      <style>{`
        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}
