import { socialProfiles } from '../socialProfiles'

export default function Footer() {
  const sdgs = [
    { src: '/sdg3-en.png', alt: 'SDG 3' },
    { src: '/Sustainable_Development_Goal_9.png', alt: 'SDG 9' },
    { src: '/sdg11.png', alt: 'SDG 11' },
    { src: '/Sustainable_Development_Goal_13Climate.svg.png', alt: 'SDG 13' }
  ]

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Features', id: 'features' },
    { name: 'Awards', id: 'awards' },
    { name: 'Partners', id: 'partners' },
    { name: 'Contact', id: 'contact' }
  ]

  return (
    <footer className=" transition-colors duration-1000 border-t border-[var(--color-border)] pt-16 pb-8">
      <div className="max-w-[1200px] mx-auto px-4 lg:px-6">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 mb-16">
          
          {/* Left: Branding */}
          <div className="md:col-span-5 lg:col-span-4">
            <div className="flex items-center gap-3 mb-6">
              <a href="/#origins" aria-label="About Para.Go">
                <img src="/parago-icon.png" alt="Para.Go Logo" className="h-8 w-auto" />
              </a>
            </div>
            <h4 className="font-display font-bold text-xl text-[var(--color-text)] mb-2 uppercase tracking-wide">
              Commute Cebu. Smarter.
            </h4>
            <p className="text-[var(--color-muted)] text-sm leading-relaxed mb-8">
              Bridging Youth Innovation with Civic Impact
            </p>
            
            {/* SDG Small Badges */}
            <div className="flex flex-wrap gap-2">
              {sdgs.map((sdg, idx) => (
                <img 
                  key={idx}
                  src={sdg.src}
                  alt={sdg.alt}
                  className="w-10 h-10 object-contain rounded-sm"
                  title={sdg.alt}
                />
              ))}
            </div>
          </div>

          {/* Center: Quick Nav */}
          <div className="md:col-span-4 lg:col-span-4 lg:justify-self-center">
            <h5 className="font-sans font-semibold text-[0.75rem] uppercase tracking-[0.12em] text-[var(--color-muted)] mb-6">
              Navigation
            </h5>
            <ul className="space-y-4">
              {navLinks.map((link, idx) => (
                <li key={idx}>
                  <a 
                    href={`/#${link.id}`} 
                    className="text-[var(--color-text)] hover:text-[var(--color-gold)] transition-colors text-sm font-medium"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Social & Contact Mini */}
          <div className="md:col-span-3 lg:col-span-4 lg:justify-self-end">
            <h5 className="font-sans font-semibold text-[0.75rem] uppercase tracking-[0.12em] text-[var(--color-muted)] mb-6">
              Connect
            </h5>
            <div className="flex items-center gap-4">
              {socialProfiles.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text)] hover:!text-[#0c0714] hover:bg-[var(--color-gold)] hover:border-[var(--color-gold)] transition-all"
                  aria-label={name}
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-7 text-center sm:text-left">
          <a href="https://dynasur.top/" className="shrink-0">
            <img
              src="/dynasur.webp"
              alt="Dynasur Solutions Inc."
              width={560}
              height={218}
              loading="lazy"
              decoding="async"
              className="w-32 h-auto"
            />
          </a>
          <div className="text-[var(--color-muted)] text-xs leading-relaxed sm:pl-7">
            <p>© 2026 Para.Go — Smart Jeepney Monitoring and Commuter Information System</p>
            <p className="mt-1 text-[var(--color-text)]">Para.Go™ is the property and trademark of Dynasur Solutions Inc.</p>
          </div>
        </div>

      </div>
    </footer>
  )
}
