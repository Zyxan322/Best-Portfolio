import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { PageShell } from "@/components/site/PageShell";
import { PageHero } from "@/components/site/PageHero";
import { Section, SectionHeader } from "@/components/site/Section";
import { TiltCard } from "@/components/site/TiltCard";
import { Award } from "lucide-react";
import heroCerts from "@/assets/hero-certifications.jpg";

const certs = [
  { t: "AWS Cloud Practitioner Essentials", o: "Amazon Web Services (AWS)", y: "2025" },
  {
    t: "Microsoft Learn Student Ambassador – Python Wizardry Challenge",
    o: "Microsoft",
    y: "2025",
  },
  { t: "Cisco Python Essentials 1", o: "Cisco Networking Academy", y: "2024" },
  {
    t: "PCAP – Certified Associate in Python Programming",
    o: "Python Institute & Cisco",
    y: "2025",
  },
  { t: "Introduction to Data Science", o: "Cisco Networking Academy", y: "2024" },
  {
    t: "Basics of Python Programming for Absolute Beginners Bootcamp",
    o: "Open Weaver",
    y: "2024",
  },
];

export default function CertsPage() {
  return (
    <PageShell>
      <Helmet>
        <title>Certifications — Muhammad Zeeshan</title>
        <meta
          name="description"
          content="Professional certifications across UX, frontend, SEO, and AI."
        />
        <meta property="og:title" content="Certifications — Muhammad Zeeshan" />
        <meta
          property="og:description"
          content="Recognized credentials across product, design, and engineering."
        />
        <link rel="canonical" href="https://github.com/Zyxan322/Best-Portfolio/certifications" />
      </Helmet>
      <PageHero
        eyebrow="Credentials · Verified"
        words={["Certifications."]}
        title="Certifications."
        description="A non-exhaustive list of formal credentials across product, design, frontend, SEO and AI. Practical track record on the Projects page."
        image={heroCerts}
        imageAlt="Stacked obsidian and gold medallion certifications"
        stats={[
          { k: "6", v: "Credentials" },
          { k: "3", v: "Domains" },
          { k: "2025", v: "Latest" },
        ]}
        ctas={[
          { label: "Hire Me", to: "/contact", primary: true },
          { label: "See Skills", to: "/skills" },
        ]}
      />
      <Section>
        <SectionHeader
          eyebrow="Credentials"
          title="Certifications & continued craft."
          description="A non-exhaustive list of formal credentials. Practical track record on the Projects page."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certs.map((c, i) => (
            <motion.div
              key={c.t}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
            >
              <TiltCard className="p-6 h-full">
                <Award className="h-6 w-6 text-[oklch(0.88_0.10_90)]" />
                <h3 className="mt-4 text-lg font-semibold leading-snug">{c.t}</h3>
                <div className="mt-2 text-sm text-muted-foreground">{c.o}</div>
                <div className="mt-4 text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  {c.y}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </Section>
    </PageShell>
  );
}
