import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { ArrowRight, CheckCircle2, Shield, Leaf, Beaker } from "lucide-react";
import { motion } from "framer-motion";
import { pageVariants, revealVariants, cardHover, buttonTap, buttonHover, useScrollReveal } from "../lib/animations";

export default function AboutPage() {
  const { ref: heroRef, animate: heroAnim } = useScrollReveal();
  const { ref: storyRef, animate: storyAnim } = useScrollReveal();
  const { ref: scienceRef, animate: scienceAnim } = useScrollReveal();
  const { ref: philosophyRef, animate: philosophyAnim } = useScrollReveal();
  const { ref: teamRef, animate: teamAnim } = useScrollReveal();
  const { ref: ctaRef, animate: ctaAnim } = useScrollReveal();

  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit" style={{ backgroundColor: "#FAF8F3", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Navbar activePage="about" />

      <main style={{ flex: 1 }}>
        {/* Section 1: Hero Manifesto */}
        <motion.section ref={heroRef} variants={revealVariants} initial="hidden" animate={heroAnim} style={{ 
          padding: "80px 32px",
          display: "flex",
          justifyContent: "center",
          backgroundColor: "#FFFDF9"
        }}>
          <div style={{ 
            maxWidth: 1200, 
            width: "100%", 
            display: "grid", 
            gridTemplateColumns: "1fr 1fr", 
            gap: "64px",
            alignItems: "center"
          }}>
            <div>
              <h1 style={{ 
                fontFamily: "'Playfair Display', serif", 
                fontSize: "64px", 
                lineHeight: 1.1, 
                color: "#1A3D2B",
                marginBottom: "32px",
                letterSpacing: "-1px"
              }}>
                True vitality is a science, not a secret.
              </h1>
              <p style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "18px",
                color: "#78716C",
                lineHeight: 1.6,
                maxWidth: "480px"
              }}>
                We refuse to accept the standard of modern supplements. Our formulation process strips away the unnecessary, leaving only what is clinically proven to elevate your baseline.
              </p>
            </div>
            <div style={{ position: "relative" }}>
              <div style={{
                position: "absolute",
                top: "-20px",
                right: "-20px",
                width: "100%",
                height: "100%",
                backgroundColor: "#EDF4EA",
                borderRadius: "16px",
                zIndex: 0
              }}></div>
              <img 
                src="/images/wv-about-hero.jpg" 
                alt="WealthyVibes Premium Supplements" 
                style={{
                  width: "100%",
                  aspectRatio: "4/5",
                  objectFit: "cover",
                  borderRadius: "16px",
                  position: "relative",
                  zIndex: 1,
                  boxShadow: "0 24px 48px -12px rgba(26, 61, 43, 0.15)"
                }}
              />
            </div>
          </div>
        </motion.section>

        {/* Section 2: The Story */}
        <motion.section ref={storyRef} variants={revealVariants} initial="hidden" animate={storyAnim} style={{ 
          padding: "120px 32px",
          backgroundColor: "#FAF8F3",
          display: "flex",
          justifyContent: "center"
        }}>
          <div style={{ maxWidth: 800, width: "100%", textAlign: "center" }}>
            <h2 style={{ 
              fontFamily: "'Inter', sans-serif", 
              fontSize: "14px", 
              fontWeight: 600,
              color: "#8BAF7C",
              letterSpacing: "2px",
              textTransform: "uppercase",
              marginBottom: "24px"
            }}>
              Our Origin
            </h2>
            <h3 style={{ 
              fontFamily: "'Playfair Display', serif", 
              fontSize: "40px", 
              lineHeight: 1.2, 
              color: "#1C1917",
              marginBottom: "40px"
            }}>
              Born from a demand for radical transparency.
            </h3>
            <div style={{ 
              fontFamily: "'Inter', sans-serif", 
              fontSize: "18px", 
              color: "#78716C",
              lineHeight: 1.8,
              display: "flex",
              flexDirection: "column",
              gap: "24px",
              textAlign: "left"
            }}>
              <p>
                WealthyVibes began with a simple, frustrating realization: the supplement industry was built on proprietary blends, hidden fillers, and marketing disguised as science. We were searching for baseline nutritional support that we could trust with our own bodies, and we kept coming up empty.
              </p>
              <p>
                So we built the company we wanted to buy from. We partnered with leading clinical biochemists to design a tightly edited range of formulas. No fairy-dusting ingredients just to put them on the label. If a compound isn't included at its clinically studied dosage, it doesn't make the cut.
              </p>
              <p>
                Today, WealthyVibes stands as a testament to the power of pure, potent formulation. We source globally, test rigorously, and manufacture sustainably. Every capsule is a promise to your health, verified by third-party science.
              </p>
            </div>
          </div>
        </motion.section>

        {/* Section 3: Our Science */}
        <motion.section ref={scienceRef} variants={revealVariants} initial="hidden" animate={scienceAnim} style={{ 
          padding: "100px 32px",
          backgroundColor: "#FFFDF9",
          borderTop: "1px solid #E8E3D9",
          borderBottom: "1px solid #E8E3D9"
        }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "64px" }}>
              <h2 style={{ 
                fontFamily: "'Playfair Display', serif", 
                fontSize: "40px", 
                color: "#1A3D2B",
                marginBottom: "16px"
              }}>
                The WealthyVibes Standard
              </h2>
              <p style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "16px",
                color: "#78716C",
                maxWidth: "600px",
                margin: "0 auto"
              }}>
                We do not compromise on quality. Our four pillars of production ensure that what is on the label is exactly what enters your body.
              </p>
            </div>

            <div style={{ 
              display: "grid", 
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", 
              gap: "40px" 
            }}>
              {[
                {
                  title: "Clinical Dosing",
                  desc: "Every active ingredient is included at the precise dosage proven effective in peer-reviewed clinical trials.",
                  icon: <Beaker size={28} color="#8BAF7C" />
                },
                {
                  title: "Radical Transparency",
                  desc: "Zero proprietary blends. You have the right to know exactly what you are consuming, down to the milligram.",
                  icon: <CheckCircle2 size={28} color="#8BAF7C" />
                },
                {
                  title: "Third-Party Tested",
                  desc: "Every batch is independently verified for purity, heavy metals, and active compound concentration.",
                  icon: <Shield size={28} color="#8BAF7C" />
                },
                {
                  title: "Bioavailable Forms",
                  desc: "We utilize only the most absorbable forms of vitamins and minerals, maximizing cellular uptake.",
                  icon: <Leaf size={28} color="#8BAF7C" />
                }
              ].map((pillar, i) => (
                <motion.div key={i} initial="rest" whileHover="hover" variants={cardHover} transition={{ delay: 0.1 * i }} style={{ 
                  padding: "32px", 
                  backgroundColor: "#FAF8F3", 
                  borderRadius: "12px",
                  border: "1px solid #E8E3D9"
                }}>
                  <div style={{ marginBottom: "20px" }}>
                    {pillar.icon}
                  </div>
                  <h4 style={{ 
                    fontFamily: "'Inter', sans-serif", 
                    fontSize: "18px", 
                    fontWeight: 600, 
                    color: "#1C1917",
                    marginBottom: "12px"
                  }}>
                    {pillar.title}
                  </h4>
                  <p style={{ 
                    fontFamily: "'Inter', sans-serif", 
                    fontSize: "15px", 
                    color: "#78716C",
                    lineHeight: 1.6
                  }}>
                    {pillar.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Section 4: Philosophy */}
        <motion.section ref={philosophyRef} variants={revealVariants} initial="hidden" animate={philosophyAnim} style={{ 
          padding: "120px 32px",
          backgroundColor: "#1A3D2B",
          color: "#FFFDF9",
          textAlign: "center"
        }}>
          <div style={{ maxWidth: 800, margin: "0 auto" }}>
            <h2 style={{ 
              fontFamily: "'Playfair Display', serif", 
              fontSize: "48px", 
              lineHeight: 1.2,
              marginBottom: "32px"
            }}>
              Wellness is not a luxury. It is a baseline.
            </h2>
            <p style={{ 
              fontFamily: "'Inter', sans-serif", 
              fontSize: "20px", 
              color: "#C8DCC0",
              lineHeight: 1.6,
              fontWeight: 300
            }}>
              Our philosophy is rooted in the belief that feeling exceptionally well should be the norm, not the exception. We build tools that help you return to your highest state of being.
            </p>
          </div>
        </motion.section>

        {/* Section 5: The Team */}
        <motion.section ref={teamRef} variants={revealVariants} initial="hidden" animate={teamAnim} style={{ 
          padding: "100px 32px",
          backgroundColor: "#FAF8F3"
        }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "64px" }}>
              <h2 style={{ 
                fontFamily: "'Playfair Display', serif", 
                fontSize: "40px", 
                color: "#1A3D2B",
                marginBottom: "16px"
              }}>
                The Minds Behind the Formulations
              </h2>
            </div>

            <div style={{ 
              display: "grid", 
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", 
              gap: "48px" 
            }}>
              {[
                {
                  name: "Dr. Elena Rostova",
                  role: "Chief Formulator",
                  bio: "PhD in Nutritional Biochemistry. Elena oversees our rigorous ingredient selection process, ensuring clinical validity.",
                  color1: "#8BAF7C", color2: "#1A3D2B"
                },
                {
                  name: "Julian Hayes",
                  role: "Founder & CEO",
                  bio: "A lifelong advocate for transparent wellness, Julian built WealthyVibes to solve his own search for pure baseline nutrition.",
                  color1: "#C8DCC0", color2: "#8BAF7C"
                },
                {
                  name: "Dr. Marcus Vance",
                  role: "Head of Quality Assurance",
                  bio: "With 15 years in pharmaceutical testing, Marcus ensures every batch meets our impossible standards for purity.",
                  color1: "#EDF4EA", color2: "#1A3D2B"
                }
              ].map((member, i) => (
                <div key={i} style={{ textAlign: "center" }}>
                  <div style={{ 
                    width: "160px", 
                    height: "160px", 
                    borderRadius: "50%", 
                    margin: "0 auto 24px",
                    background: `linear-gradient(135deg, ${member.color1}, ${member.color2})`,
                    boxShadow: "0 12px 24px -8px rgba(0,0,0,0.1)"
                  }} />
                  <h4 style={{ 
                    fontFamily: "'Inter', sans-serif", 
                    fontSize: "20px", 
                    fontWeight: 600, 
                    color: "#1C1917",
                    marginBottom: "4px"
                  }}>
                    {member.name}
                  </h4>
                  <div style={{ 
                    fontFamily: "'Inter', sans-serif", 
                    fontSize: "14px", 
                    color: "#8BAF7C",
                    fontWeight: 500,
                    marginBottom: "16px",
                    textTransform: "uppercase",
                    letterSpacing: "1px"
                  }}>
                    {member.role}
                  </div>
                  <p style={{ 
                    fontFamily: "'Inter', sans-serif", 
                    fontSize: "15px", 
                    color: "#78716C",
                    lineHeight: 1.6
                  }}>
                    {member.bio}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Section 6: CTA */}
        <motion.section ref={ctaRef} variants={revealVariants} initial="hidden" animate={ctaAnim} style={{ 
          padding: "100px 32px",
          backgroundColor: "#FFFDF9",
          borderTop: "1px solid #E8E3D9"
        }}>
          <div style={{ 
            maxWidth: 1000, 
            margin: "0 auto", 
            backgroundColor: "#EDF4EA", 
            borderRadius: "24px", 
            padding: "64px",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center"
          }}>
            <h2 style={{ 
              fontFamily: "'Playfair Display', serif", 
              fontSize: "36px", 
              color: "#1A3D2B",
              marginBottom: "20px"
            }}>
              Ready to elevate your baseline?
            </h2>
            <p style={{ 
              fontFamily: "'Inter', sans-serif", 
              fontSize: "16px", 
              color: "#1C1917",
              marginBottom: "40px",
              maxWidth: "500px"
            }}>
              Speak directly with our formulation team or order instantly via WhatsApp. Experience the WealthyVibes standard.
            </p>
            <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", justifyContent: "center" }}>
              <motion.a whileTap={buttonTap} whileHover={buttonHover} href="https://wa.me/YOUR_NUMBER?text=Hi!%20I'm%20interested%20in%20WealthyVibes%20supplements" target="_blank" rel="noopener noreferrer" data-testid="button-about-whatsapp-chat" style={{
                backgroundColor: "#25D366",
                color: "#FFFDF9",
                border: "none",
                padding: "16px 32px",
                borderRadius: "8px",
                fontFamily: "'Inter', sans-serif",
                fontSize: "15px",
                fontWeight: 600,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "12px",
                transition: "transform 0.2s",
                textDecoration: "none"
              }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#fff">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.556 4.118 1.528 5.845L0 24l6.335-1.652A11.954 11.954 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 0 1-5.006-1.369l-.36-.213-3.714.968.991-3.602-.234-.371A9.818 9.818 0 1 1 12 21.818z" />
                </svg>
                Chat on WhatsApp
              </motion.a>
              <motion.a whileTap={buttonTap} whileHover={buttonHover} href="https://wa.me/YOUR_NUMBER?text=Hi!%20I'm%20interested%20in%20WealthyVibes%20supplements" target="_blank" rel="noopener noreferrer" data-testid="button-about-whatsapp-order" style={{
                backgroundColor: "#1A3D2B",
                color: "#FFFDF9",
                border: "none",
                padding: "16px 32px",
                borderRadius: "8px",
                fontFamily: "'Inter', sans-serif",
                fontSize: "15px",
                fontWeight: 600,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                textDecoration: "none"
              }}>
                Order via WhatsApp
                <ArrowRight size={18} />
              </motion.a>
            </div>
          </div>
        </motion.section>

      </main>

      <Footer />
    </motion.div>
  );
}
