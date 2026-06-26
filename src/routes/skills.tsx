import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { PageShell } from "@/components/site/PageShell";
import { PageHero } from "@/components/site/PageHero";
import { Section, SectionHeader } from "@/components/site/Section";
import heroSkills from "@/assets/hero-skills.jpg";

const skills = [
  { t: "Python", v: 94 },
  { t: "Machine Learning", v: 92 },
  { t: "Artificial Intelligence", v: 93 },
  { t: "Generative AI", v: 91 },
  { t: "LLMs", v: 90 },
  { t: "Prompt Engineering", v: 89 },
  { t: "NumPy", v: 87 },
  { t: "Pandas", v: 88 },
  { t: "Scikit-learn", v: 86 },
  { t: "FastAPI", v: 88 },
  { t: "Streamlit", v: 84 },
  { t: "REST APIs", v: 90 },
  { t: "SQL", v: 87 },
  { t: "Git", v: 90 },
  { t: "GitHub", v: 91 },
  { t: "React", v: 95 },
  { t: "Next.js", v: 93 },
  { t: "TypeScript", v: 94 },
  { t: "JavaScript", v: 95 },
  { t: "Tailwind CSS", v: 94 },
  { t: "Frontend Development", v: 96 },
  { t: "3D Websites", v: 90 },
  { t: "Three.js", v: 88 },
  { t: "GSAP", v: 86 },
  { t: "Framer Motion", v: 89 },
  { t: "WebGL", v: 82 },
  { t: "Responsive Design", v: 95 },
  { t: "Performance Optimization", v: 94 },
  { t: "UI/UX Design", v: 95 },
  { t: "Figma", v: 94 },
  { t: "Wireframing", v: 92 },
  { t: "Prototyping", v: 93 },
  { t: "Design Systems", v: 91 },
  { t: "User Research", v: 88 },
];

export default function SkillsPage() {
  return (
    <PageShell>
      <Helmet>
        <title>Skills — Muhammad Zeeshan</title>
        <meta
          name="description"
          content="Skill matrix: Next.js, TypeScript, React, Tailwind, UI/UX, SEO, AI tools, Framer Motion, Odoo, Product Design."
        />
        <meta property="og:title" content="Skills — Muhammad Zeeshan" />
        <meta
          property="og:description"
          content="A precision toolkit for shipping premium SaaS products."
        />
        <link rel="canonical" href="https://github.com/Zyxan322/Best-Portfolio/skills" />
      </Helmet>
      <PageHero
        eyebrow="Toolkit · Stack"
        words={["Skills."]}
        title="Skills."
        description="A precision stack for premium products — sharpened across years of shipping production SaaS, brand sites, and AI tooling."
        image={heroSkills}
        imageAlt="Chrome and obsidian instrument cluster with gold accents"
        stats={[
          { k: "12+", v: "Core tools" },
          { k: "5+", v: "Years" },
          { k: "96", v: "% React" },
        ]}
        ctas={[
          { label: "Hire Me", to: "/contact", primary: true },
          { label: "See Work", to: "/projects" },
        ]}
      />
      <Section>
        <SectionHeader
          eyebrow="Toolkit"
          title="A precision stack for premium products."
          description="Sharpened across years of shipping production SaaS, brand sites, and AI tooling."
        />

        <div className="grid md:grid-cols-2 gap-x-10 gap-y-5">
          {skills.map((s, i) => (
            <motion.div
              key={s.t}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="relative"
            >
              <div className="flex items-baseline justify-between text-sm">
                <span className="font-medium">{s.t}</span>
                <span className="font-mono text-xs text-muted-foreground">{s.v}%</span>
              </div>
              <div className="mt-2 h-[3px] rounded-full bg-white/5 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${s.v}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: i * 0.03 }}
                  className="h-full bg-gradient-to-r from-[oklch(0.88_0.10_90)] via-[oklch(0.78_0.14_80)] to-[oklch(0.55_0.10_75)]"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </Section>
    </PageShell>
  );
}
