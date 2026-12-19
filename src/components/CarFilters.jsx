import { Search, RotateCcw } from 'lucide-react';

const types = ['All', 'Economy', 'Sedan', 'SUV', 'Luxury'];

function CarFilters({ filters, onChange, onReset }) {
  return (
    <div className="space-y-6 rounded-xl border border-line bg-white p-5">
      {/* Search */}
      <div>
        <label htmlFor="search" className="text-sm font-semibold">Search</label>
        <div className="relative mt-2">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input
            id="search"
            type="text"
            value={filters.search}
            onChange={(e) => onChange('search', e.target.value)}
            placeholder="e.g. Camry"
            className="w-full rounded-lg border border-line py-2 pl-9 pr-3 text-base focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      {/* Car type */}
      <fieldset>
        <legend className="text-sm font-semibold">Car type</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {types.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => onChange('type', type)}
              aria-pressed={filters.type === type}
              className={`rounded-lg border px-3 py-1.5 text-sm font-medium ${
                filters.type === type
                  ? 'border-accent bg-accent text-white'
                  : 'border-line text-ink hover:border-ink'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </fieldset>

      {/* Max price */}
      <div>
        <div className="flex items-center justify-between">
          <label htmlFor="maxPrice" className="text-sm font-semibold">Max price per day</label>
          <span className="text-sm font-semibold text-accent">{filters.maxPrice} SAR</span>
        </div>
        <input
          id="maxPrice"
          type="range"
          min="100"
          max="800"
          step="50"
          value={filters.maxPrice}
          onChange={(e) => onChange('maxPrice', Number(e.target.value))}
          className="mt-3 w-full accent-accent"
        />
        <div className="mt-1 flex justify-between text-xs text-muted">
          <span>100</span>
          <span>800</span>
        </div>
      </div>

      {/* Seats */}
      <div>
        <label htmlFor="seats" className="text-sm font-semibold">Seats</label>
        <select
          id="seats"
          value={filters.seats}
          onChange={(e) => onChange('seats', e.target.value)}
          className="mt-2 w-full rounded-lg border border-line bg-white px-3 py-2 text-base"
        >
          <option value="Any">Any</option>
          <option value="5">5 or more</option>
          <option value="7">7 or more</option>
        </select>
      </div>

      {/* Fuel */}
      <div>
        <label htmlFor="fuel" className="text-sm font-semibold">Fuel</label>
        <select
          id="fuel"
          value={filters.fuel}
          onChange={(e) => onChange('fuel', e.target.value)}
          className="mt-2 w-full rounded-lg border border-line bg-white px-3 py-2 text-base"
        >
          <option value="Any">Any</option>
          <option value="Petrol">Petrol</option>
          <option value="Hybrid">Hybrid</option>
        </select>
      </div>

      <button
        type="button"
        onClick={onReset}
        className="flex w-full items-center justify-center gap-2 rounded-lg border border-line py-2 text-sm font-semibold hover:border-ink"
      >
        <RotateCcw className="h-4 w-4" /> Reset filters
      </button>
    </div>
  );
}

export default CarFilters;