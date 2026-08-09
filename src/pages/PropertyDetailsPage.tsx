import {Bath, BedDouble, CalendarDays, Heart, MapPin, Ruler, Share2} from 'lucide-react';
import {properties} from '../data/properties';
import {formatCurrency, formatNumber, labelize} from '../lib/formatters';
import {PropertyGallery} from '../components/property/PropertyGallery';
import {PropertyCard} from '../components/property/PropertyCard';
import {Link} from '../components/ui/Link';

export function PropertyDetailsPage({slug, favorites, onFavorite}: {slug: string; favorites: string[]; onFavorite: (id: string) => void}) {
  const property = properties.find((item) => item.slug === slug);
  if (!property) {
    return <main className="mx-auto max-w-4xl px-5 py-24 text-center"><h1 className="font-serif-display text-5xl">Property not found</h1><Link to="/search" className="mt-6 inline-block bg-[#171512] px-6 py-3 text-white">Return to search</Link></main>;
  }

  const similar = properties.filter((item) => item.id !== property.id && item.intent === property.intent).slice(0, 3);
  const saved = favorites.includes(property.id);

  return (
    <main>
      <section className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        <PropertyGallery property={property} />
        <div className="mt-12 grid gap-14 lg:grid-cols-[1fr_390px]">
          <article>
            <div className="border-b border-stone-300 pb-9">
              <p className="eyebrow text-[#9a7a35]">Demo listing · {labelize(property.propertyType)}</p>
              <div className="mt-4 flex flex-col justify-between gap-5 md:flex-row">
                <div>
                  <h1 className="font-serif-display text-5xl leading-none tracking-[-0.035em] md:text-7xl">{property.title}</h1>
                  <p className="mt-5 flex items-center gap-2 text-stone-600"><MapPin className="h-4 w-4" />{property.location.address}, {property.location.city}, {property.location.region}</p>
                  <p className="mt-5 font-serif-display text-4xl">{formatCurrency(property.pricing.price, property.intent, property.pricing.currency)}</p>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => onFavorite(property.id)} className="h-12 border border-stone-300 px-4 focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-[#D7B56D]" aria-label={saved ? 'Remove saved property' : 'Save property'}><Heart className={`h-5 w-5 ${saved ? 'fill-rose-700 text-rose-700' : ''}`} /></button>
                  <button className="h-12 border border-stone-300 px-4" aria-label="Share property"><Share2 className="h-5 w-5" /></button>
                </div>
              </div>
            </div>

            <dl className="grid grid-cols-2 gap-y-7 border-b border-stone-300 py-9 text-sm md:grid-cols-4">
              <Fact icon={<BedDouble className="h-4 w-4" />} label="Bedrooms" value={property.bedrooms || '—'} />
              <Fact icon={<Bath className="h-4 w-4" />} label="Bathrooms" value={property.bathrooms || '—'} />
              <Fact icon={<Ruler className="h-4 w-4" />} label="Interior" value={`${formatNumber(property.squareFeet)} sqft`} />
              <Fact icon={<CalendarDays className="h-4 w-4" />} label="Available" value={property.availability || 'By request'} />
            </dl>

            <Section title="Description"><p className="max-w-3xl text-xl leading-9 text-stone-700">{property.description}</p></Section>
            <Section title="Highlights"><div className="grid gap-4 md:grid-cols-3">{property.highlights.map((item) => <p key={item} className="border-t border-stone-300 pt-4 text-lg leading-7">{item}</p>)}</div></Section>
            <Section title="Amenities"><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{property.amenities.map((amenity) => <span key={amenity} className="border border-stone-300 bg-white px-4 py-3 text-sm">{labelize(amenity)}</span>)}</div></Section>
            <Section title="Location"><p className="text-lg text-stone-700">{property.location.neighborhood}, {property.location.city} · {property.location.latitude}, {property.location.longitude}</p><div className="mt-5 min-h-64 border border-stone-300 bg-stone-200 p-6 text-stone-600">Map integration is intentionally reserved for a later phase.</div></Section>
            <Section title="Pricing and fees"><ul className="grid gap-3 text-stone-700"><li>Listed price: {formatCurrency(property.pricing.price, property.intent, property.pricing.currency)}</li>{property.pricing.hoaMonthly && <li>Estimated HOA: {formatCurrency(property.pricing.hoaMonthly)} monthly</li>}{property.pricing.taxesAnnual && <li>Estimated annual taxes: {formatCurrency(property.pricing.taxesAnnual)}</li>}{property.pricing.deposit && <li>Estimated deposit: {formatCurrency(property.pricing.deposit)}</li>}{property.pricing.fees.map((fee) => <li key={fee}>{fee}</li>)}</ul></Section>
          </article>

          <aside className="h-fit border border-stone-300 bg-white p-6 lg:sticky lg:top-28">
            <p className="eyebrow text-[#9a7a35]">Advisor</p>
            <div className="mt-5 flex items-center gap-4"><img src={property.agent.avatar} alt={property.agent.name} className="h-16 w-16 object-cover" /><div><h2 className="font-serif-display text-3xl">{property.agent.name}</h2><p className="text-sm text-stone-500">{property.agent.title}</p></div></div>
            <p className="mt-2 text-sm text-stone-500">{property.agent.brokerage}</p>
            <p className="mt-6 text-sm leading-6 text-stone-600">Ask for disclosures, showing windows, availability, and neighborhood context. No message is sent in Phase 1.</p>
            <button className="mt-6 w-full bg-[#171512] px-5 py-4 text-sm font-semibold text-white">Contact agent</button>
            <button className="mt-3 w-full border border-stone-300 px-5 py-4 text-sm font-semibold">Request private tour</button>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-24 lg:px-8">
        <h2 className="mb-8 font-serif-display text-5xl">Similar properties</h2>
        <div className="grid gap-9 md:grid-cols-3">{similar.map((item) => <PropertyCard key={item.id} property={item} saved={favorites.includes(item.id)} onSave={onFavorite} />)}</div>
      </section>
    </main>
  );
}

function Fact({icon, label, value}: {icon: React.ReactNode; label: string; value: React.ReactNode}) {
  return <div><dt className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-stone-500">{icon}{label}</dt><dd className="mt-2 text-lg text-stone-900">{value}</dd></div>;
}

function Section({title, children}: {title: string; children: React.ReactNode}) {
  return <section className="border-b border-stone-300 py-12"><h2 className="mb-7 font-serif-display text-4xl">{title}</h2>{children}</section>;
}
