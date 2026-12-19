import { useFavorites } from '../context/FavoritesContext';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft, CarFront, Users, Briefcase, Cog, Fuel, Calendar,
  ShieldCheck, Wrench, MapPin, Heart,
} from 'lucide-react';
import cars from '../data/cars';
import CarCard from '../components/CarCard';

const included = [
  { icon: ShieldCheck, text: 'Comprehensive insurance' },
  { icon: Wrench, text: '24/7 roadside assistance' },
  { icon: MapPin, text: 'Airport or home delivery in Jeddah' },
];

function CarDetails() {
  const { id } = useParams();
  const { isFavorite, toggleFavorite } = useFavorites();
  const car = cars.find((c) => c.id === Number(id));

  // If someone types an id that doesn't exist, e.g. /cars/99
  if (!car) {
    return (
    <section className="mx-auto max-w-6xl px-4 py-8">
      <title>{`${car.brand} ${car.model} – RideJeddah`}</title>
        <h1 className="font-display text-3xl font-bold">Car not found</h1>
        <p className="mt-2 text-muted">This car may no longer be available.</p>
        <Link
          to="/cars"
          className="mt-6 inline-block rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-dark"
        >
          Browse all cars
        </Link>
      </section>
    );
  }

  const specs = [
    { icon: Users, label: 'Seats', value: car.seats },
    { icon: Briefcase, label: 'Bags', value: car.bags },
    { icon: Cog, label: 'Transmission', value: car.transmission },
    { icon: Fuel, label: 'Fuel', value: car.fuel },
    { icon: Calendar, label: 'Year', value: car.year },
    { icon: CarFront, label: 'Type', value: car.type },
  ];

  const similar = cars
    .filter((c) => c.type === car.type && c.id !== car.id)
    .slice(0, 3);

  const imageSrc = `${import.meta.env.BASE_URL}cars/${car.image}`;

  return (
    <section className="mx-auto max-w-6xl px-4 py-8">
      <Link to="/cars" className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-ink">
        <ArrowLeft className="h-4 w-4" /> Back to all cars
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        {/* Left: photo + specs */}
        <div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-line/60">
            <CarFront className="absolute inset-0 m-auto h-14 w-14 text-muted/40" aria-hidden="true" />
                        <img
              src={imageSrc}
              alt={`${car.brand} ${car.model}`}
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
              className="relative h-full w-full object-cover"
            />
          </div>

          <h2 className="mt-8 font-display text-xl font-bold">Specifications</h2>
          <dl className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
            {specs.map(({ icon: Icon, label, value }) => (
              <div key={label} className="bg-white p-4">
                <dt className="flex items-center gap-2 text-sm text-muted">
                  <Icon className="h-4 w-4" /> {label}
                </dt>
                <dd className="mt-1 font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right: price + booking (sticks while scrolling on desktop) */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-xl border border-line bg-white p-6">
            <p className="text-sm font-medium text-muted">{car.type}</p>
            <h1 className="mt-1 font-display text-3xl font-bold">
              {car.brand} {car.model}
            </h1>

            <p className="mt-4">
              <span className="font-display text-4xl font-bold text-accent">{car.pricePerDay}</span>
              <span className="text-muted"> SAR / day</span>
            </p>

            <ul className="mt-6 space-y-3 border-t border-line pt-6 text-sm">
              {included.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3">
                  <Icon className="h-4 w-4 text-accent" /> {text}
                </li>
              ))}
            </ul>

            <Link
              to={`/booking/${car.id}`}
              className="mt-6 block rounded-xl bg-accent py-3 text-center font-semibold text-white hover:bg-accent-dark"
            >
              Book this car
            </Link>
                        <button
              type="button"
              onClick={() => toggleFavorite(car.id)}
              aria-pressed={isFavorite(car.id)}
              className={`mt-3 flex w-full items-center justify-center gap-2 rounded-xl border py-3 font-semibold ${
                isFavorite(car.id) ? 'border-accent text-accent' : 'border-line hover:border-ink'
              }`}
            >
              <Heart className="h-4 w-4" fill={isFavorite(car.id) ? 'currentColor' : 'none'} />
              {isFavorite(car.id) ? 'Saved to favourites' : 'Save to favourites'}
            </button>
          </div>
        </aside>
      </div>

      {/* Similar cars */}
      {similar.length > 0 && (
        <div className="mt-16">
          <h2 className="font-display text-2xl font-bold">Similar {car.type} cars</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((c) => (
              <CarCard key={c.id} car={c} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

export default CarDetails;