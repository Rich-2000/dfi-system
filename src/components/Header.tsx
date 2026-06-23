import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ChevronDown, Menu, X, User, Globe2,
} from 'lucide-react';
import { navLinks } from '../data/nav';
import { FacebookIcon, TwitterIcon, LinkedinIcon, YoutubeIcon } from './icons/SocialIcons';
import dfiLogo from '../assets/dfi-logo.png';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const headerRef = useRef<HTMLElement>(null);

  // Close on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu and desktop dropdowns on route change
  useEffect(() => {
    setOpen(false);
    setOpenMenu(null);
  }, [location.pathname]);

  // ── Global outside-click / outside-touch listener ──────────────────────
  // Closes any open dropdown or mobile menu when the user clicks/touches
  // anywhere outside the header element.
  useEffect(() => {
    if (!open && !openMenu) return;

    const closeAll = (e: MouseEvent | TouchEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpen(false);
        setOpenMenu(null);
      }
    };

    // Use capture phase so the event fires before any inner handlers
    document.addEventListener('mousedown', closeAll, true);
    document.addEventListener('touchstart', closeAll, true);

    return () => {
      document.removeEventListener('mousedown', closeAll, true);
      document.removeEventListener('touchstart', closeAll, true);
    };
  }, [open, openMenu]);

  return (
    <header ref={headerRef} className="sticky top-0 z-50">
      {/* Utility bar */}
      <div className="bg-navy-950 text-white text-xs">
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between h-9">
          <div className="flex items-center gap-3.5">
            {[FacebookIcon, TwitterIcon, LinkedinIcon, YoutubeIcon].map((Icon, i) => (
              <a key={i} href="#" aria-label="social link" className="text-white/70 hover:text-gold-500 transition-colors">
                <Icon size={13} />
              </a>
            ))}
          </div>
          <div className="hidden sm:flex items-center gap-5 text-white/80">
            <a href="https://ghana.gov.gh" className="hover:text-white transition-colors">Ghana.gov.gh</a>
            <span className="w-px h-3 bg-white/20" />
            <a href="mailto:info@dfi.gov.gh" className="hover:text-white transition-colors">DFI Email</a>
            <span className="w-px h-3 bg-white/20" />
            <Link to="/faq" className="hover:text-white transition-colors">FAQ</Link>
            <span className="w-px h-3 bg-white/20" />
            <Link to="/help" className="hover:text-white transition-colors">Help</Link>
            <span className="w-px h-3 bg-white/20" />
            <button className="flex items-center gap-1 hover:text-white transition-colors">
              <Globe2 size={13} /> EN <ChevronDown size={11} />
            </button>
            <button className="flex items-center gap-1 hover:text-white transition-colors">
              <User size={13} /> EN <ChevronDown size={11} />
            </button>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className={`bg-white transition-shadow ${scrolled ? 'shadow-[0_2px_18px_-4px_rgba(10,31,77,0.18)]' : 'shadow-sm'}`}>
        <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between h-[78px] gap-4">
          <Link to="/" className="flex items-center gap-3 shrink-0 group">
            <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 bg-white shadow-sm border border-navy-900/10">
              <img src={dfiLogo} alt="DFI Logo" className="w-full h-full object-contain p-0.5" />
            </div>
            <div className="leading-tight">
              <p className="font-display font-bold text-[12.5px] tracking-wide text-navy-900">DEPARTMENT OF</p>
              <p className="font-display font-extrabold text-[15px] tracking-wide text-navy-900 -mt-0.5">FACTORIES INSPECTORATE</p>
              <p className="text-green-700 font-semibold text-[11px] -mt-0.5">Occupational Health and Safety</p>
            </div>
          </Link>

          <nav className="hidden xl:flex items-center gap-7 text-[13.5px] font-semibold text-navy-900">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.href || (link.href !== '/' && location.pathname.startsWith(link.href));
              return (
                <div key={link.label} className="relative">
                  {link.children ? (
                    <button
                      onMouseEnter={() => setOpenMenu(link.label)}
                      onClick={() => setOpenMenu(openMenu === link.label ? null : link.label)}
                      className={`flex items-center gap-1 py-2 transition-colors hover:text-green-700 ${isActive ? 'text-green-700' : ''}`}
                    >
                      {link.label} <ChevronDown size={13} className={`transition-transform ${openMenu === link.label ? 'rotate-180' : ''}`} />
                    </button>
                  ) : (
                    <NavLink
                      to={link.href}
                      className={({ isActive }) => `relative py-2 inline-block transition-colors hover:text-green-700 ${isActive ? 'text-green-700' : ''}`}
                    >
                      {({ isActive }) => (
                        <>
                          {link.label}
                          {isActive && <span className="absolute left-0 -bottom-0.5 w-full h-[2.5px] bg-green-600 rounded-full" />}
                        </>
                      )}
                    </NavLink>
                  )}
                  {link.children && openMenu === link.label && (
                    <div
                      onMouseLeave={() => setOpenMenu(null)}
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-64 bg-white rounded-xl shadow-card-hover border border-navy-900/5 py-2 z-50 animate-in"
                    >
                      {link.children.map((c) => (
                        <Link
                          key={c.label}
                          to={c.href}
                          className="block px-4 py-2.5 text-[13px] font-medium text-navy-800 hover:bg-navy-950/[0.04] hover:text-green-700 transition-colors"
                        >
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <Link
              to="/nwcsms"
              className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold text-[13px] px-5 py-2.5 rounded-full transition-colors shadow-card"
            >
              NWCSMS LOGIN <User size={15} />
            </Link>
          </div>

          <button
            onClick={() => { setOpen(!open); setOpenMenu(null); }}
            className="xl:hidden text-navy-900 p-1"
            aria-label="Toggle menu"
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="xl:hidden bg-white border-t border-navy-900/10 max-h-[80vh] overflow-y-auto">
          <nav className="flex flex-col px-5 py-3 text-[14px] font-semibold text-navy-900">
            {navLinks.map((link) => (
              <div key={link.label} className="border-b border-navy-900/5">
                <button
                  onClick={() => setOpenMenu(openMenu === link.label ? null : link.label)}
                  className="w-full flex items-center justify-between py-3.5"
                >
                  <Link to={link.href} onClick={(e) => link.children && e.preventDefault()}>{link.label}</Link>
                  {link.children && <ChevronDown size={16} className={`transition-transform ${openMenu === link.label ? 'rotate-180' : ''}`} />}
                </button>
                {link.children && openMenu === link.label && (
                  <div className="pb-2 pl-3 flex flex-col gap-2">
                    {link.children.map((c) => (
                      <Link key={c.label} to={c.href} className="text-[13px] text-navy-700 font-medium py-1">{c.label}</Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link to="/nwcsms" className="mt-4 mb-2 flex items-center justify-center gap-2 bg-green-600 text-white font-bold text-sm px-5 py-3 rounded-full">
              NWCSMS LOGIN <User size={15} />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
