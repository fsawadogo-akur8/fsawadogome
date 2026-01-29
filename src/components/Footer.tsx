
import React from "react";
import { Github, Linkedin, Mail, ArrowUp, Heart } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const socialLinks = [
    {
      icon: Github,
      href: "https://github.com/fsawadogo",
      label: "GitHub Profile",
    },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/in/afsawadogo",
      label: "LinkedIn Profile",
    },
    {
      icon: Mail,
      href: "mailto:contact@fsawadogo.me",
      label: "Email",
    },
  ];

  return (
    <footer className="relative py-12 border-t border-border/50">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-secondary/30 to-transparent" />

      <div className="container-custom relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Brand */}
          <div className="text-center md:text-left">
            <a href="#home" className="inline-block group">
              <p className="text-2xl font-bold font-heading">
                Faïçal<span className="text-primary transition-transform group-hover:rotate-12 inline-block">.</span>
              </p>
            </a>
            <p className="text-sm text-muted-foreground mt-2">
              {t("fullstackDeveloper")} - {t("locationInfo")}
            </p>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-3">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.href}
                target={social.href.startsWith("mailto") ? undefined : "_blank"}
                rel={social.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                className="group p-3 rounded-full bg-secondary/50 border border-border/50 text-foreground/70 transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:border-primary hover:scale-110"
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>

          {/* Scroll to top */}
          <button
            onClick={scrollToTop}
            className="group p-3 rounded-full bg-primary text-primary-foreground transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-primary/25"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-8 border-t border-border/30 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Faïçal Sawadogo. {t("allRightsReserved")}
          </p>
          <p className="text-sm text-muted-foreground flex items-center gap-1.5">
            Made with <Heart className="w-4 h-4 text-primary fill-primary" /> in Montreal
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
