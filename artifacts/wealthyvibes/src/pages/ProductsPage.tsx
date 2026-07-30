import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { pageVariants, revealVariants, staggerContainer, staggerChild, cardHover, buttonTap, useScrollReveal } from "../lib/animations";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";

const productsData = [
  { name: "Omega-3 Pro",       price: "$48", category: "Heart Health",   desc: "Wild-caught Alaskan fish oil for cognitive clarity and cardiovascular support.", rating: 4.9, reviews: 312, badge: "Best Seller" },
  { name: "Magnesium Elite",   price: "$52", category: "Sleep & Recovery", desc: "Glycinate complex for deep rest, muscular recovery, and stress resilience.", rating: 4.8, reviews: 218, badge: "Staff Pick" },
  { name: "Collagen+",         price: "$44", category: "Skin & Joints",  desc: "Marine-sourced Type I & III collagen with Vitamin C for elasticity and repair.", rating: 4.9, reviews: 189, badge: null },
  { name: "Vitamin D3 Complex",price: "$36", category: "Immunity",       desc: "D3 + K2 synergy formula for immune function, bone density, and mood.", rating: 4.7, reviews: 265, badge: null },
  { name: "Gut Balance Pro",   price: "$58", category: "Digestive Health", desc: "50 billion CFU multi-strain probiotic with prebiotic fibre for microbiome health.", rating: 4.8, reviews: 143, badge: "New" },
  { name: "Immune Shield",     price: "$42", category: "Immunity",       desc: "Elderberry, Zinc, and Vitamin C triple-action formula for year-round resilience.", rating: 4.6, reviews: 97,  badge: null },
  { name: "Ashwagandha KSM-66",price: "$46", category: "Stress & Energy", desc: "Clinically studied root extract for cortisol balance, endurance, and mental clarity.", rating: 4.9, reviews: 201, badge: "Top Rated" },
  { name: "NAD+ Boost",        price: "$78", category: "Longevity",      desc: "NMN precursor for cellular energy, DNA repair, and metabolic performance.", rating: 4.7, reviews: 88,  badge: "Premium" },
];

const categories = [
  "All",
  "Heart Health",
  "Sleep & Recovery",
  "Immunity",
  "Skin & Joints",
  "Digestive Health",
  "Stress & Energy",
  "Longevity"
];

const sortOptions = ["Best Sellers", "Price: Low–High", "Price: High–Low", "Newest", "Top Rated"];

