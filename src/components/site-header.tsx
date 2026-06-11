import { Link, useLocation } from "react-router-dom";
import { Avatar, AvatarFallback } from "@/components/ui/avatar.tsx";

const navLinks = [
  { label: "Campaigns", to: "#" },
  { label: "About Us", to: "#" },
  { label: "How It Works", to: "#" },
  { label: "Contact", to: "#" },
];

export function SiteHeader() {
  const { pathname } = useLocation();
  const avatarTarget = pathname.startsWith("/organization") ? "/" : "/organization";

  return (
    <header className="sticky top-0 z-50 bg-forest text-forest-foreground">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="font-serif text-xl font-bold tracking-tight">
          HopeBuilt<span className="ml-0.5">❤</span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.to}
              className="text-[13px] font-medium text-white/80 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <Link
          to={avatarTarget}
          aria-label="Switch dashboard view"
          className="rounded-full outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          <Avatar>
            <AvatarFallback className="bg-primary text-xs font-bold text-emerald-950">
              SM
            </AvatarFallback>
          </Avatar>
        </Link>
      </div>
    </header>
  );
}
