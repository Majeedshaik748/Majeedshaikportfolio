import { motion } from 'framer-motion';
import { Section } from './Section';
import { Code, BookOpen, Brain, Palette } from 'lucide-react';

const skillCategories = [
  {
    icon: Code,
    category: "Programming Languages",
    items: [
      { name: "Python", level: "Advanced" },
      { name: "SQL", level: "Basic" },
      { name: "C++", level: "Learning" }
    ]
  },
  {
    icon: BookOpen,
    category: "CS Fundamentals",
    items: [
      { name: "Data Structures & Algorithms", level: "Strong" },
      { name: "OOP", level: "Strong" },
      { name: "DBMS", level: "Strong" },
      { name: "Operating Systems", level: "Good" },
      { name: "Networking Basics", level: "Good" },
      { name: "Problem Solving", level: "Strong" }
    ]
  },
  {
    icon: Brain,
    category: "Machine Learning & Data Technologies",
    items: [
      { name: "Pandas", level: "Advanced" },
      { name: "NumPy", level: "Advanced" },
      { name: "Scikit-learn", level: "Intermediate" },
      { name: "EDA", level: "Advanced" },
      { name: "Feature Engineering", level: "Intermediate" },
      { name: "Predictive Modeling", level: "Intermediate" }
    ]
  },
  {
    icon: Palette,
    category: "Visualization & Tools",
    items: [
      { name: "Matplotlib", level: "Intermediate" },
      { name: "Seaborn", level: "Intermediate" },
      { name: "Power BI", level: "Basic" },
      { name: "Git & GitHub", level: "Intermediate" },
      { name: "Jupyter Notebook", level: "Advanced" },
      { name: "Google Colab", level: "Intermediate" },
      { name: "Linux", level: "Basic" }
    ]
  }
];

const levelColor: Record<string, string> = {
  Advanced: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  Intermediate: "text-blue-400 bg-blue-500/10 border-blue-500/20",
  Strong: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  Good: "text-blue-400 bg-blue-500/10 border-blue-500/20",
  Basic: "text-yellow-400 bg-yellow-500/10 border-yellow-500/20",
  Learning: "text-yellow-400 bg-yellow-500/10 border-yellow-500/20"
};

export function Skills() {
  return (
    <Section id="skills" title="Technical Skills" subtitle="A comprehensive toolkit for AI, data science, and software engineering.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skillCategories.map((group, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="p-6 rounded-xl border border-border bg-card/50 hover:bg-card transition-colors"
          >
            <div className="flex items-center gap-3 mb-5 pb-3 border-b border-border">
              <div className="w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center text-primary">
                <group.icon className="w-4 h-4" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">
                {group.category}
              </h3>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {group.items.map((item) => (
                <span 
                  key={item.name} 
                  className={`px-3 py-1.5 rounded-md border text-sm font-medium cursor-default transition-colors ${levelColor[item.level] || "text-muted-foreground bg-muted border-border"}`}
                  title={`Proficiency: ${item.level}`}
                >
                  {item.name}
                  <span className="ml-1.5 text-xs opacity-60">· {item.level}</span>
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
