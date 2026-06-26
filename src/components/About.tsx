import { motion } from 'framer-motion';
import { Section } from './Section';
import { Award, BookOpen, TrendingUp, Brain, Code2, Database } from 'lucide-react';

export function About() {
  return (
    <Section id="about">
      <div className="flex flex-col md:flex-row gap-12 items-start">
        <motion.div 
          className="flex-1 space-y-6 text-lg text-muted-foreground leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">About Me</h2>
          <p>
            I'm an <span className="text-foreground font-medium">AI & Data Science undergraduate</span> at QIS College of Engineering & Technology with a strong foundation in Python, machine learning, and software engineering principles. I'm passionate about transforming raw data into actionable insights and building scalable, data-driven applications.
          </p>
          <p>
            My experience spans building predictive models, analytical systems, and real-world data pipelines using modern ML frameworks. I thrive in high-performance engineering environments and am continuously pushing the boundaries of what AI can solve.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4">
            {[
              { icon: Brain, label: "Machine Learning", sublabel: "Predictive Modeling" },
              { icon: Code2, label: "Python", sublabel: "Data Science" },
              { icon: Database, label: "SQL", sublabel: "Data Analysis" },
            ].map((item, i) => (
              <div key={i} className="p-4 rounded-lg bg-card border border-border text-center">
                <item.icon className="w-6 h-6 text-primary mx-auto mb-2" />
                <p className="text-sm font-semibold text-foreground">{item.label}</p>
                <p className="text-xs text-muted-foreground">{item.sublabel}</p>
              </div>
            ))}
          </div>
        </motion.div>
        
        <motion.div 
          className="flex-1 bg-card border border-border rounded-xl p-8 shadow-sm"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h3 className="text-xl font-bold mb-6 text-foreground flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-primary" /> Education
          </h3>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between items-start mb-1">
                <h4 className="font-semibold text-foreground">QIS College of Engineering & Technology</h4>
                <span className="text-primary text-sm font-medium">2023 - 2027</span>
              </div>
              <p className="text-muted-foreground text-sm font-medium">Andhra Pradesh, India</p>
              <p className="text-sm text-muted-foreground mt-1">B.Tech in Artificial Intelligence & Data Science</p>
              <div className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
                <Award className="w-4 h-4" />
                CGPA: 7.7 / 10
              </div>
            </div>
            <div className="h-px bg-border w-full" />
            <div>
              <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-primary" /> Relevant Coursework
              </h4>
              <div className="flex flex-wrap gap-2">
                {["Machine Learning", "Deep Learning", "Data Structures & Algorithms", "Database Systems", "Statistics", "Data Mining", "Big Data Analytics"].map((c) => (
                  <span key={c} className="text-xs font-medium text-muted-foreground bg-muted px-2.5 py-1 rounded-md">{c}</span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
