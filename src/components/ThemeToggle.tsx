
import React from "react";
import { useTheme } from "@/contexts/ThemeContext";
import { Moon, Sun } from "lucide-react";

const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="group relative p-2.5 rounded-full bg-secondary/50 border border-border/30 text-foreground/70 transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:border-primary hover:scale-110"
      aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
    >
      {theme === "light" ? (
        <Moon className="w-4 h-4 transition-transform group-hover:rotate-12" />
      ) : (
        <Sun className="w-4 h-4 transition-transform group-hover:rotate-45" />
      )}
    </button>
  );
};

export default ThemeToggle;
