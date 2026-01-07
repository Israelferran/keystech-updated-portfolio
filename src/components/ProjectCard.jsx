import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub } from 'react-icons/fi';

export default function ProjectCard({ project, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.2 }}
      viewport={{ once: true }}
      className="group relative"
    >
      <div className="absolute -inset-1 bg-gradient-to-r from-accent to-accent/50 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000"></div>
      
      <div className="relative bg-card border border-white/10 rounded-2xl overflow-hidden h-full backdrop-blur-xl">
        <div className="aspect-video overflow-hidden">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
          />
        </div>

        <div className="p-8">
          <h3 className="text-2xl font-bold text-white mb-3">{project.title}</h3>
          <p className="text-text-secondary mb-6 leading-relaxed">{project.desc}</p>

          <div className="flex flex-wrap gap-2 mb-8">
            {project.tech.map((tech) => (
              <span key={tech} className="px-3 py-1 text-sm bg-accent/10 text-accent rounded-full">
                {tech}
              </span>
            ))}
          </div>

          <div className="flex gap-6">
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white hover:text-accent transition"
            >
              <FiExternalLink size={20} /> Live Demo
            </a>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white hover:text-accent transition"
            >
              <FiGithub size={20} /> Source Code
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}