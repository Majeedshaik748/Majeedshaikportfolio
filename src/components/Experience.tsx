import { motion } from 'framer-motion';
import { Section } from './Section';
import { Calendar, MapPin } from 'lucide-react';

export function Experience() {
  return (
    <Section id="experience" title="Training & Experience" subtitle="Hands-on experience building data-driven solutions.">
      <div className="max-w-3xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative flex items-start gap-4"
        >
          {/* Timeline */}
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-full border-4 border-background bg-primary/20 shrink-0 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-primary" />
            </div>
            <div className="w-0.5 bg-gradient-to-b from-primary/50 to-border flex-1" />
          </div>

          <div className="flex-1 pb-8">
            <div className="p-6 rounded-xl border border-border bg-card/50 hover:bg-card transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2 gap-2">
                <h3 className="text-xl font-bold text-foreground">Data Science Technical Training Program</h3>
              </div>
              
              <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-6">
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>Completed</span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  <span>Online / Remote</span>
                </div>
              </div>

              <ul className="list-disc list-outside ml-4 space-y-3 text-muted-foreground">
                <li className="text-sm/relaxed">Worked on <span className="text-foreground font-medium">predictive modeling</span> and real-world data analysis tasks using structured datasets</li>
                <li className="text-sm/relaxed">Applied <span className="text-foreground font-medium">machine learning workflows</span> including preprocessing, feature engineering, training, and evaluation</li>
                <li className="text-sm/relaxed">Converted business-oriented challenges into <span className="text-foreground font-medium">data-driven analytical solutions</span></li>
                <li className="text-sm/relaxed">Strengthened hands-on expertise in <span className="text-foreground font-medium">Python, analytics, and ML workflows</span></li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
