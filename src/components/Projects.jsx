import { motion } from 'framer-motion';
import { useState } from 'react';
import { Github, ExternalLink, Star, Code2, Rocket } from 'lucide-react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { Modal } from './ui/Modal';
import { Button } from './ui/Button';
import { projects } from '../data/projects';
import { Tilt } from 'react-tilt';

const ProjectCard = ({ project, onClick }) => {
  return (
    <motion.div
      className={`h-full ${project.featured ? 'lg:col-span-2' : ''}`}
      whileHover={{ y: -8 }}
    >
      <Tilt options={{ max: 8, scale: 1.02, speed: 400 }}>
        <div 
          onClick={onClick}
          className="relative group cursor-pointer h-full"
        >
          {/* Animated glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-editor-accent/30 via-editor-secondary/20 to-transparent rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100" />
          
          <div className="relative h-full glass-strong rounded-2xl overflow-hidden transition-all duration-300 group-hover:border-editor-accent/60">
            {/* Project "Screenshot" Placeholder with gradient */}
            <div className="relative h-48 bg-gradient-to-br from-editor-accent/20 via-editor-secondary/20 to-editor-success/10 overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <Code2 className="w-16 h-16 text-editor-accent/30" />
                </motion.div>
              </div>
              
              {/* Scan line effect */}
              <motion.div
                className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-editor-accent to-transparent"
                animate={{ top: ['0%', '100%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              />
              
              {project.featured && (
                <div className="absolute top-4 right-4">
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-editor-bg/80 backdrop-blur-sm border border-yellow-500/50 rounded-full">
                    <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                    <span className="text-xs font-mono text-yellow-500 uppercase tracking-wider">
                      Featured
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Content */}
            <div className="p-4 md:p-6 space-y-4">
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-editor-text mb-2 group-hover:text-editor-accent transition-colors flex items-center gap-2">
                  {project.name}
                  <Rocket className="w-4 h-4 md:w-5 md:h-5 opacity-0 group-hover:opacity-100 transition-all" />
                </h3>
                
                <p className="text-editor-accent text-xs md:text-sm mb-3 font-mono">
                  {project.tagline}
                </p>

                <p className="text-editor-text-secondary text-sm md:text-base line-clamp-3">
                  {project.description}
                </p>
              </div>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2">
                {project.tech.slice(0, 6).map((tech, index) => (
                  <Badge key={index} variant="default">
                    {tech}
                  </Badge>
                ))}
                {project.tech.length > 6 && (
                  <Badge variant="gray">+{project.tech.length - 6} more</Badge>
                )}
              </div>

              {/* Links */}
              <div className="flex gap-3 pt-4 border-t border-editor-text-secondary/20">
                {project.githubUrl && (
                  typeof project.githubUrl === 'string' ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-2 text-editor-text-secondary hover:text-editor-accent transition-colors text-sm group/link"
                    >
                      <Github className="w-4 h-4 group-hover/link:rotate-12 transition-transform" />
                      <span>Code</span>
                    </a>
                  ) : (
                    <div className="flex gap-2">
                      <a
                        href={project.githubUrl.frontend}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center gap-1 text-editor-text-secondary hover:text-editor-accent transition-colors text-xs group/link"
                      >
                        <Github className="w-3 h-3 group-hover/link:rotate-12 transition-transform" />
                        <span>Frontend</span>
                      </a>
                      <a
                        href={project.githubUrl.backend}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center gap-1 text-editor-text-secondary hover:text-editor-accent transition-colors text-xs group/link"
                      >
                        <Github className="w-3 h-3 group-hover/link:rotate-12 transition-transform" />
                        <span>Backend</span>
                      </a>
                    </div>
                  )
                )}
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-2 text-editor-text-secondary hover:text-editor-accent transition-colors text-sm group/link"
                  >
                    <ExternalLink className="w-4 h-4 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 transition-transform" />
                    <span>Demo</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </Tilt>
    </motion.div>
  );
};

const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <Modal isOpen={!!project} onClose={onClose}>
      <div className="p-4 sm:p-6 md:p-8">
        {/* Header with gradient background */}
        <div className="relative -m-4 sm:-m-6 md:-m-8 p-4 sm:p-5 md:p-6 bg-gradient-to-br from-editor-accent/20 via-editor-secondary/20 to-transparent border-b border-editor-text-secondary/20">
          {project.featured && (
            <div className="flex items-center gap-2 mb-2">
              <Star className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500 fill-yellow-500" />
              <span className="text-xs sm:text-sm font-mono text-yellow-500 uppercase tracking-wider">
                Featured Project
              </span>
            </div>
          )}

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-editor-text mb-2">
            {project.name}
          </h2>

          <p className="text-base sm:text-lg md:text-xl text-editor-accent font-mono">
            {project.tagline}
          </p>
        </div>

        <div className="prose prose-invert max-w-none mb-6 sm:mb-8 mt-8 sm:mt-10">
          <p className="text-editor-text-secondary text-sm sm:text-base md:text-lg leading-relaxed">
            {project.description}
          </p>
        </div>

        <div className="mb-6 sm:mb-8">
          <h3 className="text-base sm:text-lg font-semibold text-editor-text mb-3 sm:mb-4 flex items-center gap-2">
            <Code2 className="w-4 h-4 sm:w-5 sm:h-5 text-editor-accent" />
            Tech Stack
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((tech, index) => (
              <Badge key={index} variant="default">
                {tech}
              </Badge>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          {project.githubUrl && (
            typeof project.githubUrl === 'string' ? (
              <Button
                variant="primary"
                href={project.githubUrl}
                className="flex items-center gap-2"
              >
                <Github className="w-5 h-5" />
                View on GitHub
              </Button>
            ) : (
              <div className="flex flex-col sm:flex-row gap-2">
                <Button
                  variant="primary"
                  href={project.githubUrl.frontend}
                  className="flex items-center gap-2"
                >
                  <Github className="w-5 h-5" />
                  Frontend
                </Button>
                <Button
                  variant="primary"
                  href={project.githubUrl.backend}
                  className="flex items-center gap-2"
                >
                  <Github className="w-5 h-5" />
                  Backend
                </Button>
              </div>
            )
          )}
          {project.demoUrl && (
            <Button
              variant="outline"
              href={project.demoUrl}
              className="flex items-center gap-2"
            >
              <ExternalLink className="w-5 h-5" />
              Live Demo
            </Button>
          )}
        </div>
      </div>
    </Modal>
  );
};

export const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <motion.section
      className="min-h-screen p-6 lg:p-12 relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-8 md:mb-12"
        >
          <div className="flex items-center gap-3 md:gap-4 mb-4">
            <Rocket className="w-8 h-8 md:w-10 md:h-10 text-editor-accent" />
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-editor-text">
              <span className="text-editor-accent font-mono">Projects</span>
            </h2>
          </div>
          <p className="text-editor-text-secondary text-base md:text-lg">
            Featured work and personal projects showcasing my expertise
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          initial="hidden"
          animate="visible"
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.15
              }
            }
          }}
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0 }
              }}
            >
              <ProjectCard
                project={project}
                onClick={() => setSelectedProject(project)}
              />
            </motion.div>
          ))}
        </motion.div>

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </motion.section>
  );
};
