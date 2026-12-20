import { Link } from 'react-router-dom';
import { CarFront, Phone, Mail, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="mt-auto border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <CarFront className="h-5 w-5 text-accent" />
            <span dir="ltr" className="font-display font-extrabold">
              Ride<span className="text-accent">Jeddah</span>
            </span>
          </div>
          <p className="mt-3 max-w-sm text-sm text-muted">{t('footer.tagline')}</p>
        </div>

        <div>
          <h3 className="text-sm font-semibold">{t('footer.explore')}</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li><Link to="/cars" className="hover:text-ink">{t('footer.allCars')}</Link></li>
            <li><Link to="/favorites" className="hover:text-ink">{t('nav.favorites')}</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold">{t('footer.contact')}</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li className="flex items-center gap-2"><Phone className="h-4 w-4" /> <span dir="ltr">+966 12 000 0000</span></li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4" /> hello@ridejeddah.example</li>
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4" /> {t('footer.location')}</li>
          </ul>
        </div>
      </div>

      <p className="border-t border-line py-4 text-center text-xs text-muted">
        © {new Date().getFullYear()} RideJeddah · {t('footer.credit')}
      </p>
    </footer>
  );
}

export default Footer;
