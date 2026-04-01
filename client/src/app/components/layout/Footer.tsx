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
    <footer>
      <div className="container footer">
        <div className="footer-columns">
          {/* Column 1: Tagline + Socials + Copyright */}
          <div className="footer-column">
            <p className="footer-tagline">
              Made with 💜 and occasional hyperfocus by{" "}
              <Link href="#contact-section" className="creator-link">
                Impulse
              </Link>
            </p>
            <div
              className="social-links footer-socials"
              aria-label="Social media links"
            >
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="social-link"
                  aria-label={link.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className={`bx ${link.icon}`}></i>
                </a>
              ))}
            </div>
            <p className="copyright">
              &copy; 2026 ADHD Friendly Docs List Version 3.
            </p>
          </div>

          {/* Column 2: Disclaimer */}
          <div className="footer-column">
            <h3 className="disclaimer-title">About Our Directory</h3>
            <p className="disclaimer">
              <strong>Disclaimer:</strong> All professionals have been added
              directly by the community members based on their personal
              experiences. We cannot guarantee specific outcomes. Only use this
              as a starting point to look for best professionals for you.
            </p>
          </div>

          {/* Column 3: Quick Links */}
          <div className="footer-column">
            <h3 className="footer-nav-title">Quick Links</h3>
            <nav className="footer-nav">
              {quickLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="footer-nav-link"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
