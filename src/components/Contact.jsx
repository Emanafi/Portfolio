import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, Phone, MapPin, Briefcase, Send, Sparkles } from 'lucide-react';
import { Card } from './ui/Card';
import { Tilt } from 'react-tilt';

const contactInfo = {
  email: "elpi.manafi@gmail.com",
  linkedin: "linkedin.com/in/elpimanafi",
  github: "github.com/emanafi",
  phone: "(669) 244-5832",
  location: "San Jose, CA"
};

const ContactLink = ({ icon: Icon, label, value, href, index, color = 'text-editor-accent' }) => {
  return (
    <motion.a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
      className="group"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -5 }}
    >
      <Tilt options={{ max: 10, scale: 1.03 }}>
        <div className="relative">
          {/* Glow effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-editor-accent/30 via-transparent to-editor-secondary/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500" />
          
          <div className="relative glass-strong rounded-xl p-4 sm:p-6 flex items-center gap-3 sm:gap-4 group-hover:border-editor-accent/60 transition-all">
            <motion.div 
              className={`p-3 sm:p-4 bg-gradient-to-br from-editor-bg to-editor-surface rounded-xl ${color} border border-editor-text-secondary/20 group-hover:border-current flex-shrink-0`}
              whileHover={{ rotate: [0, -10, 10, 0] }}
              transition={{ duration: 0.5 }}
            >
              <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
            </motion.div>
            <div className="flex-1 min-w-0">
              <div className="text-xs sm:text-sm text-editor-text-secondary mb-1 font-mono uppercase tracking-wider">
                {label}
              </div>
              <div className="font-mono text-sm sm:text-base text-editor-text group-hover:text-editor-accent transition-colors truncate">
                {value}
              </div>
            </div>
            <Send className="w-4 h-4 text-editor-accent opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1 hidden sm:block" />
          </div>
        </div>
      </Tilt>
    </motion.a>
  );
};

export const Contact = () => {
  const contacts = [
    {
      icon: Mail,
      label: 'Email',
      value: contactInfo.email,
      href: `mailto:${contactInfo.email}`,
      color: 'text-editor-accent'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: contactInfo.phone,
      href: `tel:${contactInfo.phone.replace(/[^0-9]/g, '')}`,
      color: 'text-editor-success'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: contactInfo.linkedin,
      href: `https://${contactInfo.linkedin}`,
      color: 'text-blue-500'
    },
    {
      icon: Github,
      label: 'GitHub',
      value: contactInfo.github,
      href: `https://${contactInfo.github}`,
      color: 'text-editor-secondary'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: contactInfo.location,
      href: `https://maps.google.com/?q=${encodeURIComponent(contactInfo.location)}`,
      color: 'text-pink-500'
    }
  ];

  return (
    <motion.section
      className="min-h-screen flex items-center justify-center p-6 lg:p-12 relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="max-w-5xl w-full relative z-10">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-16 text-center"
        >
          <motion.div
            className="inline-block mb-6"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
          >
            <Sparkles className="w-12 h-12 text-editor-accent" />
          </motion.div>

          <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-7xl font-bold text-editor-text mb-4 sm:mb-6 leading-tight">
            Let's Build{' '}
            <span className="relative inline-block">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-editor-accent via-editor-secondary to-editor-accent bg-[length:200%_auto] animate-gradient">
                Something Together
              </span>
              <motion.div
                className="absolute -inset-2 bg-gradient-to-r from-editor-accent/20 to-editor-secondary/20 blur-2xl -z-10"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            </span>
          </h2>
          
          <p className="text-sm sm:text-base md:text-xl text-editor-text-secondary max-w-2xl mx-auto leading-relaxed">
            I'm currently open to <span className="text-editor-accent font-semibold">Senior Software Engineer (Frontend/Fullstack)</span> opportunities.
            Let's connect and discuss how we can work together.
          </p>
        </motion.div>

        {/* Code block styled contact info */}
        <div className="flex justify-center mb-12">
          <div className="w-full max-w-2xl">
            <Tilt options={{ max: 3, scale: 1.01 }}>
              <motion.div
                className="relative group"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-editor-accent/20 via-editor-secondary/10 to-transparent rounded-2xl blur-2xl opacity-50 group-hover:opacity-100 transition-all duration-500" />
                
                <div className="relative glass-strong rounded-2xl">
                  {/* Header with padding */}
                  <div className="flex items-center gap-2 p-4 sm:p-6 md:p-8 pb-4 sm:pb-6 md:pb-8">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500" />
                      <div className="w-3 h-3 rounded-full bg-green-500" />
                    </div>
                    <span className="ml-2 sm:ml-4 font-mono text-xs text-editor-text-secondary">
                      Contact.tsx
                    </span>
                    <div className="ml-auto">
                      <Mail className="w-4 h-4 text-editor-accent animate-pulse" />
                    </div>
                  </div>

                  {/* Code area without padding */}
                  <div className="flex gap-2 sm:gap-4 overflow-x-hidden px-4 sm:px-6 md:px-8 pb-4 sm:pb-6 md:pb-8">
                    {/* Line numbers */}
                    <div className="font-mono text-xs sm:text-sm text-editor-text-secondary/40 select-none flex-shrink-0">
                      {[1, 2, 3, 4, 5, 6].map(n => (
                        <div key={n} className="text-right pr-2 h-[1.25rem] sm:h-[1.5rem] leading-[1.25rem] sm:leading-[1.5rem] flex items-center justify-end">{n}</div>
                      ))}
                    </div>

                    {/* Code content */}
                    <div className="flex-1 font-mono text-xs sm:text-sm overflow-x-auto">
                      <div className="text-editor-text">
                        <div className="h-[1.25rem] sm:h-[1.5rem] leading-[1.25rem] sm:leading-[1.5rem] flex items-center">
                          <span className="text-editor-secondary">const</span>
                          <span className="text-editor-text">&nbsp;contact</span>
                          <span className="text-editor-accent">&nbsp;=&nbsp;</span>
                          <span className="text-editor-accent">{'{'}</span>
                        </div>
                        <div className="h-[1.25rem] sm:h-[1.5rem] leading-[1.25rem] sm:leading-[1.5rem] flex items-center">
                          <span className="inline-block w-4"></span>
                          <span className="text-editor-text-secondary">email:</span>{' '}
                          <span className="text-editor-success">"{contactInfo.email}"</span>,
                        </div>
                        <div className="h-[1.25rem] sm:h-[1.5rem] leading-[1.25rem] sm:leading-[1.5rem] flex items-center">
                          <span className="inline-block w-4"></span>
                          <span className="text-editor-text-secondary">linkedin:</span>{' '}
                          <span className="text-editor-success">"{contactInfo.linkedin}"</span>,
                        </div>
                        <div className="h-[1.25rem] sm:h-[1.5rem] leading-[1.25rem] sm:leading-[1.5rem] flex items-center">
                          <span className="inline-block w-4"></span>
                          <span className="text-editor-text-secondary">github:</span>{' '}
                          <span className="text-editor-success">"{contactInfo.github}"</span>,
                        </div>
                        <div className="h-[1.25rem] sm:h-[1.5rem] leading-[1.25rem] sm:leading-[1.5rem] flex items-center">
                          <span className="inline-block w-4"></span>
                          <span className="text-editor-text-secondary">phone:</span>{' '}
                          <span className="text-editor-success">"{contactInfo.phone}"</span>
                        </div>
                        <div className="h-[1.25rem] sm:h-[1.5rem] leading-[1.25rem] sm:leading-[1.5rem] flex items-center">
                          <span className="text-editor-accent">{'}'}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </Tilt>
          </div>
        </div>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {contacts.map((contact, index) => (
            <ContactLink key={contact.label} {...contact} index={index} />
          ))}
        </div>

        {/* Status Banner */}
        <Tilt options={{ max: 5, scale: 1.02 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="relative group"
          >
            {/* Animated border glow */}
            <motion.div
              className="absolute inset-0 rounded-2xl"
              animate={{
                background: [
                  'linear-gradient(0deg, rgba(59, 130, 246, 0.3), rgba(139, 92, 246, 0.3))',
                  'linear-gradient(360deg, rgba(139, 92, 246, 0.3), rgba(59, 130, 246, 0.3))',
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
              style={{ padding: '2px', borderRadius: '1rem' }}
            />
            
            <div className="relative bg-gradient-to-br from-editor-surface via-editor-bg to-editor-surface rounded-2xl p-4 sm:p-6 md:p-8">
              <div className="flex items-start gap-4 sm:gap-6">
                <div className="p-3 sm:p-4 bg-gradient-to-br from-editor-accent/20 to-editor-secondary/20 rounded-xl border border-editor-accent/30 flex-shrink-0">
                  <Briefcase className="w-6 h-6 sm:w-8 sm:h-8 text-editor-success" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-editor-text mb-2 sm:mb-3 flex items-center gap-2">
                    Currently Available
                    <motion.span
                      className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-editor-success rounded-full flex-shrink-0"
                      animate={{ scale: [1, 1.3, 1], opacity: [1, 0.5, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </h3>
                  <p className="text-sm sm:text-base text-editor-text-secondary leading-relaxed">
                    Open to <span className="text-editor-accent font-semibold">Senior Software Engineer (Frontend/Fullstack)</span> roles 
                    where I can contribute to building exceptional user experiences and lead technical initiatives.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </Tilt>
      </div>
    </motion.section>
  );
};
