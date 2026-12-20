import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Trash2 } from 'lucide-react';
import cars from '../data/cars';
import CarCard from '../components/CarCard';
import { useFavorites } from '../context/FavoritesContext';
import { useLanguage } from '../context/LanguageContext';

function Favorites() {
  const { favoriteIds, clearFavorites } = useFavorites();
  const { t } = useLanguage();
  const [confirming, setConfirming] = useState(false);
  const savedCars = cars.filter((car) => favoriteIds.includes(car.id));

  const handleClear = () => {
    clearFavorites();
    setConfirming(false);
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <title>{t('favorites.pageTitle')}</title>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold md:text-4xl">{t('favorites.title')}</h1>
          <p className="mt-2 text-muted">
            {savedCars.length === 0 ? t('favorites.none') : t('favorites.count', savedCars.length)}
          </p>
        </div>

        {/* Clear button: only shows when there are favourites */}
        {savedCars.length > 0 && (
          <div className="flex items-center gap-2">
            {confirming ? (
              <>
                <span className="text-sm text-muted">{t('favorites.confirm')}</span>
                <button
                  type="button"
                  onClick={handleClear}
                  className="rounded-lg bg-red-600 px-3 py-2 text-sm font-semibold text-white hover:bg-red-700"
                >
                  {t('favorites.yes')}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirming(false)}
                  className="rounded-lg border border-line px-3 py-2 text-sm font-semibold hover:border-ink"
                >
                  {t('favorites.cancel')}
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setConfirming(true)}
                className="flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-sm font-semibold text-muted hover:border-ink hover:text-ink"
              >
                <Trash2 className="h-4 w-4" /> {t('favorites.clearAll')}
              </button>
            )}
          </div>
        )}
      </div>

      {savedCars.length > 0 ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {savedCars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-xl border border-dashed border-line p-10 text-center">
          <Heart className="mx-auto h-8 w-8 text-muted" aria-hidden="true" />
          <p className="mt-3 font-display text-lg font-bold">{t('favorites.emptyTitle')}</p>
          <p className="mt-1 text-sm text-muted">{t('favorites.emptyText')}</p>
          <Link
            to="/cars"
            className="mt-4 inline-block rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-dark"
          >
            {t('common.browseCars')}
          </Link>
        </div>
      )}
    </section>
  );
}

export default Favorites;
