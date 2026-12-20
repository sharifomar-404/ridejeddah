import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { CarFront, Heart, Menu, X, Moon, Sun } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

function Navbar() {
  const [open, setOpen] = useState(false);
  const { count } = useFavorites();
  const { theme, toggleTheme } = useTheme();
  const { t, toggleLanguage } = useLanguage();

  const links = [
    { to: '/', label: t('nav.home') },
    { to: '/cars', label: t('nav.cars') },
    { to: '/favorites', label: t('nav.favorites') },
  ];

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive ? 'text-accent' : 'text-muted hover:text-ink'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        {/* Logo (the brand name stays in English) */}
        <Link to="/" dir="ltr" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <CarFront className="h-6 w-6 text-accent" strokeWidth={2} />
          <span className="font-display text-lg font-extrabold tracking-tight">
            Ride<span className="text-accent">Jeddah</span>
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass} end>
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Right side */}
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={toggleLanguage}
            className="grid h-9 min-w-9 place-items-center rounded-lg px-2 text-sm font-semibold text-muted hover:text-ink"
            aria-label={t('nav.switchLanguage')}
          >
            {t('nav.languageButton')}
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-lg p-2 text-muted hover:text-ink"
            aria-label={theme === 'dark' ? t('nav.toLight') : t('nav.toDark')}
          >
            {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>

          <Link
            to="/favorites"
            className="relative rounded-lg p-2 text-muted hover:text-ink"
            aria-label={t('nav.favorites')}
          >
            <Heart className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -end-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-accent px-1 text-[10px] font-semibold text-white">
                {count}
              </span>
            )}
          </Link>

          <Link
            to="/cars"
            className="hidden rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-dark md:inline-block"
          >
            {t('nav.browse')}
          </Link>

          {/* Mobile menu button */}
          <button
            type="button"
            className="rounded-lg p-2 text-ink md:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? t('nav.closeMenu') : t('nav.openMenu')}
            aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-line bg-paper md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col px-4 py-2">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `border-b border-line py-3 text-base font-medium last:border-0 ${
                    isActive ? 'text-accent' : 'text-ink'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
