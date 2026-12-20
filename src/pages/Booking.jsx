import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CarFront, CheckCircle2 } from 'lucide-react';
import PhoneInput, { isValidPhoneNumber } from 'react-phone-number-input/max';
import flags from 'react-phone-number-input/flags';
import 'react-phone-number-input/style.css';
import cars from '../data/cars';
import { useLanguage } from '../context/LanguageContext';

const VAT_RATE = 0.15;

// Only the keys are stored; the names come from the translation file
const locations = ['airport', 'hamra', 'corniche', 'rawdah', 'home'];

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
  const { t } = useLanguage();
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [booking, setBooking] = useState(null);

  const car = cars.find((c) => c.id === Number(id));

  if (!car) {
    return (
      <section className="mx-auto max-w-6xl px-4 py-8">
        <title>{t('details.notFoundTitle')}</title>
        <h1 className="font-display text-3xl font-bold">{t('details.notFound')}</h1>
        <Link to="/cars" className="mt-6 inline-block rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-dark">
          {t('details.browseAll')}
        </Link>
      </section>
    );
  }

  const carName = `${car.brand} ${car.model}`;

  // Calculated on every render
  const today = todayLocal();
  const days = daysBetween(form.pickup, form.dropoff);
  const subtotal = days * car.pricePerDay;
  const vat = Math.round(subtotal * VAT_RATE);
  const total = subtotal + vat;
  const formatNumber = (n) => n.toLocaleString('en-US');

  const updateField = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined })); // clear that field's error while typing
  };

  // Errors are saved as translation keys, so they change language too
  const validate = () => {
    const newErrors = {};

    if (form.name.trim().length < 3) newErrors.name = 'errors.name';
    if (!form.phone || !isValidPhoneNumber(form.phone)) newErrors.phone = 'errors.phone';
    if (!form.pickup) newErrors.pickup = 'errors.pickupMissing';
    else if (form.pickup < today) newErrors.pickup = 'errors.pickupPast';
    if (!form.dropoff) newErrors.dropoff = 'errors.dropoffMissing';
    else if (days < 1) newErrors.dropoff = 'errors.dropoffOrder';
    if (!form.ageConfirmed) newErrors.ageConfirmed = 'errors.age';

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
    `mt-2 w-full rounded-lg border bg-surface px-3 py-2 text-base focus:outline-none ${
      errors[field] ? 'border-red-500' : 'border-line focus:border-accent'
    }`;

  // ───── Confirmation screen ─────
  if (booking) {
    const rows = [
      ['booking.car', carName, 'ltr'],
      ['booking.fullName', booking.name],
      ['booking.mobile', booking.phone, 'ltr'],
      ['booking.pickupRow', `${booking.pickup} · ${t(`locations.${booking.location}`)}`],
      ['booking.returnRow', booking.dropoff],
      ['booking.duration', t('common.days', booking.days)],
      ['booking.totalVat', `${formatNumber(booking.total)} ${t('common.sar')}`],
    ];

    return (
      <section className="mx-auto max-w-2xl px-4 py-16">
        <title>{t('booking.pageTitle', { car: carName })}</title>
        <div className="rounded-xl border border-line bg-surface p-8">
          <CheckCircle2 className="h-10 w-10 text-accent" />
          <h1 className="mt-4 font-display text-3xl font-bold">{t('booking.confirmTitle')}</h1>
          <p className="mt-2 text-muted">
            {t('booking.reference')} <span dir="ltr" className="font-semibold text-ink">{booking.reference}</span>
          </p>

          <dl className="mt-6 divide-y divide-line border-y border-line text-sm">
            {rows.map(([label, value, dir]) => (
              <div key={label} className="flex justify-between gap-4 py-3">
                <dt className="text-muted">{t(label)}</dt>
                <dd dir={dir} className="text-end font-semibold">{value}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-6 rounded-lg bg-paper p-3 text-xs text-muted">{t('booking.demoNote')}</p>

          <Link to="/cars" className="mt-6 inline-block rounded-xl bg-accent px-5 py-3 font-semibold text-white hover:bg-accent-dark">
            {t('booking.backToCars')}
          </Link>
        </div>
      </section>
    );
  }

  // ───── Booking form ─────
  return (
    <section className="mx-auto max-w-6xl px-4 py-8">
      <title>{t('booking.pageTitle', { car: carName })}</title>
      <Link to={`/cars/${car.id}`} className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-ink">
        <ArrowLeft className="h-4 w-4 rtl:rotate-180" /> {t('booking.back')}
      </Link>

      <h1 className="mt-6 font-display text-3xl font-bold md:text-4xl">{t('booking.title')}</h1>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_380px]">
        {/* Form */}
        <form onSubmit={handleSubmit} noValidate className="space-y-5 rounded-xl border border-line bg-surface p-6">
          <div>
            <label htmlFor="name" className="text-sm font-semibold">{t('booking.name')}</label>
            <input id="name" type="text" autoComplete="name" value={form.name}
              onChange={(e) => updateField('name', e.target.value)}
              aria-invalid={!!errors.name} aria-describedby="name-error"
              className={inputClass('name')} />
            {errors.name && <p id="name-error" className="mt-1 text-sm text-red-600">{t(errors.name)}</p>}
          </div>

          <div>
            <label htmlFor="phone" className="text-sm font-semibold">{t('booking.phone')}</label>
            {/* Phone numbers are always written left-to-right, even in Arabic */}
            <div dir="ltr">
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
            </div>
            {errors.phone && <p id="phone-error" className="mt-1 text-sm text-red-600">{t(errors.phone)}</p>}
          </div>

          <div>
            <label htmlFor="location" className="text-sm font-semibold">{t('booking.location')}</label>
            <select id="location" value={form.location}
              onChange={(e) => updateField('location', e.target.value)}
              className={inputClass('location')}>
              {locations.map((loc) => <option key={loc} value={loc}>{t(`locations.${loc}`)}</option>)}
            </select>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="pickup" className="text-sm font-semibold">{t('booking.pickup')}</label>
              <input id="pickup" type="date" min={today} value={form.pickup}
                onChange={(e) => updateField('pickup', e.target.value)}
                aria-invalid={!!errors.pickup} aria-describedby="pickup-error"
                className={inputClass('pickup')} />
              {errors.pickup && <p id="pickup-error" className="mt-1 text-sm text-red-600">{t(errors.pickup)}</p>}
            </div>
            <div>
              <label htmlFor="dropoff" className="text-sm font-semibold">{t('booking.dropoff')}</label>
              <input id="dropoff" type="date" min={form.pickup || today} value={form.dropoff}
                onChange={(e) => updateField('dropoff', e.target.value)}
                aria-invalid={!!errors.dropoff} aria-describedby="dropoff-error"
                className={inputClass('dropoff')} />
              {errors.dropoff && <p id="dropoff-error" className="mt-1 text-sm text-red-600">{t(errors.dropoff)}</p>}
            </div>
          </div>

          <div>
            <label className="flex items-start gap-3 text-sm">
              <input type="checkbox" checked={form.ageConfirmed}
                onChange={(e) => updateField('ageConfirmed', e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-accent" />
              <span>{t('booking.age')}</span>
            </label>
            {errors.ageConfirmed && <p className="mt-1 text-sm text-red-600">{t(errors.ageConfirmed)}</p>}
          </div>

          <button type="submit" className="w-full rounded-xl bg-accent py-3 font-semibold text-white hover:bg-accent-dark">
            {t('booking.submit')}
          </button>
        </form>

        {/* Summary (shows first on mobile) */}
        <aside className="order-first lg:order-none lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-xl border border-line bg-surface p-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-white">
              <CarFront className="absolute inset-0 m-auto h-10 w-10 text-muted/40" aria-hidden="true" />
              <img src={imageSrc} alt={carName}
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
                className="relative h-full w-full object-contain p-3" />
            </div>
            <h2 className="mt-4 font-display text-xl font-bold"><bdi dir="ltr">{carName}</bdi></h2>
            <p className="text-sm text-muted">{t(`types.${car.type}`)} · {car.pricePerDay} {t('common.perDay')}</p>

            <dl className="mt-5 space-y-2 border-t border-line pt-5 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-muted">{car.pricePerDay} {t('common.sar')} × {t('common.days', days)}</dt>
                <dd>{formatNumber(subtotal)} {t('common.sar')}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">{t('booking.vat')}</dt>
                <dd>{formatNumber(vat)} {t('common.sar')}</dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-line pt-3 text-base font-bold">
                <dt>{t('booking.total')}</dt>
                <dd className="text-accent">{formatNumber(total)} {t('common.sar')}</dd>
              </div>
            </dl>
            {days === 0 && (
              <p className="mt-3 text-xs text-muted">{t('booking.chooseDates')}</p>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}

export default Booking;
