import React from 'react';
import { Search, ShoppingBag, User, Star, ChevronDown, Minus, Plus, Menu, Truck, ShieldCheck, RefreshCcw } from 'lucide-react';
import { motion, AnimatePresence } from "framer-motion";
import { pageVariants, staggerContainer, staggerChild, cardHover } from "../wealthyvibes-pages/_shared/animations";

const WhiteBottle = ({ name }: { name: string }) => (
  <div className="flex flex-col items-center group">
    <div className="w-[100px] h-[140px] relative flex flex-col items-center justify-start bg-[#FAF8F3] rounded-t-[1.5rem] rounded-b-xl shadow-[inset_-3px_-3px_10px_rgba(0,0,0,0.05),inset_3px_3px_10px_rgba(255,255,255,1),0_8px_15px_rgba(0,0,0,0.05)] border border-white overflow-hidden transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-105">
      {/* Cap */}
      <div className="w-[60%] h-8 bg-[#F0EDE6] border-b border-[#E8E3D9] rounded-t-lg shadow-[inset_0_-2px_4px_rgba(0,0,0,0.05)] z-10 shrink-0 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent"></div>
      </div>
      {/* Label */}
      <div className="w-[85%] h-[60%] mt-3 bg-[#8BAF7C] rounded flex flex-col items-center justify-center p-1.5 shadow-[0_2px_4px_rgba(0,0,0,0.1)] relative z-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tr from-black/10 to-transparent"></div>
        <div className="w-full h-full border border-white/40 rounded-[2px] flex flex-col items-center justify-center relative">
          <span className="font-['Playfair_Display'] text-[7px] text-white/90 tracking-[0.2em] uppercase mb-1">WealthyVibes</span>
          <span className="font-['Playfair_Display'] text-[11px] text-white font-semibold text-center leading-tight px-1">{name}</span>
        </div>
      </div>
      {/* Reflection highlight */}
      <div className="absolute top-0 left-2 w-5 h-full bg-gradient-to-r from-white/90 to-transparent blur-[2px] pointer-events-none z-30"></div>
    </div>
    {/* Ground Shadow */}
    <div className="w-[60%] h-2 bg-black/10 rounded-[100%] blur-[4px] mt-2 group-hover:opacity-60 transition-opacity"></div>
  </div>
);

const DarkLabelBottleOnWhite = ({ name }: { name: string }) => (
  <div className="flex flex-col items-center group">
    <div className="w-[160px] h-[240px] relative flex flex-col items-center justify-start bg-[#FAF8F3] rounded-t-[2.5rem] rounded-b-2xl shadow-[inset_-6px_-6px_15px_rgba(0,0,0,0.05),inset_6px_6px_15px_rgba(255,255,255,1),0_15px_25px_rgba(0,0,0,0.08)] border border-white overflow-hidden transition-transform duration-700 hover:scale-[1.02]">
      {/* Cap */}
      <div className="w-[60%] h-14 bg-[#F0EDE6] border-b border-[#E8E3D9] rounded-t-xl shadow-[inset_0_-3px_6px_rgba(0,0,0,0.05)] z-10 shrink-0 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent"></div>
      </div>
      {/* Label */}
      <div className="w-[88%] h-[55%] mt-6 bg-[#1A3D2B] rounded-md flex flex-col items-center justify-center p-3 shadow-[0_4px_10px_rgba(0,0,0,0.2)] relative z-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
        <div className="w-full h-full border border-[#8BAF7C]/30 rounded-[3px] flex flex-col items-center justify-center relative p-2">
          <span className="font-['Playfair_Display'] text-[10px] text-[#8BAF7C] tracking-[0.2em] uppercase mb-2">WealthyVibes</span>
          <span className="font-['Playfair_Display'] text-2xl text-white font-semibold text-center leading-tight">{name}</span>
          <div className="w-8 h-[1px] bg-[#8BAF7C]/50 mt-4 mb-2"></div>
          <span className="text-white/60 text-[8px] uppercase tracking-[0.15em]">Clinically Proven</span>
        </div>
      </div>
      {/* Reflection highlight */}
      <div className="absolute top-0 left-4 w-8 h-full bg-gradient-to-r from-white/90 to-transparent blur-[3px] pointer-events-none z-30"></div>
    </div>
    {/* Ground Shadow */}
    <div className="w-[60%] h-3 bg-black/15 rounded-[100%] blur-[6px] mt-4 opacity-80 group-hover:opacity-40 transition-opacity"></div>
  </div>
);

