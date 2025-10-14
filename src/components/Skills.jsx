import { motion } from 'framer-motion';
import { useState } from 'react';
import { ChevronDown, ChevronUp, Code2, Brain, Database, Wrench } from 'lucide-react';
import { Badge } from './ui/Badge';
import { Card } from './ui/Card';
import { skills } from '../data/skills';
import { Tilt } from 'react-tilt';

const categoryIcons = {
  frontend: { icon: Code2, emoji: '🎨', color: 'text-editor-accent' },
  ai_ml: { icon: Brain, emoji: '🤖', color: 'text-editor-secondary' },
  data_engineering: { icon: Database, emoji: '📊', color: 'text-editor-success' },
  tools: { icon: Wrench, emoji: '🛠️', color: 'text-yellow-500' },
};

const categoryNames = {
  frontend: 'frontend',
  ai_ml: 'ai_ml',
  data_engineering: 'data_engineering',
  tools: 'tools',
};

const SkillCategory = ({ categoryKey, categoryName, data, index }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const IconComponent = categoryIcons[categoryKey]?.icon;
  const iconColor = categoryIcons[categoryKey]?.color;
  const emoji = categoryIcons[categoryKey]?.emoji;

  const categoryColors = {
    frontend: 'default',
    ai_ml: 'purple',
    data_engineering: 'green',
    tools: 'gray',
  };

  return (
    <Tilt options={{ max: 5, scale: 1.01 }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        className="relative group"
      >
        {/* Glow effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-editor-accent/10 via-transparent to-editor-secondary/10 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500" />
        
        <div className="relative glass-strong rounded-xl overflow-hidden">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full flex items-center justify-between p-4 md:p-6 hover:bg-editor-bg/30 transition-colors focus:outline-none focus:ring-2 focus:ring-editor-accent rounded-xl"
            aria-expanded={isExpanded}
          >
            <div className="flex items-center gap-3 md:gap-4">
              <div
                className={`p-2 md:p-3 bg-gradient-to-br from-editor-bg to-editor-surface rounded-lg border border-editor-text-secondary/20 ${iconColor}`}
              >
                {IconComponent && <IconComponent className="w-5 h-5 md:w-6 md:h-6" />}
              </div>
              <div className="text-left">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-lg md:text-xl">{emoji}</span>
                  <h3 className="text-lg md:text-xl font-bold text-editor-text font-mono">
                    "{categoryName}"
                  </h3>
                </div>
                <p className="text-xs md:text-sm text-editor-text-secondary font-mono">
                  {typeof data === 'object' && !Array.isArray(data)
                    ? `${Object.keys(data).length} categories`
                    : `${data.length} skills`}
                </p>
              </div>
            </div>
            <motion.div
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronDown className={`w-6 h-6 ${iconColor}`} />
            </motion.div>
          </button>

          <motion.div
            initial={false}
            animate={{
              height: isExpanded ? 'auto' : 0,
              opacity: isExpanded ? 1 : 0,
            }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6 space-y-6">
              {typeof data === 'object' && !Array.isArray(data) ? (
                // Nested object
                Object.entries(data).map(([subKey, subValue], subIndex) => (
                  <motion.div
                    key={subKey}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: subIndex * 0.05 }}
                    className="pl-4"
                  >
                    <p className="text-editor-text-secondary font-mono text-sm mb-3 flex items-center gap-2">
                      <span className="text-editor-accent">"</span>
                      {subKey}
                      <span className="text-editor-accent">":</span>
                      <span className="text-editor-text-secondary/60">[</span>
                    </p>
                    <div className="flex flex-wrap gap-2 ml-4 mb-2">
                      {Array.isArray(subValue) && subValue.map((skill, skillIndex) => (
                        <Badge
                          key={skillIndex}
                          variant={categoryColors[categoryKey]}
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                    <p className="text-editor-text-secondary/60 font-mono text-sm ml-4">]</p>
                  </motion.div>
                ))
              ) : Array.isArray(data) ? (
                // Array
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="pl-4"
                >
                  <div className="flex flex-wrap gap-2">
                    {data.map((skill, skillIndex) => (
                      <Badge
                        key={skillIndex}
                        variant={categoryColors[categoryKey]}
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </motion.div>
              ) : null}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </Tilt>
  );
};

export const Skills = () => {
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
            <Code2 className="w-8 h-8 md:w-10 md:h-10 text-editor-accent" />
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-editor-text">
              Skills
            </h2>
          </div>
          <p className="text-editor-text-secondary text-base md:text-lg">
            Technologies and tools I work with to build exceptional products
          </p>
        </motion.div>

        {/* Skills Categories */}
        <div className="space-y-6 mb-12">
          {Object.entries(skills).map(([key, value], index) => (
            <SkillCategory
              key={key}
              categoryKey={key}
              categoryName={categoryNames[key]}
              data={value}
              index={index}
            />
          ))}
        </div>

        {/* Summary Stats */}
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          {[
            { value: '15+', label: 'Frontend Tools', color: 'from-editor-accent/30 to-editor-accent/10' },
            { value: '10+', label: 'AI/ML Tech', color: 'from-editor-secondary/30 to-editor-secondary/10' },
            { value: '8+', label: 'Data Tools', color: 'from-editor-success/30 to-editor-success/10' },
            { value: '6+', label: 'Dev Tools', color: 'from-yellow-500/30 to-yellow-500/10' },
          ].map((stat, i) => (
            <Tilt key={i} options={{ max: 15, scale: 1.05 }}>
              <motion.div
                className="relative group"
                whileHover={{ y: -5 }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 + i * 0.1 }}
              >
                {/* Glow */}
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} rounded-xl blur-xl opacity-50 group-hover:opacity-100 transition-all duration-500`} />
                
                <div className="relative glass-strong rounded-xl p-4 sm:p-6 text-center">
                  <motion.div 
                    className="text-2xl sm:text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-editor-accent to-editor-secondary mb-1 sm:mb-2 font-mono"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity, repeatDelay: 2 }}
                  >
                    {stat.value}
                  </motion.div>
                  <div className="text-xs sm:text-sm text-editor-text-secondary">
                    {stat.label}
                  </div>
                </div>
              </motion.div>
            </Tilt>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};
