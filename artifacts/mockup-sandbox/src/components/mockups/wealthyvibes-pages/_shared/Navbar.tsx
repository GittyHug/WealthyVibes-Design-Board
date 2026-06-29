import "./../_group.css";

export function Navbar({ activePage = "home" }: { activePage?: string }) {
  const links = [
    { id: "home", label: "Home" },
    { id: "products", label: "Products" },
    { id: "about", label: "About" },
    { id: "blog", label: "Wellness Blog" },
  ];

  return (
    <nav
      style={{
        background: "#FFFDF9",
        borderBottom: "1px solid #E8E3D9",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 32px",
          height: 68,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #8BAF7C, #1A3D2B)",
            }}
          />
          <span
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 20,
              fontWeight: 600,
              color: "#1A3D2B",
              letterSpacing: "-0.3px",
            }}
          >
            WealthyVibes
          </span>
        </div>

        {/* Nav links */}
        <div style={{ display: "flex", alignItems: "center", gap: 36 }}>
          {links.map((link) => (
            <span
              key={link.id}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 14,
                fontWeight: activePage === link.id ? 600 : 400,
                color: activePage === link.id ? "#1A3D2B" : "#78716C",
                cursor: "pointer",
                borderBottom:
                  activePage === link.id ? "2px solid #8BAF7C" : "2px solid transparent",
                paddingBottom: 2,
                transition: "all 0.2s",
              }}
            >
              {link.label}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: "#78716C", cursor: "pointer" }}>
            Sign In
          </span>
          <a
            href="https://wa.me/YOUR_NUMBER?text=Hi!%20I'm%20interested%20in%20WealthyVibes%20supplements"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: "#1A3D2B",
              color: "#FFFDF9",
              padding: "9px 20px",
              borderRadius: 6,
              fontFamily: "'Inter', sans-serif",
              fontSize: 13,
              fontWeight: 600,
              cursor: "pointer",
              letterSpacing: "0.3px",
              textDecoration: "none",
              display: "inline-block",
            }}
          >
            Order via WhatsApp
          </a>
          {/* Cart */}
          <div style={{ position: "relative", cursor: "pointer" }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1C1917" strokeWidth="1.8">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <div
              style={{
                position: "absolute",
                top: -6,
                right: -6,
                width: 16,
                height: 16,
                borderRadius: "50%",
                background: "#8BAF7C",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 9,
                fontFamily: "'Inter', sans-serif",
                fontWeight: 700,
                color: "#fff",
              }}
            >
              2
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
