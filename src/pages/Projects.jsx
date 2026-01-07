// src/pages/Projects.jsx
import ProjectCard from '../components/ProjectCard.jsx';
import { projects } from '../data/projects';
import { motion } from 'framer-motion';

export default function Projects() {
  return (
    <section id="projects" className=" py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-4xl md:text-6xl font-bold text-center mb-16"
        >
          Featured <span className="text-accent">Projects</span>
        </motion.h2>
{projects.length === 0 ? (
          <p className="text-center text-text-secondary">No projects yet...</p>
        ) : (
         <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
        </div>
        )}
      </div>
      <div className="h-20"></div>
    </section>
  );
}