import React, { useState } from "react";
import { WATCHES } from "../data/watches";
import { Eye, Heart, ShoppingBag, Star, Check, SlidersHorizontal } from "lucide-react";

export default function Collection({ 
  onQuickView, 
  onAddToCart, 
  onToggleWishlist, 
  wishlistIds 
}) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [addedAnimationId, setAddedAnimationId] = useState(null);

  const categories = ["All", "Tourbillon", "Diver", "Heritage", "Smart Luxe"];

  // Filter watches
  let filteredWatches = selectedCategory === "All"
    ? WATCHES
    : WATCHES.filter((w) => w.category === selectedCategory);

  // Sort watches
  if (sortBy === "price-low") {
    filteredWatches = [...filteredWatches].sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-high") {
    filteredWatches = [...filteredWatches].sort((a, b) => b.price - a.price);
  } else if (sortBy === "rating") {
    filteredWatches = [...filteredWatches].sort((a, b) => b.rating - a.rating);
  }

  const handleAddToCart = (watch, e) => {
    e.stopPropagation();
    onAddToCart(watch);
    setAddedAnimationId(watch.id);
    setTimeout(() => setAddedAnimationId(null), 1500);
  };

  return (
    <section id="collection" className="section-padding">
      {/* Section Header */}
      <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
        <span className="badge-gold">Curated Masterpieces</span>
        <h2
          style={{
            fontSize: "clamp(2rem, 4vw, 3rem)",
            marginTop: "0.8rem",
            marginBottom: "1rem",
          }}
        >
          The <span className="gradient-text-gold">Timepiece</span> Collection
        </h2>
        <p style={{ color: "var(--text-secondary)", maxWidth: "600px", margin: "0 auto" }}>
          Each model is individually numbered and certified by Swiss master watchmakers, 
          combining rare materials with exceptional mechanical precision.
        </p>
      </div>

      {/* Controls Bar: Filter Tabs & Sorting */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1.5rem",
          marginBottom: "2.5rem",
          padding: "1rem 1.5rem",
          background: "rgba(18, 22, 32, 0.4)",
          borderRadius: "var(--radius-md)",
          border: "1px solid var(--border-subtle)",
        }}
      >
        {/* Category Tabs */}
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                background: selectedCategory === cat ? "var(--color-gold)" : "transparent",
                color: selectedCategory === cat ? "#0B0D12" : "var(--text-secondary)",
                border: selectedCategory === cat ? "1px solid var(--color-gold)" : "1px solid transparent",
                padding: "0.5rem 1.25rem",
                borderRadius: "var(--radius-full)",
                fontWeight: 600,
                fontSize: "0.88rem",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Sort Select */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <SlidersHorizontal size={16} color="var(--color-gold)" />
          <span style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: 500 }}>Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{
              background: "var(--bg-surface-elevated)",
              color: "var(--text-primary)",
              border: "1px solid var(--border-subtle)",
              borderRadius: "var(--radius-sm)",
              padding: "0.4rem 0.8rem",
              fontSize: "0.88rem",
              cursor: "pointer",
              outline: "none",
            }}
          >
            <option value="featured">Featured Order</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
      </div>

      {/* Product Cards Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
          gap: "2rem",
        }}
      >
        {filteredWatches.map((watch) => {
          const isWishlisted = wishlistIds.includes(watch.id);
          const isAdded = addedAnimationId === watch.id;

          return (
            <div
              key={watch.id}
              className="glass-card"
              onClick={() => onQuickView(watch)}
              style={{
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
                cursor: "pointer",
                position: "relative",
              }}
            >
              {/* Product Badge */}
              <div
                style={{
                  position: "absolute",
                  top: "1rem",
                  left: "1rem",
                  zIndex: 10,
                }}
              >
                <span className="badge-gold">{watch.badge}</span>
              </div>

              {/* Wishlist Button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleWishlist(watch.id);
                }}
                aria-label="Add to wishlist"
                style={{
                  position: "absolute",
                  top: "1rem",
                  right: "1rem",
                  zIndex: 10,
                  background: isWishlisted ? "rgba(224, 169, 109, 0.25)" : "rgba(11, 13, 18, 0.6)",
                  border: isWishlisted ? "1px solid var(--color-rose-gold)" : "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "50%",
                  width: "38px",
                  height: "38px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  color: isWishlisted ? "var(--color-rose-gold)" : "var(--text-primary)",
                  backdropFilter: "blur(8px)",
                  transition: "all 0.3s ease",
                }}
              >
                <Heart size={18} fill={isWishlisted ? "var(--color-rose-gold)" : "none"} />
              </button>

              {/* Product Image Box */}
              <div
                style={{
                  height: "280px",
                  position: "relative",
                  background: "radial-gradient(circle at 50% 50%, rgba(212,175,55,0.05) 0%, rgba(18,22,32,0.8) 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "1.5rem",
                }}
              >
                <img
                  src={watch.image}
                  alt={watch.name}
                  style={{
                    maxHeight: "100%",
                    maxWidth: "100%",
                    objectFit: "contain",
                    transition: "transform 0.5s var(--transition-smooth)",
                    filter: "drop-shadow(0 15px 25px rgba(0,0,0,0.5))",
                  }}
                  onMouseEnter={(e) => (e.target.style.transform = "scale(1.08)")}
                  onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
                />

                {/* Quick View Hover Button */}
                <div
                  className="quick-view-btn"
                  style={{
                    position: "absolute",
                    bottom: "1rem",
                    left: "50%",
                    transform: "translateX(-50%)",
                    background: "rgba(11, 13, 18, 0.85)",
                    border: "1px solid var(--border-gold)",
                    color: "var(--color-gold-light)",
                    borderRadius: "var(--radius-full)",
                    padding: "0.5rem 1.25rem",
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    display: "flex",
                    alignItems: "center",
                    gap: "0.4rem",
                    backdropFilter: "blur(10px)",
                    pointerEvents: "none",
                  }}
                >
                  <Eye size={15} /> Quick Inspect
                </div>
              </div>

              {/* Card Body */}
              <div
                style={{
                  padding: "1.5rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.75rem",
                  flexGrow: 1,
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: "0.75rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                      color: "var(--text-muted)",
                    }}
                  >
                    {watch.category} • {watch.specs.movement.split(" ")[0]}
                  </div>

                  <h3
                    style={{
                      fontSize: "1.2rem",
                      fontWeight: 700,
                      color: "#FFFFFF",
                      margin: "0.2rem 0",
                    }}
                  >
                    {watch.name}
                  </h3>

                  <p
                    style={{
                      fontSize: "0.85rem",
                      color: "var(--text-secondary)",
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {watch.subtitle}
                  </p>
                </div>

                {/* Rating & Reviews */}
                <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "0.85rem" }}>
                  <Star size={15} color="var(--color-gold)" fill="var(--color-gold)" />
                  <span style={{ fontWeight: 700, color: "#FFF" }}>{watch.rating}</span>
                  <span style={{ color: "var(--text-muted)" }}>({watch.reviewsCount} reviews)</span>
                </div>

                {/* Price & Add to Cart Action */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    paddingTop: "0.8rem",
                    borderTop: "1px solid var(--border-subtle)",
                    marginTop: "0.5rem",
                  }}
                >
                  <div>
                    <div
                      className="font-serif"
                      style={{
                        fontSize: "1.35rem",
                        fontWeight: 800,
                        color: "var(--color-gold)",
                      }}
                    >
                      ${watch.price.toLocaleString()}
                    </div>
                    {watch.originalPrice && (
                      <div
                        style={{
                          fontSize: "0.8rem",
                          color: "var(--text-muted)",
                          textDecoration: "line-through",
                        }}
                      >
                        ${watch.originalPrice.toLocaleString()}
                      </div>
                    )}
                  </div>

                  <button
                    onClick={(e) => handleAddToCart(watch, e)}
                    style={{
                      background: isAdded
                        ? "#10B981"
                        : "linear-gradient(135deg, rgba(212,175,55,0.2) 0%, rgba(18,22,32,0.9) 100%)",
                      border: isAdded ? "1px solid #10B981" : "1px solid var(--border-gold)",
                      color: "#FFFFFF",
                      borderRadius: "var(--radius-full)",
                      padding: "0.6rem 1.1rem",
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      display: "flex",
                      alignItems: "center",
                      gap: "0.4rem",
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                    }}
                  >
                    {isAdded ? (
                      <>
                        <Check size={16} /> Added
                      </>
                    ) : (
                      <>
                        <ShoppingBag size={16} color="var(--color-gold)" /> Add to Cart
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
