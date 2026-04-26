import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { Section } from "./Section";

export function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I'm growing.">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative glass rounded-3xl p-8 md:p-10 hover:border-primary/40 transition-colors"
      >
        <div className="absolute top-0 left-0 h-1 w-full bg-gradient-primary rounded-t-3xl" />

        <div className="flex flex-col md:flex-row md:items-start gap-6">
          <div className="rounded-2xl bg-gradient-primary p-4 shadow-glow w-fit">
            <Briefcase size={24} className="text-primary-foreground" />
          </div>

          <div className="flex-1">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-2xl font-semibold text-foreground">
                Full Stack Web Development Intern
              </h3>
              <span className="text-xs font-mono text-primary-glow uppercase tracking-wider">
                Present
              </span>
            </div>
            <div className="text-primary-glow font-medium mt-1">Future Interns</div>

            <ul className="mt-6 space-y-3">
              {[
                "Built and shipped responsive React interfaces collaborating with designers and senior engineers, learning industry-standard workflows.",
                "Developed RESTful APIs in Node.js and Express, integrating with MongoDB and writing clean, well-documented endpoints.",
                "Participated in code reviews, version control via Git/GitHub, and agile sprints — gaining real-world experience on production-grade projects.",
              ].map((b) => (
                <li key={b} className="flex gap-3 text-muted-foreground leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-primary" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}
