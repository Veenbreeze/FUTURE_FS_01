import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { Section } from "./Section";
import { useI18n } from "@/lib/i18n";

export function Experience() {
  const { t, lang } = useI18n();

  const experiences = [
    {
      company: "Future Interns",
      roleKey: "exp.role",
      date: lang === "sw" ? "Sasa hivi" : "Present",
      bullets:
        lang === "sw"
          ? [
              "Nilijenga na kutoa miundo ya React inayobadilika nikishirikiana na wabunifu na wahandisi wakuu.",
              "Niliendeleza RESTful APIs kwa kutumia Node.js na Express na kuunganisha na MongoDB.",
              "Nilishiriki katika ukaguzi wa msimbo na Agile sprints.",
            ]
          : [
              "Built responsive React interfaces collaborating with designers and engineers.",
              "Developed RESTful APIs using Node.js and Express with MongoDB integration.",
              "Participated in code reviews and agile development workflows.",
            ],
    },
    {
      company: "YAS",
      roleKey: lang === "sw" ? "Msimamizi wa data / Intern" : "Data Analyst Intern",
      date: "[12/2024] - [01/2025]",
      bullets:
        lang === "sw"
          ? [
              "Nilisaidia katika matengenezo ya mifumo ya TEHAMA na usaidizi wa watumiaji.",
              "Nilishiriki katika utatuzi wa matatizo ya taarifa na vifaa.",
              "Nilijifunza misingi ya usimamizi wa mifumo ya kampuni.",
            ]
          : [
              "Assisted in IT system maintenance and user support.",
              "Helped troubleshoot data and hardware issues.",
              "Learned enterprise IT operations and support workflows.",
            ],
    },
    {
      company: "MNRT",
      roleKey: lang === "sw" ? "Mwanafunzi wa IT / Intern" : "IT Intern",
      date: "[07/2025] - [10/2025]",
      bullets:
        lang === "sw"
          ? [
              "Nilisaidia katika usimamizi wa mifumo ya kidigitali ya taasisi.",
              "Nilifanya kazi ya uingizaji na uchambuzi wa data.",
              "Nilisaidia timu ya IT katika shughuli za kila siku za kiufundi.",
            ]
          : [
              "Supported digital system management within the organization.",
              "Handled data entry and basic data analysis tasks.",
              "Assisted IT team with daily technical operations.",
            ],
    },
  ];

  return (
    <Section
      id="experience"
      eyebrow={t("exp.eyebrow")}
      title={t("exp.title")}
      className="section-experience"
    >
      <div className="space-y-8">
        {experiences.map((exp) => (
          <motion.div
            key={exp.company}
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
                    {typeof t(exp.roleKey) === "string" ? t(exp.roleKey) : exp.roleKey}
                  </h3>

                  <span className="text-xs font-mono text-primary-glow uppercase tracking-wider">
                    {exp.date}
                  </span>
                </div>

                <div className="text-primary-glow font-medium mt-1">{exp.company}</div>

                <ul className="mt-6 space-y-3">
                  {exp.bullets.map((b) => (
                    <li key={b} className="flex gap-3 text-muted-foreground leading-relaxed">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-primary" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
