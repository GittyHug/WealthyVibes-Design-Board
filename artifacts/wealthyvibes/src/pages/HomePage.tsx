import { motion } from "framer-motion";
import { Link } from "wouter";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { pageVariants, revealVariants, cardHover, buttonTap, buttonHover, useScrollReveal } from "../lib/animations";

const products = [
  { 
    name: "Omega-3 Pro", 
    price: "$48", 
    labelColor: "#8BAF7C", 
    textColor: "#1A3D2B", 
    desc: "For cognitive clarity and heart health." 
  },
  { 
    name: "Magnesium Elite", 
    price: "$52", 
    labelColor: "#1A3D2B", 
    textColor: "#FFFDF9", 
    desc: "For deep rest and muscular recovery." 
  },
  { 
    name: "Collagen+", 
    price: "$44", 
    labelColor: "#C8DCC0", 
    textColor: "#1A3D2B", 
    desc: "For cellular regeneration and elasticity." 
  },
  { 
    name: "Vitamin D3", 
    price: "$36", 
    labelColor: "#E8E3D9", 
    textColor: "#1A3D2B", 
    desc: "For immunity and skeletal strength." 
  },
];

const reviews = [
  {
    text: "I've tried countless magnesium supplements, but Elite is the first one that has genuinely transformed my sleep architecture. I wake up completely refreshed.",
    author: "Sarah J.",
    role: "Verified Buyer"
  },
  {
    text: "The transparency of their sourcing and the quality of the packaging makes this feel like a true ritual. Omega-3 Pro has become a non-negotiable in my morning.",
    author: "Michael T.",
    role: "Verified Buyer"
  },
  {
    text: "Finally, a brand that doesn't use fillers or synthetic coatings. You can feel the difference in how clean these formulas are.",
    author: "Dr. Elena M.",
    role: "Clinical Nutritionist"
  }
];

