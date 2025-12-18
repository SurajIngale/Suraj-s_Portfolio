import React, { useEffect, useRef, useState } from "react";
import Spline from '@splinetool/react-spline';
import { Logo } from "../components/Logo";

export const Hero: React.FC = () => {
  const splineWrapperRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const wrapper = splineWrapperRef.current;
    if (!wrapper) return;

    // Stop wheel events from reaching the Spline canvas
    // This allows the browser to handle the default scroll behavior
    const handleWheel = (e: WheelEvent) => {
      e.stopPropagation();
    };

    wrapper.addEventListener('wheel', handleWheel, { capture: true });
    return () => wrapper.removeEventListener('wheel', handleWheel, { capture: true });
  }, []);

  return (
    <section
      id="hero"
      aria-label="Aura hero section"
      className="relative w-full h-screen bg-black overflow-hidden"
    >
      {/* Left Content Section */}
      <div className="absolute z-20 top-1/2 -translate-y-1/2 left-56 max-w-xl pointer-events-none select-none">
        <h2 className="text-5xl font-bold tracking-tight mb-6 leading-tight">
          <span className="block text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
            Beyond Intelligence.
          </span>
          <span className="block bg-gradient-to-r from-[#4DB6AC] via-[#008A7F] to-[#FF8A65] bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(77,182,172,0.3)]">
            Pure Presence.
          </span>
        </h2>
        
        <div className="space-y-4">
          <p className="text-xl font-light text-slate-200 tracking-wide leading-relaxed drop-shadow-[0_0_10px_rgba(0,0,0,0.8)]">
            Meet <span className="font-bold text-[#4DB6AC] drop-shadow-[0_0_10px_rgba(77,182,172,0.5)]">AURA</span> — the Advanced Unified Real-time Assistant.
          </p>
          <p className="text-base text-slate-400 leading-relaxed font-light max-w-lg">
            The AI that lives on your desktop, sees what you see, and acts at the speed of thought.
          </p>
        </div>
        
        {/* Decorative element */}
        <div className="mt-8 flex items-center gap-4">
          <div className="h-0.5 w-12 bg-gradient-to-r from-[#008A7F] to-[#FF8A65] shadow-[0_0_10px_rgba(0,138,127,0.5)]" />
          <div className="text-[#4DB6AC]/80 text-[10px] tracking-[0.3em] uppercase">System Online</div>
        </div>
      </div>

      {/* Glowing AURA Core text in front of Spline with faded effect */}
      <div 
        className="absolute group transition-all duration-300 z-20 mix-blend-screen opacity-70"
        style={{ top: '50%', left: '67%', transform: 'translate(-50%, -50%)' }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Top Line & Label */}
        <div 
          className="absolute left-1/2 bottom-full -translate-x-1/2 flex flex-col items-center justify-end pointer-events-none"
          style={{ height: '330px', paddingBottom: '10px' }}
        >
           {/* Label */}
           <div 
            className={`text-[#4DB6AC] text-xs font-semibold tracking-[0.2em] uppercase mb-2 transition-all duration-700 ease-out whitespace-nowrap ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            style={{ textShadow: '0 0 8px rgba(77,182,172,0.4)' }}
          >
            Brain (LLM)
          </div>
          {/* Line */}
          <div 
            className="w-[1px] bg-gradient-to-t from-[#4DB6AC] to-transparent transition-all duration-700 ease-out"
            style={{
              height: isHovered ? '100px' : '0px',
              boxShadow: isHovered ? '0 0 10px #4DB6AC, 0 0 20px rgba(77,182,172,0.4)' : 'none',
            }}
          />
        </div>
        
        {/* Right Line & Label */}
        <div 
          className="absolute top-1/2 left-full -translate-y-1/2 flex flex-row items-center pointer-events-none"
          style={{ width: '220px', paddingLeft: '10px' }}
        >
          {/* Line */}
          <div 
            className="h-[1px] bg-gradient-to-r from-[#FF8A65] to-transparent transition-all duration-700 ease-out"
            style={{
              width: isHovered ? '100px' : '0px',
              boxShadow: isHovered ? '0 0 10px #FF8A65, 0 0 20px rgba(255,138,101,0.4)' : 'none',
            }}
          />
           {/* Label */}
           <div 
            className={`text-[#FF8A65] text-xs font-semibold tracking-[0.2em] uppercase ml-2 transition-all duration-700 ease-out whitespace-nowrap ${isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}
            style={{ textShadow: '0 0 8px rgba(255,138,101,0.4)' }}
          >
            Voice (Speaker)
          </div>
        </div>
        
        {/* Bottom Line & Label */}
        <div 
          className="absolute left-1/2 top-full -translate-x-1/2 flex flex-col items-center justify-start pointer-events-none"
          style={{ height: '220px', paddingTop: '10px' }}
        >
          {/* Line */}
          <div 
            className="w-[1px] bg-gradient-to-b from-[#4DB6AC] to-transparent transition-all duration-700 ease-out"
            style={{
              height: isHovered ? '100px' : '0px',
              boxShadow: isHovered ? '0 0 10px #4DB6AC, 0 0 20px rgba(77,182,172,0.4)' : 'none',
            }}
          />
           {/* Label */}
           <div 
            className={`text-[#4DB6AC] text-xs font-semibold tracking-[0.2em] uppercase mt-2 transition-all duration-700 ease-out whitespace-nowrap ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}
            style={{ textShadow: '0 0 8px rgba(77,182,172,0.4)' }}
          >
             Eyes (Webcam + Screen)
          </div>
        </div>
        
        {/* Left Line & Label */}
        <div 
          className="absolute top-1/2 right-full -translate-y-1/2 flex flex-row items-center justify-end pointer-events-none"
          style={{ width: '180px', paddingRight: '10px' }}
        >
           {/* Label */}
           <div 
            className={`text-[#FF8A65] text-xs font-semibold tracking-[0.2em] uppercase mr-2 transition-all duration-700 ease-out whitespace-nowrap ${isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'}`}
            style={{ textShadow: '0 0 8px rgba(255,138,101,0.4)' }}
          >
            Ears (Mic)
          </div>
          {/* Line */}
          <div 
            className="h-[1px] bg-gradient-to-l from-[#FF8A65] to-transparent transition-all duration-700 ease-out"
            style={{
              width: isHovered ? '100px' : '0px',
              boxShadow: isHovered ? '0 0 10px #FF8A65, 0 0 20px rgba(255,138,101,0.4)' : 'none',
            }}
          />
        </div>

        <h1 
          className={`text-[8rem] font-black tracking-tight leading-[0.8] text-center select-none transition-all duration-500 cursor-default ${isHovered ? 'opacity-100' : 'opacity-0'}`}
          style={{
            background: 'linear-gradient(to bottom, #ffffff, #4DB6AC, #008A7F)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            textShadow: isHovered 
              ? '0 0 20px rgba(77,182,172, 0.5), 0 0 50px rgba(0, 138, 127, 0.3)'
              : 'none',
            filter: 'none',
            transform: isHovered ? 'scale(1.05)' : 'scale(1)',
          }}
        >
          AURA <br />Core
        </h1>
      </div>

      <div ref={splineWrapperRef} className="absolute inset-0 z-10">
          <Spline scene="https://prod.spline.design/XG0RunundWTke0HU/scene.splinecode" />
      </div>

      <div className="absolute bottom-4 right-5 z-[9999] group cursor-pointer">
        <div className="flex items-center gap-2 px-4 py-1 rounded-full bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 shadow-[0_0_15px_rgba(0,138,127,0.1)] transition-all duration-500 ease-out group-hover:scale-105 group-hover:bg-slate-900/80 group-hover:border-primary/50 group-hover:shadow-[0_0_30px_rgba(0,138,127,0.4)]">
          <div className="transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110">
            <Logo className="w-9 h-9 drop-shadow-[0_0_8px_rgba(0,138,127,0.5)]" />
          </div>
          <span className="text-lg font-bold tracking-[0.2em] bg-gradient-to-r from-white via-primary-light to-slate-300 bg-clip-text text-transparent drop-shadow-[0_0_5px_rgba(0,138,127,0.5)] transition-all duration-500 group-hover:drop-shadow-[0_0_12px_rgba(0,138,127,0.8)] group-hover:tracking-[0.25em]">
            AURA
          </span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
