import { motion } from 'framer-motion';
import { Section } from './Section';
import { Award, Shield, Sparkles, Globe } from 'lucide-react';

const certifications = [
  {
    icon: Award,
    title: "Machine Learning for Data Science Projects",
    issuer: "IBM",
    color: "text-blue-400 bg-blue-500/10 border-blue-500/20"
  },
  {
    icon: Shield,
    title: "AWS Academy Graduate — Cloud Foundations",
    issuer: "Amazon Web Services",
    color: "text-yellow-400 bg-yellow-500/10 border-yellow-500/20"
  },
  {
    icon: Sparkles,
    title: "Deep Learning for Business",
    issuer: "Yonsei University",
    color: "text-purple-400 bg-purple-500/10 border-purple-500/20"
  },
  {
    icon: Globe,
    title: "Cisco Networking Basics",
    issuer: "Cisco",
    color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20"
  }
];

export function Certifications() {
  return (
    <Section id="certifications" title="Certifications" subtitle="Professional certifications validating my expertise.">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {certifications.map((cert, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="flex items-center gap-4 p-5 rounded-xl border border-border bg-card/50 hover:bg-card hover:shadow-lg transition-all duration-300 group"
          >
            <div className={`shrink-0 w-12 h-12 rounded-lg flex items-center justify-center border ${cert.color}`}>
              <cert.icon className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-semibold text-foreground text-sm group-hover:text-primary transition-colors">
                {cert.title}
              </h4>
              <p className="text-muted-foreground text-xs">{cert.issuer}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
