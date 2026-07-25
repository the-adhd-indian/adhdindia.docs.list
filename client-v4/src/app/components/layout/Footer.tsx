import Link from "next/link";

const socialLinks = [
  {
    href: "https://discord.com/users/528582854142328858/",
    label: "Discord",
    icon: "bxl-discord-alt",
  },
  {
    href: "https://www.reddit.com/user/ImpulsehasADHD/",
    label: "Reddit",
    icon: "bxl-reddit",
  },
  {
    href: "https://x.com/ImpulseHasADHD",
    label: "Twitter",
    icon: "bxl-twitter",
  },
  {
    href: "https://bsky.app/profile/impulse-adhd.bsky.social",
    label: "Bluesky",
    icon: "bx-cloud",
  },
];

const quickLinks = [
  { href: "/find-experts", label: "Find Experts" },
  { href: "/whats-new", label: "What's New" },
  { href: "/adhd-fun", label: "ADHD Fun" },
  { href: "/community", label: "Community" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-[#1E1E3A] dark:bg-[#0a0918] border-t border-white/5">
      <div className="container mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-5xl mx-auto">
          {/* Column 1 — Branding */}
          <div className="flex flex-col gap-5">
            {/* Logo + name */}
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#8370FE] flex items-center justify-center text-white font-bold text-xs shrink-0">
                AI
              </div>
              <span className="font-extrabold text-white text-[15px]">
                ADHD Friendly Psychs
              </span>
            </div>

            <p className="text-white/50 text-[13px] leading-relaxed">
              Made with 💜 and occasional hyperfocus by{" "}
              <Link
                href="#contact-section"
                className="text-[#8370FE] hover:text-[#a394ff] transition-colors font-semibold"
              >
                Impulse
              </Link>
            </p>

            {/* Social links */}
            <div className="flex items-center gap-2">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="w-9 h-9 rounded-xl bg-white/8 hover:bg-[#8370FE] flex items-center justify-center text-white/50 hover:text-white transition-all duration-200"
                >
                  <i className={`bx ${link.icon} text-lg`} />
                </a>
              ))}
            </div>

            <p className="text-white/30 text-[12px]">
              © 2026 ADHD Friendly Docs List Version 4.
            </p>
          </div>

          {/* Column 2 — Disclaimer */}
          <div className="flex flex-col gap-3">
            <h3 className="text-[13px] font-bold text-white/80 uppercase tracking-wider">
              About Our Directory
            </h3>
            <p className="text-white/40 text-[13px] leading-relaxed">
              <span className="text-white/60 font-semibold">Disclaimer:</span>{" "}
              All professionals have been added directly by the community
              members based on their personal experiences. We cannot guarantee
              specific outcomes. Only use this as a starting point to look for
              best professionals for you.
            </p>
          </div>

          {/* Column 3 — Quick Links */}
          <div className="flex flex-col gap-3">
            <h3 className="text-[13px] font-bold text-white/80 uppercase tracking-wider">
              Quick Links
            </h3>
            <nav className="grid grid-cols-2 gap-x-4 gap-y-2">
              {quickLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-white/40 hover:text-[#8370FE] text-[13.5px] font-medium transition-colors duration-150"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="max-w-5xl mx-auto mt-12 pt-6 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/25 text-[12px]">
            Built with ❤️ for the ADHD community in India
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="/privacy"
              className="text-white/25 hover:text-white/50 text-[12px] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-white/25 hover:text-white/50 text-[12px] transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
