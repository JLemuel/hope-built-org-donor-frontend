import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  TwitterIcon,
} from "@/components/social-icons.tsx";

const footerColumns = [
  {
    heading: "Platform",
    links: ["Campaigns", "How It Works", "About Us", "Contact"],
  },
  {
    heading: "Support",
    links: ["Help Center", "FAQs", "Campaign Guidelines", "Report an Issue"],
  },
  {
    heading: "Legal",
    links: ["Privacy Policy", "Terms of Service", "Refund Policy", "Cookie Settings"],
  },
];

const socialLinks = [
  { label: "Twitter", icon: TwitterIcon },
  { label: "Facebook", icon: FacebookIcon },
  { label: "Instagram", icon: InstagramIcon },
  { label: "LinkedIn", icon: LinkedinIcon },
];

export function SiteFooter() {
  return (
    <footer className="bg-forest text-forest-foreground">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-[1.2fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-5">
            <p className="font-serif text-xl font-bold tracking-tight">
              HopeBuilt<span className="ml-0.5">❤</span>
            </p>
            <p className="max-w-56 text-sm leading-6 text-white/60">
              Empowering communities through transparent giving.
            </p>
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href="#"
                  aria-label={social.label}
                  className="text-white/50 transition-colors hover:text-white"
                >
                  <social.icon className="size-4" />
                </a>
              ))}
            </div>
          </div>
          {footerColumns.map((column) => (
            <nav key={column.heading} aria-label={column.heading} className="flex flex-col gap-4">
              <p className="text-xs font-semibold tracking-[0.12em] text-white uppercase">
                {column.heading}
              </p>
              <ul className="flex flex-col gap-3">
                {column.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-white/70 transition-colors hover:text-white"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-7 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Hope Built. All rights reserved.</p>
          <p>Built with ❤ for a better world</p>
        </div>
      </div>
    </footer>
  );
}
