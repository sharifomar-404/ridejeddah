import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight, CarFront, CalendarDays, KeyRound, Search,
  ShieldCheck, Wrench, MapPin,
} from 'lucide-react';
import cars from '../data/cars';
import CarCard from '../components/CarCard';
import { useLanguage } from '../context/LanguageContext';

const categories = ['Economy', 'Sedan', 'SUV', 'Luxury'];
const featuredIds = [3, 6, 8];

// Text comes from the translation file, so only the keys are stored here
const steps = [
  { icon: Search, title: 'home.step1', text: 'home.step1Text' },
  { icon: CalendarDays, title: 'home.step2', text: 'home.step2Text' },
  { icon: KeyRound, title: 'home.step3', text: 'home.step3Text' },
];

const included = [
  { icon: ShieldCheck, title: 'included.insurance', text: 'included.insuranceText' },
  { icon: Wrench, title: 'included.roadside', text: 'included.roadsideText' },
  { icon: MapPin, title: 'included.delivery', text: 'included.deliveryText' },
];

function Home() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [type, setType] = useState('All');

  // Calculated from the data so it is always accurate
  const lowestPrice = Math.min(...cars.map((car) => car.pricePerDay));
  const heroCar = cars.find((car) => car.id === 10);
  const featured = cars.filter((car) => featuredIds.includes(car.id));

  const categoryInfo = categories.map((name) => {
    const inCategory = cars.filter((car) => car.type === name);
    return {
      name,
      count: inCategory.length,
      from: Math.min(...inCategory.map((car) => car.pricePerDay)),
    };
  });

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(type === 'All' ? '/cars' : `/cars?type=${type}`);
  };

  return (
    <>
      <title>{t('home.pageTitle')}</title>
      {/* 1. Hero */}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 md:py-20 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="text-sm font-semibold text-accent">{t('home.eyebrow')}</p>
            <h1 className="mt-3 font-display text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
              {t('home.headline', { price: lowestPrice })}
            </h1>
            <p className="mt-4 max-w-lg text-lg text-muted">{t('home.intro')}</p>

            <form onSubmit={handleSearch} className="mt-8 flex max-w-lg flex-col gap-3 rounded-xl border border-line bg-surface p-3 sm:flex-row">
              <label htmlFor="hero-type" className="sr-only">{t('home.carType')}</label>
              <select
                id="hero-type"
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="flex-1 rounded-lg border border-line bg-surface px-3 py-3 text-base"
              >
                <option value="All">{t('home.allTypes')}</option>
                {categories.map((c) => <option key={c} value={c}>{t(`types.${c}`)}</option>)}
              </select>
              <button type="submit" className="flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 font-semibold text-white hover:bg-accent-dark">
                <Search className="h-4 w-4" /> {t('home.find')}
              </button>
            </form>
          </div>

          {/* Hero photo with price tag */}
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-white">
              <CarFront className="absolute inset-0 m-auto h-14 w-14 text-muted/40" aria-hidden="true" />
              <img
                src={`${import.meta.env.BASE_URL}cars/${heroCar.image}`}
                alt={`${heroCar.brand} ${heroCar.model}`}
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
                className="relative h-full w-full object-contain p-6"
              />
            </div>
            <Link
              to={`/cars/${heroCar.id}`}
              className="absolute -bottom-5 start-5 rounded-xl border border-line bg-surface px-4 py-3 shadow-sm hover:border-ink"
            >
              <p className="text-sm font-semibold"><bdi dir="ltr">{heroCar.brand} {heroCar.model}</bdi></p>
              <p className="text-sm text-muted">
                <span className="font-display text-lg font-bold text-accent">{heroCar.pricePerDay}</span> {t('common.perDay')}
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Browse by category */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="font-display text-2xl font-bold md:text-3xl">{t('home.byCategory')}</h2>
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {categoryInfo.map((cat) => (
            <Link
              key={cat.name}
              to={`/cars?type=${cat.name}`}
              className="group rounded-xl border border-line bg-surface p-5 hover:border-ink"
            >
              <p className="font-display text-lg font-bold">{t(`types.${cat.name}`)}</p>
              <p className="mt-1 text-sm text-muted">{t('common.cars', cat.count)}</p>
              <p className="mt-4 text-sm">
                {t('home.from')} <span className="font-semibold text-accent">{cat.from} {t('common.sar')}</span>
              </p>
              <ArrowRight
                className="mt-3 h-4 w-4 text-muted transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Featured cars */}
      <section className="mx-auto max-w-6xl px-4 pb-14">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-2xl font-bold md:text-3xl">{t('home.popular')}</h2>
          <Link to="/cars" className="flex items-center gap-1 text-sm font-semibold text-accent hover:text-accent-dark">
            {t('home.viewAll')} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </Link>
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((car) => <CarCard key={car.id} car={car} />)}
        </div>
      </section>

      {/* 4. How it works */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="font-display text-2xl font-bold md:text-3xl">{t('home.howTitle')}</h2>
          <ol className="mt-8 grid gap-8 md:grid-cols-3">
            {steps.map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <span className="grid h-11 w-11 place-items-center rounded-lg border border-line text-accent">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-semibold">{t(title)}</h3>
                <p className="mt-1 text-sm text-muted">{t(text)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. Every rental includes */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="font-display text-2xl font-bold md:text-3xl">{t('home.includesTitle')}</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {included.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-4 rounded-xl border border-line bg-surface p-5">
              <Icon className="h-5 w-5 shrink-0 text-accent" />
              <div>
                <p className="font-semibold">{t(title)}</p>
                <p className="mt-1 text-sm text-muted">{t(text)}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* 6. Final call to action */}
      <section className="bg-accent">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-12 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-2xl font-bold text-white md:text-3xl">{t('home.ctaTitle')}</h2>
            <p className="mt-2 text-white/80">{t('home.ctaText')}</p>
          </div>
          <Link to="/cars" className="rounded-xl bg-white px-5 py-3 font-semibold text-accent hover:bg-paper">
            {t('common.browseCars')}
          </Link>
        </div>
      </section>
    </>
  );
}

export default Home;
