import Link from "next/link";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="bg-canvas border-t border-hairline" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-12 md:mb-16">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4" aria-label="YourFit Home">
              <svg className="w-8 h-8 text-ink" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="font-display text-xl font-medium text-ink">YourFit</span>
            </Link>
            <p className="text-body-md text-mute max-w-xs mb-6">
              Measure once. Update anytime. Find your fit everywhere.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-mute hover:text-ink transition-colors" aria-label="Twitter">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/></svg>
              </a>
              <a href="#" className="text-mute hover:text-ink transition-colors" aria-label="LinkedIn">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 6a2 2 0 100-4 2 2 0 000 4z"/></svg>
              </a>
              <a href="#" className="text-mute hover:text-ink transition-colors" aria-label="Instagram">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="currentColor" strokeWidth="2" fill="none"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" stroke="currentColor" strokeWidth="2" fill="none"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>
              </a>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries({
            Product: [
              { label: "Browse Products", href: "/products" },
              { label: "Categories", href: "/products" },
              { label: "Size Guide", href: "/size-guide" },
              { label: "Fit Preferences", href: "/preferences" },
            ],
            Company: [
              { label: "About Us", href: "/about" },
              { label: "Blog", href: "/blog" },
              { label: "Careers", href: "/careers" },
              { label: "Press", href: "/press" },
            ],
            Support: [
              { label: "Help Center", href: "/help" },
              { label: "Contact Us", href: "/contact" },
              { label: "FAQ", href: "/#faq" },
              { label: "Returns", href: "/returns" },
            ],
            Legal: [
              { label: "Privacy Policy", href: "/privacy" },
              { label: "Terms of Service", href: "/terms" },
              { label: "Cookie Policy", href: "/cookies" },
              { label: "Data Deletion", href: "/data-deletion" },
            ],
          }).map(([category, links]) => (
            <nav key={category} aria-label={`${category} links`}>
              <h3 className="font-body-strong text-ink mb-4">{category}</h3>
              <ul className="space-y-3" role="list">
                {links.map((link, index) => (
                  <li key={`${link.href}-${index}`}>
                    <Link href={link.href} className="text-caption-md text-mute hover:text-ink transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Bottom Bar - Nike Style */}
        <div className="border-t border-hairline pt-8 mt-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-utility-xs text-mute">
              © {currentYear} YourFit. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-utility-xs text-mute">
              <span>Made in India</span>
              <span className="hidden sm:inline">|</span>
              <span>₹ INR pricing</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}