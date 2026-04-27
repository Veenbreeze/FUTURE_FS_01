import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "sw";

type Dict = Record<string, { en: string; sw: string }>;

export const translations: Dict = {
  // Nav
  "nav.about": { en: "About", sw: "Kuhusu" },
  "nav.skills": { en: "Skills", sw: "Ujuzi" },
  "nav.projects": { en: "Projects", sw: "Miradi" },
  "nav.experience": { en: "Experience", sw: "Uzoefu" },
  "nav.contact": { en: "Contact", sw: "Wasiliana" },
  "nav.resume": { en: "Resume", sw: "Wasifu" },
  "nav.hire": { en: "Hire me", sw: "Niajiri" },

  // Hero
  "hero.badge": {
    en: "Available for internships & junior roles",
    sw: "Napatikana kwa mafunzo na kazi za awali",
  },
  "hero.greet": { en: "Hi, I'm ", sw: "Habari, mimi ni " },
  "hero.role1": { en: "Full Stack", sw: "Full Stack" },
  "hero.role2": { en: "Developer.", sw: "Mtengenezaji." },
  "hero.desc": {
    en: "I design and build fast, accessible web experiences end-to-end — from pixel-perfect interfaces to scalable APIs. Crafting digital products that feel as good as they look.",
    sw: "Nabuni na kujenga tovuti za haraka na zinazofikika — kuanzia miundo kamili hadi APIs zinazokua. Natengeneza bidhaa za kidijitali zinazohisi vizuri kama zinavyoonekana.",
  },
  "hero.viewProjects": { en: "View Projects", sw: "Angalia Miradi" },
  "hero.contactMe": { en: "Contact Me", sw: "Wasiliana Nami" },
  "hero.downloadCV": { en: "Download CV", sw: "Pakua CV" },
  "hero.stat1": { en: "Years coding", sw: "Miaka ya kuandika" },
  "hero.stat2": { en: "Projects shipped", sw: "Miradi iliyokamilika" },
  "hero.stat3": { en: "Cups of coffee", sw: "Vikombe vya kahawa" },

  // About
  "about.eyebrow": { en: "About me", sw: "Kunihusu" },
  "about.title": {
    en: "Building the web, one commit at a time.",
    sw: "Najenga wavuti, hatua moja baada ya nyingine.",
  },
  "about.openToWork": { en: "Open to work", sw: "Naomba kazi" },
  "about.p1a": { en: "I'm a passionate ", sw: "Mimi ni " },
  "about.p1role": { en: "Full Stack Web Developer", sw: "Mtengenezaji wa Tovuti wa Full Stack" },
  "about.p1b": {
    en: " who loves turning ideas into elegant, performant products. My toolkit spans the entire stack — from crafting beautiful React interfaces to designing robust Node.js APIs and database layers.",
    sw: " mwenye shauku ya kugeuza mawazo kuwa bidhaa nzuri na zenye utendaji bora. Ujuzi wangu unahusisha tabaka zote — kuanzia React hadi APIs za Node.js na hifadhidata.",
  },
  "about.p2": {
    en: "I'm currently sharpening my craft as a Full Stack Intern at Future Interns, where I collaborate on real-world projects and ship features that users actually use.",
    sw: "Kwa sasa ninajiendeleza kama Mwanafunzi wa Full Stack katika Future Interns, ambapo nashirikiana kwenye miradi halisi na kutoa vipengele vinavyotumiwa na watumiaji.",
  },
  "about.p3": {
    en: "My goal? To join a team where I can grow, contribute meaningfully, and help build products that people love.",
    sw: "Lengo langu? Kujiunga na timu ambapo ninaweza kukua, kuchangia kwa maana, na kusaidia kujenga bidhaa watu wanazopenda.",
  },
  "about.v1.t": { en: "Clean code", sw: "Msimbo safi" },
  "about.v1.d": {
    en: "I write readable, maintainable code that scales with the product.",
    sw: "Naandika msimbo unaosomeka na unaoweza kudumishwa.",
  },
  "about.v2.t": { en: "Ship fast", sw: "Toa haraka" },
  "about.v2.d": {
    en: "Bias for action — iterate quickly, learn from real users.",
    sw: "Kupendelea hatua — kurudia haraka, kujifunza kutoka kwa watumiaji.",
  },
  "about.v3.t": { en: "Detail obsessed", sw: "Makini na undani" },
  "about.v3.d": {
    en: "Every pixel, every interaction, every millisecond matters.",
    sw: "Kila pikseli, kila mwingiliano, kila millisekunde ni muhimu.",
  },

  // Skills
  "skills.eyebrow": { en: "Skills", sw: "Ujuzi" },
  "skills.title": { en: "My technical toolkit.", sw: "Zana zangu za kiufundi." },
  "skills.frontend": { en: "Frontend", sw: "Mbele" },
  "skills.backend": { en: "Backend", sw: "Nyuma" },
  "skills.database": { en: "Database", sw: "Hifadhidata" },
  "skills.tools": { en: "Tools", sw: "Zana" },

  // Projects
  "projects.eyebrow": { en: "Selected work", sw: "Kazi zilizochaguliwa" },
  "projects.title": { en: "Projects I'm proud of.", sw: "Miradi ninayojivunia." },
  "projects.demo": { en: "Live Demo", sw: "Onyesho la Moja kwa Moja" },
  "projects.github": { en: "GitHub", sw: "GitHub" },

  // Experience
  "exp.eyebrow": { en: "Experience", sw: "Uzoefu" },
  "exp.title": { en: "Where I'm growing.", sw: "Pale ninapokua." },
  "exp.present": { en: "Present", sw: "Sasa" },
  "exp.role": {
    en: "Full Stack Web Development Intern",
    sw: "Mwanafunzi wa Full Stack Web Development",
  },

  // Contact
  "contact.eyebrow": { en: "Get in touch", sw: "Wasiliana nami" },
  "contact.title": { en: "Let's build something together.", sw: "Tujenge kitu pamoja." },
  "contact.intro": {
    en: "Have a project in mind, an internship opportunity, or just want to say hi? I'd love to hear from you.",
    sw: "Una mradi akilini, fursa ya mafunzo, au unataka kusalimia tu? Ningependa kukusikia.",
  },
  "contact.name": { en: "Name", sw: "Jina" },
  "contact.email": { en: "Email", sw: "Barua pepe" },
  "contact.message": { en: "Message", sw: "Ujumbe" },
  "contact.namePh": { en: "Your name", sw: "Jina lako" },
  "contact.msgPh": {
    en: "Tell me about your project or opportunity…",
    sw: "Niambie kuhusu mradi au fursa yako…",
  },
  "contact.send": { en: "Send message", sw: "Tuma ujumbe" },
  "contact.sending": { en: "Sending…", sw: "Inatuma…" },
  "contact.success": {
    en: "Message sent! I'll get back to you soon.",
    sw: "Ujumbe umetumwa! Nitakujibu hivi karibuni.",
  },
  "contact.error": {
    en: "Couldn't send message. Please try again or email me directly.",
    sw: "Imeshindwa kutuma. Tafadhali jaribu tena au nitumie barua pepe moja kwa moja.",
  },

  // Footer
  "footer.copy": { en: "Designed & built with care.", sw: "Imeundwa na kujengwa kwa umakini." },
};

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (k: keyof typeof translations) => string };
const I18nCtx = createContext<Ctx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    const stored = (typeof localStorage !== "undefined" &&
      localStorage.getItem("lang")) as Lang | null;
    if (stored === "en" || stored === "sw") setLangState(stored);
  }, []);
  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {}
  };
  const t = (k: keyof typeof translations) => translations[k]?.[lang] ?? String(k);
  return <I18nCtx.Provider value={{ lang, setLang, t }}>{children}</I18nCtx.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nCtx);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
