import { motion } from "framer-motion";
import { Layout, Server, Database, Wrench } from "lucide-react";
import { Section } from "./Section";
import { useI18n } from "@/lib/i18n";

export function Skills() {
  const { t } = useI18n();
  const groups = [
    {
      icon: Layout,
      title: t("skills.frontend"),
      skills: ["HTML", "CSS", "JavaScript", "React", "TypeScript", "Tailwind"],
    },
    {
      icon: Server,
      title: t("skills.backend"),
      skills: ["Node.js", "Express", "REST APIs", "JWT Auth", "Django", "PHP"],
    },
    {
      icon: Database,
      title: t("skills.database"),
      skills: ["MongoDB", "MySQL", "PostgreSQL", "Mongoose"],
    },
    {
      icon: Wrench,
      title: t("skills.tools"),
      skills: ["Git", "GitHub", "Postman", "VS Code", "Vite", "Figma"],
    },
  ];

  return (
    <Section
      id="skills"
      eyebrow={t("skills.eyebrow")}
      title={t("skills.title")}
      className="section-skills"
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {groups.map((g, i) => (
          <motion.div
            key={g.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            whileHover={{ y: -6 }}
            className="glass rounded-2xl p-6 hover:border-primary/40 transition-colors"
          >
            <div className="inline-flex rounded-xl bg-gradient-primary p-2.5 shadow-glow mb-5">
              <g.icon size={18} className="text-primary-foreground" />
            </div>
            <h3 className="font-semibold text-foreground mb-4">{g.title}</h3>
            <ul className="space-y-2">
              {g.skills.map((s) => (
                <li key={s} className="text-sm text-muted-foreground flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-primary-glow" />
                  {s}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
