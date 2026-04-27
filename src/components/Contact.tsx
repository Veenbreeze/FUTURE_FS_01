import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { Github, Linkedin, Mail, Send } from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";
import emailjs from "@emailjs/browser";
import { Section } from "./Section";
import { EMAILJS_CONFIG } from "@/lib/emailjs-config";
import { useI18n } from "@/lib/i18n";

const schema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255),
  message: z.string().trim().min(10).max(1000),
});

const socials = [
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com/Veenbreeze",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/victor-mpambije-182931356/",
  },
  {
    icon: Mail,
    label: "Email",
    href: "mpambijevictor04@gmail.com",
  },
];

const TO_EMAIL = "mpambijevictor04@gmail.com";

export function Contact() {
  const { t } = useI18n();
  const [submitting, setSubmitting] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const result = schema.safeParse({
      name: String(fd.get("from_name") ?? ""),
      email: String(fd.get("from_email") ?? ""),
      message: String(fd.get("message") ?? ""),
    });
    if (!result.success) {
      toast.error(result.error.issues[0]?.message ?? "Invalid input");
      return;
    }

    setSubmitting(true);
    try {
      // Use sendForm so EmailJS template variables auto-map from input `name` attributes:
      //   {{from_name}}, {{from_email}}, {{message}}, {{to_email}}
      await emailjs.sendForm(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId, form, {
        publicKey: EMAILJS_CONFIG.publicKey,
      });
      toast.success(t("contact.success"));
      formRef.current?.reset();
    } catch (err) {
      console.error("EmailJS error:", err);
      toast.error(t("contact.error"));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Section
      id="contact"
      eyebrow={t("contact.eyebrow")}
      title={t("contact.title")}
      className="section-contact"
    >
      <div className="grid lg:grid-cols-5 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2 space-y-6"
        >
          <p className="text-lg text-muted-foreground leading-relaxed">{t("contact.intro")}</p>

          <div className="space-y-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 glass rounded-xl px-4 py-3 hover:border-primary/50 hover:translate-x-1 transition-all group"
              >
                <div className="rounded-lg bg-gradient-primary p-2 shadow-glow">
                  <s.icon size={16} className="text-primary-foreground" />
                </div>
                <span className="text-sm font-medium text-foreground">{s.label}</span>
                <span className="ml-auto text-muted-foreground group-hover:text-foreground text-sm">
                  →
                </span>
              </a>
            ))}
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          onSubmit={handleSubmit}
          ref={formRef}
          className="lg:col-span-3 glass rounded-3xl p-6 md:p-8 space-y-5"
        >
          {/* Hidden field — maps to {{to_email}} in your EmailJS template */}
          <input type="hidden" name="to_email" value={TO_EMAIL} />

          <div className="grid sm:grid-cols-2 gap-5">
            <Field
              label={t("contact.name")}
              name="from_name"
              type="text"
              placeholder={t("contact.namePh")}
            />
            <Field
              label={t("contact.email")}
              name="from_email"
              type="email"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
              {t("contact.message")}
            </label>
            <textarea
              name="message"
              rows={5}
              maxLength={1000}
              placeholder={t("contact.msgPh")}
              className="mt-2 w-full rounded-xl bg-secondary/50 border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary transition-colors resize-none"
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-primary px-7 py-3.5 text-sm font-medium text-primary-foreground shadow-glow hover:scale-[1.03] transition-transform disabled:opacity-60"
          >
            {submitting ? (
              t("contact.sending")
            ) : (
              <>
                {t("contact.send")} <Send size={15} />
              </>
            )}
          </button>
        </motion.form>
      </div>
    </Section>
  );
}

function Field({
  label,
  name,
  type,
  placeholder,
}: {
  label: string;
  name: string;
  type: string;
  placeholder: string;
}) {
  return (
    <div>
      <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
        {label}
      </label>
      <input
        name={name}
        type={type}
        maxLength={255}
        placeholder={placeholder}
        className="mt-2 w-full rounded-xl bg-secondary/50 border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary transition-colors"
      />
    </div>
  );
}
