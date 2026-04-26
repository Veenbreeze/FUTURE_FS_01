import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { Github, Linkedin, Mail, Send } from "lucide-react";
import { z } from "zod";
import { toast } from "sonner";
import emailjs from "@emailjs/browser";
import { Section } from "./Section";
import { EMAILJS_CONFIG } from "@/lib/emailjs-config";

const schema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(1000),
});

const socials = [
  { icon: Github, label: "GitHub", href: "https://github.com" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com" },
  { icon: Mail, label: "Email", href: "mailto:hello@victor.io" },
];

export function Contact() {
  const [submitting, setSubmitting] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      message: String(fd.get("message") ?? ""),
    };
    const result = schema.safeParse(data);
    if (!result.success) {
      toast.error(result.error.issues[0]?.message ?? "Invalid input");
      return;
    }

    if (
      EMAILJS_CONFIG.serviceId === "YOUR_SERVICE_ID" ||
      EMAILJS_CONFIG.publicKey === "YOUR_PUBLIC_KEY"
    ) {
      toast.error("EmailJS isn't configured yet. Add your keys in src/lib/emailjs-config.ts");
      return;
    }

    setSubmitting(true);
    try {
      await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        {
          from_name: data.name,
          from_email: data.email,
          message: data.message,
          to_email: "hello@victor.io",
        },
        { publicKey: EMAILJS_CONFIG.publicKey },
      );
      toast.success("Message sent! I'll get back to you soon.");
      formRef.current?.reset();
    } catch (err) {
      console.error("EmailJS error:", err);
      toast.error("Couldn't send message. Please try again or email me directly.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Section id="contact" eyebrow="Get in touch" title="Let's build something together.">
      <div className="grid lg:grid-cols-5 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2 space-y-6"
        >
          <p className="text-lg text-muted-foreground leading-relaxed">
            Have a project in mind, an internship opportunity, or just want to say hi?
            I'd love to hear from you.
          </p>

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
                <span className="ml-auto text-muted-foreground group-hover:text-foreground text-sm">→</span>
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
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Name" name="name" type="text" placeholder="Your name" />
            <Field label="Email" name="email" type="email" placeholder="you@example.com" />
          </div>
          <div>
            <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
              Message
            </label>
            <textarea
              name="message"
              rows={5}
              maxLength={1000}
              placeholder="Tell me about your project or opportunity…"
              className="mt-2 w-full rounded-xl bg-secondary/50 border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary transition-colors resize-none"
            />
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-primary px-7 py-3.5 text-sm font-medium text-primary-foreground shadow-glow hover:scale-[1.03] transition-transform disabled:opacity-60"
          >
            {submitting ? "Sending…" : (<>Send message <Send size={15} /></>)}
          </button>
        </motion.form>
      </div>
    </Section>
  );
}

function Field({
  label, name, type, placeholder,
}: { label: string; name: string; type: string; placeholder: string }) {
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
