
import React, { useRef, useEffect } from "react";
import SkillItem from "./SkillItem";
import { useLanguage } from "@/contexts/LanguageContext";
import { Code2, Database, Cloud } from "lucide-react";

const Skills = () => {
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

  const programmingSkills = [
    { name: "C#", level: 95 },
    { name: "Python", level: 85 },
    { name: "C++", level: 80 },
    { name: "React", level: 75 },
    { name: "ASP.NET Core", level: 90 },
  ];

  const databaseSkills = [
    { name: "SQL Server", level: 92 },
    { name: "MySQL", level: 85 },
    { name: "PostgreSQL", level: 80 },
    { name: "MongoDB", level: 70 },
    { name: "Redis", level: 75 },
  ];

  const devopsSkills = [
    { name: "Azure DevOps", level: 90 },
    { name: "GitLab CI/CD", level: 88 },
    { name: "Docker", level: 85 },
    { name: "AWS", level: 78 },
    { name: "Azure", level: 88 },
    { name: "Prometheus/Grafana", level: 85 },
    { name: "Splunk", level: 80 },
  ];

  const skillCategories = [
    {
      icon: Code2,
      title: t("programming"),
      skills: programmingSkills,
      gradient: "from-amber-500/20 to-orange-500/20",
    },
    {
      icon: Database,
      title: t("database"),
      skills: databaseSkills,
      gradient: "from-blue-500/20 to-cyan-500/20",
    },
    {
      icon: Cloud,
      title: t("devopsCloud"),
      skills: devopsSkills,
      gradient: "from-violet-500/20 to-purple-500/20",
    },
  ];

  return (
    <section id="skills" className="py-24 md:py-32 relative" ref={sectionRef}>
      {/* Background elements */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[150px] -translate-y-1/2" />
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[120px]" />

      <div className="container-custom relative z-10">
        {/* Section header */}
        <div className="text-center mb-16 opacity-0" ref={titleRef}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Code2 className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-foreground/80">Expertise</span>
          </div>
          <h2 className="section-title">
            {t("technicalSkills")}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Technologies and tools I work with on a daily basis
          </p>
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={category.title}
              className="group relative p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-500 hover-lift card-spotlight"
            >
              {/* Gradient background */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

              <div className="relative z-10">
                {/* Icon and title */}
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                    <category.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold font-heading">{category.title}</h3>
                </div>

                {/* Skills list */}
                <div className="space-y-1">
                  {category.skills.map((skill, index) => (
                    <SkillItem
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                      index={index + categoryIndex * 5}
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