const getLabelColors = (category: string) => {
  switch (category) {
    case "Heart Health": return { bg: "#8BAF7C", text: "#1A3D2B" };
    case "Sleep & Recovery": return { bg: "#1A3D2B", text: "#FFFDF9" };
    case "Skin & Joints": return { bg: "#C8DCC0", text: "#1A3D2B" };
    case "Immunity": return { bg: "#E8E3D9", text: "#1A3D2B" };
    case "Digestive Health": return { bg: "#EDF4EA", text: "#1A3D2B" };
    case "Stress & Energy": return { bg: "#78716C", text: "#FFFDF9" };
    case "Longevity": return { bg: "#1C1917", text: "#FFFDF9" };
    default: return { bg: "#FAF8F3", text: "#1A3D2B" };
  }
};

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("Best Sellers");
  const [isSortOpen, setIsSortOpen] = useState(false);

  const headerReveal = useScrollReveal();
  const filterReveal = useScrollReveal();

  const filteredProducts = useMemo(() => {
    let filtered = [...productsData];
    if (activeCategory !== "All") {
      filtered = filtered.filter(p => p.category === activeCategory);
    }
    
    // Sort logic
    if (sortBy === "Price: Low–High") {
      filtered.sort((a, b) => Number(a.price.replace('$', '')) - Number(b.price.replace('$', '')));
    } else if (sortBy === "Price: High–Low") {
      filtered.sort((a, b) => Number(b.price.replace('$', '')) - Number(a.price.replace('$', '')));
    } else if (sortBy === "Top Rated") {
      filtered.sort((a, b) => b.rating - a.rating);
    }
    
    return filtered;
  }, [activeCategory, sortBy]);

  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit" style={{ backgroundColor: "#FAF8F3", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar activePage="products" />

      {/* Page Header */}
      <motion.header 
        ref={headerReveal.ref}
        initial="hidden"
        animate={headerReveal.animate}
        variants={revealVariants}
        style={{ backgroundColor: "#FAF8F3", padding: "64px 32px", borderBottom: "1px solid #E8E3D9" }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 24 }}>
          <div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 48, color: "#1A3D2B", marginBottom: 16, lineHeight: 1.1 }}>
              Our Formulations
            </h1>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 18, color: "#78716C" }}>
              Clinically formulated. Transparently sourced.
            </p>
          </div>
          <div style={{ 
            backgroundColor: "#EDF4EA", 
            color: "#8BAF7C", 
            padding: "8px 16px", 
            borderRadius: 999, 
            fontFamily: "'Inter', sans-serif", 
            fontSize: 14, 
            fontWeight: 600,
            border: "1px solid rgba(139, 175, 124, 0.3)"
          }}>
            {productsData.length} products
          </div>
        </div>
      </motion.header>

      {/* Sticky Filter + Sort Bar */}
      <motion.div 
        ref={filterReveal.ref}
        initial="hidden"
        animate={filterReveal.animate}
        variants={{
          hidden: revealVariants.hidden,
          visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.05 } }
        }}
        style={{ 
        position: "sticky", 
        top: 68,
        backgroundColor: "rgba(255, 253, 249, 0.95)", 
        backdropFilter: "blur(8px)",
        borderBottom: "1px solid #E8E3D9",
        zIndex: 40,
        padding: "16px 32px"
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
          
          {/* Categories */}
          <div style={{ display: "flex", gap: 8, overflowX: "auto", paddingBottom: 4, scrollbarWidth: "none" }}>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                data-testid={`filter-category-${cat.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                style={{
                  whiteSpace: "nowrap",
                  padding: "8px 16px",
                  borderRadius: 999,
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 14,
                  fontWeight: 500,
                  cursor: "pointer",
                  transition: "all 0.2s",
                  border: activeCategory === cat ? "1px solid #8BAF7C" : "1px solid #E8E3D9",
                  backgroundColor: activeCategory === cat ? "#8BAF7C" : "#FAF8F3",
                  color: activeCategory === cat ? "#FFFDF9" : "#78716C",
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sort By */}
          <div style={{ position: "relative" }}>
            <div 
              style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}
              onClick={() => setIsSortOpen(!isSortOpen)}
              data-testid="dropdown-sort"
            >
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: "#78716C" }}>Sort by:</span>
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 600, color: "#1C1917" }}>{sortBy}</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1C1917" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: isSortOpen ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.2s" }}>
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </div>
            
            {isSortOpen && (
              <div style={{ 
                position: "absolute", 
                top: "100%", 
                right: 0, 
                marginTop: 8,
                backgroundColor: "#FFFDF9", 
                border: "1px solid #E8E3D9", 
                borderRadius: 12, 
                boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
                width: 200,
                zIndex: 50,
                overflow: "hidden"
              }}>
                {sortOptions.map(option => (
                  <div 
                    key={option}
                    onClick={() => { setSortBy(option); setIsSortOpen(false); }}
                    data-testid={`sort-option-${option.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                    style={{ 
                      padding: "12px 16px", 
                      fontFamily: "'Inter', sans-serif", 
                      fontSize: 14, 
                      color: sortBy === option ? "#1A3D2B" : "#78716C",
                      fontWeight: sortBy === option ? 600 : 400,
                      cursor: "pointer",
                      backgroundColor: sortBy === option ? "#FAF8F3" : "transparent",
                    }}
                    onMouseOver={e => e.currentTarget.style.backgroundColor = "#FAF8F3"}
                    onMouseOut={e => e.currentTarget.style.backgroundColor = sortBy === option ? "#FAF8F3" : "transparent"}
                  >
                    {option}
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </motion.div>

      <main style={{ flex: 1 }}>
        {/* Product Grid */}
        <section style={{ padding: "80px 32px", maxWidth: 1200, margin: "0 auto" }}>
          {filteredProducts.length === 0 ? (
            <div style={{ textAlign: "center", padding: "80px 0" }}>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 18, color: "#78716C" }}>No products found in this category.</p>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div 
                key={activeCategory + sortBy}
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 32 }}
              >
                {filteredProducts.map((product) => {
                  const labelColors = getLabelColors(product.category);
                  const whatsappUrl = `https://wa.me/YOUR_NUMBER?text=Hi!%20I'm%20interested%20in%20${encodeURIComponent(product.name)}`;
                  
                  return (
                    <motion.div key={product.name} variants={staggerChild}>
                      <motion.div 
                        initial="rest"
                        whileHover="hover"
                        variants={cardHover}
                        data-testid={`card-product-${product.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                        style={{ 
                          backgroundColor: "#FFFFFF", 
                          border: "1px solid #E8E3D9", 
                          borderRadius: 16, 
                          padding: 28,
                          display: "flex",
                          flexDirection: "column",
                          position: "relative",
                          cursor: "pointer",
                          height: "100%"
                        }}
                      >
                        {/* Badge */}
                        {product.badge && (
                          <div style={{ 
                            position: "absolute", 
                            top: 24, 
                            left: 24, 
                            backgroundColor: "#1A3D2B", 
                            color: "#FFFDF9", 
                            padding: "4px 10px", 
                            borderRadius: 6, 
                            fontFamily: "'Inter', sans-serif", 
                            fontSize: 11, 
                            fontWeight: 700, 
                            textTransform: "uppercase",
                            letterSpacing: "0.5px",
                            zIndex: 10
                          }}>
                            {product.badge}
                          </div>
                        )}

                        {/* Bottle Mockup */}
                        <div style={{ backgroundColor: "#FAF8F3", borderRadius: 12, padding: "40px 0", display: "flex", justifyContent: "center", alignItems: "center", marginBottom: 24 }}>
                          <div style={{ position: "relative", width: 120, height: 190 }}>
                            {/* Cap */}
                            <div style={{ position: "absolute", top: -20, left: "50%", transform: "translateX(-50%)", width: 70, height: 24, background: "#E8E3D9", borderRadius: "6px 6px 2px 2px", boxShadow: "inset 0 -2px 6px rgba(0,0,0,0.08)" }} />
                            
                            {/* Body */}
                            <div style={{ width: "100%", height: "100%", background: "#FFFFFF", borderRadius: "14px 14px 10px 10px", boxShadow: "0 12px 24px -8px rgba(0,0,0,0.1), inset -4px 0 12px rgba(0,0,0,0.03)", overflow: "hidden", display: "flex", flexDirection: "column" }}>
                              <div style={{ height: 24 }} />
                              {/* Label */}
                              <div style={{ flex: 1, background: labelColors.bg, padding: "12px 10px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 8, letterSpacing: "1px", color: labelColors.text, opacity: 0.8, textTransform: "uppercase" }}>
                                  WealthyVibes
                                </div>
                                <div>
                                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 14, color: labelColors.text, lineHeight: 1.1, marginBottom: 6 }}>
                                    {product.name}
                                  </div>
                                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 8, color: labelColors.text, opacity: 0.9, borderTop: `1px solid ${labelColors.text}40`, paddingTop: 4 }}>
                                    60 Capsules
                                  </div>
                                </div>
                              </div>
                              <div style={{ height: 16 }} />
                            </div>
                          </div>
                        </div>

                        {/* Product Details */}
                        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
                          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, fontWeight: 600, color: "#8BAF7C", textTransform: "uppercase", letterSpacing: "1px", marginBottom: 8 }}>
                            {product.category}
                          </div>
                          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, color: "#1A3D2B", marginBottom: 12 }}>
                            {product.name}
                          </h2>
                          
                          {/* Rating */}
                          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 12 }}>
                            <div style={{ display: "flex", gap: 2 }}>
                              {[...Array(5)].map((_, i) => (
                                <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#8BAF7C">
                                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                                </svg>
                              ))}
                            </div>
                            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#78716C" }}>
                              {product.rating} ({product.reviews})
                            </span>
                          </div>

                          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#78716C", lineHeight: 1.5, marginBottom: 20, flex: 1 }}>
                            {product.desc}
                          </p>

                          <div style={{ marginBottom: 20 }}>
                            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 22, fontWeight: 700, color: "#1C1917" }}>
                              {product.price}
                            </div>
                            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: "#8BAF7C", marginTop: 4 }}>
                              Subscribe & Save 10%
                            </div>
                          </div>

                          {/* WhatsApp CTA */}
                          <motion.a 
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileTap={buttonTap}
                            data-testid={`button-whatsapp-product-${product.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                            style={{ 
                              width: "100%", 
                              backgroundColor: "#1A3D2B", 
                              color: "#FFFDF9", 
                              padding: "14px", 
                              borderRadius: 8, 
                              fontFamily: "'Inter', sans-serif", 
                              fontSize: 14, 
                              fontWeight: 600, 
                              display: "flex", 
                              justifyContent: "center", 
                              alignItems: "center", 
                              gap: 10,
                              textDecoration: "none",
                              transition: "background-color 0.2s"
                            }}
                            onMouseOver={e => e.currentTarget.style.backgroundColor = "#122B1E"}
                            onMouseOut={e => e.currentTarget.style.backgroundColor = "#1A3D2B"}
                          >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="#FFFDF9">
                              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.556 4.118 1.528 5.845L0 24l6.335-1.652A11.954 11.954 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 0 1-5.006-1.369l-.36-.213-3.714.968.991-3.602-.234-.371A9.818 9.818 0 1 1 12 21.818z" />
                            </svg>
                            Order via WhatsApp
                          </motion.a>
                        </div>
                      </motion.div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          )}
        </section>

        {/* Trust Strip */}
        <section style={{ backgroundColor: "#FFFDF9", borderTop: "1px solid #E8E3D9", padding: "64px 32px" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 48 }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
              <div style={{ width: 48, height: 48, borderRadius: "50%", backgroundColor: "#EDF4EA", display: "flex", justifyContent: "center", alignItems: "center", marginBottom: 16 }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1A3D2B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
              </div>
              <h3 style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, fontWeight: 600, color: "#1C1917", marginBottom: 8 }}>Third-Party Tested</h3>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: "#78716C" }}>Every batch is verified for purity and potency.</p>
            </div>
            
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", borderLeft: "1px solid #E8E3D9", borderRight: "1px solid #E8E3D9" }}>
              <div style={{ width: 48, height: 48, borderRadius: "50%", backgroundColor: "#EDF4EA", display: "flex", justifyContent: "center", alignItems: "center", marginBottom: 16 }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1A3D2B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="1" y="3" width="15" height="13"></rect>
                  <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
                  <circle cx="5.5" cy="18.5" r="2.5"></circle>
                  <circle cx="18.5" cy="18.5" r="2.5"></circle>
                </svg>
              </div>
              <h3 style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, fontWeight: 600, color: "#1C1917", marginBottom: 8 }}>Free Shipping over $60</h3>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: "#78716C" }}>Fast, reliable delivery straight to your door.</p>
            </div>
            
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
              <div style={{ width: 48, height: 48, borderRadius: "50%", backgroundColor: "#EDF4EA", display: "flex", justifyContent: "center", alignItems: "center", marginBottom: 16 }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1A3D2B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2.5 2v6h6M21.5 22v-6h-6M22 11.5A10 10 0 0 0 3.2 7.2M2 12.5a10 10 0 0 0 18.8 4.2"/>
                </svg>
              </div>
              <h3 style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, fontWeight: 600, color: "#1C1917", marginBottom: 8 }}>30-Day Returns</h3>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: "#78716C" }}>Not satisfied? Return it within 30 days.</p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </motion.div>
  );
}
