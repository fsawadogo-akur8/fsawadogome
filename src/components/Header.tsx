
import React, { useState, useEffect } from "react";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeToggle from "./ThemeToggle";
import { useLanguage } from "@/contexts/LanguageContext";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: t("home"), href: "#home" },
    { name: t("experience"), href: "#experience" },
    { name: t("projects"), href: "#projects" },
    { name: t("blogs"), href: "#blogs" },
    { name: t("skills"), href: "#skills" },
    { name: t("contact"), href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "py-3 bg-background/80 backdrop-blur-xl shadow-lg shadow-black/5 border-b border-border/50"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="container-custom flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          className="group flex items-center gap-1 text-xl font-bold font-heading tracking-tight"
        >
          <span className="transition-colors group-hover:text-primary">Faïçal</span>
          <span className="text-primary transition-transform group-hover:rotate-12 inline-block">.</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 p-1.5 rounded-full bg-secondary/50 backdrop-blur-sm border border-border/30">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="relative px-4 py-2 text-sm font-medium text-foreground/70 hover:text-foreground rounded-full transition-all duration-300 hover:bg-background/80"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop controls */}
        <div className="hidden md:flex items-center gap-2">
          <LanguageSwitcher />
          <ThemeToggle />
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-full bg-secondary/50 border border-border/30"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        >
          <div className="w-5 flex flex-col items-center gap-1.5">
            <span
              className={`block h-0.5 bg-foreground rounded-full transition-all duration-300 ${
                isMenuOpen ? "w-5 translate-y-2 rotate-45" : "w-5"
              }`}
            />
            <span
              className={`block h-0.5 bg-foreground rounded-full transition-all duration-300 ${
                isMenuOpen ? "opacity-0 w-0" : "w-3.5"
              }`}
            />
            <span
              className={`block h-0.5 bg-foreground rounded-full transition-all duration-300 ${
                isMenuOpen ? "w-5 -translate-y-2 -rotate-45" : "w-4"
              }`}
            />
          </div>
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`md:hidden absolute left-4 right-4 top-full mt-2 rounded-2xl bg-background/95 backdrop-blur-xl border border-border/50 shadow-2xl shadow-black/10 overflow-hidden transition-all duration-500 ${
          isMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <nav className="p-4 flex flex-col gap-1">
          {navLinks.map((link, index) => (
            <a
              key={link.name}
              href={link.href}
              className="px-4 py-3 text-base font-medium text-foreground/80 hover:text-primary hover:bg-primary/5 rounded-xl transition-all duration-300"
              onClick={() => setIsMenuOpen(false)}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {link.name}
            </a>
          ))}
          <div className="mt-4 pt-4 border-t border-border/30 flex items-center justify-between px-4">
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
