import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Section } from "./Section";
import { useI18n } from "@/lib/i18n";

export function Projects() {
  const { t, lang } = useI18n();

  const projects = [
    {
      title: "Hospital Management System",
      desc:
        lang === "sw"
          ? "Mfumo wa Usimamizi wa Hospitali (Meditrack) ni jukwaa kamili la usimamizi wa huduma za afya lililobuniwa kurahisisha huduma kwa wagonjwa, ufuatiliaji wa dawa, na uratibu wa wahudumu wa afya"
          : "Hospital Management System** (Meditrack) is a complete healthcare management platform designed to streamline patient care, medication tracking, and caregiver coordination",
      tech: ["Django", "HTML", "CSS", "JavaScript", "Bootstrap", "postgreSQL", "tailwind"],
      demo: "https://github.com/Veenbreeze/hospital-system",
      github: "https://github.com/Veenbreeze/hospital-system",
      color: "from-blue-500/20 to-violet-500/20",
    },
    {
      title: "Abode Harmony — Property Management System",
      desc:
        lang === "sw"
          ? "Abode Harmony ni mfumo wa usimamizi wa mali uliotengenezwa kwa kutumia React na TypeScript, unaowawezesha wamiliki wa nyumba na wapangaji kusimamia mali, malipo, na maombi kwa ufanisi."
          : "Abode Harmony is a React and TypeScript property management system for landlords and tenants to manage properties, payments, and requests efficiently",
      tech: ["TypeScript", "React", "Tailwind", "Stripe API"],
      demo: "https://github.com/Veenbreeze/abode-harmony-83",
      github: "https://github.com/Veenbreeze/abode-harmony-83",
      color: "from-violet-500/20 to-fuchsia-500/20",
    },
    {
      title: "RoomSync — Hostel Management System",
      desc:
        lang === "sw"
          ? "RoomSync ni mfumo wa kisasa wa usimamizi wa hosteli/vyumba uliobuniwa kurahisisha uendeshaji wa malazi. Husaidia kusimamia vyumba, wapangaji, na uhifadhi (bookings) kwa ufanisi, na kutoa jukwaa lililoandaliwa vizuri kwa shughuli za hosteli au mabweni."
          : "RoomSync is a modern Hostel/Room Management System designed to simplify accommodation administration. It helps manage rooms, tenants, and bookings efficiently, providing an organized platform for hostel or dormitory operations.",
      tech: ["PHP", "MySQL", "HTML", "CSS", "JavaScript", "Bootstrap"],
      demo: "https://github.com/Veenbreeze/roomsync",
      github: "https://github.com/Veenbreeze/roomsync",
      color: "from-cyan-500/20 to-blue-500/20",
    },
  ];

  return (
    <Section
      id="projects"
      eyebrow={t("projects.eyebrow")}
      title={t("projects.title")}
      className="section-projects"
    >
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -8 }}
            className="group relative glass rounded-2xl overflow-hidden hover:border-primary/50 transition-all"
          >
            <div className={`relative h-44 bg-gradient-to-br ${p.color} overflow-hidden`}>
              <div className="absolute inset-0 grid-pattern opacity-40" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="font-mono text-xs text-foreground/60 group-hover:scale-110 transition-transform duration-500">
                  {`<${p.title.split(" — ")[0]} />`}
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-80" />
            </div>

            <div className="p-6">
              <h3 className="text-lg font-semibold text-foreground group-hover:text-gradient-primary transition-colors">
                {p.title}
              </h3>
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{p.desc}</p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.tech.map((tech) => (
                  <span
                    key={tech}
                    className="text-[11px] font-mono px-2 py-1 rounded-md bg-secondary text-muted-foreground border border-border"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex gap-2">
                <a
                  href={p.demo}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-gradient-primary px-3 py-2 text-xs font-medium text-primary-foreground hover:scale-[1.03] transition-transform"
                >
                  <ExternalLink size={13} /> {t("projects.demo")}
                </a>
                <a
                  href={p.github}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-border bg-secondary/50 px-3 py-2 text-xs font-medium text-foreground hover:border-primary/50 transition-colors"
                >
                  <Github size={13} /> {t("projects.github")}
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
