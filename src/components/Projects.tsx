import { motion } from 'framer-motion';
import { Section } from './Section';
import { FaGithub } from 'react-icons/fa';
import { ExternalLink, BarChart3, BrainCircuit, Users, ArrowUpRight } from 'lucide-react';

const projects = [
  {
    title: "Smart Sales Analytics Engine",
    description: "Engineered a Python-based analytics pipeline processing 10,000+ transactional records for business trend analysis. Automated preprocessing and visualization workflows, reducing manual analysis effort by approximately 30%. Built analytical reporting modules to identify revenue patterns and customer trends.",
    impact: "30% reduction in manual analysis effort · 10K+ records processed",
    tech: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "SQL"],
    icon: BarChart3,
    github: "https://github.com/Majeedshaik748",
    live: "#"
  },
  {
    title: "AI-Based Prediction System",
    description: "Developed and optimized a supervised machine learning model achieving approximately 82% prediction accuracy. Implemented feature engineering, preprocessing, model training, and evaluation pipelines. Compared multiple ML algorithms to improve predictive performance and reliability.",
    impact: "82% prediction accuracy · Multi-algorithm comparison",
    tech: ["Python", "Scikit-learn", "Pandas", "NumPy", "Feature Engineering"],
    icon: BrainCircuit,
    github: "https://github.com/Majeedshaik748",
    live: "#"
  },
  {
    title: "Student Performance Analysis Platform",
    description: "Analyzed academic datasets to identify factors affecting student performance outcomes. Generated statistical insights and performance improvement strategies. Built visual dashboards and trend analysis reports using visualization techniques and data cleaning methods.",
    impact: "Data-driven improvement strategies · Visual dashboards",
    tech: ["Python", "Pandas", "Matplotlib", "Seaborn", "EDA", "Jupyter"],
    icon: Users,
    github: "https://github.com/Majeedshaik748",
    live: "#"
  }
];

export function Projects() {
  return (
    <Section id="projects" title="Projects" subtitle="Real-world data science and ML projects built with industry-standard tools.">
      <div className="space-y-6">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative p-6 md:p-8 rounded-xl border border-border bg-card/50 hover:bg-card hover:border-primary/30 transition-all duration-300"
          >
            <div className="flex flex-col md:flex-row md:items-start gap-6">
              {/* Icon */}
              <div className="shrink-0 w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                <project.icon className="w-6 h-6" />
              </div>
              
              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-3 shrink-0">
                    <a href={project.github} className="text-muted-foreground hover:text-foreground transition-colors" target="_blank" rel="noreferrer">
                      <FaGithub className="w-5 h-5" />
                    </a>
                    <a href={project.live} className="text-muted-foreground hover:text-foreground transition-colors">
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm/relaxed mb-4">
                  {project.description}
                </p>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium mb-4">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                  {project.impact}
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span key={tech} className="text-xs font-medium text-muted-foreground bg-muted px-2.5 py-1 rounded-md">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
