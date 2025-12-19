import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Users, Heart, Rocket, Code2, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';

const teamMembers = [
  {
    name: "Pranav Ausekar",
    role: "Frontend Developer",
    image: "/assets/pranav.jpeg",
    bio: "Built fast, responsive, and user-friendly interfaces for the Aura application.",
  },
  {
    name: "Jivraj Kashid",
    role: "Software Engineer",
    image: "/assets/jivraj.jpeg",
    bio: "Connected frontend features with backend systems to deliver a smooth user experience.",
  },
  {
    name: "Hemangi Jadhav",
    role: "Software Engineer",
    image: "/assets/Hemangi.jpeg",
    bio: "Focused on application logic, data handling, and keeping the system secure.",
  },
  {
    name: "Prashant Nashte",
    role: "Business Analyst",
    image: "/assets/prashant.png",
    bio: "Worked on understanding user needs and turning ideas into clear product requirements.",
  },
  {
    name: "Siddhi Lawand",
    role: "UX Designer",
    image: "/assets/siddhi.jpeg",
    bio: "Designed intuitive user flows and improves usability across the Aura platform.",
  },
  {
    name: "Suraj Ingle",
    role: "Software Engineer",
    image: "/assets/suraj.jpeg",
    bio: "Developed reliable frontend for Aura and ensures smooth communication between components.",
  },
  {
    name: "Umesh Pawar",
    role: "AI Engineer",
    image: "/assets/umesh.jpeg",
    bio: "Developed AI logic that powers Aura’s voice, vision, and actions.",
  }
];


