
import React, { useRef, useEffect } from "react";

interface ExperienceItemProps {
  title: string;
  company: string;
  period: string;
  description: React.ReactNode;
  isActive?: boolean;
  index: number;
  technologies?: string[];
}

const ExperienceItem: React.FC<ExperienceItemProps> = ({
  title,
  company,
  period,
  description,
  isActive = false,
  index,
  technologies = []
}) => {
  const itemRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-slide-up");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (itemRef.current) {
      observer.observe(itemRef.current);
    }

    return () => {
      if (itemRef.current) {
        observer.unobserve(itemRef.current);
      }
    };
  }, []);

  return (
    <div
      ref={itemRef}
      className="relative pl-8 pb-12 opacity-0 group"
      style={{ animationDelay: `${index * 150}ms` }}
    >
      {/* Timeline line */}
      <div className="absolute left-[3px] top-3 bottom-0 w-px bg-gradient-to-b from-primary/50 via-border to-transparent" />

      {/* Timeline dot */}
      <div className={`absolute left-0 top-2 w-[7px] h-[7px] rounded-full transition-all duration-300 ${
        isActive
          ? "bg-primary shadow-lg shadow-primary/50 scale-125"
          : "bg-border group-hover:bg-primary group-hover:shadow-lg group-hover:shadow-primary/30"
      }`} />

      {/* Content card */}
      <div className="relative p-6 rounded-xl bg-card border border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
        {/* Period badge */}
        <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-4">
          {period}
          {isActive && (
            <span className="ml-2 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
          )}
        </div>

        {/* Title and company */}
        <div className="mb-4">
          <h3 className="text-xl font-bold font-heading mb-1">{title}</h3>
          <p className="text-sm font-medium text-muted-foreground">{company}</p>
        </div>

        {/* Description */}
        <div className="text-sm text-foreground/70 leading-relaxed mb-4">
          {description}
        </div>

        {/* Technologies */}
        {technologies.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-4 border-t border-border/50">
            {technologies.map((tech, i) => (
              <span
                key={i}
                className="text-xs px-2.5 py-1 rounded-md bg-secondary text-muted-foreground font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ExperienceItem;
