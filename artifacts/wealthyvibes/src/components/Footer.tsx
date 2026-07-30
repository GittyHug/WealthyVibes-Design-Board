import { Link } from "wouter";

export function Footer() {
  return (
    <footer style={{ background: "#1A3D2B", color: "#FFFDF9", paddingTop: 64, paddingBottom: 40 }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48, marginBottom: 56 }}>
          {/* Brand */}
          <div>
            <Link href="/">
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16, cursor: "pointer" }}>
                <div style={{ width: 26, height: 26, borderRadius: "50%", background: "linear-gradient(135deg, #8BAF7C, #C8DCC0)" }} />
                <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, fontWeight: 600, color: "#FFFDF9" }}>
                  WealthyVibes
                </span>
              </div>
            </Link>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: "#C8DCC0", lineHeight: 1.7, maxWidth: 280, margin: "0 0 24px" }}>
              Premium supplements formulated by world-class nutritionists. Clinically tested, transparently sourced, delivered to your door.
            </p>
            {/* WhatsApp CTA */}
            <a href="https://wa.me/YOUR_NUMBER?text=Hi!%20I'm%20interested%20in%20WealthyVibes%20supplements" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none" }} data-testid="button-whatsapp-footer">
              <div style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                background: "#25D366", borderRadius: 8, padding: "10px 18px", cursor: "pointer"
              }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#fff">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.556 4.118 1.528 5.845L0 24l6.335-1.652A11.954 11.954 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 0 1-5.006-1.369l-.36-.213-3.714.968.991-3.602-.234-.371A9.818 9.818 0 1 1 12 21.818z" />
                </svg>
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 700, color: "#fff" }}>
                  Order on WhatsApp
                </span>
              </div>
            </a>
          </div>

          {/* Products */}
          <div>
            <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 600, color: "#FFFDF9", marginBottom: 20 }}>Products</h4>
            {["Omega-3 Pro", "Magnesium Elite", "Collagen+", "Vitamin D3", "Immune Shield", "Gut Balance"].map(item => (
              <Link href="/products" key={item} data-testid={`link-footer-product-${item.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#C8DCC0", marginBottom: 12, cursor: "pointer" }}>{item}</div>
              </Link>
            ))}
          </div>

          {/* Company */}
          <div>
            <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 600, color: "#FFFDF9", marginBottom: 20 }}>Company</h4>
            <Link href="/about" data-testid="link-footer-about"><div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#C8DCC0", marginBottom: 12, cursor: "pointer" }}>About Us</div></Link>
            <Link href="/blog" data-testid="link-footer-blog"><div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#C8DCC0", marginBottom: 12, cursor: "pointer" }}>Wellness Blog</div></Link>
            {["Our Science", "Sustainability", "Press", "Careers"].map(item => (
              <div key={item} style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#C8DCC0", marginBottom: 12, cursor: "pointer" }}>{item}</div>
            ))}
          </div>

          {/* Support */}
          <div>
            <h4 style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 600, color: "#FFFDF9", marginBottom: 20 }}>Support</h4>
            {["FAQ", "Shipping & Returns", "Track Order", "Contact Us", "Privacy Policy", "Terms of Service"].map(item => (
              <div key={item} style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#C8DCC0", marginBottom: 12, cursor: "pointer" }}>{item}</div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: "1px solid rgba(139,175,124,0.25)", paddingTop: 28, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: "#8BAF7C" }}>
            © 2025 WealthyVibes. All rights reserved.
          </span>
          <div style={{ display: "flex", gap: 20 }}>
            {["Instagram", "TikTok", "YouTube", "Pinterest"].map(s => (
              <span key={s} style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: "#8BAF7C", cursor: "pointer" }}>{s}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
