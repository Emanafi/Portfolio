import { motion } from 'framer-motion';
import { Button } from './ui/Button';
import { Download, ArrowRight, Code2, Sparkles, Zap } from 'lucide-react';
import { Tilt } from 'react-tilt';

const stats = [
  { label: 'Years Experience', value: '6+', icon: Code2, color: 'text-editor-accent' },
  { label: 'Major Projects', value: '20+', icon: Sparkles, color: 'text-editor-secondary' },
  { label: 'Technologies', value: '40+', icon: Zap, color: 'text-editor-success' },
];

export const About = () => {

  return (
    <motion.section
      className="min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-12 relative overflow-x-hidden about-section"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="w-full max-w-full z-10 overflow-hidden" style={{ maxWidth: '100vw' }}>
        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8 xl:gap-12 items-start mb-12 w-full max-w-full overflow-hidden">
          {/* Left: Code Block */}
          <div className="min-h-[340px] sm:min-h-[400px] md:min-h-[480px] w-full max-w-full overflow-hidden">
            <Tilt options={{ max: 5, scale: 1.02, speed: 300 }}>
              <motion.div
                className="relative group w-full h-full"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
              {/* Glassmorphism container */}
              <div className="absolute inset-0 bg-gradient-to-br from-editor-accent/20 via-editor-secondary/10 to-transparent rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500" />
              
              <div className="relative bg-editor-surface/80 backdrop-blur-xl rounded-2xl p-3 sm:p-4 md:p-6 lg:p-8 border border-editor-accent/20 shadow-2xl overflow-hidden min-h-[340px] sm:min-h-[400px] md:min-h-[480px] w-full max-w-full">
                {/* Window controls */}
                <div className="flex items-center gap-2 mb-6">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500 hover:brightness-125 transition-all cursor-pointer" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500 hover:brightness-125 transition-all cursor-pointer" />
                    <div className="w-3 h-3 rounded-full bg-green-500 hover:brightness-125 transition-all cursor-pointer" />
                  </div>
                  <span className="ml-4 font-mono text-xs text-editor-text-secondary truncate">About.tsx</span>
                  <div className="ml-auto flex items-center gap-2">
                    <Code2 className="w-4 h-4 text-editor-accent animate-pulse" />
                  </div>
                </div>

                {/* Line numbers and code */}
                <div className="flex gap-1 sm:gap-2 md:gap-3 lg:gap-4 w-full max-w-full overflow-x-auto scrollbar-thin">
                  {/* Line numbers - show lines 1-15 */}
                  <div className="font-mono text-xs sm:text-xs md:text-sm text-editor-text-secondary/40 select-none flex-shrink-0 leading-[1.1rem] sm:leading-[1.25rem] md:leading-[1.5rem] pr-1 sm:pr-2 sticky left-0 bg-editor-surface/80 backdrop-blur-sm">
                    {Array.from({ length: 15 }, (_, i) => (
                      <div key={i} className="text-right h-[1.1rem] sm:h-[1.25rem] md:h-[1.5rem]">
                        {i + 1}
                      </div>
                    ))}
                  </div>

                  {/* Code content */}
                  <div className="flex-1 min-w-0">
                    <div className="font-mono text-xs sm:text-xs md:text-sm overflow-x-auto">
                      <div className="text-editor-text">
                        <div>
                          <span className="text-editor-secondary">const</span>{' '}
                          <span className="text-editor-text">elpi</span>{' '}
                          <span className="text-editor-accent">=</span>{' '}
                          <span className="text-editor-accent">{'{'}</span>
                        </div>
                        <div className="ml-2">
                          <span className="text-editor-text-secondary">name:</span>{' '}
                          <span className="text-editor-success">"Elpi Manafi"</span>,
                        </div>
                        <div className="ml-2">
                          <span className="text-editor-text-secondary">role:</span>{' '}
                          <span className="text-editor-success">"Principal Software Engineer"</span>,
                        </div>
                        <div className="ml-2">
                          <span className="text-editor-text-secondary">specialties:</span>{' '}
                          <span className="text-editor-accent">[</span>
                        </div>
                        <div className="ml-4">
                          <span className="text-editor-success">"Frontend Architecture"</span>,
                        </div>
                        <div className="ml-4">
                          <span className="text-editor-success">"AI/ML Integration"</span>,
                        </div>
                        <div className="ml-4">
                          <span className="text-editor-success">"RAG Systems"</span>
                        </div>
                        <div className="ml-2">
                          <span className="text-editor-accent">]</span>,
                        </div>
                        <div className="ml-2">
                          <span className="text-editor-text-secondary">currentFocus:</span>{' '}
                          <span className="text-editor-success">"Building intelligent, scalable web applications"</span>,
                        </div>
                        <div className="ml-2">
                          <span className="text-editor-text-secondary">location:</span>{' '}
                          <span className="text-editor-success">"San Jose, CA"</span>,
                        </div>
                        <div className="ml-2">
                          <span className="text-editor-text-secondary">contact:</span>{' '}
                          <span className="text-editor-accent">{'{'}</span>
                        </div>
                        <div className="ml-4">
                          <span className="text-editor-text-secondary">email:</span>{' '}
                          <span className="text-editor-success">"elpi.manafi@gmail.com"</span>,
                        </div>
                        <div className="ml-4">
                          <span className="text-editor-text-secondary">linkedin:</span>{' '}
                          <span className="text-editor-success">"linkedin.com/in/elpimanafi"</span>,
                        </div>
                        <div className="ml-4">
                          <span className="text-editor-text-secondary">github:</span>{' '}
                          <span className="text-editor-success">"github.com/emanafi"</span>
                        </div>
                        <div className="ml-2">
                          <span className="text-editor-accent">{'}'}</span>
                        </div>
                        <div>
                          <span className="text-editor-accent">{'}'}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
            </Tilt>
          </div>

          {/* Right: Introduction */}
          <motion.div
            className="space-y-6 sm:space-y-8 min-h-[340px] sm:min-h-[400px] md:min-h-[480px] flex flex-col justify-center w-full max-w-full overflow-hidden"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <div>
              <motion.div
                className="inline-block mb-4 max-w-full"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.6, type: 'spring' }}
              >
                <span className="px-3 sm:px-4 py-2 bg-gradient-to-r from-editor-accent/20 to-editor-secondary/20 border border-editor-accent/30 rounded-full text-xs sm:text-sm font-mono text-editor-accent break-words overflow-wrap-anywhere">
                  👋 Available for new opportunities
                </span>
              </motion.div>

              <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-7xl font-bold text-editor-text mb-4 sm:mb-6 leading-tight break-words overflow-wrap-anywhere">
                Hi, I'm{' '}
                <span className="relative inline-block">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-editor-accent via-editor-secondary to-editor-accent bg-[length:200%_auto] animate-gradient">
                    Elpi Manafi
                  </span>
                  <motion.span
                    className="absolute -bottom-1 sm:-bottom-2 left-0 right-0 h-0.5 sm:h-1 bg-gradient-to-r from-editor-accent to-editor-secondary rounded-full"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                  />
                </span>
              </h1>

              <p className="text-sm sm:text-base md:text-xl lg:text-2xl text-editor-text-secondary leading-relaxed break-words overflow-wrap-anywhere">
                A <span className="text-editor-accent font-semibold">Principal Software Engineer</span> specializing 
                in building intelligent, scalable web applications. I design frontend systems, integrate AI/ML 
                solutions, and collaborate with teams to deliver exceptional user experiences.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full">
              <Button
                variant="primary"
                onClick={() => {
                  document.querySelector('[data-section="projects"]')?.click();
                }}
                className="flex items-center justify-center gap-2 group w-full sm:w-auto"
              >
                View Projects
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                variant="outline"
                href="/Elpi_Resume.pdf"
                download="Elpi_Manafi_Resume.pdf"
                className="flex items-center justify-center gap-2 group w-full sm:w-auto"
              >
                <Download className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" />
                Download Resume
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Tilt key={index} options={{ max: 10, scale: 1.05 }}>
                <motion.div
                  className="relative group cursor-pointer"
                  whileHover={{ y: -5 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  {/* Glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-editor-accent/20 to-editor-secondary/20 rounded-xl blur-xl group-hover:blur-2xl transition-all duration-300 opacity-0 group-hover:opacity-100" />
                  
                  <div className="relative bg-editor-surface/50 backdrop-blur-sm border border-editor-text-secondary/20 group-hover:border-editor-accent/50 rounded-xl p-6 transition-all duration-300">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`p-3 bg-editor-bg rounded-lg ${stat.color}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <motion.div
                        className="text-editor-accent"
                        animate={{ rotate: [0, 360] }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      >
                        <Sparkles className="w-4 h-4 opacity-50" />
                      </motion.div>
                    </div>
                    <div className="text-4xl font-bold text-editor-text mb-2 font-mono">
                      {stat.value}
                    </div>
                    <div className="text-editor-text-secondary text-sm">
                      {stat.label}
                    </div>
                  </div>
                </motion.div>
              </Tilt>
            );
          })}
        </motion.div>
      </div>
    </motion.section>
  );
};
