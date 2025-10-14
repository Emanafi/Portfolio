import { motion } from 'framer-motion';
import { User, Briefcase, Rocket, Zap, Mail, X, Menu, Activity } from 'lucide-react';
import { useState, useEffect } from 'react';

const sections = [
  { id: 'about', name: 'About.tsx', icon: User, emoji: '👤', color: 'text-editor-accent' },
  { id: 'experience', name: 'Experience.ts', icon: Briefcase, emoji: '💼', color: 'text-editor-secondary' },
  { id: 'projects', name: 'Projects.tsx', icon: Rocket, emoji: '🚀', color: 'text-editor-success' },
  { id: 'skills', name: 'Skills.json', icon: Zap, emoji: '⚡', color: 'text-yellow-500' },
  { id: 'contact', name: 'Contact.tsx', icon: Mail, emoji: '📧', color: 'text-pink-500' },
];

export const Sidebar = ({ activeSection, setActiveSection }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hasInitiallyLoaded, setHasInitiallyLoaded] = useState(false);

  // Track initial load
  useEffect(() => {
    setHasInitiallyLoaded(true);
  }, []);

  const SidebarContent = () => (
    <div className="flex flex-col h-full relative">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-editor-accent/5 via-editor-secondary/5 to-transparent pointer-events-none" />
      
      {/* Header */}
      <div className="relative p-6 border-b border-editor-text-secondary/20">
        <div className="flex items-center gap-3 mb-2">
          <motion.div
            className="w-10 h-10 rounded-lg bg-gradient-to-br from-editor-accent to-editor-secondary flex items-center justify-center"
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-white font-bold text-lg">EM</span>
          </motion.div>
          <div>
            <h2 className="text-sm font-bold text-editor-text">Elpi Manafi</h2>
            <p className="text-xs text-editor-text-secondary font-mono">Portfolio</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-editor-text-secondary">
          <Activity className="w-3 h-3 text-editor-success animate-pulse" />
          <span className="font-mono">Explorer</span>
        </div>
      </div>

      {/* File List */}
      <nav className="flex-1 p-3 relative overflow-y-auto" role="navigation" aria-label="Portfolio sections">
        <motion.ul 
          className="space-y-2"
          initial={!hasInitiallyLoaded ? "hidden" : false}
          animate={!hasInitiallyLoaded ? "visible" : false}
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.1
              }
            }
          }}
        >
          {sections.map((section, index) => {
            const Icon = section.icon;
            const isActive = activeSection === section.id;
            
            return (
              <motion.li
                key={section.id}
                initial={!hasInitiallyLoaded ? { opacity: 0, x: -20 } : false}
                animate={!hasInitiallyLoaded ? { opacity: 1, x: 0 } : false}
              >
                <motion.button
                  data-section={section.id}
                  onClick={() => {
                    setActiveSection(section.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`relative w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-editor-accent group ${
                    isActive
                      ? 'bg-gradient-to-r from-editor-accent/20 to-transparent text-editor-accent'
                      : 'text-editor-text hover:bg-editor-surface/50 hover:text-editor-accent'
                  }`}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.98 }}
                  aria-label={`Navigate to ${section.name}`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {/* Active indicator */}
                  {isActive && (
                    <motion.div
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-editor-accent rounded-r-full"
                      layoutId="activeIndicator"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}

                  <motion.span 
                    className="text-xl" 
                    role="img" 
                    aria-label={section.name.split('.')[0]}
                    animate={!hasInitiallyLoaded && isActive ? { scale: [1, 1.2, 1] } : {}}
                    transition={{ duration: 0.3 }}
                  >
                    {section.emoji}
                  </motion.span>
                  
                  <span className="font-mono text-sm flex-1 text-left">
                    {section.name}
                  </span>

                  {/* Icon indicator */}
                  <Icon className={`w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity ${section.color}`} />
                </motion.button>
              </motion.li>
            );
          })}
        </motion.ul>
      </nav>

      {/* Status Bar */}
      <div className="relative p-4 border-t border-editor-text-secondary/20 bg-gradient-to-t from-editor-surface/50 to-transparent backdrop-blur-sm">
        <div className="flex items-center justify-between text-xs font-mono mb-2">
          <div className="flex items-center gap-2">
            <motion.span 
              className="w-2 h-2 bg-editor-success rounded-full"
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [1, 0.5, 1]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className="text-editor-success font-semibold">Ready</span>
          </div>
          <span className="text-editor-text-secondary">
            {sections.find(s => s.id === activeSection)?.name || 'About.tsx'}
          </span>
        </div>
        
        {/* Additional status info */}
        <div className="flex items-center justify-between text-xs text-editor-text-secondary/60">
          <span>v1.0.0</span>
          <span>React 18</span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Menu Button */}
      <motion.button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="lg:hidden fixed top-4 left-4 z-[60] p-3 glass-strong rounded-xl shadow-xl hover:shadow-2xl transition-all group"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Toggle menu"
        aria-expanded={isMobileMenuOpen}
      >
        {isMobileMenuOpen ? (
          <X className="w-6 h-6 text-editor-accent" />
        ) : (
          <Menu className="w-6 h-6 text-editor-text group-hover:text-editor-accent transition-colors" />
        )}
      </motion.button>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block fixed left-0 top-0 h-screen w-64 bg-editor-bg/95 backdrop-blur-xl border-r border-editor-text-secondary/20 z-30 shadow-2xl">
        <SidebarContent />
      </aside>

      {/* Mobile Drawer */}
      <motion.aside
        className="lg:hidden fixed left-0 top-0 h-screen w-64 bg-editor-bg/95 backdrop-blur-xl border-r border-editor-text-secondary/20 z-40 shadow-2xl"
        initial={{ x: '-100%' }}
        animate={{ x: isMobileMenuOpen ? 0 : '-100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
      >
        <SidebarContent />
      </motion.aside>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <motion.div
          className="lg:hidden fixed inset-0 bg-black/70 backdrop-blur-sm z-[35]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  );
};