const MobileBottle = ({ name }: { name: string }) => (
  <div className="flex flex-col items-center group">
    <div className="w-[85px] h-[115px] relative flex flex-col items-center justify-start bg-[#FAF8F3] rounded-t-xl rounded-b-lg shadow-[inset_-2px_-2px_6px_rgba(0,0,0,0.05),inset_2px_2px_6px_rgba(255,255,255,1),0_4px_8px_rgba(0,0,0,0.05)] border border-white overflow-hidden transition-transform duration-300">
      {/* Cap */}
      <div className="w-[60%] h-6 bg-[#F0EDE6] border-b border-[#E8E3D9] rounded-t-md shadow-[inset_0_-1px_2px_rgba(0,0,0,0.05)] z-10 shrink-0 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent"></div>
      </div>
      {/* Label */}
      <div className="w-[85%] h-[60%] mt-2 bg-[#8BAF7C] rounded-sm flex flex-col items-center justify-center p-1 shadow-[0_1px_3px_rgba(0,0,0,0.1)] relative z-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tr from-black/10 to-transparent"></div>
        <div className="w-full h-full border border-white/40 rounded-[2px] flex flex-col items-center justify-center relative">
          <span className="font-['Playfair_Display'] text-[5px] text-white/90 tracking-[0.2em] uppercase mb-0.5">WealthyVibes</span>
          <span className="font-['Playfair_Display'] text-[9px] text-white font-semibold text-center leading-tight px-1">{name}</span>
        </div>
      </div>
      {/* Reflection highlight */}
      <div className="absolute top-0 left-1 w-3 h-full bg-gradient-to-r from-white/90 to-transparent blur-[1px] pointer-events-none z-30"></div>
    </div>
    {/* Ground Shadow */}
    <div className="w-[60%] h-1.5 bg-black/10 rounded-[100%] blur-[2px] mt-1.5 group-hover:opacity-50"></div>
  </div>
);

