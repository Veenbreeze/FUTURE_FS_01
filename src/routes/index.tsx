import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "sonner";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { I18nProvider } from "@/lib/i18n";
import { ThemeProvider, useTheme } from "@/lib/theme";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "victor.io — Full Stack Web Developer" },
      {
        name: "description",
        content:
          "Portfolio of victor.io, a Full Stack Web Developer building fast, accessible web experiences with React, Node.js, and modern databases.",
      },
      { property: "og:title", content: "victor.io — Full Stack Web Developer" },
      {
        property: "og:description",
        content:
          "Selected projects, skills, and experience of a Full Stack Web Developer crafting elegant, performant products.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function ThemedToaster() {
  const { theme } = useTheme();
  return <Toaster theme={theme} position="bottom-right" />;
}

function Index() {
  return (
    <ThemeProvider>
      <I18nProvider>
        <div className="relative min-h-screen">
          <Navbar />
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <Contact />
          </main>
          <Footer />
          <ThemedToaster />
        </div>
      </I18nProvider>
    </ThemeProvider>
  );
}
