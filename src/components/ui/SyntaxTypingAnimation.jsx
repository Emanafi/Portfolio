import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export const SyntaxTypingAnimation = ({ 
  tokens = [], 
  speed = 30, 
  delay = 0,
  className = "",
  onComplete = () => {}
}) => {
  const [visibleTokens, setVisibleTokens] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (visibleTokens < tokens.length) {
      const timeout = setTimeout(() => {
        setVisibleTokens(prev => prev + 1);
      }, speed);

      return () => clearTimeout(timeout);
    } else {
      setIsComplete(true);
      onComplete();
    }
  }, [visibleTokens, tokens.length, speed, onComplete]);

  // Reset animation when tokens change
  useEffect(() => {
    setVisibleTokens(0);
    setIsComplete(false);
  }, [tokens]);

  return (
    <div className={className}>
      <div className="font-mono whitespace-pre">
        {tokens.slice(0, visibleTokens).map((token, index) => (
          <span 
            key={index} 
            className={`${token.className} ${token.type === 'string' ? 'no-wrap' : ''}`}
          >
            {token.text}
          </span>
        ))}
        {!isComplete && (
          <motion.span
            className="inline-block w-1.5 sm:w-2 h-3 sm:h-4 md:h-5 bg-editor-accent ml-1 align-middle"
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.8, repeat: Infinity }}
          />
        )}
      </div>
    </div>
  );
};

// Helper function to tokenize code with syntax highlighting
export const tokenizeCode = (code) => {
  const tokens = [];
  const lines = code.split('\n');
  
  lines.forEach((line, lineIndex) => {
    // Split line into tokens while preserving spaces
    const lineTokens = parseLine(line);
    tokens.push(...lineTokens);
    
    // Add line break if not the last line
    if (lineIndex < lines.length - 1) {
      tokens.push({ text: '\n', className: '' });
    }
  });
  
  return tokens;
};

// Parse a single line and return tokens with syntax highlighting
const parseLine = (line) => {
  const tokens = [];
  let currentToken = '';
  let currentType = 'text';
  
  const keywords = ['const', 'let', 'var', 'function', 'return', 'if', 'else'];
  
  const pushToken = () => {
    if (currentToken) {
      // Check if the token is a keyword
      const tokenType = keywords.includes(currentToken) ? 'keyword' : currentType;
      tokens.push({
        text: currentToken,
        className: getTokenClass(tokenType),
        type: tokenType
      });
      currentToken = '';
    }
  };
  
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    
    if (char === ' ') {
      pushToken();
      tokens.push({ text: ' ', className: '' });
    } else if (char === '"') {
      pushToken();
      currentType = 'string';
      currentToken += char;
      
      // Find the end of the string
      let j = i + 1;
      while (j < line.length && (line[j] !== '"' || line[j - 1] === '\\')) {
        currentToken += line[j];
        j++;
      }
      if (j < line.length) {
        currentToken += line[j];
        i = j;
      }
      pushToken();
    } else if (char === '{' || char === '}' || char === '[' || char === ']') {
      pushToken();
      tokens.push({
        text: char,
        className: 'text-editor-accent'
      });
    } else if (char === '=' || char === ':' || char === ',') {
      pushToken();
      tokens.push({
        text: char,
        className: char === '=' ? 'text-editor-accent' : 'text-editor-text'
      });
    } else {
      currentToken += char;
      
      // Set type based on what we're building
      if (char.match(/[a-zA-Z_]/)) {
        if (currentType === 'text') {
          currentType = 'identifier';
        }
      } else if (currentType === 'identifier' && !char.match(/[a-zA-Z0-9_]/)) {
        // End of identifier, push it and re-process this character
        pushToken();
        i--; // Re-process this character
      }
    }
  }
  
  pushToken();
  return tokens;
};

const getTokenClass = (type) => {
  switch (type) {
    case 'keyword':
      return 'text-editor-secondary';
    case 'identifier':
      return 'text-editor-accent';
    case 'string':
      return 'text-editor-success';
    case 'operator':
      return 'text-editor-accent';
    default:
      return 'text-editor-text-secondary';
  }
};
