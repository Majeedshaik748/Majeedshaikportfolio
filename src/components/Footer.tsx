import { FaGithub, FaLinkedin } from 'react-icons/fa';

export function Footer() {
  return (
    <footer className="border-t border-border bg-background py-8">
      <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-muted-foreground text-sm">
          &copy; {new Date().getFullYear()} Majeed Shaik. Crafted with precision.
        </p>
        <div className="flex items-center gap-6">
          <a href="https://github.com/Majeedshaik748" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
            <span className="sr-only">GitHub</span>
            <FaGithub className="w-5 h-5" />
          </a>
          <a href="https://linkedin.com/in/majeed-shaik" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
            <span className="sr-only">LinkedIn</span>
            <FaLinkedin className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
