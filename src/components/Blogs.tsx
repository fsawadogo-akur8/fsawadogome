
import React, { useRef, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Calendar, ArrowUpRight, BookOpen, ChevronDown, PenTool } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const Blogs = () => {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [visibleBlogs, setVisibleBlogs] = useState(3);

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

  const blogs = [
    {
      title: "Understanding Dependency Injection in ASP.NET Core Web API",
      description: "Learn how dependency injection works in ASP.NET Core and how it can improve your application architecture.",
      link: "https://medium.com/@faycalsawadogo/understanding-dependency-injection-in-asp-net-core-web-api-86ea80bd896a",
      date: "2023-11-15",
      image: "/lovable-uploads/5f28b6b8-91b0-4ac5-a3a1-eda662cbe02b.png",
      readTime: "7 min read"
    },
    {
      title: "Understanding Behavior Driven Development (BDD) and Implementing it with SpecFlow",
      description: "A comprehensive guide to BDD and how to implement it using SpecFlow in your .NET projects.",
      link: "https://medium.com/@faycalsawadogo/understanding-behavior-driven-development-bdd-and-implementing-it-with-specflow-d1b52163c106",
      date: "2023-10-20",
      image: "/lovable-uploads/36bb3fbb-3b26-4b86-9ac8-648b4f2b7e80.png",
      readTime: "9 min read"
    },
    {
      title: "Ensuring Software Excellence: The Importance of Quality Assurance in Software Development",
      description: "Discover why quality assurance is crucial for delivering high-quality software products.",
      link: "https://medium.com/@faycalsawadogo/ensuring-software-excellence-the-importance-of-quality-assurance-in-software-development-5695da183156",
      date: "2023-09-05",
      image: "/lovable-uploads/fdba2613-94bd-4cb2-8aae-70ac34d4742d.png",
      readTime: "6 min read"
    },
    {
      title: "Programmers, Developers, and Software Engineers: What's the Difference?",
      description: "Understand the nuanced differences between various roles in the software development industry.",
      link: "https://medium.com/@faycalsawadogo/programmers-developers-and-software-engineers-whats-the-difference-a3abe8effda2",
      date: "2023-08-12",
      image: "/lovable-uploads/723c230c-6ac9-40ee-8b3c-4d9fca6cdecf.png",
      readTime: "5 min read"
    },
    {
      title: "Unlock the Power of AI: 3 Tools You Need to Know About",
      description: "Explore three essential AI tools that can enhance your productivity and workflow.",
      link: "https://medium.com/@faycalsawadogo/unlock-the-power-of-ai-3-tools-you-need-to-know-about-ef4612a3e30",
      date: "2023-07-25",
      image: "/lovable-uploads/84e20bf4-7eb0-43c9-8427-b7dad540dd7f.png",
      readTime: "4 min read"
    },
    {
      title: "Top 3 Powerful AI Tools You Must Have in 2023",
      description: "Discover three powerful AI tools that are essential for professionals in 2023.",
      link: "https://medium.com/@faycalsawadogo/top-3-powerful-ai-tools-you-must-have-in-2023-d918a092bffb",
      date: "2023-06-10",
      image: "/lovable-uploads/4d50ccf1-f7f5-4bca-87f4-5416e0fe608d.png",
      readTime: "4 min read"
    }
  ];

  const handleShowMore = () => {
    setVisibleBlogs(blogs.length);
  };

  return (
    <section id="blogs" className="py-24 md:py-32 relative overflow-hidden" ref={sectionRef}>
      {/* Background decoration */}
      <div className="absolute bottom-40 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[150px]" />
      <div className="absolute top-20 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px]" />

      <div className="container-custom relative z-10">
        {/* Section header */}
        <div className="text-center mb-16 opacity-0" ref={titleRef}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <PenTool className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-foreground/80">Articles</span>
          </div>
          <h2 className="section-title">
            {t("myBlogs")}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Thoughts and insights on software development, technology, and more
          </p>
        </div>

        {/* Blog grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {blogs.slice(0, visibleBlogs).map((blog, index) => (
            <a
              key={index}
              href={blog.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex flex-col overflow-hidden rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all duration-500 h-full hover-lift card-spotlight"
            >
              {/* Image */}
              <div className="relative w-full h-48 overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-60" />

                {/* Read time badge */}
                <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-background/90 backdrop-blur-sm text-xs font-medium flex items-center gap-1.5">
                  <BookOpen className="w-3 h-3" />
                  {blog.readTime}
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-col flex-grow p-6">
                {/* Date */}
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{blog.date}</span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold font-heading mb-3 line-clamp-2 group-hover:text-primary transition-colors duration-300">
                  {blog.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 flex-grow">
                  {blog.description}
                </p>

                {/* Read more */}
                <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-foreground/70 group-hover:text-primary transition-colors duration-300">
                  <span>{t("readArticle")}</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Show more button */}
        {visibleBlogs < blogs.length && (
          <div className="flex justify-center mt-12">
            <Button
              onClick={handleShowMore}
              variant="outline"
              className="group px-8 py-6 rounded-full border-2 border-foreground/10 hover:border-primary hover:bg-primary/5 transition-all duration-300"
            >
              <span className="font-semibold">{t("seeMore") || "See More"}</span>
              <ChevronDown className="ml-2 h-5 w-5 transition-transform group-hover:translate-y-1" />
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Blogs;
