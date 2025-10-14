import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const codeSnippets = [
  'const',
  'function',
  '=>',
  '{}',
  '[]',
  'React',
  'AI',
  'ML',
  '</>',
  'async',
  'await',
  'return',
  'import',
  'export',
  'useState',
  'useEffect',
  'API',
  'data',
  'map',
  'filter',
  'reduce',
  'forEach',
  'Promise',
  'resolve',
  'reject',
  'try',
  'catch',
  'throw',
  'JSON',
  'parse',
  'stringify',
  'null',
  'undefined',
  'let',
  'var',
  'new',
  'class',
  'extends',
  'constructor',
  'super',
  'props',
  'state',
  'context',
  'hook',
  'memo',
  'callback',
  'useMemo',
  'useCallback',
  'useContext',
  'useRef',
  'useReducer',
  'setTimeout',
  'setInterval',
  'clearTimeout',
  'fetch',
  'axios',
  'GraphQL',
  'REST',
  'token',
  'auth',
  'middleware',
  'Node',
  'Express',
  'server',
  'client',
  'frontend',
  'backend',
  'dataset',
  'embedding',
  'prompt',
  'vector',
  'inference',
];

export const AnimatedBackground = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [activeSnippets, setActiveSnippets] = useState([]);

  // Generate non-overlapping positions using a grid system
  const generatePositions = (count) => {
    // Create a grid (4 columns x 3 rows for 12 items, or 3x2 for 6 items)
    const cols = count === 6 ? 3 : 4;
    const rows = count === 6 ? 2 : 3;
    
    // Create all possible grid cells
    const cells = [];
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        cells.push({ row, col });
      }
    }
    
    // Shuffle cells to randomize placement
    const shuffled = cells.sort(() => Math.random() - 0.5).slice(0, count);
    
    return shuffled.map(({ row, col }) => ({
      text: codeSnippets[Math.floor(Math.random() * codeSnippets.length)],
      key: Math.random(),
      left: (col / cols) * 100 + (Math.random() * 15 + 5), // Add some random offset within cell
      top: (row / rows) * 100 + (Math.random() * 15 + 10),
      size: 20 + Math.random() * 12,
    }));
  };

  // Initialize snippets
  useEffect(() => {
    const count = window.innerWidth < 768 ? 6 : 12;
    setActiveSnippets(generatePositions(count));
  }, []);

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      
      // Update snippet count on resize
      const count = mobile ? 6 : 12;
      setActiveSnippets(prev => {
        if (prev.length !== count) {
          return generatePositions(count);
        }
        return prev;
      });
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Cycle through snippets every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSnippets(prev => generatePositions(prev.length));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* Animated gradient mesh */}
      <motion.div
        className="absolute inset-0 opacity-40"
        style={{
          background: `radial-gradient(circle at 30% 40%, rgba(59, 130, 246, 0.4) 0%, transparent 50%),
                       radial-gradient(circle at 70% 60%, rgba(139, 92, 246, 0.4) 0%, transparent 50%)`,
        }}
        animate={{
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Enhanced grid overlay */}
      <div 
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: `linear-gradient(rgba(59, 130, 246, 0.8) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(59, 130, 246, 0.8) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Larger, more visible floating orbs */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={`orb-${i}`}
          className="absolute rounded-full blur-2xl"
          style={{
            width: `${400 + i * 80}px`,
            height: `${400 + i * 80}px`,
            background: i % 3 === 0 
              ? 'radial-gradient(circle, rgba(59, 130, 246, 0.25) 0%, transparent 70%)'
              : i % 3 === 1
              ? 'radial-gradient(circle, rgba(139, 92, 246, 0.25) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(16, 185, 129, 0.20) 0%, transparent 70%)',
            left: `${10 + i * 20}%`,
            top: `${10 + i * 15}%`,
          }}
          animate={{
            x: [0, 150, 0],
            y: [0, -100, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 12 + i * 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 1.5,
          }}
        />
      ))}

      {/* Floating geometric shapes - fewer on mobile */}
      {[...Array(isMobile ? 4 : 8)].map((_, i) => (
        <motion.div
          key={`shape-${i}`}
          className="absolute border-2 border-editor-accent/20"
          style={{
            width: `${40 + i * 20}px`,
            height: `${40 + i * 20}px`,
            left: `${Math.random() * 90}%`,
            top: `${Math.random() * 90}%`,
            borderRadius: i % 2 === 0 ? '50%' : '0%',
          }}
          animate={{
            y: [0, -200, 0],
            x: [0, (Math.random() - 0.5) * 100, 0],
            rotate: [0, 360],
            opacity: [0.1, 0.3, 0.1],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 15 + Math.random() * 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: Math.random() * 3,
          }}
        />
      ))}

      {/* Large floating code snippets with glow - cycle every 3 seconds */}
      {activeSnippets.map((snippet, i) => (
        <motion.div
          key={`code-${i}-${snippet.key}`}
          className="absolute font-mono font-bold select-none"
          style={{
            left: `${snippet.left}%`,
            top: `${snippet.top}%`,
            fontSize: `${snippet.size}px`,
            color: i % 3 === 0 ? 'rgba(59, 130, 246, 0.35)' : 
                   i % 3 === 1 ? 'rgba(139, 92, 246, 0.35)' : 
                   'rgba(16, 185, 129, 0.30)',
            textShadow: '0 0 20px currentColor',
          }}
          initial={{
            opacity: 0,
            scale: 0.8,
          }}
          animate={{
            opacity: [0, 0.7, 0.7, 0],
            scale: [0.8, 1.1, 1.1, 0.8],
          }}
          exit={{
            opacity: 0,
            scale: 0.8,
          }}
          transition={{
            duration: 3,
            ease: "easeInOut",
          }}
        >
          {snippet.text}
        </motion.div>
      ))}

      {/* Connecting dots network */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={`dot-${i}`}
          className="absolute w-2 h-2 rounded-full"
          style={{
            left: `${10 + (i * 6) % 90}%`,
            top: `${20 + (i * 8) % 70}%`,
            background: i % 2 === 0 ? 'rgba(59, 130, 246, 0.4)' : 'rgba(139, 92, 246, 0.4)',
            boxShadow: '0 0 10px currentColor',
          }}
          animate={{
            scale: [1, 2, 1],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.15,
          }}
        />
      ))}

      {/* Horizontal code stream - more visible */}
      <motion.div
        className="absolute bottom-32 left-0 right-0 flex gap-12 font-mono text-sm text-editor-accent/20 whitespace-nowrap font-bold"
        style={{
          textShadow: '0 0 10px rgba(59, 130, 246, 0.3)',
        }}
        animate={{
          x: [0, -1200],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {[...Array(4)].map((_, setIndex) => (
          <div key={setIndex} className="flex gap-12">
            {codeSnippets.map((snippet, i) => (
              <span key={`${setIndex}-${i}`} className="inline-block">
                {snippet}
              </span>
            ))}
          </div>
        ))}
      </motion.div>

      {/* Another code stream going the opposite direction */}
      <motion.div
        className="absolute top-32 left-0 right-0 flex gap-12 font-mono text-sm text-editor-secondary/20 whitespace-nowrap font-bold"
        style={{
          textShadow: '0 0 10px rgba(139, 92, 246, 0.3)',
        }}
        animate={{
          x: [-1200, 0],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {[...Array(4)].map((_, setIndex) => (
          <div key={setIndex} className="flex gap-12">
            {['TypeScript', 'Python', 'React', 'Node.js', 'AI/ML', 'RAG', 'API', 'Cloud'].map((tech, i) => (
              <span key={`${setIndex}-${i}`} className="inline-block">
                {tech}
              </span>
            ))}
          </div>
        ))}
      </motion.div>

      {/* Enhanced binary rain with colors - fewer on mobile */}
      {[...Array(isMobile ? 6 : 12)].map((_, i) => (
        <motion.div
          key={`binary-${i}`}
          className="absolute font-mono text-xs font-bold"
          style={{
            left: `${3 + i * 8}%`,
            top: 0,
            color: i % 3 === 0 ? 'rgba(59, 130, 246, 0.2)' : 
                   i % 3 === 1 ? 'rgba(139, 92, 246, 0.2)' : 
                   'rgba(16, 185, 129, 0.2)',
            textShadow: '0 0 8px currentColor',
          }}
          animate={{
            y: ['0vh', '100vh'],
            opacity: [0, 0.5, 0],
          }}
          transition={{
            duration: 6 + Math.random() * 4,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 4,
          }}
        >
          {Array.from({ length: 15 }, () => Math.random() > 0.5 ? '1' : '0').join('')}
        </motion.div>
      ))}

      {/* Circuit board lines */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={`circuit-${i}`}
          className="absolute"
          style={{
            left: `${i * 16}%`,
            top: `${20 + i * 10}%`,
            width: '2px',
            height: '100px',
            background: 'linear-gradient(to bottom, transparent, rgba(59, 130, 246, 0.3), transparent)',
          }}
          animate={{
            height: ['100px', '200px', '100px'],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.5,
          }}
        />
      ))}

      {/* Hexagonal pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l25.98 15v30L30 60 4.02 45V15z' fill='none' stroke='%233b82f6' stroke-width='2'/%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Pulsing rings */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={`ring-${i}`}
          className="absolute rounded-full border-2"
          style={{
            width: '200px',
            height: '200px',
            left: `${20 + i * 30}%`,
            top: `${30 + i * 20}%`,
            borderColor: i % 2 === 0 ? 'rgba(59, 130, 246, 0.2)' : 'rgba(139, 92, 246, 0.2)',
          }}
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.3, 0, 0.3],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 2,
          }}
        />
      ))}

      {/* Tech stack badges floating around */}
      {['React', 'AI', 'ML', 'RAG', 'TS'].map((tech, i) => (
        <motion.div
          key={`badge-${i}`}
          className="absolute px-3 py-1 rounded-full border-2 border-editor-accent/20 bg-editor-bg/5 backdrop-blur-sm font-mono text-xs text-editor-accent/30 font-bold"
          style={{
            left: `${15 + i * 18}%`,
            top: `${40 + (i % 2) * 30}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.5, 0.2],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 5 + i,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.8,
          }}
        >
          {tech}
        </motion.div>
      ))}
    </div>
  );
};
