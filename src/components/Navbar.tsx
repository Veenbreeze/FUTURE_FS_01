import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X, Sun, Moon, Languages } from "lucide-react";
import { cn } from "@/lib/utils";
import { useI18n } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";

export function Navbar() {
  const { t, lang, setLang } = useI18n();
  const { theme, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const links = [
    { href: "#about", label: t("nav.about") },
    { href: "#skills", label: t("nav.skills") },
    { href: "#projects", label: t("nav.projects") },
    { href: "#experience", label: t("nav.experience") },
    { href: "#contact", label: t("nav.contact") },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled ? "py-3" : "py-5",
      )}
    >
      <div className="mx-auto max-w-6xl px-5">
        <div
          className={cn(
            "flex items-center justify-between rounded-2xl px-5 py-3 transition-all gap-3",
            scrolled ? "glass shadow-elegant" : "bg-transparent",
          )}
        >
          <a href="#home" className="flex items-center gap-2 group">
            <span className="h-2.5 w-2.5 rounded-full bg-gradient-primary shadow-glow" />
            <span className="font-display font-semibold tracking-tight">
              victor<span className="text-gradient-primary">.io</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-md"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setLang(lang === "en" ? "sw" : "en")}
              aria-label="Toggle language"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full glass px-3 py-2 text-xs font-medium text-foreground hover:border-primary/50 transition-colors"
            >
              <Languages size={14} />
              {lang.toUpperCase()}
            </button>
            <button
              onClick={toggle}
              aria-label="Toggle theme"
              className="inline-flex items-center justify-center rounded-full glass h-9 w-9 text-foreground hover:border-primary/50 transition-colors"
            >
              {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            <a
              href={`${import.meta.env.BASE_URL}resume.pdf`}
              download="Victor-io-Resume.pdf"
              className="hidden md:inline-flex items-center rounded-full glass px-4 py-2 text-sm font-medium text-foreground hover:border-primary/50 transition-colors"
            >
              {t("nav.resume")}
            </a>
            <a
              href="#contact"
              className="hidden md:inline-flex items-center rounded-full bg-gradient-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-glow hover:scale-[1.03] transition-transform"
            >
              {t("nav.hire")}
            </a>

            <button
              className="md:hidden p-2 text-foreground"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden mt-2 glass rounded-2xl p-3 flex flex-col"
          >
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 text-sm text-muted-foreground hover:text-foreground"
              >
                {l.label}
              </a>
            ))}
            <button
              onClick={() => setLang(lang === "en" ? "sw" : "en")}
              className="text-left px-3 py-2.5 text-sm text-muted-foreground hover:text-foreground"
            >
              {lang === "en" ? "Swahili" : "English"}
            </button>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
}
