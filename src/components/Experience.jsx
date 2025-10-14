import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { ChevronDown, ChevronUp, Briefcase, TrendingUp } from 'lucide-react';
import { Card } from './ui/Card';
import { experience } from '../data/experience';
import { Tilt } from 'react-tilt';

const RoleCard = ({ role, index }) => {
  const [isExpanded, setIsExpanded] = useState(index === 0);

  // Extract metrics from highlights
  const extractMetrics = (highlight) => {
    const metrics = highlight.match(/(\d+[x%+]|\$[\d,]+)/g);
    if (metrics) {
      return (
        <span>
          {highlight.split(/(\d+[x%+]|\$[\d,]+)/).map((part, i) => {
            if (metrics.includes(part)) {
              return (
                <span key={i} className="text-editor-success font-bold relative">
                  {part}
                  <motion.span
                    className="absolute inset-0 bg-editor-success/20 rounded blur-sm"
                    animate={{ opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </span>
              );
            }
            return part;
          })}
        </span>
      );
    }
    return highlight;
  };

  return (
    <motion.div
      className="relative pl-6 mb-6"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      {/* Timeline dot */}
      <div className="absolute left-0 top-2">
        <motion.div
          className="w-3 h-3 rounded-full bg-editor-accent border-2 border-editor-bg"
          whileHover={{ scale: 1.5 }}
          animate={{ 
            boxShadow: [
              '0 0 0 0 rgba(59, 130, 246, 0.4)',
              '0 0 0 10px rgba(59, 130, 246, 0)',
            ]
          }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </div>

      {/* Vertical line */}
      <div className="absolute left-[5px] top-5 bottom-0 w-0.5 bg-gradient-to-b from-editor-accent/50 to-transparent" />

      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full text-left group focus:outline-none focus:ring-2 focus:ring-editor-accent rounded-lg p-3 -ml-3 hover:bg-editor-bg/30 transition-colors"
        aria-expanded={isExpanded}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <h3 className="text-lg md:text-xl font-semibold text-editor-text group-hover:text-editor-accent transition-colors">
              {role.title}
            </h3>
            <p className="text-xs md:text-sm text-editor-text-secondary font-mono mt-1 flex items-center gap-2">
              <TrendingUp className="w-3 h-3" />
              {role.period}
            </p>
          </div>
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
            className="flex-shrink-0"
          >
            {isExpanded ? (
              <ChevronUp className="w-5 h-5 text-editor-accent" />
            ) : (
              <ChevronDown className="w-5 h-5 text-editor-text-secondary" />
            )}
          </motion.div>
        </div>
      </button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <ul className="mt-4 space-y-3 pl-3">
              {role.highlights.map((highlight, i) => (
                <motion.li
                  key={i}
                  className="flex gap-3 text-editor-text-secondary leading-relaxed"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <span className="text-editor-accent mt-1 flex-shrink-0">▹</span>
                  <span>{extractMetrics(highlight)}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export const Experience = () => {
  return (
    <motion.section
      className="min-h-screen p-6 lg:p-12 relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-8 md:mb-12"
        >
          <div className="flex items-center gap-3 md:gap-4 mb-4">
            <Briefcase className="w-8 h-8 md:w-10 md:h-10 text-editor-accent" />
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-editor-text">
              <span className="text-editor-accent font-mono">Experience</span>
            </h2>
          </div>
          <p className="text-editor-text-secondary text-base md:text-lg">
            My professional journey in software engineering
          </p>
        </motion.div>

        <div className="space-y-8">
          {experience.map((company, companyIndex) => (
            <Tilt key={company.company} options={{ max: 3, scale: 1.01 }}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: companyIndex * 0.2 }}
              >
                <div className="relative group">
                  {/* Glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-editor-accent/20 via-editor-secondary/10 to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500" />
                  
                  <div className="relative glass-strong rounded-2xl p-4 md:p-8 transition-all duration-300">
                    {/* Company Header */}
                    <div className="flex items-start gap-4 md:gap-6 mb-6 md:mb-8 pb-6 md:pb-8 border-b border-editor-text-secondary/20">
                      <div className="relative group/logo">
                        {/* Logo container */}
                        <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-editor-bg to-editor-surface rounded-xl flex items-center justify-center overflow-hidden border-2 border-editor-text-secondary/20 group-hover/logo:border-editor-accent/50 transition-all p-3">
                          {company.logo ? (
                            <img 
                              src={company.logo} 
                              alt={`${company.company} logo`}
                              className="w-full h-full object-contain"
                            />
                          ) : (
                            <span className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-editor-accent to-editor-secondary">
                              {company.company.charAt(0)}
                            </span>
                          )}
                        </div>
                        
                        {/* Animated ring */}
                        <motion.div
                          className="absolute inset-0 rounded-xl border-2 border-editor-accent opacity-0 group-hover/logo:opacity-100"
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      </div>

                      <div className="flex-1">
                        <h3 className="text-2xl md:text-3xl font-bold text-editor-text mb-2">
                          {company.company}
                        </h3>
                        <div className="flex items-center gap-2 text-editor-text-secondary font-mono text-xs md:text-sm">
                          <div className="w-2 h-2 bg-editor-success rounded-full animate-pulse" />
                          <span>
                            {company.roles.length} role{company.roles.length > 1 ? 's' : ''}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Roles Timeline */}
                    <div className="relative">
                      {company.roles.map((role, roleIndex) => (
                        <RoleCard
                          key={roleIndex}
                          role={role}
                          index={roleIndex}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </Tilt>
          ))}
        </div>
      </div>
    </motion.section>
  );
};
