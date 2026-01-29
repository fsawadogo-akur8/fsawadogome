
import React, { useRef, useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import ExperienceItem from "../ExperienceItem";
import { createExperienceData } from "@/data/ExperienceData";
import { Briefcase } from "lucide-react";

const ExperienceSection = () => {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (titleRef.current) {
              titleRef.current.classList.add("animate-fade-in");
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const experiences = createExperienceData(t);

  return (
    <section id="experience" className="py-24 md:py-32 relative overflow-hidden" ref={sectionRef}>
      {/* Background decoration */}
      <div className="absolute top-40 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-20 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px]" />

      <div className="container-custom relative z-10">
        {/* Section header */}
        <div className="text-center mb-16 opacity-0" ref={titleRef}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Briefcase className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-foreground/80">Career</span>
          </div>
          <h2 className="section-title">
            {t("professionalExperience")}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            My professional journey in software development
          </p>
        </div>

        {/* Timeline */}
        <div className="max-w-3xl mx-auto">
          {experiences.map((exp, index) => (
            <ExperienceItem
              key={index}
              index={index}
              title={exp.title}
              company={exp.company}
              period={exp.period}
              description={exp.description}
              isActive={exp.isActive}
              technologies={exp.technologies}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
