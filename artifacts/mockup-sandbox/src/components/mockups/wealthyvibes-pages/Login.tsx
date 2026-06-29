import React, { useState } from "react";
import { Leaf, Lock, ShieldCheck, Eye, EyeOff } from "lucide-react";
import "./_group.css";

export function Login() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div 
      className="min-h-screen relative flex flex-col items-center justify-center p-4 overflow-hidden"
      style={{ backgroundColor: "var(--wv-cream)", fontFamily: "'Inter', sans-serif" }}
    >
      {/* Background decorative shape */}
      <div 
        className="absolute w-[600px] h-[600px] rounded-full blur-[120px] pointer-events-none opacity-40"
        style={{ 
          background: "radial-gradient(circle, var(--wv-sage-light) 0%, transparent 70%)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)"
        }}
      />

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-[440px] flex flex-col items-center">
        
        {/* Logo */}
        <div className="flex items-center gap-2 mb-8 select-none">
          <Leaf className="w-8 h-8" style={{ color: "var(--wv-forest)" }} />
          <span 
            className="text-2xl font-semibold tracking-tight"
            style={{ fontFamily: "'Playfair Display', serif", color: "var(--wv-forest)" }}
          >
            WealthyVibes
          </span>
        </div>

        {/* Card */}
        <div 
          className="w-full p-8 sm:p-10 rounded-2xl shadow-sm border"
          style={{ 
            backgroundColor: "var(--wv-offwhite)", 
            borderColor: "var(--wv-border)",
            boxShadow: "0 10px 40px -10px rgba(28, 25, 23, 0.05)"
          }}
        >
          <div className="text-center mb-8">
            <h1 
              className="text-3xl mb-2 font-medium"
              style={{ fontFamily: "'Playfair Display', serif", color: "var(--wv-forest)" }}
            >
              Welcome back
            </h1>
            <p style={{ color: "var(--wv-muted)", fontSize: "0.95rem" }}>
              Sign in to continue your wellness journey
            </p>
          </div>

          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-1.5">
              <label 
                className="text-sm font-medium block"
                style={{ color: "var(--wv-text)" }}
              >
                Email
              </label>
              <input 
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-3 rounded-lg border outline-none transition-all duration-200"
                style={{ 
                  backgroundColor: "var(--wv-offwhite)",
                  borderColor: "var(--wv-border)",
                  color: "var(--wv-text)"
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = "var(--wv-sage)";
                  e.target.style.boxShadow = "0 0 0 1px var(--wv-sage)";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "var(--wv-border)";
                  e.target.style.boxShadow = "none";
                }}
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label 
                  className="text-sm font-medium block"
                  style={{ color: "var(--wv-text)" }}
                >
                  Password
                </label>
                <a 
                  href="#" 
                  className="text-sm hover:underline transition-colors"
                  style={{ color: "var(--wv-sage)" }}
                  onMouseEnter={(e) => e.currentTarget.style.color = "var(--wv-forest)"}
                  onMouseLeave={(e) => e.currentTarget.style.color = "var(--wv-sage)"}
                >
                  Forgot password?
                </a>
              </div>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className="w-full pl-4 pr-11 py-3 rounded-lg border outline-none transition-all duration-200"
                  style={{ 
                    backgroundColor: "var(--wv-offwhite)",
                    borderColor: "var(--wv-border)",
                    color: "var(--wv-text)"
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = "var(--wv-sage)";
                    e.target.style.boxShadow = "0 0 0 1px var(--wv-sage)";
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = "var(--wv-border)";
                    e.target.style.boxShadow = "none";
                  }}
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md opacity-50 hover:opacity-100 transition-opacity"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{ color: "var(--wv-text)" }}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="pt-2">
              <button 
                type="submit"
                className="w-full py-3.5 rounded-lg text-white font-medium transition-transform active:scale-[0.99] duration-200"
                style={{ 
                  backgroundColor: "var(--wv-forest)",
                  boxShadow: "0 4px 12px rgba(26, 61, 43, 0.15)"
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "var(--wv-forest-dark)"}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "var(--wv-forest)"}
              >
                Sign In
              </button>
            </div>
          </form>

          <div className="mt-8 mb-6 relative flex items-center justify-center">
            <div className="absolute w-full h-px" style={{ backgroundColor: "var(--wv-border)" }}></div>
            <span 
              className="relative px-4 text-sm"
              style={{ backgroundColor: "var(--wv-offwhite)", color: "var(--wv-light)" }}
            >
              or
            </span>
          </div>

          <button 
            type="button"
            className="w-full py-3 rounded-lg flex items-center justify-center gap-3 border transition-colors active:scale-[0.99] duration-200"
            style={{ 
              backgroundColor: "white", 
              borderColor: "var(--wv-border)",
              color: "var(--wv-text)"
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "var(--wv-cream)"}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "white"}
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            <span className="font-medium text-sm">Sign in with Google</span>
          </button>
        </div>

        {/* Create account link */}
        <div className="mt-8 text-center">
          <p className="text-sm" style={{ color: "var(--wv-muted)" }}>
            Don't have an account?{" "}
            <a href="#" className="font-medium hover:underline transition-colors" style={{ color: "var(--wv-forest)" }}>
              Create one
            </a>
          </p>
        </div>

        {/* Trust Badges */}
        <div 
          className="mt-12 flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-[13px] font-medium"
          style={{ color: "var(--wv-muted)" }}
        >
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 opacity-70" />
            <span>Secure Login</span>
          </div>
          <div className="flex items-center gap-2">
            <Leaf className="w-4 h-4 opacity-70" />
            <span>256-bit encrypted</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 opacity-70" />
            <span>HIPAA compliant</span>
          </div>
        </div>
      </div>
    </div>
  );
}
