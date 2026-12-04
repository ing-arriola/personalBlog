import { Github, Linkedin, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

const Footer = ({
  className,
  copyright = "Jaime Arriola",
  note,
}: {
  className?: string;
  copyright?: string;
  note?: string;
}) => {
  return (
    <footer className={cn("border-t border-border bg-card mt-20", className)}>
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-muted-foreground text-center md:text-left">
            <p>&copy; {new Date().getFullYear()} {copyright}. All rights reserved.</p>
            {note ? <p className="text-sm mt-1">{note}</p> : null}
          </div>
          
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/ing-arriola"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-smooth"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/jarriola-dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-smooth"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="mailto:arriola.dev@outlook.com"
              className="text-muted-foreground hover:text-primary transition-smooth"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
