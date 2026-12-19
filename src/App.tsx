import { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from "react-helmet-async";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { AuroraBackground } from "@/components/site/AuroraBackground";
import { ScrollProgress } from "@/components/site/ScrollProgress";
import { SmoothScroll } from "@/components/site/SmoothScroll";

const Home = lazy(() => import("./routes/index"));
const AboutPage = lazy(() => import("./routes/about"));
const CertificationsPage = lazy(() => import("./routes/certifications"));
const ContactPage = lazy(() => import("./routes/contact"));
const ExperiencePage = lazy(() => import("./routes/experience"));
const ProjectsPage = lazy(() => import("./routes/projects"));
const ServicesPage = lazy(() => import("./routes/services"));
const SkillsPage = lazy(() => import("./routes/skills"));
const TestimonialsPage = lazy(() => import("./routes/testimonials"));

const queryClient = new QueryClient();

export default function App() {
  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <AuroraBackground />
        <SmoothScroll />
        <ScrollProgress />
        <Navbar />
        <Suspense fallback={<div className="min-h-screen" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/certifications" element={<CertificationsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/experience" element={<ExperiencePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/skills" element={<SkillsPage />} />
            <Route path="/testimonials" element={<TestimonialsPage />} />
          </Routes>
        </Suspense>
        <Footer />
      </QueryClientProvider>
    </HelmetProvider>
  );
}
