import React, { useState, useEffect } from "react";
import { Search, ShoppingBag, Heart, Menu, X, Compass, Sliders, Shield } from "lucide-react";

export default function Navbar({ 
  cartCount, 
  wishlistCount, 
  onOpenCart, 
  onOpenWishlist, 
  onOpenSearch 
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Collection", href: "#collection" },
    { name: "Bespoke Customizer", href: "#customizer" },
    { name: "Craftsmanship", href: "#craftsmanship" },
    { name: "Reviews", href: "#reviews" },
  ];

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 900,
        transition: "all 0.4s ease",
        background: scrolled ? "rgba(11, 13, 18, 0.9)" : "transparent",
        backdropFilter: scrolled ? "blur(18px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(212, 175, 55, 0.15)" : "1px solid transparent",
        padding: scrolled ? "1rem 2rem" : "1.5rem 2rem",
      }}
    >
      <div
        style={{
          maxWidth: "1300px",
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Brand Logo */}
        <a
          href="#"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
            textDecoration: "none",
          }}
        >
          <div
            style={{
              width: "42px",
              height: "42px",
              borderRadius: "50%",
              background: "linear-gradient(135deg, rgba(212,175,55,0.2) 0%, rgba(18,22,32,0.8) 100%)",
              border: "1px solid var(--border-gold)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 0 15px rgba(212, 175, 55, 0.2)",
            }}
          >
            <Compass size={22} color="var(--color-gold)" />
          </div>
          <div>
            <span
              className="font-serif"
              style={{
                fontSize: "1.4rem",
                fontWeight: 800,
                letterSpacing: "0.15em",
                color: "#FFFFFF",
                display: "block",
                lineHeight: 1,
              }}
            >
              CHRONO<span style={{ color: "var(--color-gold)" }}>LUXE</span>
            </span>
            <span
              style={{
                fontSize: "0.65rem",
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                color: "var(--text-secondary)",
                display: "block",
                marginTop: "2px",
              }}
            >
              SWISS AUTOMATIC
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav
          style={{
            display: "flex",
            alignItems: "center",
            gap: "2.5rem",
          }}
          className="desktop-nav"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              style={{
                color: "var(--text-primary)",
                textDecoration: "none",
                fontSize: "0.92rem",
                fontWeight: 500,
                letterSpacing: "0.05em",
                transition: "color 0.3s ease",
              }}
              onMouseEnter={(e) => (e.target.style.color = "var(--color-gold)")}
              onMouseLeave={(e) => (e.target.style.color = "var(--text-primary)")}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Actions Bar */}
        <div style={{ display: "flex", alignItems: "center", gap: "1.2rem" }}>
          {/* Search Button */}
          <button
            onClick={onOpenSearch}
            aria-label="Search"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid var(--border-subtle)",
              borderRadius: "50%",
              width: "40px",
              height: "40px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--text-primary)",
              cursor: "pointer",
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
            <Search size={18} />
          </button>

          {/* Wishlist Button */}
          <button
            onClick={onOpenWishlist}
            aria-label="Wishlist"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid var(--border-subtle)",
              borderRadius: "50%",
              width: "40px",
              height: "40px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "var(--text-primary)",
              cursor: "pointer",
              position: "relative",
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
            <Heart size={18} />
            {wishlistCount > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: "-4px",
                  right: "-4px",
                  background: "var(--color-rose-gold)",
                  color: "#000",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  width: "18px",
                  height: "18px",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Cart Drawer Trigger */}
          <button
            onClick={onOpenCart}
            aria-label="Shopping Cart"
            style={{
              background: "linear-gradient(135deg, rgba(212,175,55,0.15) 0%, rgba(18,22,32,0.9) 100%)",
              border: "1px solid var(--border-gold)",
              borderRadius: "var(--radius-full)",
              padding: "0.5rem 1rem",
              display: "flex",
              alignItems: "center",
              gap: "0.6rem",
              color: "#FFFFFF",
              cursor: "pointer",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = "0 0 15px rgba(212,175,55,0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <ShoppingBag size={18} color="var(--color-gold)" />
            <span style={{ fontSize: "0.88rem", fontWeight: 600 }}>Cart</span>
            {cartCount > 0 && (
              <span
                style={{
                  background: "var(--color-gold)",
                  color: "#0B0D12",
                  fontSize: "0.75rem",
                  fontWeight: 800,
                  borderRadius: "50%",
                  width: "20px",
                  height: "20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {cartCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="mobile-toggle"
            aria-label="Toggle Menu"
            style={{
              background: "transparent",
              border: "none",
              color: "var(--text-primary)",
              cursor: "pointer",
              padding: "0.5rem",
            }}
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            background: "rgba(11, 13, 18, 0.95)",
            backdropFilter: "blur(20px)",
            borderBottom: "1px solid var(--border-gold)",
            padding: "2rem",
            display: "flex",
            flexDirection: "column",
            gap: "1.5rem",
            alignItems: "center",
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              style={{
                color: "var(--text-primary)",
                textDecoration: "none",
                fontSize: "1.2rem",
                fontFamily: "var(--font-serif)",
                letterSpacing: "0.08em",
              }}
            >
              {link.name}
            </a>
          ))}
        </div>
      )}

      {/* Responsive Inline CSS for mobile view */}
      <style>{`
        @media (max-width: 880px) {
          .desktop-nav { display: none !important; }
        }
        @media (min-width: 881px) {
          .mobile-toggle { display: none !important; }
        }
      `}</style>
    </header>
  );
}
