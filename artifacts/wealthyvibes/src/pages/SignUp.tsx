import React, { useState } from 'react';
import { Eye, EyeOff, Check, Star } from 'lucide-react';
import { motion } from "framer-motion";
import { Link } from "wouter";
import { pageVariants, staggerContainer, staggerChild, buttonTap } from "../lib/animations";

export default function SignUp() {
  const [showPassword, setShowPassword] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState('Better Sleep');
  
  const goals = ['Better Sleep', 'More Energy', 'Immune Support', 'Weight Management'];
  
  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit" className="min-h-screen flex w-full" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* Left Panel */}
      <div 
        className="hidden lg:flex flex-col relative w-[55%] p-12 lg:p-16 justify-between overflow-hidden" 
        style={{ backgroundColor: '#1A3D2B', color: '#FFFDF9' }}
      >
        {/* Abstract shapes */}
        <div 
          className="absolute rounded-full blur-3xl opacity-30 mix-blend-screen pointer-events-none"
          style={{ 
            background: 'radial-gradient(circle, #8BAF7C 0%, transparent 70%)',
            width: '800px', height: '800px', top: '-20%', left: '-20%'
          }}
        />
        <div 
          className="absolute rounded-full blur-[100px] opacity-20 mix-blend-screen pointer-events-none"
          style={{ 
            background: 'radial-gradient(circle, #C8DCC0 0%, transparent 70%)',
            width: '600px', height: '600px', bottom: '-10%', right: '-10%'
          }}
        />

        {/* Top: Logo */}
        <div className="relative z-10">
          <Link href="/" data-testid="link-signup-logo">
            <motion.h1 
              initial={{ opacity:0, x:-16 }} 
              animate={{ opacity:1, x:0 }} 
              transition={{ delay:0.2, duration:0.5, ease:[0.22,1,0.36,1] }}
              style={{ fontFamily: "'Playfair Display', serif" }} 
              className="text-2xl font-bold tracking-tight cursor-pointer inline-block"
            >
              WealthyVibes
            </motion.h1>
          </Link>
        </div>

        {/* Middle: Copy & Pills */}
        <div className="relative z-10 max-w-xl">
          <motion.h2 
            initial={{ opacity:0, x:-16 }} 
            animate={{ opacity:1, x:0 }} 
            transition={{ delay:0.3, duration:0.6 }}
            style={{ fontFamily: "'Playfair Display', serif" }} 
            className="text-5xl lg:text-6xl font-medium leading-[1.1] mb-8"
          >
            Your wellness ritual starts here.
          </motion.h2>
          
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap gap-3"
          >
            {[
              "Clinically formulated", 
              "Transparent ingredients", 
              "Free shipping over $60"
            ].map(pill => (
              <motion.div 
                variants={staggerChild}
                key={pill} 
                className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm"
                style={{ backgroundColor: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)' }}
              >
                <Check size={14} style={{ color: '#8BAF7C' }} />
                <span>{pill}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Bottom: Testimonial */}
        <motion.div 
          initial={{ opacity:0, y:12 }} 
          animate={{ opacity:1, y:0 }} 
          transition={{ delay:0.6, duration:0.5 }}
          className="relative z-10 mt-20 max-w-md"
        >
          <div className="flex gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={16} fill="#C8DCC0" color="#C8DCC0" />
            ))}
          </div>
          <p className="text-xl mb-6 italic opacity-95 leading-relaxed" style={{ fontFamily: "'Playfair Display', serif" }}>
            "Since I started my daily regimen with WealthyVibes, my energy levels have transformed. It's the one ritual I never skip."
          </p>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full flex items-center justify-center overflow-hidden border border-white/20" style={{ backgroundColor: '#2a5a40' }}>
               <img src="/images/testimonial-avatar.jpg" alt="Eleanor P." className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="font-medium text-white">Eleanor P.</div>
              <div className="text-sm opacity-80" style={{ color: '#C8DCC0' }}>Verified Member</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Right Panel */}
      <div 
        className="w-full lg:w-[45%] flex items-center justify-center p-6 sm:p-12 lg:p-16 min-h-screen relative overflow-y-auto"
        style={{ backgroundColor: '#FAF8F3' }}
      >
        <div className="w-full max-w-md my-auto">
          {/* Mobile Logo */}
          <div className="lg:hidden mb-10 text-center">
             <Link href="/">
               <h1 style={{ fontFamily: "'Playfair Display', serif", color: '#1A3D2B' }} className="text-3xl font-bold tracking-tight cursor-pointer">
                WealthyVibes
              </h1>
             </Link>
          </div>
          
          <div className="mb-10">
            <motion.h2 
              initial={{ opacity:0, y:16 }} 
              animate={{ opacity:1, y:0 }} 
              transition={{ delay:0.15, duration:0.55 }}
              style={{ fontFamily: "'Playfair Display', serif", color: '#1A3D2B' }}
              className="text-3xl sm:text-4xl font-semibold mb-3"
            >
              Create your account
            </motion.h2>
            <p style={{ color: '#78716C' }} className="text-base">
              Join 14,000+ members on their wellness journey
            </p>
          </div>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <motion.div 
              initial={{ opacity:0, y:16 }} 
              animate={{ opacity:1, y:0 }} 
              transition={{ delay:0.25, duration:0.5 }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="space-y-2">
                <label className="text-sm font-medium" style={{ color: '#1C1917' }}>First Name</label>
                <input 
                  type="text" 
                  data-testid="input-signup-firstname"
                  className="w-full px-4 py-3.5 rounded-xl outline-none transition-all focus:ring-2 focus:ring-offset-1 focus:ring-[#8BAF7C]/50"
                  style={{ backgroundColor: '#FFFDF9', border: '1px solid #E8E3D9', color: '#1C1917', transition: "border-color 0.2s ease, box-shadow 0.2s ease" }}
                  placeholder="Jane"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium" style={{ color: '#1C1917' }}>Last Name</label>
                <input 
                  type="text" 
                  data-testid="input-signup-lastname"
                  className="w-full px-4 py-3.5 rounded-xl outline-none transition-all focus:ring-2 focus:ring-offset-1 focus:ring-[#8BAF7C]/50"
                  style={{ backgroundColor: '#FFFDF9', border: '1px solid #E8E3D9', color: '#1C1917', transition: "border-color 0.2s ease, box-shadow 0.2s ease" }}
                  placeholder="Doe"
                />
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity:0, y:16 }} 
              animate={{ opacity:1, y:0 }} 
              transition={{ delay:0.32, duration:0.5 }}
              className="space-y-2"
            >
              <label className="text-sm font-medium" style={{ color: '#1C1917' }}>Email address</label>
              <input 
                type="email" 
                data-testid="input-signup-email"
                className="w-full px-4 py-3.5 rounded-xl outline-none transition-all focus:ring-2 focus:ring-offset-1 focus:ring-[#8BAF7C]/50"
                style={{ backgroundColor: '#FFFDF9', border: '1px solid #E8E3D9', color: '#1C1917', transition: "border-color 0.2s ease, box-shadow 0.2s ease" }}
                placeholder="jane@example.com"
              />
            </motion.div>

            <motion.div 
              initial={{ opacity:0, y:16 }} 
              animate={{ opacity:1, y:0 }} 
              transition={{ delay:0.39, duration:0.5 }}
              className="space-y-2"
            >
              <label className="text-sm font-medium" style={{ color: '#1C1917' }}>Password</label>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"}
                  data-testid="input-signup-password"
                  className="w-full pl-4 pr-12 py-3.5 rounded-xl outline-none transition-all focus:ring-2 focus:ring-offset-1 focus:ring-[#8BAF7C]/50"
                  style={{ backgroundColor: '#FFFDF9', border: '1px solid #E8E3D9', color: '#1C1917', transition: "border-color 0.2s ease, box-shadow 0.2s ease" }}
                  placeholder="••••••••"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 hover:opacity-70 transition-opacity"
                  style={{ color: '#78716C' }}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity:0, y:16 }} 
              animate={{ opacity:1, y:0 }} 
              transition={{ delay:0.46, duration:0.5 }}
              className="space-y-3 pt-2"
            >
              <label className="text-sm font-medium block" style={{ color: '#1C1917' }}>What's your main goal?</label>
              <div className="flex flex-wrap gap-2.5">
                {goals.map(goal => (
                  <button
                    key={goal}
                    type="button"
                    data-testid={`button-goal-${goal.toLowerCase().replace(/\s/g, '-')}`}
                    onClick={() => setSelectedGoal(goal)}
                    className="px-4 py-2.5 rounded-full text-sm font-medium transition-all"
                    style={{ 
                      backgroundColor: selectedGoal === goal ? '#1A3D2B' : '#FFFDF9',
                      border: `1px solid ${selectedGoal === goal ? '#1A3D2B' : '#E8E3D9'}`,
                      color: selectedGoal === goal ? '#FFFDF9' : '#78716C',
                      boxShadow: selectedGoal === goal ? '0 4px 12px rgba(26,61,43,0.15)' : 'none'
                    }}
                  >
                    {goal}
                  </button>
                ))}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity:0, y:16 }} 
              animate={{ opacity:1, y:0 }} 
              transition={{ delay:0.50, duration:0.5 }}
              className="flex items-start gap-3 pt-4"
            >
              <div className="flex items-center h-5 mt-0.5">
                <input 
                  type="checkbox" 
                  id="terms" 
                  data-testid="input-signup-terms"
                  className="w-4 h-4 rounded border-gray-300 cursor-pointer"
                  style={{ accentColor: '#1A3D2B', transition: "border-color 0.2s ease, box-shadow 0.2s ease" }}
                />
              </div>
              <label htmlFor="terms" className="text-sm cursor-pointer" style={{ color: '#78716C', lineHeight: '1.5' }}>
                I agree to the <a href="#" className="underline hover:text-black transition-colors">Terms of Service</a> and <a href="#" className="underline hover:text-black transition-colors">Privacy Policy</a>.
              </label>
            </motion.div>

            <motion.button 
              type="submit"
              whileTap={buttonTap}
              whileHover={{ opacity:0.92 }}
              data-testid="button-signup-submit"
              className="w-full py-4 rounded-xl font-medium text-white hover:opacity-90 transition-all mt-4 transform active:scale-[0.98]"
              style={{ backgroundColor: '#1A3D2B', boxShadow: '0 4px 14px rgba(26,61,43,0.2)' }}
            >
              Create Account
            </motion.button>
          </form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t" style={{ borderColor: '#E8E3D9' }}></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4" style={{ backgroundColor: '#FAF8F3', color: '#78716C' }}>or continue with</span>
            </div>
          </div>

          <button 
            type="button"
            className="w-full py-3.5 px-4 rounded-xl font-medium flex items-center justify-center gap-3 hover:bg-black/5 transition-colors"
            style={{ backgroundColor: '#FFFDF9', border: '1px solid #E8E3D9', color: '#1C1917' }}
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Google
          </button>

          <div className="mt-10 text-center text-sm" style={{ color: '#78716C' }}>
            Already have an account? <Link href="/login" data-testid="link-signin"><span className="font-medium hover:underline cursor-pointer" style={{ color: '#1A3D2B' }}>Sign in</span></Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
