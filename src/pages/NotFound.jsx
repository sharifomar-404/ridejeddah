import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

function NotFound() {
  const { t } = useLanguage();

  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <title>{t('notFound.pageTitle')}</title>
      <h1 className="font-display text-4xl font-bold">{t('notFound.title')}</h1>
      <p className="mt-2 text-muted">{t('notFound.text')}</p>
      <Link to="/" className="mt-6 inline-block rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-dark">
        {t('notFound.back')}
      </Link>
    </section>
  );
}

export default NotFound;
