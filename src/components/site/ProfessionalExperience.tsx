import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";
import { Section, SectionHeader } from "@/components/site/Section";

interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  current?: boolean;
  responsibilities: string[];
  skills: string[];
}

const EXPERIENCES: ExperienceItem[] = [
  {
    role: "UI/UX Website Designer & Social Media Manager",
    company: "GST International",
    period: "April 2026 – Present",
    current: true,
    responsibilities: [
      "Design and develop responsive website layouts and frontend pages with user-friendly navigation for a multinational engineering and construction company operating across Saudi Arabia, UAE, Pakistan, and the UK.",
      "Apply AI-assisted design and development workflows using Claude and ChatGPT.",
      "Manage social media strategy across LinkedIn, X, Facebook, and Instagram.",
      "Create reels, short-form videos, banners, and marketing creatives.",
      "Optimize published content for SEO, AEO, and GEO.",
    ],
    skills: ["UI/UX Design", "Frontend Development", "AI Workflows", "SEO / AEO / GEO", "Social Media"],
  },
  {
    role: "UI/UX Product Designer, IT Product Manager & Social Media Manager",
    company: "Progmize, Dubai",
    period: "2022 – 2026",
    responsibilities: [
      "Designed user-friendly SaaS interfaces, wireframes, prototypes, and scalable Figma design systems.",
      "Improved user interaction by approximately 20%.",
      "Collaborated with developers and product teams to deliver digital products.",
      "Developed supporting frontend code using HTML and CSS.",
      "Defined product strategies, roadmaps, sprints, and workflows using ClickUp.",
      "Used AI tools and AI-assisted development to improve productivity and automate processes.",
      "Managed social media and created video, graphic, and SEO/AEO/GEO-optimized content.",
    ],
    skills: ["Figma", "SaaS UX", "Product Management", "HTML & CSS", "ClickUp", "AI Automation"],
  },
  {
    role: "Social Media Manager",
    company: "Unique School System",
    period: "2023 – 2025",
    responsibilities: [
      "Planned social media strategies and content.",
      "Edited and published reels and videos.",
      "Managed YouTube uploads.",
      "Designed print materials.",
    ],
    skills: ["Content Strategy", "Video Editing", "YouTube", "Print Design"],
  },
  {
    role: "UI/UX Designer & Web Developer",
    company: "Freelance",
    period: "2020 – 2023",
    responsibilities: [
      "Designed and developed 40+ websites, landing pages, dashboards, and mobile interfaces for local and international clients.",
      "Delivered complete UI/UX and frontend development solutions.",
      "Developed responsive websites using HTML and CSS.",
    ],
    skills: ["UI/UX Design", "Responsive Web", "HTML5 & CSS3", "Dashboards", "Mobile UI"],
  },
  {
    role: "Social Media Manager",
    company: "Techinn Solution",
    period: "2020 – 2022",
    responsibilities: [
      "Developed content strategies.",
      "Managed social media accounts.",
      "Designed graphics and reels.",
      "Monitored social media analytics.",
    ],
    skills: ["Social Media", "Graphic Design", "Reels", "Analytics"],
  },
  {
    role: "Social Media Manager",
    company: "Independent",
    period: "2016 – 2026",
    responsibilities: [
      "Managed personal YouTube, Facebook, Instagram, and Discord communities.",
      "Produced videos, reels, and graphics.",
    ],
    skills: ["Community Management", "YouTube", "Video Production", "Graphic Design"],
  },
];

export function ProfessionalExperience() {
  return (
    <Section id="experience">
      <SectionHeader
        eyebrow="Career Timeline"
        title="Professional Experience"
        description="A track record across product design, frontend engineering, AI-assisted workflows, and digital growth."
      />

      <div className="relative mt-12">
        {/* Vertical timeline rail */}
        <div
          aria-hidden="true"
          className="absolute left-4 md:left-6 top-2 bottom-2 w-px bg-gradient-to-b from-[#D5DCE5]/70 via-[#45566A]/40 to-transparent"
        />

        <div className="space-y-8">
          {EXPERIENCES.map((exp, idx) => (
            <motion.article
              key={`${exp.company}-${exp.period}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="relative pl-12 md:pl-16"
            >
              {/* Timeline node */}
              <span
                aria-hidden="true"
                className={`absolute left-[11px] md:left-[19px] top-6 h-2.5 w-2.5 rounded-full ring-4 ring-[#111923] ${
                  exp.current
                    ? "bg-[#F8FAFC] shadow-[0_0_16px_rgba(248, 250, 252,0.8)]"
                    : "bg-[#D5DCE5] shadow-[0_0_12px_rgba(220, 232, 245,0.6)]"
                }`}
              />

              <div className="group rounded-2xl border border-white/10 bg-white/[0.045] backdrop-blur-md p-6 md:p-7 transition-all duration-300 hover:border-[#D5DCE5]/45 hover:bg-white/[0.065] hover:-translate-y-0.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl md:text-2xl text-[#F8FAFC] leading-snug">
                      {exp.role}
                    </h3>
                    <div className="mt-1.5 inline-flex items-center gap-2 text-sm font-medium text-[#B0BBC9]">
                      <Briefcase className="h-3.5 w-3.5" />
                      <span>{exp.company}</span>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-1.5 self-start rounded-full border border-white/10 bg-[#111923]/70 px-3 py-1 text-xs font-medium text-[#A1A1AA]">
                    <Calendar className="h-3 w-3 text-[#F8FAFC]" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                <ul className="mt-4 space-y-2 text-sm text-[#A1A1AA] leading-relaxed">
                  {exp.responsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#D5DCE5]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-[#F8FAFC]/85"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </Section>
  );
}