const SpotlightCard: React.FC<{
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
}> = ({ children, className = "", glowColor = "rgba(0,212,200,0.15)" }) => {
  const divRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const div = divRef.current;
    const rect = div.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`relative rounded-3xl border border-white/5 bg-slate-900/40 backdrop-blur-xl overflow-hidden transition-all duration-500 hover:border-white/10 hover:bg-slate-900/60 ${className}`}
    >
      {/* Spotlight gradient effect */}
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-500"
        style={{
          opacity,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, ${glowColor}, transparent 40%)`,
        }}
      />
      <div className="relative h-full">{children}</div>
    </div>
  );
};

export const TeamWork: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setItemsPerPage(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerPage(2);
      } else {
        setItemsPerPage(3);
      }
    };

    handleResize(); // Initial check
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const nextSlide = () => {
    setCurrentIndex((prev) => Math.min(prev + itemsPerPage, teamMembers.length - itemsPerPage));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => Math.max(prev - itemsPerPage, 0));
  };

  return (
    <section id="team" ref={containerRef} className="relative py-24 bg-black overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(0,212,200,0.03)_0%,transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(0,138,127,0.03)_0%,transparent_50%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20 mb-6">
              <Users size={14} className="text-primary-light" />
              <span className="text-xs font-bold text-primary-light uppercase tracking-widest">The Minds Behind Aura</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tighter leading-none">
              A Culture of <span className="text-primary-light italic">Collaboration</span>
            </h2>
            <p className="text-xl text-slate-400 mb-12 leading-relaxed">
              Aura wasn't built in a vacuum. It's the result of intense collaboration, late-night breakthroughs, and a shared vision of redefining human-computer interaction.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
              <div className="p-6 rounded-2xl bg-slate-900/40 border border-white/5 backdrop-blur-xl text-left">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary-light mb-4">
                  <Rocket size={24} />
                </div>
                <h4 className="text-white font-bold mb-2">Our Journey</h4>
                <p className="text-sm text-slate-500">From a whiteboard concept to a production-ready ecosystem.</p>
              </div>
              <div className="p-6 rounded-2xl bg-slate-900/40 border border-white/5 backdrop-blur-xl text-left">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary-light mb-4">
                  <Heart size={24} />
                </div>
                <h4 className="text-white font-bold mb-2">Our Mission</h4>
                <p className="text-sm text-slate-500">Humanizing technology through intuitive, invisible design.</p>
              </div>
            </div>
          </motion.div>

          <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Carousel Container */}
            <div className="overflow-hidden">
              <motion.div
                className="flex gap-6"
                animate={{
                  x: `-${currentIndex * (100 / itemsPerPage)}%`
                }}
                transition={{
                  duration: 0.8,
                  ease: "easeInOut"
                }}
              >
                {teamMembers.map((member, i) => (
                  <motion.div
                    key={i}
                    className="flex-shrink-0 w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
                  >
                    <SpotlightCard className="group flex flex-col gap-6 p-6 h-full" glowColor="rgba(182, 230, 51, 0.4)">
                      <div className="flex items-center gap-5">
                        <div className="relative flex-shrink-0">
                          <div className="w-32 h-32 rounded-2xl overflow-hidden border-2 border-primary/20 group-hover:border-primary transition-colors">
                            <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                          </div>
                          <div className="absolute -bottom-1 -right-1 bg-primary text-black w-5 h-5 rounded-lg flex items-center justify-center">
                            <Sparkles size={10} />
                          </div>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-white mb-0.5 group-hover:text-primary-light transition-colors">{member.name}</h3>
                          <p className="text-xs text-primary-light/80 font-medium">{member.role}</p>
                        </div>
                      </div>
                      <p className="text-sm text-slate-400 leading-relaxed line-clamp-2 mt-4">{member.bio}</p>
                    </SpotlightCard>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Navigation Buttons */}
            <div className="absolute top-1/2 -translate-y-1/2 left-0 -ml-4 md:-ml-12 z-20">
              <button
                onClick={prevSlide}
                disabled={currentIndex === 0}
                className="p-3 rounded-full bg-slate-900/50 border border-white/10 text-white backdrop-blur-md hover:bg-primary hover:text-black disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-300"
              >
                <ChevronLeft size={24} />
              </button>
            </div>
            <div className="absolute top-1/2 -translate-y-1/2 right-0 -mr-4 md:-mr-12 z-20">
              <button
                onClick={nextSlide}
                disabled={currentIndex >= teamMembers.length - itemsPerPage}
                className="p-3 rounded-full bg-slate-900/50 border border-white/10 text-white backdrop-blur-md hover:bg-primary hover:text-black disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-300"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </div>
        </div>

        {/* Collaboration Summary Quote */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative mt-20 p-12 rounded-[3rem] bg-gradient-to-br from-slate-900/80 to-slate-950/80 border border-white/10 text-center overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
          <Code2 size={48} className="mx-auto text-primary-light opacity-20 mb-8" />
          <p className="text-2xl md:text-4xl font-black text-white italic tracking-tight max-w-4xl mx-auto leading-tight mb-8">
            "We didn't just build a tool; we reimagined the intimacy between <span className="text-primary-light">human intent</span> and machine execution."
          </p>
          <div className="w-20 h-1 bg-primary/30 mx-auto" />
        </motion.div>

      </div>

      {/* Criterion Label */}
      <div className="sticky bottom-4 z-[9999] group cursor-pointer ml-auto mr-5 w-fit">
        <div className="flex items-center gap-2 px-4 py-1 rounded-full bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 shadow-[0_0_15px_rgba(0,138,127,0.1)] transition-all duration-500 ease-out group-hover:scale-105 group-hover:bg-slate-900/80 group-hover:border-primary/50 group-hover:shadow-[0_0_30px_rgba(0,138,127,0.4)]">
          <div className="transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110">
            <Users className="w-6 h-6 text-primary-light drop-shadow-[0_0_8px_rgba(0,138,127,0.5)]" />
          </div>
          <span className="text-lg font-bold tracking-[0.2em] bg-gradient-to-r from-white via-primary-light to-slate-300 bg-clip-text text-transparent drop-shadow-[0_0_5px_rgba(0,138,127,0.5)] transition-all duration-500 group-hover:drop-shadow-[0_0_12px_rgba(0,138,127,0.8)] group-hover:tracking-[0.25em]">
            Teamwork
          </span>
        </div>
      </div>
    </section>
  );
};
