import { PROFILE } from '../data/profile';

export function Footer() {
  return (
    <footer className="bg-white py-9">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#E2E8F0] pb-7 md:flex-row md:items-center">
          {/* Left Identity */}
          <div>
            <a
              href="#home"
              className="font-display text-[15px] font-bold tracking-[0.07em] text-[#0A1324] transition-colors hover:text-[#3B69B0]"
            >
              {PROFILE.brandMark}
            </a>
            <p className="mt-1 text-[14px] text-[#5D697A]">
              {PROFILE.footerRoleLine}
            </p>
          </div>

          {/* Right Navigation & External Links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] font-medium text-[#5D697A]"
          >
            <a href="#home" className="transition-colors hover:text-[#0A1324]">
              Home
            </a>
            <a href="#about" className="transition-colors hover:text-[#0A1324]">
              About
            </a>
            <a
              href="#projects"
              className="transition-colors hover:text-[#0A1324]"
            >
              Projects
            </a>
            <a
              href="#contact"
              className="transition-colors hover:text-[#0A1324]"
            >
              Contact
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#0A1324]"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#0A1324]"
            >
              GitHub
            </a>
          </nav>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-2 text-[13px] text-[#5D697A] sm:flex-row sm:items-center">
          <p>&copy; 2026 {PROFILE.fullName}. All Rights Reserved.</p>
          <p>{PROFILE.location}</p>
        </div>
      </div>
    </footer>
  );
}
