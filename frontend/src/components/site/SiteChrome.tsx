import { type ReactNode, useEffect, useState } from "react";

import { AoLogo } from "@/components/site/Brand";
import { Link } from "@/components/site/Link";
import { profile } from "@/data/profile";
import { recordResumeDownload } from "@/lib/api";
import { usePathname } from "@/lib/router";

const navItems = [
  { label: "Work", to: "/#work" },
  { label: "On my desk", to: "/#desk" },
  { label: "Projects", to: "/projects" },
  { label: "About", to: "/#about" },
  { label: "Ask", to: "/#ask" },
];

export function ResumeLink({ className, children = "Résumé" }: { className?: string; children?: ReactNode }) {
  return (
    <a href={profile.resumeUrl} download onClick={() => recordResumeDownload(profile.resumeUrl)} className={className}>
      {children}
    </a>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="page-width site-top">
      <Link to="/" className="site-brand" aria-label="Ankit Ojha, home">
        <AoLogo size={22} className="h-[22px] w-[33px] shrink-0" />
        <span>Ankit Ojha</span>
      </Link>

      <nav aria-label="Primary" className="site-nav">
        {navItems.map((item) => (
          <Link key={item.label} to={item.to} aria-current={item.to === pathname ? "page" : undefined}>{item.label}</Link>
        ))}
        <ResumeLink />
      </nav>

      <button
        type="button"
        className="site-menu-button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Close" : "Menu"}
      </button>

      {open && (
        <nav id="mobile-nav" aria-label="Primary" className="site-menu">
          {navItems.map((item) => (
            <Link key={item.label} to={item.to} onClick={() => setOpen(false)}>{item.label}</Link>
          ))}
          <ResumeLink />
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="page-width mt-auto">
      <div className="site-foot">
        <span><AoLogo size={16} className="h-4 w-6 shrink-0 text-ink" /><span>© {Math.max(2027, new Date().getFullYear())} Ankit Ojha · Product scenes are illustrative reconstructions.</span></span>
        <nav aria-label="Footer">
          <Link to="/#work">Work</Link>
          <Link to="/projects">Projects</Link>
          <a href={profile.socials.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={profile.socials.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={`mailto:${profile.socials.email}`}>Email</a>
        </nav>
      </div>
    </footer>
  );
}
