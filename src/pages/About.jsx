
import { motion } from 'framer-motion';
import {
  SiReact, SiNextdotjs, SiNodedotjs, SiTypescript,
  SiTailwindcss, SiMongodb, SiPython, SiSass, SiExpress,
  SiGithub, SiTwitter, SiLinkedin, SiMaildotru,SiAmazonaws,
  SiFigma,
  SiThreedotjs
} from 'react-icons/si';

export default function About() {
  const skills = [
    { name: "React", icon: SiReact, color: "text-cyan-400" },
    { name: "Next.js", icon: SiNextdotjs, color: "text-white" },
    { name: "Node.js", icon: SiNodedotjs, color: "text-green-500" },
    { name: "TypeScript", icon: SiTypescript, color: "text-blue-600" },
    { name: "Tailwind", icon: SiTailwindcss, color: "text-cyan-500" },
    { name: "MongoDB", icon: SiMongodb, color: "text-green-600" },
    { name: "Python", icon: SiPython, color: "text-yellow-600" },
    { name: "Sass", icon: SiSass, color: "text-red-500" },
    { name: "Express", icon: SiExpress, color: "text-green-500" },
    { name: "AWS", icon: SiAmazonaws, color: "text-orange-600" },
    { name: "Figma", icon: SiFigma, color: "text-pink-500" },
    { name: "Three.js", icon: SiThreedotjs, color: "text-blue-500" }
  ];

  const socials = [
    { icon: SiGithub, link: "https://github.com/Israelferran", label: "GitHub" },
    { icon: SiTwitter, link: "https://twitter.com/yourhandle", label: "Twitter" },
    { icon: SiLinkedin, link: "https://linkedin.com/in/yourprofile", label: "LinkedIn" },
    { icon: SiMaildotru, link: "mailto:your.email@gmail.com", label: "Email" },
  ];

  return (
    <section className="py-20 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-16 md:mb-24"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            About <span className="text-accent">Me</span>
          </h1>
          <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto">
            Full-Stack Developer passionate about building fast, beautiful, and scalable web apps.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Hey, I'm Eyinmenugun Israel (<span className="text-accent">KeysTech</span>)
            </h2>
            <div className="space-y-5 text-text-secondary text-base md:text-lg leading-relaxed">
              <p>
                I turn ideas into production-ready applications. Currently focused on React/Next.js ecosystems,
                building full-stack projects that look amazing and perform even better.
              </p>
              <p>
                When I'm not coding, you can find me learning new tech, contributing to open source,
                or sharing what I build on Twitter/GitHub.
              </p>
            </div>

            {/* Skills Grid with Icons */}
            <div className="mt-10">
              <h3 className="text-xl md:text-2xl font-semibold mb-6">Tech Stack</h3>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
                {skills.map((skill) => (
                  <div
                    key={skill.name} 
                    className="flex flex-col items-center gap-2 p-4 bg-card/50 backdrop-blur border border-white/10 rounded-2xl hover:border-accent/50 hover:bg-card transition-all group"
                  >
                    <skill.icon size={32} className={`${skill.color} group-hover:scale-110 transition`} />
                    <span className="text-xs md:text-sm font-medium text-text-secondary">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Photo + Socials */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col items-center"
          >
            <div className="relative mx-auto mb-10">
              <div className="w-72 h-72 md:w-80 md:h-80 rounded-3xl overflow-hidden border-4 border-accent/40 shadow-2xl">
                <img
                  src="/images/profile.jfif"
                  alt="KeysTech"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-accent/20 rounded-full blur-3xl -z-10"></div>
            </div>

            {/* Social Icons */}
            <div className="flex justify-center gap-6">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 bg-card rounded-2xl hover:bg-accent/20 hover:scale-110 transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon size={28} className="text-text-secondary hover:text-accent" />
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}