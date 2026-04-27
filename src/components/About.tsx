import { motion } from "framer-motion";
import { Code2, Rocket, Target } from "lucide-react";
import { Section } from "./Section";
import profilePic from "@/assets/WhatsApp Image 2026-04-26 at 19.29.10.jpeg";
import { useI18n } from "@/lib/i18n";

export function About() {
  const { t } = useI18n();
  const values = [
    { icon: Code2, title: t("about.v1.t"), desc: t("about.v1.d") },
    { icon: Rocket, title: t("about.v2.t"), desc: t("about.v2.d") },
    { icon: Target, title: t("about.v3.t"), desc: t("about.v3.d") },
  ];

  return (
    <Section
      id="about"
      eyebrow={t("about.eyebrow")}
      title={t("about.title")}
      className="section-about"
    >
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-4 relative mx-auto lg:mx-0 max-w-xs w-full"
        >
          <div className="absolute -inset-4 bg-gradient-primary rounded-3xl blur-2xl opacity-30" />
          <div className="relative aspect-square rounded-3xl overflow-hidden glass p-1.5">
            <img
              src={profilePic}
              alt="Portrait of victor.io, full stack developer"
              loading="lazy"
              width={768}
              height={768}
              className="w-full h-full object-cover rounded-[1.25rem]"
            />
          </div>
          <div className="absolute -bottom-3 -right-3 glass rounded-2xl px-3 py-2 text-xs font-mono">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 mr-2 animate-pulse" />
            {t("about.openToWork")}
          </div>
        </motion.div>

        <div className="lg:col-span-8 grid md:grid-cols-5 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-3 space-y-5 text-base md:text-lg text-muted-foreground leading-relaxed"
          >
            <p>
              {t("about.p1a")}
              <span className="text-foreground">{t("about.p1role")}</span>
              {t("about.p1b")}
            </p>
            <p>{t("about.p2")}</p>
            <p>{t("about.p3")}</p>
          </motion.div>

          <div className="md:col-span-2 space-y-4">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass rounded-2xl p-5 hover:border-primary/40 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-gradient-primary p-2.5 shadow-glow">
                    <v.icon size={18} className="text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{v.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{v.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
