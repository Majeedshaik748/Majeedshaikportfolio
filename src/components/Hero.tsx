import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin } from 'react-icons/fa';


export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl" />
      
      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">
          {/* Left Content */}
          <motion.div 
            className="flex-1 text-center md:text-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div 
              className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Actively Seeking Opportunities
            </motion.div>

            <motion.h1 
              className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight mb-4"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              Hi, I'm
            </motion.h1>
            <motion.h1 
              className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight mb-6"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <span className="text-gradient">Majeed Shaik</span>
            </motion.h1>

            <motion.p 
              className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-xl mx-auto md:mx-0 leading-relaxed"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              AI & Data Science Engineering student specializing in <span className="text-foreground font-medium">machine learning</span>, <span className="text-foreground font-medium">predictive modeling</span>, and <span className="text-foreground font-medium">data-driven applications</span>.
            </motion.p>
            
            <motion.div 
              className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-10"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              <a 
                href="#contact" 
                className="px-8 py-3.5 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/20"
              >
                Get In Touch
              </a>
              <a 
                href="#projects" 
                className="px-8 py-3.5 rounded-lg bg-card border border-border text-foreground font-semibold hover:bg-muted transition-all"
              >
                View Projects
              </a>
            </motion.div>

            <motion.div 
              className="flex items-center justify-center md:justify-start gap-6 text-muted-foreground"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.9 }}
            >
              <a href="https://github.com/Majeedshaik748" target="_blank" rel="noreferrer" className="hover:text-foreground transition-colors hover:scale-110 transform">
                <span className="sr-only">GitHub</span>
                <FaGithub className="w-6 h-6" />
              </a>
              <a href="https://linkedin.com/in/majeed-shaik" target="_blank" rel="noreferrer" className="hover:text-foreground transition-colors hover:scale-110 transform">
                <span className="sr-only">LinkedIn</span>
                <FaLinkedin className="w-6 h-6" />
              </a>
            </motion.div>
          </motion.div>

          {/* Right - Profile Card */}
          <motion.div 
            className="flex-1 max-w-md w-full"
            initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="relative rounded-2xl overflow-hidden border border-border bg-card/80 backdrop-blur-sm p-8">
              {/* Code-style terminal decoration */}
              <div className="flex items-center gap-2 mb-6">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="ml-2 text-xs text-muted-foreground font-mono">about.py</span>
              </div>
              
              <div className="space-y-4 font-mono text-sm">
                <div className="flex items-start gap-3">
                  <span className="text-purple-400 shrink-0">class</span>
                  <span className="text-yellow-300">MajeedShaik</span>
                  <span className="text-purple-400">(Engineer):</span>
                </div>
                <div className="pl-4 space-y-1">
                  <div className="flex gap-2">
                    <span className="text-muted-foreground">name</span>
                    <span className="text-white">=</span>
                    <span className="text-green-400">"Majeed Shaik"</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-muted-foreground">role</span>
                    <span className="text-white">=</span>
                    <span className="text-green-400">"AI & Data Science Engineer"</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-muted-foreground">location</span>
                    <span className="text-white">=</span>
                    <span className="text-green-400">"Andhra Pradesh, India"</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-muted-foreground">focus</span>
                    <span className="text-white">=</span>
                    <span className="text-green-400">["ML", "Python", "Analytics"]</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-muted-foreground">passion</span>
                    <span className="text-white">=</span>
                    <span className="text-green-400">"Scalable AI Systems"</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
