import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Section } from "./Section";
import { useI18n } from "@/lib/i18n";

export function Projects() {
  const { t, lang } = useI18n();

  const projects = [
    {
      title: "TaskFlow — Productivity App",
      desc: lang === "sw"
        ? "Programu kamili ya kusimamia kazi yenye usawazishaji wa wakati halisi, mbao za drag-and-drop na ushirikiano wa timu. JWT auth na ufikiaji wa kulingana na jukumu."
        : "Full-stack task manager with real-time sync, drag-and-drop boards, and team collaboration. JWT auth and role-based access.",
      tech: ["React", "Node.js", "Express", "MongoDB", "Socket.io"],
      demo: "#", github: "#",
      color: "from-blue-500/20 to-violet-500/20",
    },
    {
      title: "ShopWave — E-commerce",
      desc: lang === "sw"
        ? "Duka la kisasa lenye Stripe checkout, utafutaji wa bidhaa, kikapu cha nguvu, na dashibodi ya msimamizi kwa usimamizi wa hisa."
        : "Modern storefront with Stripe checkout, product search, dynamic cart, and an admin dashboard for inventory management.",
      tech: ["React", "Express", "MySQL", "Stripe API", "Tailwind"],
      demo: "#", github: "#",
      color: "from-violet-500/20 to-fuchsia-500/20",
    },
    {
      title: "DevConnect — Social Platform",
      desc: lang === "sw"
        ? "Jukwaa la jamii kwa watengenezaji — wasifu, machapisho, kufuata, na mazungumzo ya moja kwa moja. Imeboreshwa kwa kasi na ufikivu."
        : "A community platform for developers — profiles, posts, follows, and a live chat. Optimized for speed and accessibility.",
      tech: ["React", "Node.js", "MongoDB", "REST API", "JWT"],
      demo: "#", github: "#",
      color: "from-cyan-500/20 to-blue-500/20",
    },
  ];

  return (
    <Section id="projects" eyebrow={t("projects.eyebrow")} title={t("projects.title")} className="section-projects">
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
