
import React, { useRef, useEffect } from "react";
import ProjectCard from "./ProjectCard";
import { useLanguage } from "@/contexts/LanguageContext";
import { Sparkles } from "lucide-react";

const Projects = () => {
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

  const projects = [
    {
      title: "Saint Henri Basketball",
      description: "A full-stack web application with ASP.NET Core 8 backend and React frontend for a basketball organization, featuring schedule management and attendance confirmation.",
      tags: ["ASP.NET Core 8", "React", "SQL Server", "Azure", "GitHub Actions","Netlify", "Tailwind CSS"],
      image: "/images/sainthenribasketball.png",
      githubUrl: "https://github.com/fsawadogo/SaintHenriBasketball",
      liveUrl: "https://sainthenribasketball.com",
    },
    {
      title: "Photography Portfolio Platform",
      description: "Full-stack web application built for a professional photographer, featuring photo galleries, booking system, and client management. Built with React and Supabase.",
      tags: ["React", "Supabase", "PostgreSQL","Tailwind CSS", "Netlify"],
      image: "/images/chrisavosse.png",
      githubUrl: "https://github.com/fsawadogo/chris-avosse",
      liveUrl: "https://chrisavosse.netlify.app",
    },
    {
      title: "Luxorphe Studios",
      description: "A full-stack web application built for a fictional design agency, featuring a portfolio, services, and contact form. Built with React and Firebase.",
      tags: ["HTML", "CSS", "JavaScript", "Netlify"],
      image: "/images/luxorphestudios.png",
      githubUrl: "https://github.com/fsawadogo/luxorphestudios",
      liveUrl: "https://luxorphestudios.netlify.app",
    }
  ];

  return (
    <section id="projects" className="py-24 md:py-32 relative overflow-hidden" ref={sectionRef}>
      {/* Background decoration */}
      <div className="absolute inset-0 mesh-gradient opacity-50" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="container-custom relative z-10">
        {/* Section header */}
        <div className="text-center mb-16 opacity-0" ref={titleRef}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-foreground/80">Portfolio</span>
          </div>
          <h2 className="section-title">
            {t("featuredProjects")}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A selection of projects I've worked on, showcasing my skills in full-stack development
          </p>
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              index={index}
              title={project.title}
              description={project.description}
              tags={project.tags}
              image={project.image}
              githubUrl={project.githubUrl}
              liveUrl={project.liveUrl}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
