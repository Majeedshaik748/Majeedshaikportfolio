import { motion } from 'framer-motion';
import { Section } from './Section';
import { Brain, Zap, Lightbulb, Users, Rocket } from 'lucide-react';

const strengths = [
  {
    icon: Brain,
    title: "Analytical Problem-Solving",
    description: "Strong analytical and quantitative problem-solving mindset applied to real-world data challenges"
  },
  {
    icon: Zap,
    title: "Fast Learner",
    description: "Consistent self-driven technical growth, rapidly adapting to new tools and frameworks"
  },
  {
    icon: Lightbulb,
    title: "Data-to-Insights",
    description: "Ability to transform raw data into actionable insights that drive business decisions"
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Effective communication and collaborative teamwork abilities across cross-functional teams"
  },
  {
    icon: Rocket,
    title: "Passion for Scale",
    description: "Deeply passionate about software engineering, AI systems, and scalable technology solutions"
  }
];

export function Strengths() {
  return (
    <Section id="strengths" title="Key Strengths" subtitle="Core competencies that define my approach to engineering.">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {strengths.map((strength, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className="p-6 rounded-xl border border-border bg-card/50 hover:bg-card hover:border-primary/30 transition-all duration-300"
          >
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
              <strength.icon className="w-5 h-5" />
            </div>
            <h4 className="font-semibold text-foreground mb-2">{strength.title}</h4>
            <p className="text-muted-foreground text-sm leading-relaxed">{strength.description}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
