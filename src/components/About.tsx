import { motion } from "framer-motion";
import { Code2, Rocket, Target } from "lucide-react";
import { Section } from "./Section";

const values = [
  {
    icon: Code2,
    title: "Clean code",
    desc: "I write readable, maintainable code that scales with the product.",
  },
  {
    icon: Rocket,
    title: "Ship fast",
    desc: "Bias for action — iterate quickly, learn from real users.",
  },
  {
    icon: Target,
    title: "Detail obsessed",
    desc: "Every pixel, every interaction, every millisecond matters.",
  },
];

export function About() {
  return (
    <Section id="about" eyebrow="About me" title="Building the web, one commit at a time.">
      <div className="grid lg:grid-cols-5 gap-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-3 space-y-5 text-lg text-muted-foreground leading-relaxed"
        >
          <p>
            I'm a passionate <span className="text-foreground">Full Stack Web Developer</span>{" "}
            who loves turning ideas into elegant, performant products. My toolkit spans the
            entire stack — from crafting beautiful React interfaces to designing robust
            Node.js APIs and database layers.
          </p>
          <p>
            I'm currently sharpening my craft as a Full Stack Intern at{" "}
            <span className="text-foreground">Future Interns</span>, where I collaborate on
            real-world projects and ship features that users actually use.
          </p>
          <p>
            My goal? To join a team where I can grow, contribute meaningfully, and help
            build products that people love.
          </p>
        </motion.div>

        <div className="lg:col-span-2 space-y-4">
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
    </Section>
  );
}
