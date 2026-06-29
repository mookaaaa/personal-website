import Link from "next/link";

type SiteNavProps = {
  tone?: "light" | "dark";
};

const navItems = [
  { label: "Home", href: "/" },
  { label: "Story", href: "/story" },
  { label: "Experience", href: "/experience" },
  { label: "Passions", href: "/passions" },
  { label: "Contact", href: "/contact" },
];

export default function SiteNav({ tone = "dark" }: SiteNavProps) {
  const isLight = tone === "light";
  const linkClass = isLight
    ? "text-white/85 hover:text-white"
    : "text-[#496553] hover:text-[#153224]";

  return (
    <nav
      aria-label="Primary"
      className="flex flex-wrap items-center justify-between gap-4 text-sm font-medium"
    >
      <Link className={isLight ? "text-white" : "text-[#153224]"} href="/">
        Caitlin Lanigan
      </Link>
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex flex-wrap gap-4">
          {navItems.map((item) => (
            <Link key={item.href} className={linkClass} href={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
        <a
          className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
            isLight
              ? "border-white/50 text-white hover:border-white"
              : "border-[#b7d6bf] text-[#153224] hover:border-[#153224]"
          }`}
          href="#resume-placeholder"
        >
          Resume
        </a>
      </div>
    </nav>
  );
}
