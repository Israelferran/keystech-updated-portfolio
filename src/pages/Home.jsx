import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import Particles from "@tsparticles/react"
import { loadSlim } from "@tsparticles/slim"
import { useEffect,useMemo } from "react"

export default function Home() {
  const particlesInit = useMemo(() => async(engine) => {
      await loadSlim(engine)
  }, []);

  return(
    <section className='min-h-screen flex flex-col justify-center items-center px-6 text-center pt-20 bg-cover bg-center bg-fixed bg-no-repeat'
    style={{ backgroundImage: "url('../../public/images/back.jpg')" }}
    >
      <div className='absolute inset-0 bg-bg/50 -z-10'></div>
      {/* Particle Background */}
    <Particles
        id="tsparticles"
        init={particlesInit}
        options={{
          background: { color: { value: "transparent" } },
          fpsLimit: 120,
          interactivity: {
            events: {
              onHover: { enable: true, mode: "repulse" },
              resize: { enable: true },
            },
            modes: { repulse: { distance: 100, duration: 0.4 } },
          },
          particles: {
            color: { value: "#64FFDA" }, // your teal accent
            links: {
              color: "#64FFDA",
              distance: 150,
              enable: true,
              opacity: 0.3,
              width: 1,
            },
            move: { enable: true, speed: 2 },
            number: { density: { enable: true, area: 800 }, value: 60 },
            opacity: { value: 0.4 },
            shape: { type: "circle" },
            size: { value: { min: 1, max: 4 } },
          },
          detectRetina: true,
        }}
        className="absolute inset-0 -z-10"
      />
      
      <motion.div
        initial={{ opacity:0, y: 30 }}
        animate={{ opacity:1, y:0 }}
        transition={{ duration: 0.8 }}
      >
          <div className="min-h-screen flex flex-col justify-center items-center px-6 pt-20 text-center">
  <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold">
    Hey, I'm <span className="text-accent">KeysTech</span>
  </h1>
          <div className='text-3xl md:text-5xl font-light mt-6 text-text-secondary'>
            <TypeAnimation 
              sequence={[
                'Full Stack Developer',
                2000,
                'React & Node.js Ninja',
                2000,
                'Tech Enthusiast',
                2000,
                'Turning Ideas into Apps',
                2000,
              ]}
              wrapper="span"
              speeed={50}
              repeat={Infinity} 
            />
                </div>
          </div>
      </motion.div>

    </section>
  )
}