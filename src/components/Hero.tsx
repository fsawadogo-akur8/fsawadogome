
import React, { useEffect, useRef } from "react";
import { Github, Linkedin, Mail, ArrowDown, FileText, Sparkles } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const Hero = () => {
  const { t, language } = useLanguage();
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const title = titleRef.current;
    const subtitle = subtitleRef.current;
    const cta = ctaRef.current;

    if (title) {
      title.classList.add("animate-fade-in");
      title.style.animationDelay = "200ms";
    }

    if (subtitle) {
      subtitle.classList.add("animate-fade-in");
      subtitle.style.animationDelay = "400ms";
    }

    if (cta) {
      cta.classList.add("animate-fade-in");
      cta.style.animationDelay = "600ms";
    }
  }, []);

  const cvFileName = language === "fr" ? "/cv/Faïçal Sawadogo-CV-fr.pdf" : "/cv/Faïçal Sawadogo-CV.pdf";

  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center items-center pt-24 pb-16 relative overflow-hidden mesh-gradient"
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -right-32 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] animate-float" />
        <div className="absolute -bottom-32 -left-32 w-[400px] h-[400px] bg-primary/8 rounded-full blur-[100px] animate-float" style={{ animationDelay: '-3s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-primary/5 to-transparent rounded-full" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.02] dark:opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />

      <div className="container-custom text-center relative z-10 max-w-5xl mx-auto px-4">
        {/* Status badge */}
        <div className="mb-8 opacity-0" ref={titleRef}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            <span className="text-sm font-medium text-foreground/80">{t("fullstackDeveloper")}</span>
          </div>
        </div>

        {/* Main heading */}
        <div className="mb-8 opacity-0" ref={titleRef} style={{ animationDelay: "100ms" }}>
          <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.1] tracking-tight">
            <span className="block text-foreground">{t("heroTitle")}</span>
            <span className="block mt-2">
              <span className="gradient-text text-shadow-glow">Faïçal</span>
              <span className="inline-block ml-3 animate-bounce" style={{ animationDuration: '2s' }}>👋🏾</span>
            </span>
          </h1>
        </div>

        {/* Subtitle */}
        <p
          className="text-xl md:text-2xl font-medium text-foreground/70 mb-4 opacity-0"
          ref={subtitleRef}
        >
          {t("heroSubtitle")}
        </p>

        {/* Description */}
        <p
          className="text-lg text-foreground/50 mb-12 mx-auto text-balance max-w-2xl opacity-0"
          ref={subtitleRef}
          style={{ animationDelay: "500ms" }}
        >
          {t("heroDescription")}
        </p>

        {/* CTA buttons */}
        <div className="space-y-8 opacity-0" ref={ctaRef}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#contact"
              className="btn-primary flex items-center justify-center gap-3 w-full sm:w-auto group"
            >
              <span>{t("getInTouch")}</span>
              <Mail className="w-4 h-4 transition-transform group-hover:rotate-12" />
            </a>

            <a
              href={cvFileName}
              download
              className="btn-secondary flex items-center justify-center gap-3 w-full sm:w-auto group"
            >
              <span>{t("downloadCV")}</span>
              <FileText className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Social links */}
          <div className="flex items-center justify-center gap-3">
            <a
              href="https://github.com/fsawadogo"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-3 rounded-full bg-secondary/50 border border-border/50 text-foreground/70 transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:border-primary hover:scale-110 hover:shadow-lg hover:shadow-primary/25"
              aria-label="GitHub Profile"
            >
              <Github className="w-5 h-5 transition-transform group-hover:rotate-12" />
            </a>
            <a
              href="https://www.linkedin.com/in/afsawadogo"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-3 rounded-full bg-secondary/50 border border-border/50 text-foreground/70 transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:border-primary hover:scale-110 hover:shadow-lg hover:shadow-primary/25"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-5 h-5 transition-transform group-hover:rotate-12" />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-xs font-medium text-foreground/40 uppercase tracking-widest">{t("scroll")}</span>
        <div className="w-6 h-10 rounded-full border-2 border-foreground/20 flex justify-center pt-2">
          <div className="w-1 h-2 bg-primary rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
