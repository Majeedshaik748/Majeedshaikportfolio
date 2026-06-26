import { motion } from 'framer-motion';
import { Section } from './Section';
import { Mail, Phone, MapPin } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

export function Contact() {
  return (
    <Section id="contact" title="Get In Touch" subtitle="Currently open for SWE, Data Science, and ML engineering opportunities.">
      <div className="flex flex-col md:flex-row gap-12">
        <motion.div 
          className="flex-1"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            I'm actively looking for software engineering and data science opportunities where I can apply my skills in machine learning, Python, and analytics to solve meaningful problems.
          </p>
          <div className="space-y-5">
            <div className="flex items-center gap-4 p-4 rounded-lg border border-border bg-card/50 hover:bg-card transition-colors">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Email</p>
                <a href="mailto:skmajeed1123@gmail.com" className="text-foreground hover:text-primary transition-colors text-sm">
                  skmajeed1123@gmail.com
                </a>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-lg border border-border bg-card/50 hover:bg-card transition-colors">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Phone</p>
                <a href="tel:+919381288518" className="text-foreground hover:text-primary transition-colors text-sm">
                  +91-9381288518
                </a>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-lg border border-border bg-card/50 hover:bg-card transition-colors">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Location</p>
                <p className="text-foreground text-sm">Andhra Pradesh, India</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 mt-8">
            <a href="https://github.com/Majeedshaik748" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border bg-card/50 text-muted-foreground hover:text-foreground hover:border-primary/30 transition-all text-sm">
              <FaGithub className="w-5 h-5" />
              GitHub
            </a>
            <a href="https://linkedin.com/in/majeed-shaik" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border bg-card/50 text-muted-foreground hover:text-foreground hover:border-primary/30 transition-all text-sm">
              <FaLinkedin className="w-5 h-5" />
              LinkedIn
            </a>
          </div>
        </motion.div>

        <motion.div 
          className="flex-1"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-muted-foreground">Name</label>
                <input 
                  type="text" 
                  id="name" 
                  className="w-full px-4 py-3 rounded-lg bg-card border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-foreground placeholder:text-muted-foreground/50"
                  placeholder="Your Name"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-muted-foreground">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full px-4 py-3 rounded-lg bg-card border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-foreground placeholder:text-muted-foreground/50"
                  placeholder="you@company.com"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="subject" className="text-sm font-medium text-muted-foreground">Subject</label>
              <input 
                type="text" 
                id="subject" 
                className="w-full px-4 py-3 rounded-lg bg-card border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-foreground placeholder:text-muted-foreground/50"
                placeholder="SWE Position — Google"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium text-muted-foreground">Message</label>
              <textarea 
                id="message" 
                rows={5}
                className="w-full px-4 py-3 rounded-lg bg-card border border-border focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-foreground resize-none placeholder:text-muted-foreground/50"
                placeholder="Hi Majeed, I'd like to discuss a potential opportunity..."
              />
            </div>
            <button 
              type="submit"
              className="w-full py-3.5 px-6 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors hover:shadow-lg hover:shadow-primary/20"
            >
              Send Message
            </button>
          </form>
        </motion.div>
      </div>
    </Section>
  );
}
