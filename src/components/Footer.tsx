import { Github, Linkedin, Mail } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="border-t border-border px-5 py-10">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-5">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-gradient-primary" />
          <span className="font-display font-semibold tracking-tight">
            victor<span className="text-gradient-primary">.io</span>
          </span>
        </div>

        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} victor.io — {t("footer.copy")}
        </p>

        <div className="flex items-center gap-2">
          {[
            { icon: Github, href: "https://github.com/Veenbreeze" },
            { icon: Linkedin, href: "https://www.linkedin.com/in/victor-mpambije-182931356/" },
            { icon: Mail, href: "mpambijevictor04@gmail.com" },
          ].map((s, i) => (
            <a
              key={i}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
            >
              <s.icon size={16} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
