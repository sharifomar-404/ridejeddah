import { useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import cars from '../data/cars';
import CarCard from '../components/CarCard';
import CarFilters from '../components/CarFilters';

const defaultFilters = {
  search: '',
  type: 'All',
  maxPrice: 800,
  seats: 'Any',
  fuel: 'Any',
  sort: 'price-asc',
};

// The order the category sections appear in
const categoryOrder = ['Economy', 'Sedan', 'SUV', 'Luxury'];

function Cars() {
  const [filters, setFilters] = useState(defaultFilters);
  const [showFilters, setShowFilters] = useState(false);

  // One function updates any filter by its name
  const updateFilter = (name, value) => {
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const resetFilters = () => setFilters(defaultFilters);

  // Calculated on every render: not stored in state
  const searchText = filters.search.trim().toLowerCase();

  const results = cars
    .filter((car) => `${car.brand} ${car.model}`.toLowerCase().includes(searchText))
    .filter((car) => filters.type === 'All' || car.type === filters.type)
    .filter((car) => car.pricePerDay <= filters.maxPrice)
    .filter((car) => filters.seats === 'Any' || car.seats >= Number(filters.seats))
    .filter((car) => filters.fuel === 'Any' || car.fuel === filters.fuel)
    .sort((a, b) =>
      filters.sort === 'price-asc'
        ? a.pricePerDay - b.pricePerDay
        : b.pricePerDay - a.pricePerDay
    );

  // Group the results by category, in a fixed order, and hide empty categories
  const groups = categoryOrder
    .map((type) => ({
      type,
      cars: results.filter((car) => car.type === type),
    }))
    .filter((group) => group.cars.length > 0);

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <title>All cars – RideJeddah</title>
      {/* Header row */}
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold md:text-4xl">All cars</h1>
          <p className="mt-2 text-muted">
            Showing {results.length} of {cars.length} cars
          </p>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="sort" className="text-sm text-muted">Sort by</label>
          <select
            id="sort"
            value={filters.sort}
            onChange={(e) => updateFilter('sort', e.target.value)}
            className="rounded-lg border border-line bg-white px-3 py-2 text-base"
          >
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>

          <button
            type="button"
            onClick={() => setShowFilters(!showFilters)}
            aria-expanded={showFilters}
            className="flex items-center gap-2 rounded-lg border border-line bg-white px-3 py-2 text-sm font-semibold lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" /> Filters
          </button>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
        {/* Filters: toggled on mobile, always visible on desktop */}
        <aside className={`${showFilters ? 'block' : 'hidden'} lg:block`}>
          <CarFilters filters={filters} onChange={updateFilter} onReset={resetFilters} />
        </aside>

        {/* Results, grouped by category */}
        <div>
          {results.length > 0 ? (
            <div className="space-y-12">
              {groups.map((group) => (
                <div key={group.type}>
                  <div className="mb-4 flex items-baseline justify-between border-b border-line pb-2">
                    <h2 className="font-display text-xl font-bold">{group.type}</h2>
                    <span className="text-sm text-muted">
                      {group.cars.length} {group.cars.length === 1 ? 'car' : 'cars'}
                    </span>
                  </div>
                  <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                    {group.cars.map((car) => (
                      <CarCard key={car.id} car={car} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-line p-10 text-center">
              <p className="font-display text-lg font-bold">No cars match your filters</p>
              <p className="mt-1 text-sm text-muted">Try a higher price or a different car type.</p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-dark"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Cars;