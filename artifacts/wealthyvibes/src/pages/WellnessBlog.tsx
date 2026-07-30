import { motion, AnimatePresence } from "framer-motion";
import { pageVariants, revealVariants, staggerContainer, staggerChild, cardHover, useScrollReveal } from "../lib/animations";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";

export default function WellnessBlog() {
  const featuredReveal = useScrollReveal();

  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit" style={{ backgroundColor: "#FAF8F3", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar activePage="blog" />
      
      <main style={{ flex: 1, paddingBottom: 100 }}>
        {/* Header */}
        <section style={{ textAlign: "center", padding: "80px 20px 60px" }}>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ duration: 0.7, ease: [0.22,1,0.36,1] }}
            style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", fontSize: "4.5rem", color: "#1A3D2B", margin: 0, fontWeight: 500, letterSpacing: "-1px" }}
          >
            The Vibe Journal
          </motion.h1>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.125rem", color: "#78716C", marginTop: "1.25rem", fontWeight: 300 }}>
            Evidence-based wellness, clinical nutrition, and lifestyle medicine.
          </p>
        </section>

        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>
          {/* Featured Article */}
          <motion.section 
            ref={featuredReveal.ref}
            initial="hidden"
            animate={featuredReveal.animate}
            variants={revealVariants}
            style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 48, marginBottom: 80, alignItems: "center" }}
          >
            <div style={{ borderRadius: 16, overflow: "hidden", aspectRatio: "4/3", backgroundColor: "#E8E3D9", position: "relative" }}>
              <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.4 }} style={{ width: "100%", height: "100%" }}>
                <img src="/images/wv-blog-hero.jpg" alt="Featured Article" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </motion.div>
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.1), transparent)", pointerEvents: "none" }}></div>
            </div>
            <div style={{ paddingRight: 24 }}>
              <div style={{ display: "inline-block", backgroundColor: "#EDF4EA", color: "#1A3D2B", padding: "6px 14px", borderRadius: 20, fontSize: 12, fontWeight: 600, fontFamily: "'Inter', sans-serif", marginBottom: 24, letterSpacing: "0.5px", textTransform: "uppercase" }}>
                Nutrition Science
              </div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "3.25rem", color: "#1C1917", lineHeight: 1.1, margin: "0 0 24px 0", letterSpacing: "-0.5px" }}>
                The Truth About Omega-3 Bioavailability
              </h2>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.125rem", color: "#78716C", lineHeight: 1.6, margin: "0 0 32px 0", fontWeight: 300 }}>
                Not all fish oil is created equal. Understanding the difference between ethyl esters, triglycerides, and phospholipids could fundamentally change how you absorb essential fatty acids and support your brain health.
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: 16, fontFamily: "'Inter', sans-serif", fontSize: 14, color: "#A8A29E" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 32, height: 32, borderRadius: "50%", backgroundColor: "#1A3D2B", color: "#FAF8F3", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 600 }}>
                    ER
                  </div>
                  <span style={{ fontWeight: 500, color: "#1C1917" }}>Dr. Elena Rostova</span>
                </div>
                <span>•</span>
                <span>Oct 12, 2023</span>
                <span>•</span>
                <span>7 min read</span>
              </div>
            </div>
          </motion.section>

          {/* Category Pills */}
          <section style={{ display: "flex", gap: 12, marginBottom: 80, flexWrap: "wrap", justifyContent: "center" }}>
            {["All", "Nutrition Science", "Sleep & Recovery", "Gut Health", "Mindfulness", "Supplements 101"].map((cat, i) => (
              <button key={cat} data-testid={`filter-blog-${cat.toLowerCase().replace(/[^a-z0-9]/g, '-')}`} style={{
                padding: "10px 24px",
                borderRadius: 30,
                border: i === 0 ? "none" : "1px solid #E8E3D9",
                backgroundColor: i === 0 ? "#1A3D2B" : "transparent",
                color: i === 0 ? "#FFFDF9" : "#78716C",
                fontFamily: "'Inter', sans-serif",
                fontSize: 14,
                fontWeight: 500,
                cursor: "pointer",
                transition: "all 0.2s ease"
              }}>
                {cat}
              </button>
            ))}
          </section>

          {/* Grid and Sidebar layout */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: 80 }}>
            {/* Main Content Grid (Masonry/Mixed) */}
            <motion.div 
              variants={staggerContainer} 
              initial="hidden" 
              animate="visible" 
              style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px 40px", alignContent: "start" }}
            >
              
              {/* Card 1 */}
              <motion.div variants={staggerChild}>
                <motion.article initial="rest" whileHover="hover" variants={cardHover} style={{ display: "flex", flexDirection: "column", gap: 20, height: "100%", cursor: "pointer" }}>
                  <div style={{ aspectRatio: "3/4", borderRadius: 12, overflow: "hidden", backgroundColor: "#E8E3D9" }}>
                     <img src="/images/wv-blog-1.jpg" alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                  <div>
                    <span style={{ color: "#8BAF7C", fontSize: 11, fontWeight: 700, fontFamily: "'Inter', sans-serif", textTransform: "uppercase", letterSpacing: "0.5px" }}>Sleep & Recovery</span>
                    <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.75rem", color: "#1C1917", margin: "12px 0", lineHeight: 1.25, letterSpacing: "-0.5px" }}>
                      Why Magnesium Deficiency Feels Like Anxiety
                    </h3>
                    <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, color: "#78716C", lineHeight: 1.6, margin: "0 0 16px 0", fontWeight: 300 }}>
                      Exploring the neurological pathways that connect our cellular magnesium levels directly to our central nervous system's stress response.
                    </p>
                    <div style={{ fontSize: 13, color: "#A8A29E", fontFamily: "'Inter', sans-serif" }}>Oct 8 • 5 min read</div>
                  </div>
                </motion.article>
              </motion.div>

              {/* Card 2 */}
              <motion.div variants={staggerChild}>
                <motion.article initial="rest" whileHover="hover" variants={cardHover} style={{ display: "flex", flexDirection: "column", gap: 20, height: "100%", cursor: "pointer" }}>
                  <div style={{ aspectRatio: "4/3", borderRadius: 12, overflow: "hidden", backgroundColor: "#E8E3D9" }}>
                     <img src="/images/wv-blog-2.jpg" alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                  <div>
                    <span style={{ color: "#8BAF7C", fontSize: 11, fontWeight: 700, fontFamily: "'Inter', sans-serif", textTransform: "uppercase", letterSpacing: "0.5px" }}>Supplements 101</span>
                    <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.75rem", color: "#1C1917", margin: "12px 0", lineHeight: 1.25, letterSpacing: "-0.5px" }}>
                      Collagen: What the Science Actually Says
                    </h3>
                    <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, color: "#78716C", lineHeight: 1.6, margin: "0 0 16px 0", fontWeight: 300 }}>
                      Separating marketing hype from clinical trials in the world of structural proteins, skin elasticity, and joint health.
                    </p>
                    <div style={{ fontSize: 13, color: "#A8A29E", fontFamily: "'Inter', sans-serif" }}>Oct 5 • 6 min read</div>
                  </div>
                </motion.article>
              </motion.div>

              {/* Card 3 (Full Width) */}
              <motion.div variants={staggerChild} style={{ gridColumn: "1 / -1" }}>
                <motion.article initial="rest" whileHover="hover" variants={cardHover} style={{ display: "flex", flexDirection: "column", gap: 24, height: "100%", cursor: "pointer" }}>
                  <div style={{ aspectRatio: "21/9", borderRadius: 12, overflow: "hidden", backgroundColor: "#E8E3D9" }}>
                     <img src="/images/wv-blog-3.jpg" alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                  <div style={{ maxWidth: "85%" }}>
                    <span style={{ color: "#8BAF7C", fontSize: 11, fontWeight: 700, fontFamily: "'Inter', sans-serif", textTransform: "uppercase", letterSpacing: "0.5px" }}>Nutrition Science</span>
                    <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.25rem", color: "#1C1917", margin: "12px 0 16px", lineHeight: 1.15, letterSpacing: "-0.5px" }}>
                      Circadian Fasting: Aligning Meals with Your Biological Clock
                    </h3>
                    <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 16, color: "#78716C", lineHeight: 1.6, margin: "0 0 20px 0", fontWeight: 300 }}>
                      How timing your nutrient intake to match your body's natural circadian rhythms can optimize metabolic health, improve insulin sensitivity, and enhance daytime cognitive function.
                    </p>
                    <div style={{ fontSize: 13, color: "#A8A29E", fontFamily: "'Inter', sans-serif" }}>Oct 1 • 8 min read</div>
                  </div>
                </motion.article>
              </motion.div>

              {/* Card 4 */}
              <motion.div variants={staggerChild}>
                <motion.article initial="rest" whileHover="hover" variants={cardHover} style={{ display: "flex", flexDirection: "column", gap: 20, height: "100%", cursor: "pointer" }}>
                  <div style={{ aspectRatio: "1/1", borderRadius: 12, overflow: "hidden", backgroundColor: "#E8E3D9" }}>
                     <img src="/images/wv-blog-4.jpg" alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                  <div>
                    <span style={{ color: "#8BAF7C", fontSize: 11, fontWeight: 700, fontFamily: "'Inter', sans-serif", textTransform: "uppercase", letterSpacing: "0.5px" }}>Gut Health</span>
                    <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", color: "#1C1917", margin: "12px 0 8px", lineHeight: 1.25, letterSpacing: "-0.5px" }}>
                      The Microbiome-Brain Connection
                    </h3>
                    <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, color: "#78716C", lineHeight: 1.5, margin: "0 0 12px 0", fontWeight: 300 }}>
                      Understanding how gut bacteria communicate directly with the brain via the vagus nerve.
                    </p>
                    <div style={{ fontSize: 13, color: "#A8A29E", fontFamily: "'Inter', sans-serif" }}>Sep 28 • 4 min read</div>
                  </div>
                </motion.article>
              </motion.div>

              {/* Card 5 */}
              <motion.div variants={staggerChild}>
                <motion.article initial="rest" whileHover="hover" variants={cardHover} style={{ display: "flex", flexDirection: "column", gap: 20, height: "100%", cursor: "pointer" }}>
                  <div style={{ aspectRatio: "4/5", borderRadius: 12, overflow: "hidden", backgroundColor: "#E8E3D9" }}>
                     <img src="/images/wv-blog-5.jpg" alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                  <div>
                    <span style={{ color: "#8BAF7C", fontSize: 11, fontWeight: 700, fontFamily: "'Inter', sans-serif", textTransform: "uppercase", letterSpacing: "0.5px" }}>Supplements 101</span>
                    <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", color: "#1C1917", margin: "12px 0 8px", lineHeight: 1.25, letterSpacing: "-0.5px" }}>
                      Ashwagandha vs. Rhodiola: Choosing Your Adaptogen
                    </h3>
                    <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, color: "#78716C", lineHeight: 1.5, margin: "0 0 12px 0", fontWeight: 300 }}>
                      A clinical breakdown of when to use which root for cortisol management and energy.
                    </p>
                    <div style={{ fontSize: 13, color: "#A8A29E", fontFamily: "'Inter', sans-serif" }}>Sep 25 • 6 min read</div>
                  </div>
                </motion.article>
              </motion.div>

            </motion.div>

            {/* Sidebar */}
            <aside>
              <div style={{ position: "sticky", top: 120 }}>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", color: "#1A3D2B", margin: "0 0 32px 0", borderBottom: "1px solid #E8E3D9", paddingBottom: 16 }}>
                  Trending This Week
                </h3>
                
                <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
                  {[
                    { id: 1, title: "Deep Sleep Protocols for High Performers", cat: "Sleep & Recovery" },
                    { id: 2, title: "Are You Taking Vitamin D the Wrong Way?", cat: "Nutrition Science" },
                    { id: 3, title: "The 5 Pillars of Sustainable Gut Healing", cat: "Gut Health" }
                  ].map((item, idx) => (
                    <div key={item.id} style={{ display: "flex", gap: 20, cursor: "pointer" }} className="group">
                      <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.5rem", color: "#EDF4EA", fontWeight: 700, lineHeight: 0.9 }}>
                        0{idx + 1}
                      </div>
                      <div>
                        <span style={{ color: "#8BAF7C", fontSize: 10, fontWeight: 700, fontFamily: "'Inter', sans-serif", textTransform: "uppercase", letterSpacing: "0.5px" }}>{item.cat}</span>
                        <h4 style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, fontWeight: 600, color: "#1C1917", margin: "6px 0 0 0", lineHeight: 1.4 }}>
                          {item.title}
                        </h4>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Newsletter */}
                <div style={{ marginTop: 80, backgroundColor: "#1A3D2B", borderRadius: 16, padding: 32, color: "#FFFDF9", textAlign: "center" }}>
                  <div style={{ width: 48, height: 48, backgroundColor: "rgba(255,253,249,0.1)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#C8DCC0" strokeWidth="1.5">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </div>
                  <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.75rem", margin: "0 0 12px 0" }}>
                    The Weekly Vibe
                  </h4>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: "#C8DCC0", margin: "0 0 24px 0", lineHeight: 1.6, fontWeight: 300 }}>
                    Get evidence-based insights on nutrition, recovery, and longevity delivered to your inbox.
                  </p>
                  <form onSubmit={(e) => e.preventDefault()}>
                    <input 
                      type="email" 
                      placeholder="Your email address" 
                      data-testid="input-sidebar-newsletter"
                      style={{ 
                        width: "100%", 
                        padding: "14px 16px", 
                        borderRadius: 8, 
                        border: "1px solid rgba(255,255,255,0.1)", 
                        backgroundColor: "rgba(255,255,255,0.05)",
                        color: "#FFFDF9",
                        fontFamily: "'Inter', sans-serif", 
                        fontSize: 14, 
                        marginBottom: 12,
                        outline: "none"
                      }} 
                    />
                    <button data-testid="button-sidebar-subscribe" style={{
                      width: "100%",
                      padding: "14px",
                      backgroundColor: "#8BAF7C",
                      color: "#122B1E",
                      border: "none",
                      borderRadius: 8,
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 14,
                      fontWeight: 600,
                      cursor: "pointer",
                      transition: "background-color 0.2s"
                    }}>
                      Subscribe
                    </button>
                  </form>
                  <div style={{ fontSize: 11, color: "rgba(200,220,192,0.6)", marginTop: 16, fontFamily: "'Inter', sans-serif" }}>
                    No spam. Unsubscribe anytime.
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </motion.div>
  );
}
