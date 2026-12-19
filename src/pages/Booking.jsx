import PhoneInput, { isValidPhoneNumber } from 'react-phone-number-input/max';
import flags from 'react-phone-number-input/flags';
import 'react-phone-number-input/style.css';
import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CarFront, CheckCircle2 } from 'lucide-react';
import cars from '../data/cars';

const VAT_RATE = 0.15;

const locations = [
  'King Abdulaziz International Airport',
  'Al Hamra',
  'Corniche',
  'Al Rawdah',
  'Home delivery (within Jeddah)',
];

// Today's date as YYYY-MM-DD in the user's local time
function todayLocal() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

// Number of days between two YYYY-MM-DD dates
function daysBetween(start, end) {
  if (!start || !end) return 0;
  const diff = (Date.parse(end) - Date.parse(start)) / (1000 * 60 * 60 * 24);
  return diff > 0 ? diff : 0;
}

const emptyForm = {
  name: '',
  phone: '',
  location: locations[0],
  pickup: '',
  dropoff: '',
  ageConfirmed: false,
};

function Booking() {
  const { id } = useParams();
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [booking, setBooking] = useState(null);

  const car = cars.find((c) => c.id === Number(id));

  if (!car) {
    return (
     <section className="mx-auto max-w-6xl px-4 py-8">
      <title>{`Book ${car.brand} ${car.model} – RideJeddah`}</title>
        <h1 className="font-display text-3xl font-bold">Car not found</h1>
        <Link to="/cars" className="mt-6 inline-block rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-dark">
          Browse all cars
        </Link>
      </section>
    );
  }

  // Calculated on every render
  const today = todayLocal();
  const days = daysBetween(form.pickup, form.dropoff);
  const subtotal = days * car.pricePerDay;
  const vat = Math.round(subtotal * VAT_RATE);
  const total = subtotal + vat;

  const updateField = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined })); // clear that field's error while typing
  };

  const validate = () => {
    const newErrors = {};

    if (form.name.trim().length < 3) newErrors.name = 'Please enter your full name.';
    if (!form.phone || !isValidPhoneNumber(form.phone)) newErrors.phone = 'Enter a valid mobile number.';
    if (!form.pickup) newErrors.pickup = 'Choose a pick-up date.';
    else if (form.pickup < today) newErrors.pickup = 'Pick-up date can\u2019t be in the past.';
    if (!form.dropoff) newErrors.dropoff = 'Choose a return date.';
    else if (days < 1) newErrors.dropoff = 'Return date must be after the pick-up date.';
    if (!form.ageConfirmed) newErrors.ageConfirmed = 'You must confirm this to book.';

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setBooking({
        reference: 'RJ-' + Math.floor(100000 + Math.random() * 900000),
        ...form,
        days,
        total,
      });
    }
  };

  const imageSrc = `${import.meta.env.BASE_URL}cars/${car.image}`;
  const inputClass = (field) =>
    `mt-2 w-full rounded-lg border bg-white px-3 py-2 text-base focus:outline-none ${
      errors[field] ? 'border-red-500' : 'border-line focus:border-accent'
    }`;

  // ───── Confirmation screen ─────
  if (booking) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-16">
        <div className="rounded-xl border border-line bg-white p-8">
          <CheckCircle2 className="h-10 w-10 text-accent" />
          <h1 className="mt-4 font-display text-3xl font-bold">Booking request received</h1>
          <p className="mt-2 text-muted">
            Reference <span className="font-semibold text-ink">{booking.reference}</span>
          </p>

          <dl className="mt-6 divide-y divide-line border-y border-line text-sm">
            {[
              ['Car', `${car.brand} ${car.model}`],
              ['Name', booking.name],
              ['Mobile', booking.phone],
              ['Pick-up', `${booking.pickup} · ${booking.location}`],
              ['Return', booking.dropoff],
              ['Duration', `${booking.days} ${booking.days === 1 ? 'day' : 'days'}`],
              ['Total (incl. VAT)', `${booking.total.toLocaleString()} SAR`],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4 py-3">
                <dt className="text-muted">{label}</dt>
                <dd className="text-right font-semibold">{value}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-6 rounded-lg bg-paper p-3 text-xs text-muted">
            This is a portfolio demo. No booking was made and no payment was taken.
          </p>

          <Link to="/cars" className="mt-6 inline-block rounded-xl bg-accent px-5 py-3 font-semibold text-white hover:bg-accent-dark">
            Back to cars
          </Link>
        </div>
      </section>
    );
  }

  // ───── Booking form ─────
  return (
    <section className="mx-auto max-w-6xl px-4 py-8">
      <Link to={`/cars/${car.id}`} className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-ink">
        <ArrowLeft className="h-4 w-4" /> Back to car details
      </Link>

      <h1 className="mt-6 font-display text-3xl font-bold md:text-4xl">Book your car</h1>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_380px]">
        {/* Form */}
        <form onSubmit={handleSubmit} noValidate className="space-y-5 rounded-xl border border-line bg-white p-6">
          <div>
            <label htmlFor="name" className="text-sm font-semibold">Full name</label>
            <input id="name" type="text" autoComplete="name" value={form.name}
              onChange={(e) => updateField('name', e.target.value)}
              aria-invalid={!!errors.name} aria-describedby="name-error"
              className={inputClass('name')} />
            {errors.name && <p id="name-error" className="mt-1 text-sm text-red-600">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="phone" className="text-sm font-semibold">Mobile number</label>
            <PhoneInput
              id="phone"
              international
              defaultCountry="SA"
              countryCallingCodeEditable={false}
              flags={flags}
              autoComplete="tel"
              value={form.phone}
              onChange={(value) => updateField('phone', value || '')}
              aria-invalid={!!errors.phone}
              aria-describedby="phone-error"
              className={inputClass('phone')}
            />
            {errors.phone && <p id="phone-error" className="mt-1 text-sm text-red-600">{errors.phone}</p>}
          </div>

          <div>
            <label htmlFor="location" className="text-sm font-semibold">Pick-up location</label>
            <select id="location" value={form.location}
              onChange={(e) => updateField('location', e.target.value)}
              className={inputClass('location')}>
              {locations.map((loc) => <option key={loc} value={loc}>{loc}</option>)}
            </select>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="pickup" className="text-sm font-semibold">Pick-up date</label>
              <input id="pickup" type="date" min={today} value={form.pickup}
                onChange={(e) => updateField('pickup', e.target.value)}
                aria-invalid={!!errors.pickup} aria-describedby="pickup-error"
                className={inputClass('pickup')} />
              {errors.pickup && <p id="pickup-error" className="mt-1 text-sm text-red-600">{errors.pickup}</p>}
            </div>
            <div>
              <label htmlFor="dropoff" className="text-sm font-semibold">Return date</label>
              <input id="dropoff" type="date" min={form.pickup || today} value={form.dropoff}
                onChange={(e) => updateField('dropoff', e.target.value)}
                aria-invalid={!!errors.dropoff} aria-describedby="dropoff-error"
                className={inputClass('dropoff')} />
              {errors.dropoff && <p id="dropoff-error" className="mt-1 text-sm text-red-600">{errors.dropoff}</p>}
            </div>
          </div>

          <div>
            <label className="flex items-start gap-3 text-sm">
              <input type="checkbox" checked={form.ageConfirmed}
                onChange={(e) => updateField('ageConfirmed', e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-accent" />
              <span>I am at least 21 years old and hold a valid driving licence.</span>
            </label>
            {errors.ageConfirmed && <p className="mt-1 text-sm text-red-600">{errors.ageConfirmed}</p>}
          </div>

          <button type="submit" className="w-full rounded-xl bg-accent py-3 font-semibold text-white hover:bg-accent-dark">
            Request booking
          </button>
        </form>

        {/* Summary (shows first on mobile) */}
        <aside className="order-first lg:order-none lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-xl border border-line bg-white p-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-white">
              <CarFront className="absolute inset-0 m-auto h-10 w-10 text-muted/40" aria-hidden="true" />
              <img src={imageSrc} alt={`${car.brand} ${car.model}`}
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
                className="relative h-full w-full object-contain p-3" />
            </div>
            <h2 className="mt-4 font-display text-xl font-bold">{car.brand} {car.model}</h2>
            <p className="text-sm text-muted">{car.type} · {car.pricePerDay} SAR / day</p>

            <dl className="mt-5 space-y-2 border-t border-line pt-5 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted">{car.pricePerDay} SAR × {days} {days === 1 ? 'day' : 'days'}</dt>
                <dd>{subtotal.toLocaleString()} SAR</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">VAT (15%)</dt>
                <dd>{vat.toLocaleString()} SAR</dd>
              </div>
              <div className="flex justify-between border-t border-line pt-3 text-base font-bold">
                <dt>Total</dt>
                <dd className="text-accent">{total.toLocaleString()} SAR</dd>
              </div>
            </dl>
            {days === 0 && (
              <p className="mt-3 text-xs text-muted">Choose your dates to see the total.</p>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}

export default Booking;