const Screen1 = () => (
  <div className="w-[760px] h-[860px] bg-[#FAF8F3] rounded-xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.2)] border border-[#E8E3D9] flex flex-col relative overflow-hidden shrink-0">
    {/* Nav */}
    <div className="h-20 px-10 flex items-center justify-between border-b border-[#E8E3D9]/60 bg-[#FAF8F3]/90 backdrop-blur-md z-20">
      <div className="flex items-center gap-1 cursor-pointer">
        <span className="font-['Playfair_Display'] text-[22px] font-bold text-[#1A3D2B]">WealthyVibes</span>
        <div className="w-1.5 h-1.5 rounded-full bg-[#8BAF7C] mt-2"></div>
      </div>
      <div className="flex gap-8 text-[13px] font-medium text-gray-500">
        <span className="text-[#1A3D2B] border-b-2 border-[#8BAF7C] pb-1 cursor-pointer">Home</span>
        <span className="hover:text-[#1A3D2B] cursor-pointer transition-colors">Products</span>
        <span className="hover:text-[#1A3D2B] cursor-pointer transition-colors">About</span>
        <span className="hover:text-[#1A3D2B] cursor-pointer transition-colors">Wellness Blog</span>
      </div>
      <div className="flex gap-5 text-gray-600">
        <Search className="w-4 h-4 cursor-pointer hover:text-[#1A3D2B] transition-colors" />
        <div className="relative cursor-pointer hover:text-[#1A3D2B] transition-colors">
          <ShoppingBag className="w-4 h-4" />
          <span className="absolute -top-1.5 -right-1.5 bg-[#8BAF7C] text-white text-[9px] w-3.5 h-3.5 rounded-full flex items-center justify-center font-bold">2</span>
        </div>
        <User className="w-4 h-4 cursor-pointer hover:text-[#1A3D2B] transition-colors" />
      </div>
    </div>

    {/* Hero */}
    <div className="px-10 py-16 flex flex-col relative z-10">
      <div className="w-[60%] relative z-10">
        <h1 className="font-['Playfair_Display'] text-[3.5rem] leading-[1.1] text-[#1A3D2B] font-medium mb-6">
          Premium wellness,<br/>curated for your daily vibe.
        </h1>
        <p className="text-gray-600 text-lg mb-10 font-['Inter'] leading-relaxed">
          Clinically formulated. Thoughtfully sourced.<br/>Delivered to your door.
        </p>
        <div className="flex gap-4">
          <a href="https://wa.me/YOUR_NUMBER?text=Hi!%20I'm%20interested%20in%20WealthyVibes%20supplements" target="_blank" rel="noopener noreferrer" className="bg-[#1A3D2B] text-white px-8 py-3.5 rounded-full font-medium text-sm shadow-[0_8px_15px_-3px_rgba(26,61,43,0.3)] transition hover:bg-[#142f21] hover:shadow-[0_10px_20px_-3px_rgba(26,61,43,0.4)]" style={{ textDecoration: "none", display: "inline-block" }}>
            Order via WhatsApp
          </a>
          <button className="border border-[#1A3D2B]/20 text-[#1A3D2B] px-8 py-3.5 rounded-full font-medium text-sm transition hover:bg-[#1A3D2B]/5">
            Explore Collection
          </button>
        </div>
      </div>
      
      {/* Decorative background shapes */}
      <div className="absolute right-[-100px] top-[-50px] w-[500px] h-[500px] bg-[#8BAF7C] rounded-full blur-[120px] opacity-[0.15] pointer-events-none"></div>
      <div className="absolute right-20 top-40 w-[250px] h-[250px] bg-[#1A3D2B] rounded-full blur-[100px] opacity-[0.08] pointer-events-none"></div>
    </div>

    {/* Products Grid */}
    <div className="px-10 pb-12 flex-1 grid grid-cols-4 gap-5 z-10">
      {[
        { name: "Omega-3 Pro", desc: "Heart & Brain Support", price: "$48.00" },
        { name: "Magnesium Elite", desc: "Deep Sleep Formula", price: "$32.00" },
        { name: "Collagen+", desc: "Skin & Joint Matrix", price: "$54.00" },
        { name: "Vitamin D3", desc: "Immune Defense", price: "$24.00" }
      ].map((item, i) => (
        <div key={i} className="bg-white rounded-2xl p-4 flex flex-col items-center border border-[#E8E3D9] hover:shadow-[0_15px_30px_-5px_rgba(0,0,0,0.08)] transition-all duration-500 cursor-pointer group">
          <WhiteBottle name={item.name} />
          <div className="mt-5 w-full text-center flex flex-col flex-1 justify-between">
            <div>
              <h3 className="font-['Playfair_Display'] font-semibold text-[#1A3D2B] text-[15px]">{item.name}</h3>
              <p className="text-[#8BAF7C] text-[11px] font-medium mt-0.5">{item.desc}</p>
              <div className="flex items-center justify-center gap-1 mt-2">
                <Star className="w-3 h-3 fill-[#8BAF7C]/40 text-[#8BAF7C]/40" />
                <span className="text-[10px] text-gray-400 font-medium">4.9 (128)</span>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between w-full px-2">
              <span className="font-semibold text-[#1A3D2B] text-sm">{item.price}</span>
              <button className="bg-[#FAF8F3] border border-[#E8E3D9] text-[#1A3D2B] w-7 h-7 rounded-full flex items-center justify-center group-hover:bg-[#1A3D2B] group-hover:text-white group-hover:border-[#1A3D2B] transition-colors shadow-sm">
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const Screen2 = () => (
  <div className="w-[580px] h-[860px] bg-[#FAF8F3] rounded-xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.2)] border border-[#E8E3D9] flex flex-col relative overflow-hidden shrink-0">
    {/* Simulated background page elements for depth */}
    <div className="absolute inset-0 opacity-[0.4] blur-[5px] pointer-events-none bg-white p-10 flex flex-col gap-10">
       <div className="h-10 w-full flex justify-between items-center border-b border-gray-100 pb-4">
         <div className="h-6 w-32 bg-gray-200 rounded"></div>
         <div className="flex gap-4"><div className="h-3 w-10 bg-gray-100 rounded"></div><div className="h-3 w-10 bg-gray-100 rounded"></div></div>
       </div>
       <div className="h-56 w-full bg-gray-100 rounded-2xl"></div>
       <div className="grid grid-cols-2 gap-6">
         <div className="h-48 bg-gray-100 rounded-2xl"></div>
         <div className="h-48 bg-gray-100 rounded-2xl"></div>
       </div>
    </div>

    {/* Dark Overlay */}
    <div className="absolute inset-0 bg-black/[0.15] backdrop-blur-[6px] flex items-center justify-center z-10 p-5">
       {/* Modal Window */}
       <div className="w-[540px] bg-white rounded-3xl shadow-[0_25px_50px_-12px_rgba(0,0,0,0.3)] overflow-hidden flex relative border border-white/40">
          <button className="absolute top-5 right-5 text-gray-400 hover:text-[#1A3D2B] transition-colors z-50 bg-white/50 backdrop-blur-sm rounded-full p-1.5">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
          
          {/* Left: Image Area */}
          <div className="w-[240px] bg-[#FAF8F3]/50 p-6 flex flex-col items-center border-r border-[#E8E3D9] relative overflow-hidden">
             {/* Subtle lighting */}
             <div className="absolute inset-0 bg-gradient-to-b from-white/60 to-transparent pointer-events-none"></div>
             
             <div className="relative z-10 mt-4">
                <DarkLabelBottleOnWhite name="Omega-3 Pro" />
             </div>
             
             {/* Thumbnails */}
             <div className="flex gap-3 mt-10 relative z-10">
               <div className="w-12 h-12 rounded-xl bg-white border border-[#E8E3D9] p-1.5 flex items-center justify-center shadow-sm cursor-pointer hover:border-[#8BAF7C] transition-colors">
                 <div className="w-5 h-8 bg-[#1A3D2B] rounded-[2px] opacity-80"></div>
               </div>
               <div className="w-12 h-12 rounded-xl bg-[#FAF8F3] border-2 border-[#8BAF7C] p-1.5 flex items-center justify-center shadow-md cursor-pointer ring-4 ring-[#8BAF7C]/10">
                 <div className="w-5 h-8 bg-[#1A3D2B] rounded-[2px]"></div>
               </div>
               <div className="w-12 h-12 rounded-xl bg-white border border-[#E8E3D9] p-1.5 flex items-center justify-center shadow-sm cursor-pointer hover:border-[#8BAF7C] transition-colors">
                 <div className="w-6 h-6 rounded-full bg-[#FAF8F3] flex items-center justify-center border border-gray-100 shadow-inner">
                    <div className="w-3.5 h-2 bg-gradient-to-r from-[#e3cd96] to-[#d4b977] rounded-full shadow-[inset_1px_1px_2px_rgba(255,255,255,0.5)] rotate-45"></div>
                 </div>
               </div>
             </div>
          </div>

          {/* Right: Info Area */}
          <div className="w-[300px] p-8 flex flex-col justify-between bg-white relative">
             <div>
                <div className="inline-flex items-center gap-1.5 bg-[#8BAF7C]/10 px-2.5 py-1 rounded-full mb-3">
                   <div className="w-1.5 h-1.5 rounded-full bg-[#8BAF7C]"></div>
                   <span className="text-[10px] font-semibold tracking-wider text-[#8BAF7C] uppercase">Best Seller</span>
                </div>
                
                <h2 className="font-['Playfair_Display'] text-[28px] font-semibold text-[#1A3D2B] leading-tight mb-1">Omega-3 Pro</h2>
                <p className="text-gray-500 text-[13px]">Premium Heart & Brain Support</p>
                
                <div className="flex items-center gap-2 mt-3">
                  <div className="flex gap-0.5">
                    {[1,2,3,4,5].map(i => <Star key={i} className="w-3.5 h-3.5 fill-[#8BAF7C] text-[#8BAF7C]" />)}
                  </div>
                  <span className="text-xs text-gray-500 font-medium">4.9 · 312 reviews</span>
                </div>

                <div className="mt-6">
                  <div className="flex items-end gap-2.5 mb-1">
                    <span className="text-3xl font-bold text-[#1A3D2B] tracking-tight">$48.00</span>
                    <span className="text-sm text-gray-400 line-through mb-1.5">$55.00</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8BAF7C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                    <p className="text-xs font-semibold text-[#8BAF7C]">$43.20 Subscribe & Save 10%</p>
                  </div>
                </div>

                <div className="mt-8 flex items-center gap-5">
                  <span className="text-[13px] font-semibold text-gray-700">Quantity</span>
                  <div className="flex items-center border border-[#E8E3D9] rounded-full bg-gray-50/50 shadow-sm">
                    <button className="w-9 h-9 flex items-center justify-center text-gray-500 hover:text-[#1A3D2B] transition-colors"><Minus className="w-3.5 h-3.5"/></button>
                    <span className="w-8 text-center text-[15px] font-semibold text-[#1A3D2B]">1</span>
                    <button className="w-9 h-9 flex items-center justify-center text-gray-500 hover:text-[#1A3D2B] transition-colors"><Plus className="w-3.5 h-3.5"/></button>
                  </div>
                </div>

                <div className="mt-6 border border-[#E8E3D9] rounded-xl overflow-hidden group">
                  <div className="flex items-center justify-between p-3.5 bg-gray-50/30 cursor-pointer group-hover:bg-gray-50 transition-colors">
                    <span className="text-[13px] font-semibold text-[#1A3D2B]">View Full Ingredients</span>
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                  </div>
                  <div className="px-3.5 pb-3.5 pt-0 text-[12px] text-gray-500 leading-relaxed bg-gray-50/30">
                    Wild-caught Alaskan Fish Oil, Vitamin E (as d-alpha tocopherol), Rosemary Extract, Gelatin capsule.
                  </div>
                </div>
             </div>

             <div className="mt-8">
                <button className="w-full bg-[#1A3D2B] hover:bg-[#142f21] text-white rounded-xl py-3.5 flex flex-col items-center justify-center gap-1 shadow-[0_10px_20px_-5px_rgba(26,61,43,0.3)] transition-all active:scale-[0.98]">
                   <div className="flex items-center gap-2">
                     {/* WhatsApp custom SVG */}
                     <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                       <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.489-1.761-1.663-2.06-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                       <path d="M12 2C6.477 2 2 6.477 2 12c0 1.757.453 3.411 1.259 4.847L2 22l5.321-1.189A9.967 9.967 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18.333c-1.479 0-2.923-.385-4.185-1.112l-.3-.173-3.111.695.709-3.056-.19-.313A8.324 8.324 0 013.667 12 8.333 8.333 0 1112 20.333z"/>
                     </svg>
                     <span className="font-semibold text-[16px]">Order on WhatsApp</span>
                   </div>
                   <span className="text-[10px] text-white/80 font-medium tracking-wide">Chat with us • Instant confirmation</span>
                </button>

                <div className="flex justify-between mt-5 px-2 border-t border-gray-100 pt-4">
                  <div className="flex flex-col items-center gap-1.5 text-[#1A3D2B]">
                     <Truck className="w-4 h-4 text-[#8BAF7C]" />
                     <span className="text-[9px] font-semibold text-center text-gray-500 uppercase tracking-wider">Free shipping<br/>over $60</span>
                  </div>
                  <div className="flex flex-col items-center gap-1.5 text-[#1A3D2B]">
                     <ShieldCheck className="w-4 h-4 text-[#8BAF7C]" />
                     <span className="text-[9px] font-semibold text-center text-gray-500 uppercase tracking-wider">Secure<br/>checkout</span>
                  </div>
                  <div className="flex flex-col items-center gap-1.5 text-[#1A3D2B]">
                     <RefreshCcw className="w-4 h-4 text-[#8BAF7C]" />
                     <span className="text-[9px] font-semibold text-center text-gray-500 uppercase tracking-wider">Easy<br/>returns</span>
                  </div>
                </div>
             </div>
          </div>
       </div>
    </div>
  </div>
);

const Screen3 = () => (
  <div className="w-[320px] h-[800px] shrink-0 self-center border-[12px] border-[#1C1C1E] rounded-[3.5rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.4),inset_0_0_0_2px_rgba(255,255,255,0.1)] bg-[#FAF8F3] relative overflow-hidden">
    {/* Screen glare reflection */}
    <div className="absolute top-0 right-0 w-full h-[150px] bg-gradient-to-br from-white/20 to-transparent z-50 pointer-events-none rounded-t-3xl"></div>

    {/* Notch */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-[26px] bg-[#1C1C1E] rounded-b-[20px] z-50 flex items-center justify-center gap-2">
      <div className="w-1.5 h-1.5 rounded-full bg-[#0a0a0a] shadow-[inset_0_0_1px_rgba(255,255,255,0.1)]"></div>
      <div className="w-12 h-1.5 rounded-full bg-[#0a0a0a] shadow-[inset_0_0_1px_rgba(255,255,255,0.1)]"></div>
    </div>

    {/* Scrollable content container */}
    <div className="w-full h-full overflow-y-auto pb-24 no-scrollbar">
      {/* Mobile Nav */}
      <div className="flex justify-between items-center px-6 pt-12 pb-4 bg-[#FAF8F3]/90 backdrop-blur-md sticky top-0 z-40 border-b border-[#E8E3D9]">
        <Menu className="w-5 h-5 text-[#1A3D2B]" />
        <span className="font-['Playfair_Display'] text-[19px] font-bold text-[#1A3D2B] tracking-tight">WealthyVibes</span>
        <div className="relative">
          <ShoppingBag className="w-5 h-5 text-[#1A3D2B]" />
          <span className="absolute -top-1 -right-1 bg-[#8BAF7C] text-white text-[8px] w-3.5 h-3.5 rounded-full flex items-center justify-center font-bold">2</span>
        </div>
      </div>

      {/* Hero Mini */}
      <div className="px-6 pt-6 pb-5">
        <h2 className="font-['Playfair_Display'] text-[26px] font-semibold text-[#1A3D2B] leading-tight">Elevate your<br/>daily routine.</h2>
        <p className="text-[13px] text-gray-500 mt-2.5 font-medium leading-relaxed">Premium supplements<br/>for holistic health.</p>
      </div>

      {/* Pills */}
      <div className="flex gap-2.5 px-6 overflow-x-auto no-scrollbar pb-2">
        {["All", "Vitamins", "Omega", "Collagen", "Immune"].map((pill, i) => (
          <button key={i} className={`whitespace-nowrap px-4 py-1.5 rounded-full text-[13px] font-medium transition ${i === 0 ? 'bg-[#1A3D2B] text-white shadow-md' : 'bg-white border border-[#E8E3D9] text-gray-600'}`}>
            {pill}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 gap-3 px-6 mt-6">
        {[
          { name: "Omega-3", price: "$48" },
          { name: "Magnesium", price: "$32" },
          { name: "Collagen", price: "$54" },
          { name: "Vitamin D3", price: "$24" }
        ].map((item, i) => (
          <div key={i} className="bg-white rounded-2xl p-3 flex flex-col relative border border-[#E8E3D9] shadow-sm">
             <MobileBottle name={item.name} />
             <div className="mt-3">
               <h3 className="font-['Playfair_Display'] font-semibold text-[#1A3D2B] text-[13px]">{item.name}</h3>
               <span className="font-bold text-[#1A3D2B] text-[12px] mt-0.5 block">{item.price}</span>
             </div>
             <button className="absolute bottom-3 right-3 bg-[#FAF8F3] border border-[#E8E3D9] text-[#1A3D2B] w-7 h-7 rounded-full flex items-center justify-center shadow-sm">
               <Plus className="w-3.5 h-3.5" />
             </button>
          </div>
        ))}
      </div>
      
      {/* Testimonial preview */}
      <div className="mx-6 mt-8 p-5 bg-[#1A3D2B] rounded-2xl text-white relative overflow-hidden shadow-lg shadow-[#1A3D2B]/20">
         <div className="relative z-10">
           <div className="flex gap-1 mb-3">
             {[1,2,3,4,5].map(i => <Star key={i} className="w-3.5 h-3.5 fill-[#8BAF7C] text-[#8BAF7C]" />)}
           </div>
           <p className="font-['Playfair_Display'] text-[15px] italic leading-snug">"The Omega-3 Pro completely changed my morning energy."</p>
           <p className="text-[11px] text-white/70 mt-3 font-medium uppercase tracking-wider">— Sarah M.</p>
         </div>
         <div className="absolute right-[-20px] bottom-[-20px] w-32 h-32 bg-[#8BAF7C]/10 rounded-full blur-[20px] pointer-events-none"></div>
      </div>
    </div>

    {/* Sticky WhatsApp Floating Action Button */}
    <div className="absolute bottom-6 right-6 z-50">
      <button className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-[0_8px_20px_rgba(37,211,102,0.4)] hover:scale-105 transition-transform">
         <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
           <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.489-1.761-1.663-2.06-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
           <path d="M12 2C6.477 2 2 6.477 2 12c0 1.757.453 3.411 1.259 4.847L2 22l5.321-1.189A9.967 9.967 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18.333c-1.479 0-2.923-.385-4.185-1.112l-.3-.173-3.111.695.709-3.056-.19-.313A8.324 8.324 0 013.667 12 8.333 8.333 0 1112 20.333z"/>
         </svg>
      </button>
    </div>
  </div>
);

export default function PresentationBoard() {
  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit" className="min-h-screen w-full bg-[#1a1a1a] flex items-center justify-center overflow-auto font-['Inter']">
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap');
        
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
      
      {/* 1920x1080 Presentation Canvas */}
      <div className="w-[1920px] h-[1080px] bg-[#F0EDE6] shrink-0 shadow-2xl relative flex flex-col items-center justify-center overflow-hidden">
         {/* Subtle background grid texture */}
         <div className="absolute inset-0 opacity-[0.04] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#1A3D2B 1px, transparent 1px), linear-gradient(90deg, #1A3D2B 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
         <div className="absolute inset-0 bg-gradient-to-b from-[#F0EDE6]/20 to-[#e8e4dc] pointer-events-none mix-blend-multiply"></div>
         
         {/* Top Header */}
         <div className="absolute top-[4.5rem] text-center z-10">
            <motion.p initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.1, duration:0.4 }} className="text-[11px] tracking-[0.45em] uppercase text-[#1A3D2B]/50 font-bold mb-3">WealthyVibes</motion.p>
            <motion.h1 initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.2, duration:0.4 }} className="text-[#1A3D2B] font-['Playfair_Display'] text-[28px] font-medium">UI/UX Design System</motion.h1>
         </div>

         {/* Screens Container */}
         <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="flex items-center gap-[4.5rem] z-10 mt-16 scale-95 transform origin-center">
            <motion.div variants={staggerChild}>
              <motion.div initial="rest" whileHover="hover" variants={cardHover}>
                <Screen1 />
              </motion.div>
            </motion.div>
            <motion.div variants={staggerChild}>
              <motion.div initial="rest" whileHover="hover" variants={cardHover}>
                <Screen2 />
              </motion.div>
            </motion.div>
            <motion.div variants={staggerChild}>
              <motion.div initial="rest" whileHover="hover" variants={cardHover}>
                <Screen3 />
              </motion.div>
            </motion.div>
         </motion.div>
         
         {/* Bottom watermark */}
         <div className="absolute bottom-10 left-10 text-[10px] text-[#1A3D2B]/30 tracking-widest font-semibold uppercase">
           mockup sandbox
         </div>
      </div>
    </motion.div>
  );
}
