import { motion } from 'framer-motion';
import { Github, Twitter, Mail, Heart, Send, Globe, Shield, Zap } from 'lucide-react';
import { Logo } from './Logo';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    product: [
      { name: 'Desirability', href: '#robot-showcase' },
      { name: 'Usability', href: '#presentation' },
      { name: 'Technical Excellence', href: '#architecture' },
      { name: 'Viability', href: '#business-model' },
      { name: 'Teamwork', href: '#team' },
    ],
    resources: [
      { name: 'Documentation', href: '#' },
      { name: 'System Status', href: '#' },
      { name: 'Community', href: '#' },
      { name: 'Roadmap', href: '#future' }
    ],
    legal: [
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
      { name: 'Cookie Policy', href: '#' },
      { name: 'Security', href: '#' }
    ]
  };

  const socialLinks = [
    { icon: <Github size={20} />, href: '#', label: 'GitHub', color: 'hover:text-white hover:border-white/50' },
    { icon: <Twitter size={20} />, href: '#', label: 'Twitter', color: 'hover:text-blue-400 hover:border-blue-400/50' },
    { icon: <Mail size={20} />, href: 'mailto:support@aura-ai.com', label: 'Email', color: 'hover:text-primary-light hover:border-primary-light/50' }
  ];

  return (
    <footer className="relative bg-black pt-32 pb-12 overflow-hidden">
      {/* Top Edge Aurora Line */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-cyan-500/20 via-purple-500/20 to-transparent blur-sm" />

      {/* Immersive Background Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-[150px] pointer-events-none" />
      
      {/* Animated Scanline Background Effect */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,24,38,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(18,24,38,0.05)_1px,transparent_1px)] bg-[size:100px_100px] pointer-events-none opacity-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">
          
          {/* Brand & Newsletter Section */}
          <div className="lg:col-span-5 space-y-12">
            <div className="space-y-6">
              <div 
                className="flex items-center gap-4 cursor-pointer group w-fit" 
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              >
                <div className="relative">
                  <Logo className="w-14 h-10 drop-shadow-[0_0_15px_rgba(0,255,240,0.3)] group-hover:drop-shadow-[0_0_20px_rgba(0,255,240,0.5)] transition-all duration-500" />
                  <div className="absolute inset-0 bg-primary/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <span 
                  className="text-4xl font-black tracking-tighter text-transparent bg-clip-text"
                  style={{
                    backgroundImage: 'linear-gradient(135deg, #00FFF0 0%, #4DB6AC 50%, #A855F7 100%)',
                    filter: 'drop-shadow(0 0 20px rgba(0,255,240,0.2))'
                  }}
                >
                  AURA
                </span>
              </div>
              <p className="text-lg text-slate-400 max-w-md leading-relaxed font-medium">
                The next evolution of human-computer interaction. An intelligent operating layer that <span className="text-primary-light">sees, hears, and acts</span> with pure presence.
              </p>
            </div>
            
            {/* Premium Newsletter */}
            <div className="space-y-5 p-8 rounded-[2rem] bg-slate-900/40 backdrop-blur-3xl border border-white/5 relative group overflow-hidden">
               <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
               <h4 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
                 <Zap size={14} className="text-primary" />
                 Get Early Access
               </h4>
               <div className="flex flex-col sm:flex-row gap-3 relative z-10">
                <div className="relative flex-1">
                  <input 
                    type="email" 
                    placeholder="Enter your system ID (email)" 
                    className="w-full bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-slate-200 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-slate-600 font-mono text-sm backdrop-blur-md"
                  />
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-gradient-to-r from-primary-dark to-primary text-slate-950 px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:from-primary hover:to-primary-light transition-all shadow-xl shadow-primary-dark/20 flex items-center justify-center gap-2"
                >
                  Join <Send size={16} />
                </motion.button>
              </div>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest pl-1">
                Security-first • Zero-spam • encrypted
              </p>
            </div>

            {/* Social Icons */}
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ y: -5, scale: 1.1 }}
                  className={`w-12 h-12 rounded-2xl bg-slate-900/50 backdrop-blur-xl border border-white/10 flex items-center justify-center text-slate-400 transition-all duration-300 ${social.color} hover:bg-slate-800/80 shadow-lg`}
                  aria-label={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links Grid Section */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-12 pt-4">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category} className="space-y-8">
                <h3 className="text-xs font-black text-slate-500 uppercase tracking-[0.3em] pb-2 border-b border-white/5">{category}</h3>
                <ul className="space-y-4">
                  {links.map((link) => (
                    <li key={link.name}>
                      <motion.a
                        href={link.href}
                        whileHover={{ x: 5 }}
                        className="text-slate-400 hover:text-primary-light transition-colors text-sm font-medium flex items-center gap-2 group"
                      >
                        <div className="w-1.5 h-px bg-primary/0 group-hover:bg-primary transition-all duration-300" />
                        {link.name}
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            
            {/* System Status Mockup */}
            <div className="col-span-2 md:col-span-1">
               <div className="p-6 rounded-3xl bg-slate-900/20 border border-white/5 space-y-4">
                  <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest">System Status</h4>
                  <div className="space-y-3">
                     {[
                       { label: 'Neural Core', status: 'Online', color: 'bg-green-500' },
                       { label: 'Vision Engine', status: 'Active', color: 'bg-green-500' },
                       { label: 'Cloud Sync', status: '99.9%', color: 'bg-primary' }
                     ].map((item, i) => (
                       <div key={i} className="flex items-center justify-between text-[11px] font-bold">
                          <span className="text-slate-400">{item.label}</span>
                          <div className="flex items-center gap-2">
                             <div className={`w-1.5 h-1.5 rounded-full ${item.color} animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.4)]`} />
                             <span className="text-white">{item.status}</span>
                          </div>
                       </div>
                     ))}
                  </div>
               </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar Styling */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest flex items-center gap-2 leading-none">
              © {currentYear} Aura AI Inc.
            </p>
            <div className="h-4 w-px bg-white/10 hidden md:block" />
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
              Made with <Heart size={14} className="text-red-500 fill-red-500/20 animate-pulse" /> By Loahgad Alphas.
            </p>
          </div>

          <div className="flex gap-8">
             {[
               { icon: <Globe size={14} />, label: 'Global' },
               { icon: <Shield size={14} />, label: 'Secure' },
               { icon: <Zap size={14} />, label: 'Optimized' }
             ].map((badge, i) => (
               <div key={i} className="flex items-center gap-2 text-[10px] font-black text-slate-600 uppercase tracking-widest">
                  {badge.icon}
                  {badge.label}
               </div>
             ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
