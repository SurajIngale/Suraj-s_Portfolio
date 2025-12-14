import React, { useEffect, useRef } from "react";
import Spline from '@splinetool/react-spline';
import { Logo } from "../components/Logo";

export const Hero: React.FC = () => {
  const splineWrapperRef = useRef<HTMLDivElement>(null);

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
      className="relative w-full h-screen bg-slate-950 overflow-hidden"
    >
      <div ref={splineWrapperRef} className="absolute inset-0 z-0">
        <Spline
          scene="https://prod.spline.design/S7MUmN2u6mJCyh4i/scene.splinecode"
        />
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
