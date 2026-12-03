import Link from "next/link"

const footerLinks = {
  institute: [
    { href: "/events", label: "Connect — Energy" },
    { href: "/courses", label: "Inspire — Frequency" },
    { href: "/publishing", label: "Enable — Vibration" },
  ],
  getInvolved: [
    { href: "/projects", label: "Projects" },
    { href: "/events", label: "Events" },
    { href: "/courses", label: "Education" },
    { href: "/publishing", label: "Tesla Research Press" },
    { href: "/publishing", label: "Tesla Patents Database" },
  ],
  resources: [
    { href: "#", label: "Members Portal" },
    { href: "/shop", label: "Studio" },
    { href: "/contact", label: "Contact" },
  ],
  legal: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms of Service" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-foreground text-background relative overflow-hidden font-sans">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24 relative">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1 mb-8 lg:mb-0">
            <Link href="/" className="flex items-center gap-3 mb-6 group">
              <div className="w-10 h-10 bg-primary flex items-center justify-center transition-transform group-hover:scale-105">
                <span className="text-primary-foreground font-bold text-lg">T</span>
              </div>
            </Link>
            <p className="text-lg font-semibold text-background mb-2">
              Tesla Energy Institute
            </p>
            <p className="text-sm text-background/50 leading-relaxed mb-6">
              Our Team is Nikola Tesla&apos;s admirer tribe. We deeply respect the legacy we have been left with.
            </p>
          </div>

          {/* Institute */}
          <div>
            <h4 className="font-semibold text-sm mb-6 text-background flex items-center gap-2">
              <span className="w-2 h-2 bg-primary" />
              Institute
            </h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.institute.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-background/50 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get Involved */}
          <div>
            <h4 className="font-semibold text-sm mb-6 text-background flex items-center gap-2">
              <span className="w-2 h-2 bg-primary" />
              Pathways
            </h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.getInvolved.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-background/50 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-sm mb-6 text-background flex items-center gap-2">
              <span className="w-2 h-2 bg-primary" />
              TT
            </h4>
            <ul className="flex flex-col gap-3">
              {footerLinks.resources.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-background/50 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-background/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-background/30">
              {new Date().getFullYear()} Tesla Energy Institute. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              {footerLinks.legal.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-background/30 hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
