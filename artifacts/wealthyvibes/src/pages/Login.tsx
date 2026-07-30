import { useState } from "react";
import { Eye, EyeOff, Lock, ShieldCheck, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { pageVariants, buttonTap } from "../lib/animations";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      style={{
        display: "flex",
        minHeight: "100vh",
        fontFamily: "'Inter', sans-serif",
        backgroundColor: "#FAF8F3",
      }}
    >
      {/* ── LEFT PANEL ── */}
      <div
        style={{
          width: "46%",
          position: "relative",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "44px 48px",
          backgroundColor: "#1A3D2B",
          flexShrink: 0,
        }}
        className="hidden lg:flex"
      >
        {/* Background photo */}
        <img
          src="/images/wv-login-panel.jpg"
          alt=""
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.22,
            mixBlendMode: "luminosity",
          }}
        />

        {/* Gradient overlay — darkens bottom for text legibility */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(160deg, rgba(26,61,43,0.55) 0%, rgba(18,43,30,0.88) 100%)",
          }}
        />

        {/* Top: Logo */}
        <motion.div 
          initial={{ opacity:0, x:-16 }} 
          animate={{ opacity:1, x:0 }} 
          transition={{ delay:0.2, duration:0.5 }}
          style={{ position: "relative", zIndex: 2 }}
        >
          <Link href="/">
            <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
              <div
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: "50%",
                  background:
                    "linear-gradient(135deg, #8BAF7C 0%, #C8DCC0 100%)",
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: 18,
                  fontWeight: 600,
                  color: "#FFFDF9",
                  letterSpacing: "-0.2px",
                }}
              >
                WealthyVibes
              </span>
            </div>
          </Link>
        </motion.div>

        {/* Center: Editorial headline */}
        <motion.div 
          initial={{ opacity:0, x:-16 }} 
          animate={{ opacity:1, x:0 }} 
          transition={{ delay:0.35, duration:0.5 }}
          style={{ position: "relative", zIndex: 2 }}
        >
          {/* Sage accent rule */}
          <motion.div
            initial={{ scaleX:0 }} 
            animate={{ scaleX:1 }} 
            transition={{ delay:0.3, duration:0.5, ease:[0.22,1,0.36,1] }}
            style={{
              transformOrigin: "left",
              width: 36,
              height: 3,
              borderRadius: 2,
              backgroundColor: "#8BAF7C",
              marginBottom: 24,
            }}
          />
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 38,
              fontWeight: 500,
              lineHeight: 1.22,
              color: "#FFFDF9",
              margin: "0 0 20px",
              letterSpacing: "-0.5px",
            }}
          >
            Your wellness
            <br />
            <em style={{ fontStyle: "italic", color: "#C8DCC0" }}>
              ritual awaits.
            </em>
          </h2>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 14,
              lineHeight: 1.7,
              color: "rgba(200,220,192,0.8)",
              maxWidth: 280,
              margin: 0,
            }}
          >
            Premium supplements, clinically formulated and transparently
            sourced — delivered to your door.
          </p>
        </motion.div>

        {/* Bottom: Social proof */}
        <div style={{ position: "relative", zIndex: 2 }}>
          {/* Divider */}
          <motion.div
            initial={{ scaleX:0 }} 
            animate={{ scaleX:1 }} 
            transition={{ delay:0.3, duration:0.5, ease:[0.22,1,0.36,1] }}
            style={{
              transformOrigin: "left",
              height: 1,
              backgroundColor: "rgba(139,175,124,0.25)",
              marginBottom: 24,
            }}
          />

          {/* Member count pill */}
          <motion.div
            initial={{ opacity:0, y:10 }} 
            animate={{ opacity:1, y:0 }} 
            transition={{ delay:0.5, duration:0.5 }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(139,175,124,0.15)",
              border: "1px solid rgba(139,175,124,0.3)",
              borderRadius: 100,
              padding: "6px 14px",
              marginBottom: 20,
            }}
          >
            {/* Avatar stack */}
            {["#a7c4a0", "#8BAF7C", "#c8dcc0"].map((c, i) => (
              <div
                key={i}
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: "50%",
                  backgroundColor: c,
                  border: "2px solid #1A3D2B",
                  marginLeft: i === 0 ? 0 : -8,
                }}
              />
            ))}
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 12,
                fontWeight: 500,
                color: "#C8DCC0",
                marginLeft: 4,
              }}
            >
              14,000+ members
            </span>
          </motion.div>

          {/* Quote */}
          <motion.blockquote 
            initial={{ opacity:0, y:10 }} 
            animate={{ opacity:1, y:0 }} 
            transition={{ delay:0.6, duration:0.5 }}
            style={{ margin: 0 }}
          >
            {/* Stars */}
            <div style={{ display: "flex", gap: 2, marginBottom: 10 }}>
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="#8BAF7C"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              ))}
            </div>
            <p
              style={{
                fontFamily: "'Playfair Display', serif",
                fontStyle: "italic",
                fontSize: 14,
                lineHeight: 1.65,
                color: "rgba(250,248,243,0.75)",
                margin: "0 0 10px",
              }}
            >
              "WealthyVibes completely changed my morning routine. The quality
              is unlike anything else I've tried."
            </p>
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 12,
                fontWeight: 500,
                color: "#8BAF7C",
              }}
            >
              — Amara J., member since 2023
            </span>
          </motion.blockquote>
        </div>
      </div>

      {/* ── RIGHT PANEL ── */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          padding: "60px 56px",
          backgroundColor: "#FAF8F3",
          position: "relative",
          overflowY: "auto",
        }}
      >
        {/* Top-right corner: back link */}
        <div
          style={{
            position: "absolute",
            top: 32,
            right: 40,
            fontFamily: "'Inter', sans-serif",
            fontSize: 13,
            color: "#78716C",
            display: "flex",
            alignItems: "center",
            gap: 4,
          }}
        >
          Don't have an account?{" "}
          <Link href="/signup" data-testid="link-signup">
            <span style={{ color: "#1A3D2B", fontWeight: 600, cursor: "pointer" }}>Sign up</span>
          </Link>
        </div>

        {/* Mobile Logo */}
        <div className="lg:hidden mb-10 w-full max-w-400 text-center">
          <Link href="/">
            <h1 style={{ fontFamily: "'Playfair Display', serif", color: '#1A3D2B' }} className="text-3xl font-bold tracking-tight cursor-pointer">
            WealthyVibes
            </h1>
          </Link>
        </div>

        {/* Form container */}
        <div style={{ width: "100%", maxWidth: 400 }}>
          {/* Heading */}
          <div style={{ marginBottom: 36 }}>
            <motion.p
              initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.1, duration:0.5 }}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: "1.5px",
                color: "#8BAF7C",
                textTransform: "uppercase",
                margin: "0 0 12px",
              }}
            >
              Welcome back
            </motion.p>
            <motion.h1
              initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.2, duration:0.5 }}
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 36,
                fontWeight: 500,
                lineHeight: 1.15,
                color: "#1C1917",
                margin: "0 0 10px",
                letterSpacing: "-0.5px",
              }}
            >
              Sign in to your
              <br />
              account
            </motion.h1>
            <motion.p
              initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.25, duration:0.5 }}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 14,
                color: "#78716C",
                margin: 0,
                lineHeight: 1.6,
              }}
            >
              Continue your daily wellness ritual.
            </motion.p>
          </div>

          {/* Google button */}
          <motion.button
            initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.3, duration:0.5 }}
            whileTap={buttonTap}
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              padding: "12px 20px",
              borderRadius: 10,
              border: "1.5px solid #E8E3D9",
              backgroundColor: "#FFFDF9",
              cursor: "pointer",
              fontFamily: "'Inter', sans-serif",
              fontSize: 14,
              fontWeight: 500,
              color: "#1C1917",
              marginBottom: 24,
              transition: "border-color 0.2s",
            }}
          >
            <svg viewBox="0 0 24 24" width="18" height="18">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </motion.button>

          {/* Divider */}
          <motion.div
            initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.35, duration:0.5 }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              marginBottom: 24,
            }}
          >
            <div style={{ flex: 1, height: 1, backgroundColor: "#E8E3D9" }} />
            <span
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 12,
                color: "#A8A29E",
              }}
            >
              or sign in with email
            </span>
            <div style={{ flex: 1, height: 1, backgroundColor: "#E8E3D9" }} />
          </motion.div>

          {/* Form */}
          <form onSubmit={(e) => e.preventDefault()} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {/* Email */}
            <motion.div initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.4, duration:0.5 }}>
              <label
                style={{
                  display: "block",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 13,
                  fontWeight: 500,
                  color: "#1C1917",
                  marginBottom: 7,
                }}
              >
                Email address
              </label>
              <input
                type="email"
                value={email}
                data-testid="input-login-email"
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                style={{
                  width: "100%",
                  padding: "12px 14px",
                  borderRadius: 10,
                  border: "1.5px solid #E8E3D9",
                  backgroundColor: "#FFFDF9",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 14,
                  color: "#1C1917",
                  outline: "none",
                  boxSizing: "border-box",
                  transition: "border-color 0.2s ease, box-shadow 0.2s ease",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = "#8BAF7C";
                  e.target.style.boxShadow = "0 0 0 3px rgba(139,175,124,0.15)";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "#E8E3D9";
                  e.target.style.boxShadow = "none";
                }}
              />
            </motion.div>

            {/* Password */}
            <motion.div initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.45, duration:0.5 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 7,
                }}
              >
                <label
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 13,
                    fontWeight: 500,
                    color: "#1C1917",
                  }}
                >
                  Password
                </label>
                <a
                  href="#"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 12,
                    color: "#8BAF7C",
                    textDecoration: "none",
                    fontWeight: 500,
                  }}
                >
                  Forgot password?
                </a>
              </div>
              <div style={{ position: "relative" }}>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  data-testid="input-login-password"
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  style={{
                    width: "100%",
                    padding: "12px 44px 12px 14px",
                    borderRadius: 10,
                    border: "1.5px solid #E8E3D9",
                    backgroundColor: "#FFFDF9",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 14,
                    color: "#1C1917",
                    outline: "none",
                    boxSizing: "border-box",
                    transition: "border-color 0.2s ease, box-shadow 0.2s ease",
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "#8BAF7C";
                    e.target.style.boxShadow = "0 0 0 3px rgba(139,175,124,0.15)";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "#E8E3D9";
                    e.target.style.boxShadow = "none";
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: "absolute",
                    right: 12,
                    top: "50%",
                    transform: "translateY(-50%)",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    padding: 4,
                    color: "#A8A29E",
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  {showPassword ? (
                    <EyeOff size={16} />
                  ) : (
                    <Eye size={16} />
                  )}
                </button>
              </div>
            </motion.div>

            {/* Sign In button */}
            <motion.button
              initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.5, duration:0.5 }}
              whileTap={buttonTap}
              whileHover={{ opacity:0.9 }}
              type="submit"
              data-testid="button-login-submit"
              style={{
                width: "100%",
                padding: "14px 20px",
                borderRadius: 10,
                border: "none",
                backgroundColor: "#1A3D2B",
                color: "#FFFDF9",
                fontFamily: "'Inter', sans-serif",
                fontSize: 15,
                fontWeight: 600,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                letterSpacing: "0.2px",
                boxShadow: "0 4px 20px rgba(26,61,43,0.22)",
                transition: "background-color 0.2s, box-shadow 0.2s",
                marginTop: 4,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#122B1E";
                e.currentTarget.style.boxShadow = "0 6px 24px rgba(26,61,43,0.32)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#1A3D2B";
                e.currentTarget.style.boxShadow = "0 4px 20px rgba(26,61,43,0.22)";
              }}
            >
              Sign In
              <ArrowRight size={16} strokeWidth={2.5} />
            </motion.button>
          </form>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity:0 }}
            animate={{ opacity:1 }}
            transition={{ delay:0.55, duration:0.5 }}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 22,
              marginTop: 32,
              paddingTop: 24,
              borderTop: "1px solid #E8E3D9",
            }}
          >
            {[
              { icon: <Lock size={13} />, label: "Secure Login" },
              { icon: <ShieldCheck size={13} />, label: "256-bit SSL" },
            ].map(({ icon, label }) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 12,
                  color: "#A8A29E",
                }}
              >
                <span style={{ color: "#8BAF7C" }}>{icon}</span>
                {label}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
