import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Users, Heart, Rocket, Code2, Sparkles, Github, Twitter } from 'lucide-react';

const teamMembers = [
  {
    name: "Suraj Ingale",
    role: "Lead Architect & AI Engineer",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&h=200&auto=format&fit=crop",
    bio: "Visionary behind Aura's core architecture and multimodal engine.",
    social: { github: "#", twitter: "#", linkedin: "#" }
  },
  {
    name: "Alex Chen",
    role: "UI Interaction Designer",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&h=200&auto=format&fit=crop",
    bio: "Crafting the seamless, futuristic interface that defines the Aura experience.",
    social: { github: "#", twitter: "#", linkedin: "#" }
  },
  {
    name: "Elena Rodriguez",
    role: "Core Systems Developer",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=200&h=200&auto=format&fit=crop",
    bio: "Bridging the gap between front-end elegance and system-level performance.",
    social: { github: "#", twitter: "#", linkedin: "#" }
  },
  {
    name: "Marcus Thorne",
    role: "LLM Operations",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&h=200&auto=format&fit=crop",
    bio: "Optimizing neural pathways and model responsiveness for real-time speed.",
    social: { github: "#", twitter: "#", linkedin: "#" }
  },
  {
    name: "Sarah Jenkins",
    role: "Product Strategy",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&h=200&auto=format&fit=crop",
    bio: "Defining the roadmap and industry-standard security protocols.",
    social: { github: "#", twitter: "#", linkedin: "#" }
  },
  {
    name: "David Kim",
    role: "Voice Process Engineer",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&h=200&auto=format&fit=crop",
    bio: "Perfecting the low-latency audio capture and processing pipeline.",
    social: { github: "#", twitter: "#", linkedin: "#" }
  },
  {
    name: "Jordan Lee",
    role: "DevOps & Cloud",
    image: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?q=80&w=200&h=200&auto=format&fit=crop",
    bio: "Ensuring 99.9% uptime and global scalability for the Aura ecosystem.",
    social: { github: "#", twitter: "#", linkedin: "#" }
  }
];

export const TeamWork: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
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
              Aura wasn't built in a vacuum. It's the result of months of intense collaboration, late-night breakthroughs, and a shared vision of redefining human-computer interaction.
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
            {teamMembers.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative flex flex-col gap-6 p-6 rounded-3xl bg-slate-900/30 border border-white/5 backdrop-blur-2xl hover:bg-slate-900/50 hover:border-primary/30 transition-all duration-500"
              >
                <div className="flex items-center gap-5">
                  <div className="relative flex-shrink-0">
                    <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-primary/20 group-hover:border-primary transition-colors">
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
                  <div className="flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Github size={14} className="text-slate-500 hover:text-white cursor-pointer" />
                    <Twitter size={14} className="text-slate-500 hover:text-white cursor-pointer" />
                  </div>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed line-clamp-2">{member.bio}</p>
              </motion.div>
            ))}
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
