import { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import { 
  Monitor, Mic, Layers, Eye, Accessibility, 
  Terminal, HelpCircle, Server, Zap, Heart,
  MousePointer, Repeat, History, ShieldAlert,
  Bell, Share2, UserCheck, Eye as VisionIcon, ShieldCheck
} from 'lucide-react';

// Data for Problem vs Solution
const problems = [
  {
    id: 1,
    icon: Monitor,
    title: "Computers Are Still Interface-Heavy",
    problem: "Operating a computer requires keyboards, mice, menus, and manual navigation, creating friction.",
    solution: "Aura removes the interface barrier by letting users operate their entire machine using natural voice only."
  },
  {
    id: 2,
    icon: Mic,
    title: "Voice Assistants Are Shallow",
    problem: "Current assistants (Alexa, Siri) cannot truly control your OS or understand what's on your screen.",
    solution: "Aura acts inside the OS, not outside it. It deeply integrates with your system."
  },
  {
    id: 3,
    icon: Layers,
    title: "Productivity Breaks Context",
    problem: "Switching apps, searching, and copy-pasting kills flow and focus.",
    solution: "Aura becomes a spoken operating layer—open apps, edit files, and execute tasks without breaking focus."
  },
  {
    id: 4,
    icon: Eye,
    title: "Assistants Don't \"See\"",
    problem: "When you say \"I'm stuck\", generic tools are blind to your screen and context.",
    solution: "Aura has real-time vision. It sees your screen and understands your actions for context-aware help."
  },
  {
    id: 5,
    icon: Accessibility,
    title: "Accessibility Is An Afterthought",
    problem: "Using a mouse and keyboard is a limitation for many users.",
    solution: "Aura unlocks hands-free computing, making the computer usable with voice alone for true inclusivity."
  },
  {
    id: 6,
    icon: Terminal,
    title: "Automation Is Too Technical",
    problem: "Scripts and configuration make automation inaccessible to most users.",
    solution: "Aura turns automation into conversation. No scripts, just intent: \"Create folder, open VS Code, write file.\""
  },
  {
    id: 7,
    icon: HelpCircle,
    title: "Help Is Reactive",
    problem: "Users are forced to endlessly Google errors or watch tutorials.",
    solution: "Aura is a live companion that sees where you're stuck and guides you in real-time."
  },
  {
    id: 8,
    icon: Server,
    title: "No Local AI OS Layer",
    problem: "Cloud copilots don't control the system or integrate audio + vision + actions.",
    solution: "Aura is a mini local AI OS that lives on your machine to bridge human intent and machine execution."
  },
  {
    id: 9,
    icon: Zap,
    title: "High Latency Actions",
    problem: "The loop of Think → Navigate → Click → Act is too slow.",
    solution: "Aura compresses this to: Think → Speak → Done. Dramatic speed execution."
  },
  {
    id: 10,
    icon: Heart,
    title: "Users Want A Companion",
    problem: "People don't want robotic command tools; they want connection.",
    solution: "Aura is designed as a loyal assistant and responsive presence, not just a chatbot."
  }
];

// Data for Future Enhancements
const enhancements = [
  { icon: MousePointer, title: "Visual Click & Interaction", desc: "Click, scroll, and type like a human." },
  { icon: Repeat, title: "Multi-Step Automation", desc: "Perform complete workflows: search → fill → submit." },
  { icon: History, title: "Context Memory", desc: "Remember screen context to continue tasks smoothly." },
  { icon: ShieldAlert, title: "Safe Action Mode", desc: "Ask confirmation before sensitive actions." },
  { icon: Bell, title: "Background Monitoring", desc: "Notify only when something important happens." },
  { icon: Share2, title: "Cross-App Intelligence", desc: "Seamlessly move data between applications." },
  { icon: UserCheck, title: "Personal Behavior Learning", desc: "Adapt to your specific preferences over time." },
  { icon: VisionIcon, title: "Voice + Vision Fusion", desc: "Understand spoken intent and visual context together." },
  { icon: ShieldCheck, title: "Enterprise Policy Control", desc: "Admin-defined limits on capabilities." }
];

export const ProblemSolution = () => {
  const containerRef = useRef<HTMLElement>(null);
  useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  return (
    <section ref={containerRef} className="relative py-24 bg-black overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-slate-900/40 via-black to-black pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight"
          >
            Why <span className="text-primary">Aura</span>?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-400 max-w-3xl mx-auto"
          >
            Refining the relationship between human intent and machine execution.
          </motion.p>
        </div>

        {/* Problem vs Solution Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-32">
          {problems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group relative bg-slate-900/30 border border-white/5 rounded-2xl p-6 md:p-8 hover:bg-slate-900/50 transition-colors"
            >
              {/* Hover Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl pointer-events-none" />

              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 rounded-xl bg-slate-800/50 text-slate-400 group-hover:text-primary group-hover:bg-primary/10 transition-colors">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                </div>

                <div className="grid grid-cols-1 gap-6">
                  {/* The Problem */}
                  <div className="pl-4 border-l-2 border-slate-700/50">
                    <h4 className="text-sm font-medium text-red-400/80 mb-1 uppercase tracking-wider">The Friction</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">{item.problem}</p>
                  </div>

                  {/* The Aura Solution */}
                  <div className="pl-4 border-l-2 border-primary">
                    <h4 className="text-sm font-medium text-primary mb-1 uppercase tracking-wider">The Aura Way</h4>
                    <p className="text-slate-200 text-sm leading-relaxed font-medim shadow-black drop-shadow-lg">
                      {item.solution}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Investor Summary Block */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative rounded-3xl bg-gradient-to-br from-slate-900 to-black border border-slate-800 p-8 md:p-12 text-center mb-32 shadow-2xl overflow-hidden"
        >
          <div className="absolute inset-0 bg-primary/5 blur-3xl" />
          <h3 className="relative z-10 text-2xl md:text-3xl font-bold text-white mb-6 leading-relaxed">
            "Aura transforms the computer from a tool you operate into an intelligence that listens, sees, understands, and acts — entirely through voice."
          </h3>
          <div className="relative z-10 w-24 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        {/* Future Roadmap */}
        <div className="relative">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Future Horizons</h2>
            <p className="text-slate-400">The roadmap to a fully autonomous operating layer.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {enhancements.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, border: '1px solid rgba(255,255,255,0.05)' }}
                whileInView={{ opacity: 1, border: '1px solid rgba(0, 212, 200, 0.2)' }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-black/40 backdrop-blur-sm p-6 rounded-xl hover:bg-slate-900/40 transition-all group"
              >
                <div className="flex items-center gap-4 mb-3">
                  <div className="text-slate-500 group-hover:text-primary transition-colors">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-lg font-medium text-slate-200 group-hover:text-white transition-colors">{item.title}</h4>
                </div>
                <p className="text-sm text-slate-500 group-hover:text-slate-400 transition-colors pl-9">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Closing Vision */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-32"
        >
          <p className="text-2xl md:text-4xl font-light text-slate-400 max-w-4xl mx-auto leading-normal">
            "We are not building another assistant. <br />
            <span className="text-white font-medium">We are building the operating layer between humans and machines.</span>"
          </p>
        </motion.div>

      </div>
    </section>
  );
};