export default function HomePage() {
  const { ref: heroRef, animate: heroAnim } = useScrollReveal();
  const { ref: productsRef, animate: productsAnim } = useScrollReveal();
  const { ref: scienceRef, animate: scienceAnim } = useScrollReveal();
  const { ref: socialRef, animate: socialAnim } = useScrollReveal();
  const { ref: lifestyleRef, animate: lifestyleAnim } = useScrollReveal();
  const { ref: whatsappRef, animate: whatsappAnim } = useScrollReveal();
  const { ref: newsletterRef, animate: newsletterAnim } = useScrollReveal();

  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit" style={{ backgroundColor: "#FAF8F3", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar activePage="home" />

      <main style={{ flex: 1 }}>
        {/* Section 1: Hero */}
        <motion.section ref={heroRef} variants={revealVariants} initial="hidden" animate={heroAnim} style={{ padding: "80px 32px", maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center", minHeight: "80vh" }}>
          <div style={{ maxWidth: 540 }}>
            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 600, letterSpacing: "2px", color: "#8BAF7C", textTransform: "uppercase", marginBottom: 24 }}>
              The New Standard
            </div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 64, lineHeight: 1.1, color: "#1A3D2B", marginBottom: 32, letterSpacing: "-1px" }}>
              The ritual of<br />true well-being.
            </h1>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 18, lineHeight: 1.6, color: "#78716C", marginBottom: 48 }}>
              Clinical-grade formulations designed for maximum bioavailability. We believe wellness should feel like a reward, not a chore.
            </p>
            <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
              <motion.a whileTap={buttonTap} whileHover={buttonHover} href="https://wa.me/YOUR_NUMBER?text=Hi!%20I'm%20interested%20in%20WealthyVibes%20supplements" target="_blank" rel="noopener noreferrer" style={{ background: "#1A3D2B", color: "#FFFDF9", padding: "16px 32px", borderRadius: 8, fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 600, letterSpacing: "0.5px", cursor: "pointer", border: "none", transition: "opacity 0.2s", textDecoration: "none", display: "inline-block" }} onMouseOver={e => e.currentTarget.style.opacity = "0.9"} onMouseOut={e => e.currentTarget.style.opacity = "1"} data-testid="button-hero-whatsapp">
                Order via WhatsApp
              </motion.a>
              <Link href="/about" data-testid="button-hero-philosophy">
                <motion.button whileTap={buttonTap} whileHover={buttonHover} style={{ background: "transparent", color: "#1A3D2B", padding: "16px 32px", borderRadius: 8, fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 600, letterSpacing: "0.5px", cursor: "pointer", border: "1px solid #1A3D2B", transition: "background 0.2s" }} onMouseOver={e => {e.currentTarget.style.background = "#1A3D2B"; e.currentTarget.style.color = "#FFFDF9"}} onMouseOut={e => {e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#1A3D2B"}}>
                  Our Philosophy
                </motion.button>
              </Link>
            </div>
          </div>
          <div style={{ position: "relative", height: "600px", borderRadius: 24, overflow: "hidden" }}>
            <img 
              src="/images/wv-hero.jpg" 
              alt="WealthyVibes Premium Supplements" 
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
        </motion.section>

        {/* Section 2: Featured Products */}
        <motion.section ref={productsRef} variants={revealVariants} initial="hidden" animate={productsAnim} style={{ backgroundColor: "#FFFDF9", padding: "120px 32px", borderTop: "1px solid #E8E3D9", borderBottom: "1px solid #E8E3D9" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 64 }}>
              <div>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 40, color: "#1A3D2B", marginBottom: 16 }}>Targeted Formulations</h2>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, color: "#78716C", maxWidth: 500 }}>
                  Crafted with precision, using only the most bioavailable forms of each nutrient. No synthetic fillers.
                </p>
              </div>
              <Link href="/products" data-testid="link-view-all">
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 600, color: "#1A3D2B", cursor: "pointer", borderBottom: "1px solid #1A3D2B", paddingBottom: 4 }}>
                  View All
                </div>
              </Link>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 32 }}>
              {products.map((product) => (
                <Link key={product.name} href="/products">
                  <motion.div initial="rest" whileHover="hover" variants={cardHover} style={{ display: "flex", flexDirection: "column", cursor: "pointer" }} className="group" data-testid={`card-product-${product.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
                    {/* Bottle Mockup */}
                    <div style={{ backgroundColor: "#FAF8F3", borderRadius: 16, padding: "60px 20px", display: "flex", justifyContent: "center", alignItems: "center", marginBottom: 24, position: "relative", transition: "transform 0.3s ease" }} onMouseOver={e => e.currentTarget.style.transform = "translateY(-8px)"} onMouseOut={e => e.currentTarget.style.transform = "translateY(0)"}>
                      <div style={{ position: "relative", width: 140, height: 220 }}>
                        {/* Cap */}
                        <div style={{ position: "absolute", top: -24, left: "50%", transform: "translateX(-50%)", width: 80, height: 28, background: "#E8E3D9", borderRadius: "8px 8px 3px 3px", boxShadow: "inset 0 -2px 6px rgba(0,0,0,0.08)" }} />
                        
                        {/* Body */}
                        <div style={{ width: "100%", height: "100%", background: "#FFFFFF", borderRadius: "16px 16px 12px 12px", boxShadow: "0 16px 32px -12px rgba(0,0,0,0.1), inset -6px 0 16px rgba(0,0,0,0.03)", overflow: "hidden", display: "flex", flexDirection: "column" }}>
                          <div style={{ height: 30 }} />
                          {/* Label */}
                          <div style={{ flex: 1, background: product.labelColor, padding: "16px 14px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 9, letterSpacing: "1.5px", color: product.textColor, opacity: 0.8, textTransform: "uppercase" }}>
                              Formula
                            </div>
                            <div>
                              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, color: product.textColor, lineHeight: 1.1, marginBottom: 8 }}>
                                {product.name}
                              </div>
                              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 9, color: product.textColor, opacity: 0.9, borderTop: `1px solid ${product.textColor}40`, paddingTop: 6 }}>
                                60 Capsules
                              </div>
                            </div>
                          </div>
                          <div style={{ height: 20 }} />
                        </div>
                      </div>
                    </div>

                    {/* Product Info */}
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                      <h3 style={{ fontFamily: "'Inter', sans-serif", fontSize: 18, fontWeight: 600, color: "#1C1917" }}>{product.name}</h3>
                      <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, color: "#78716C" }}>{product.price}</span>
                    </div>
                    <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: "#78716C", lineHeight: 1.5 }}>{product.desc}</p>
                  </motion.div>
                </Link>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Section 3: The Science */}
        <motion.section ref={scienceRef} variants={revealVariants} initial="hidden" animate={scienceAnim} style={{ padding: "120px 32px", maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
          <div style={{ position: "relative", height: "700px", borderRadius: 24, overflow: "hidden" }}>
            <img 
              src="/images/wv-ingredients.jpg" 
              alt="Raw Ingredients" 
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
          <div>
            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 600, letterSpacing: "2px", color: "#8BAF7C", textTransform: "uppercase", marginBottom: 24 }}>
              The Science
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 48, color: "#1A3D2B", marginBottom: 32, lineHeight: 1.1 }}>
              Clinically proven.<br />Radically transparent.
            </h2>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 18, color: "#78716C", lineHeight: 1.6, marginBottom: 48 }}>
              We source only the highest quality raw ingredients, testing each batch for purity and potency. What's on the label is exactly what's in the bottle—nothing more, nothing less.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
              <div>
                <h4 style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, fontWeight: 600, color: "#1C1917", marginBottom: 8 }}>Bioavailable Forms</h4>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, color: "#78716C", lineHeight: 1.5 }}>
                  We utilize forms of vitamins and minerals that your body actually recognizes and absorbs, minimizing waste.
                </p>
              </div>
              <div style={{ height: 1, background: "#E8E3D9" }} />
              <div>
                <h4 style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, fontWeight: 600, color: "#1C1917", marginBottom: 8 }}>Zero Synthetic Fillers</h4>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, color: "#78716C", lineHeight: 1.5 }}>
                  No artificial colors, titanium dioxide, or unnecessary binding agents. Pure active ingredients.
                </p>
              </div>
              <div style={{ height: 1, background: "#E8E3D9" }} />
              <div>
                <h4 style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, fontWeight: 600, color: "#1C1917", marginBottom: 8 }}>Third-Party Tested</h4>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, color: "#78716C", lineHeight: 1.5 }}>
                  Every single batch undergoes rigorous independent testing for heavy metals, microbes, and allergens.
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Section 4: Social Proof */}
        <motion.section ref={socialRef} variants={revealVariants} initial="hidden" animate={socialAnim} style={{ backgroundColor: "#EDF4EA", padding: "120px 32px" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 40, color: "#1A3D2B", textAlign: "center", marginBottom: 64 }}>
              Felt by thousands.
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32 }}>
              {reviews.map((review, i) => (
                <div key={i} style={{ backgroundColor: "#FFFDF9", padding: 40, borderRadius: 16, boxShadow: "0 4px 20px rgba(26, 61, 43, 0.03)" }}>
                  <div style={{ display: "flex", gap: 4, marginBottom: 24 }}>
                    {[1,2,3,4,5].map(star => (
                      <svg key={star} width="16" height="16" viewBox="0 0 24 24" fill="#8BAF7C">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                      </svg>
                    ))}
                  </div>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, color: "#1C1917", lineHeight: 1.6, marginBottom: 32 }}>
                    "{review.text}"
                  </p>
                  <div>
                    <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 600, color: "#1A3D2B" }}>{review.author}</div>
                    <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#78716C" }}>{review.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Section 5: Lifestyle / Ritual */}
        <motion.section ref={lifestyleRef} variants={revealVariants} initial="hidden" animate={lifestyleAnim} style={{ padding: "120px 32px", backgroundColor: "#FFFDF9" }}>
          <div style={{ maxWidth: 1000, margin: "0 auto", textAlign: "center" }}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 48, color: "#1A3D2B", marginBottom: 24, lineHeight: 1.1 }}>
              Not just a supplement.<br />A cornerstone of your routine.
            </h2>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 18, color: "#78716C", maxWidth: 600, margin: "0 auto 64px" }}>
              We've elevated the experience of daily wellness. Beautifully designed bottles that belong on your counter, holding formulas that profoundly impact your health.
            </p>
            <div style={{ borderRadius: 24, overflow: "hidden", height: "600px" }}>
              <img 
                src="/images/wv-lifestyle1.jpg" 
                alt="Wellness Ritual" 
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
          </div>
        </motion.section>

        {/* Section 6: WhatsApp CTA */}
        <motion.section ref={whatsappRef} variants={revealVariants} initial="hidden" animate={whatsappAnim} style={{ padding: "0 32px 120px", backgroundColor: "#FFFDF9" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", backgroundColor: "#1A3D2B", borderRadius: 24, padding: "80px 64px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 48 }}>
            <div style={{ maxWidth: 500 }}>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 40, color: "#FFFDF9", marginBottom: 16 }}>
                Expert guidance, directly to your phone.
              </h2>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, color: "#C8DCC0", lineHeight: 1.6 }}>
                Not sure which formulation is right for you? Our clinical nutritionists are available on WhatsApp to build your personalized regimen.
              </p>
            </div>
            <div>
              <motion.a whileTap={buttonTap} whileHover={buttonHover} href="https://wa.me/YOUR_NUMBER?text=Hi!%20I'm%20interested%20in%20WealthyVibes%20supplements" target="_blank" rel="noopener noreferrer" style={{ backgroundColor: "#25D366", color: "#FFFFFF", padding: "18px 36px", borderRadius: 12, fontFamily: "'Inter', sans-serif", fontSize: 16, fontWeight: 700, display: "flex", alignItems: "center", gap: 12, border: "none", cursor: "pointer", transition: "transform 0.2s", textDecoration: "none" }} onMouseOver={e => e.currentTarget.style.transform = "scale(1.02)"} onMouseOut={e => e.currentTarget.style.transform = "scale(1)"} data-testid="button-whatsapp-banner">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#fff">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.556 4.118 1.528 5.845L0 24l6.335-1.652A11.954 11.954 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 0 1-5.006-1.369l-.36-.213-3.714.968.991-3.602-.234-.371A9.818 9.818 0 1 1 12 21.818z" />
                </svg>
                Chat on WhatsApp
              </motion.a>
            </div>
          </div>
        </motion.section>

        {/* Section 7: Newsletter */}
        <motion.section ref={newsletterRef} variants={revealVariants} initial="hidden" animate={newsletterAnim} style={{ backgroundColor: "#FAF8F3", padding: "120px 32px", borderTop: "1px solid #E8E3D9" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
            <div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 40, color: "#1A3D2B", marginBottom: 16 }}>
                Join the inner circle.
              </h2>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, color: "#78716C", marginBottom: 32, maxWidth: 400 }}>
                Receive early access to new formulations, clinical insights, and exclusive holistic health content.
              </p>
              <form style={{ display: "flex", gap: 12 }} onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="Your email address" 
                  data-testid="input-newsletter-email"
                  style={{ flex: 1, padding: "16px 20px", borderRadius: 8, border: "1px solid #E8E3D9", backgroundColor: "#FFFDF9", fontFamily: "'Inter', sans-serif", fontSize: 16, outline: "none", color: "#1C1917" }}
                />
                <motion.button whileTap={buttonTap} whileHover={buttonHover} type="submit" data-testid="button-newsletter-submit" style={{ backgroundColor: "#1A3D2B", color: "#FFFDF9", padding: "0 32px", borderRadius: 8, fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 600, border: "none", cursor: "pointer" }}>
                  Subscribe
                </motion.button>
              </form>
            </div>
            <div style={{ height: "400px", borderRadius: 24, overflow: "hidden" }}>
              <img 
                src="/images/wv-packaging.jpg" 
                alt="Minimalist luxury packaging" 
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
          </div>
        </motion.section>

      </main>

      <Footer />
    </motion.div>
  );
}
