import { useFavorites } from '../context/FavoritesContext';
import { Link } from 'react-router-dom';
import { CarFront, Users, Briefcase, Cog, Fuel, Heart } from 'lucide-react';

function CarCard({ car }) {
  const imageSrc = `${import.meta.env.BASE_URL}cars/${car.image}`;
  const { isFavorite, toggleFavorite } = useFavorites();
  const saved = isFavorite(car.id);

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-line bg-white">
      {/* Photo */}
      <div className="relative aspect-[4/3] bg-white">
        <CarFront className="absolute inset-0 m-auto h-10 w-10 text-muted/40" aria-hidden="true" />
        <img
          src={imageSrc}
          alt={`${car.brand} ${car.model}`}
          loading="lazy"
          onError={(e) => { e.currentTarget.style.display = 'none'; }}
          className="relative h-full w-full object-contain p-4"
        />
        <span className="absolute left-3 top-3 rounded-md border border-line bg-white px-2 py-1 text-xs font-medium text-ink">
          {car.type}
        </span>
               <button
          type="button"
          onClick={() => toggleFavorite(car.id)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${car.brand} ${car.model} from favourites` : `Save ${car.brand} ${car.model} to favourites`}
          className={`absolute right-3 top-3 rounded-full border bg-white p-2 ${
            saved ? 'border-accent text-accent' : 'border-line text-muted hover:text-ink'
          }`}
        >
          <Heart className="h-4 w-4" fill={saved ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col border-t border-line p-4">
        <h3 className="font-display text-lg font-bold">
          {car.brand} {car.model}
        </h3>
        <p className="text-sm text-muted">{car.year}</p>

        <ul className="mb-5 mt-4 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-muted">
          <li className="flex items-center gap-2"><Users className="h-4 w-4" /> {car.seats} seats</li>
          <li className="flex items-center gap-2"><Briefcase className="h-4 w-4" /> {car.bags} bags</li>
          <li className="flex items-center gap-2"><Cog className="h-4 w-4" /> {car.transmission}</li>
          <li className="flex items-center gap-2"><Fuel className="h-4 w-4" /> {car.fuel}</li>
        </ul>

        <div className="mt-auto flex items-end justify-between border-t border-line pt-4">
          <p>
            <span className="font-display text-2xl font-bold text-accent">{car.pricePerDay}</span>
            <span className="text-sm text-muted"> SAR / day</span>
          </p>
          <Link
            to={`/cars/${car.id}`}
            className="rounded-lg border border-line px-3 py-2 text-sm font-semibold hover:border-ink"
          >
            View details
          </Link>
        </div>
      </div>
    </article>
  );
}

export default CarCard;