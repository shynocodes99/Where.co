import {
  ArrowRight,
  Bath,
  BedDouble,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  CheckCircle2,
  Heart,
  Home,
  KeyRound,
  MapPin,
  MessageSquare,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  SquareStack,
  Star,
  Users,
} from 'lucide-react';
import React, { useMemo, useState } from 'react';

type Intent = 'Stay' | 'Rent' | 'Buy' | 'Land';

type Listing = {
  id: string;
  intent: Intent;
  title: string;
  location: string;
  neighborhood: string;
  price: string;
  availability: string;
  beds: number;
  baths: number;
  area: string;
  type: string;
  vibe: string;
  image: string;
  amenities: string[];
  broker: string;
  brokerRole: string;
  brokerNote: string;
  fees: string[];
  coordinates: string;
};

const LISTINGS: Listing[] = [
  {
    id: 'malibu-glass-house',
    intent: 'Stay',
    title: 'Pacific Glass House',
    location: 'Malibu, CA',
    neighborhood: 'Point Dume',
    price: '$1,250 / night',
    availability: 'Aug 12–19 open',
    beds: 4,
    baths: 4,
    area: '3,820 sq ft',
    type: 'Oceanfront villa',
    vibe: 'cinematic coastal calm',
    image: 'from-slate-900 via-stone-500 to-sky-200',
    amenities: ['Private beach stairs', 'Heated stone floors', 'Chef kitchen', 'EV garage'],
    broker: 'Maya Laurent',
    brokerRole: 'Verified luxury stay advisor',
    brokerNote: 'Best for private family stays with concierge dining and surf access arranged before arrival.',
    fees: ['12% guest service', '$650 cleaning', 'Concierge optional'],
    coordinates: '34.0259° N, 118.7798° W',
  },
  {
    id: 'hudson-atelier',
    intent: 'Buy',
    title: 'Hudson Atelier Penthouse',
    location: 'New York, NY',
    neighborhood: 'West Chelsea',
    price: '$8,950,000',
    availability: 'Private showings this week',
    beds: 5,
    baths: 5,
    area: '5,140 sq ft',
    type: 'Full-floor penthouse',
    vibe: 'gallery-grade skyline living',
    image: 'from-zinc-950 via-neutral-500 to-amber-100',
    amenities: ['Private elevator', 'Terrace garden', 'Wine wall', 'Doorman'],
    broker: 'Julian Cross',
    brokerRole: 'Licensed listing broker',
    brokerNote: 'Seller is prioritizing proof-of-funds buyers and quiet off-market negotiation windows.',
    fees: ['Buyer attorney', 'Mansion tax estimate', 'HOA $5,820/mo'],
    coordinates: '40.7465° N, 74.0014° W',
  },
  {
    id: 'noe-courtyard',
    intent: 'Rent',
    title: 'Noe Valley Courtyard Home',
    location: 'San Francisco, CA',
    neighborhood: 'Noe Valley',
    price: '$12,800 / mo',
    availability: 'Available Sep 1',
    beds: 4,
    baths: 3,
    area: '2,760 sq ft',
    type: 'Design-forward rental',
    vibe: 'warm family minimalism',
    image: 'from-stone-800 via-orange-200 to-emerald-200',
    amenities: ['Garden studio', 'Solar roof', 'School proximity', 'Pet considered'],
    broker: 'Anika Shah',
    brokerRole: 'Relocation specialist',
    brokerNote: 'Strong fit for founders or families needing flexible workspace and walkable neighborhood access.',
    fees: ['First month', 'Security deposit', 'Broker fee negotiable'],
    coordinates: '37.7502° N, 122.4337° W',
  },
  {
    id: 'sonoma-ridge',
    intent: 'Land',
    title: 'Sonoma Ridge Parcel',
    location: 'Sonoma, CA',
    neighborhood: 'Moon Mountain District',
    price: '$2,400,000',
    availability: 'Due diligence packet ready',
    beds: 0,
    baths: 0,
    area: '18.4 acres',
    type: 'Build-ready acreage',
    vibe: 'vineyard-edge retreat',
    image: 'from-lime-950 via-yellow-700 to-stone-100',
    amenities: ['Well permits', 'Concept plans', 'Vineyard adjacency', 'Sunset ridge'],
    broker: 'Theo Ramirez',
    brokerRole: 'Land acquisition broker',
    brokerNote: 'Architect introductions and entitlement history are available after NDA.',
    fees: ['Survey review', 'Permit transfer', 'Escrow estimates'],
    coordinates: '38.2925° N, 122.4580° W',
  },
];

const LEADS = [
  { name: 'Tour requests', value: '18', detail: '6 high-intent this week' },
  { name: 'Stay reservations', value: '$42k', detail: 'Projected gross pipeline' },
  { name: 'Buyer inquiries', value: '9', detail: '4 proof-of-funds verified' },
];

export default function App() {
  const [intent, setIntent] = useState<Intent | 'All'>('All');
  const [location, setLocation] = useState('California');
  const [dates, setDates] = useState('Aug 12–19');
  const [budget, setBudget] = useState('$1M+');
  const [vibe, setVibe] = useState('coastal calm');
  const [saved, setSaved] = useState<string[]>(['hudson-atelier']);
  const [selectedId, setSelectedId] = useState(LISTINGS[0].id);
  const [leadMode, setLeadMode] = useState('Request private tour');

  const visibleListings = useMemo(() => {
    const query = `${location} ${vibe}`.toLowerCase();

    return LISTINGS.filter((listing) => {
      const matchesIntent = intent === 'All' || listing.intent === intent;
      const searchable = `${listing.location} ${listing.neighborhood} ${listing.vibe} ${listing.type}`.toLowerCase();
      const matchesQuery = query
        .split(/\s+/)
        .filter(Boolean)
        .some((term) => searchable.includes(term));

      return matchesIntent && (matchesQuery || !query.trim());
    });
  }, [intent, location, vibe]);

  const selectedListing = LISTINGS.find((listing) => listing.id === selectedId) || visibleListings[0] || LISTINGS[0];

  const toggleSaved = (id: string) => {
    setSaved((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  };

  return (
    <main className="min-h-screen bg-[#f4efe6] text-[#171512]">
      <header className="sticky top-0 z-40 border-b border-black/10 bg-[#f4efe6]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#171512] text-white">
              <Home className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-2xl font-semibold tracking-tight">where.co</p>
              <p className="text-xs uppercase tracking-[0.3em] text-neutral-500">Brokered discovery</p>
            </div>
          </div>

          <nav className="hidden items-center gap-6 text-sm font-medium text-neutral-600 md:flex">
            {['Discover', 'Evaluate', 'Act', 'Manage'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-black">{item}</a>
            ))}
          </nav>

          <button className="rounded-full bg-[#171512] px-5 py-2.5 text-sm font-semibold text-white shadow-xl shadow-black/10 transition hover:-translate-y-0.5">
            Broker sign in
          </button>
        </div>
      </header>

      <section id="discover" className="mx-auto grid max-w-7xl gap-10 px-5 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-16">
        <div className="flex flex-col justify-between rounded-[2rem] bg-[#171512] p-8 text-white shadow-2xl shadow-black/20 lg:min-h-[720px] lg:p-12">
          <div>
            <div className="mb-10 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white/80">
              <Sparkles className="h-4 w-4 text-[#d7b56d]" />
              Premium real estate, stays, land, and broker workflows
            </div>
            <h1 className="font-display text-5xl font-semibold leading-[0.95] tracking-[-0.05em] sm:text-7xl lg:text-8xl">
              Describe your life. Find your place.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/70">
              Where.co connects discerning guests, renters, buyers, land seekers, and verified brokers through one curated Airbnb-style search and lead journey.
            </p>
          </div>

          <div className="mt-12 rounded-[1.5rem] border border-white/10 bg-white p-3 text-[#171512] shadow-2xl">
            <div className="grid gap-3 lg:grid-cols-5">
              <Field icon={<MapPin />} label="Location" value={location} onChange={setLocation} />
              <Field icon={<CalendarDays />} label="Availability" value={dates} onChange={setDates} />
              <Field icon={<KeyRound />} label="Intent" value={intent} onChange={(value) => setIntent(value as Intent | 'All')} options={['All', 'Stay', 'Rent', 'Buy', 'Land']} />
              <Field icon={<SlidersHorizontal />} label="Budget" value={budget} onChange={setBudget} />
              <Field icon={<Sparkles />} label="Lifestyle vibe" value={vibe} onChange={setVibe} />
            </div>
            <div className="mt-3 flex flex-col gap-3 rounded-2xl bg-[#f4efe6] p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3 text-sm text-neutral-600">
                <Search className="h-5 w-5" />
                <span>{visibleListings.length} curated matches for {dates || 'your dates'} · {budget || 'flexible budget'}</span>
              </div>
              <button className="inline-flex items-center justify-center gap-2 rounded-full bg-[#171512] px-5 py-3 text-sm font-semibold text-white">
                Search collection <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        <div id="evaluate" className="grid gap-5">
          <div className="grid gap-5 sm:grid-cols-3">
            <Metric icon={<Building2 />} label="Verified listings" value="128" />
            <Metric icon={<ShieldCheck />} label="Licensed brokers" value="42" />
            <Metric icon={<MessageSquare />} label="Avg reply" value="11m" />
          </div>

          <div className="grid gap-5">
            {visibleListings.map((listing) => (
              <ListingCard
                key={listing.id}
                listing={listing}
                active={selectedListing.id === listing.id}
                saved={saved.includes(listing.id)}
                onSelect={() => setSelectedId(listing.id)}
                onSave={() => toggleSaved(listing.id)}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 pb-16 lg:grid-cols-[0.9fr_1.1fr] lg:px-8" id="act">
        <div className="rounded-[2rem] border border-black/10 bg-white p-6 shadow-xl shadow-black/5 lg:p-8">
          <div className={`mb-6 h-72 rounded-[1.5rem] bg-gradient-to-br ${selectedListing.image} p-5 text-white shadow-inner`}>
            <div className="flex h-full flex-col justify-between">
              <span className="w-fit rounded-full bg-black/30 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] backdrop-blur">{selectedListing.intent}</span>
              <div>
                <p className="text-sm text-white/75">{selectedListing.neighborhood}</p>
                <h2 className="font-display text-4xl font-semibold tracking-tight">{selectedListing.title}</h2>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-neutral-500">{selectedListing.location}</p>
              <h3 className="mt-2 font-display text-3xl font-semibold">{selectedListing.price}</h3>
            </div>
            <button onClick={() => toggleSaved(selectedListing.id)} className="inline-flex items-center gap-2 rounded-full border border-black/10 px-4 py-2 font-semibold">
              <Heart className={`h-4 w-4 ${saved.includes(selectedListing.id) ? 'fill-rose-500 text-rose-500' : ''}`} />
              {saved.includes(selectedListing.id) ? 'Saved' : 'Save'}
            </button>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3 text-sm">
            <Fact icon={<BedDouble />} label="Beds" value={selectedListing.beds ? `${selectedListing.beds}` : 'Build'} />
            <Fact icon={<Bath />} label="Baths" value={selectedListing.baths ? `${selectedListing.baths}` : 'N/A'} />
            <Fact icon={<SquareStack />} label="Size" value={selectedListing.area} />
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {selectedListing.amenities.map((amenity) => (
              <div key={amenity} className="flex items-center gap-2 rounded-2xl bg-[#f4efe6] px-4 py-3 text-sm font-medium">
                <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                {amenity}
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-6">
          <div className="rounded-[2rem] border border-black/10 bg-white p-6 shadow-xl shadow-black/5 lg:p-8">
            <p className="text-sm uppercase tracking-[0.25em] text-neutral-500">Evaluate</p>
            <div className="mt-5 grid gap-4 lg:grid-cols-2">
              <InfoPanel title="Map position" body={selectedListing.coordinates} icon={<MapPin />} />
              <InfoPanel title="Availability" body={selectedListing.availability} icon={<CalendarDays />} />
              <InfoPanel title="Neighborhood" body={`${selectedListing.neighborhood} · ${selectedListing.vibe}`} icon={<Star />} />
              <InfoPanel title="Fees & notes" body={selectedListing.fees.join(' · ')} icon={<BriefcaseBusiness />} />
            </div>
          </div>

          <div className="rounded-[2rem] border border-black/10 bg-[#171512] p-6 text-white shadow-xl shadow-black/10 lg:p-8">
            <p className="text-sm uppercase tracking-[0.25em] text-white/50">Act</p>
            <div className="mt-5 flex items-start gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
                <Users className="h-7 w-7" />
              </div>
              <div>
                <h3 className="font-display text-3xl font-semibold">{selectedListing.broker}</h3>
                <p className="text-white/60">{selectedListing.brokerRole}</p>
              </div>
            </div>
            <p className="mt-5 leading-7 text-white/70">{selectedListing.brokerNote}</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {['Request private tour', 'Reserve stay', 'Contact broker'].map((mode) => (
                <button key={mode} onClick={() => setLeadMode(mode)} className={`rounded-2xl border px-4 py-3 text-sm font-semibold transition ${leadMode === mode ? 'border-[#d7b56d] bg-[#d7b56d] text-black' : 'border-white/10 bg-white/5 text-white'}`}>
                  {mode}
                </button>
              ))}
            </div>
            <div className="mt-4 rounded-2xl bg-white p-4 text-[#171512]">
              <p className="text-sm text-neutral-500">Selected next step</p>
              <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <strong>{leadMode} for {selectedListing.title}</strong>
                <button className="rounded-full bg-[#171512] px-5 py-3 text-sm font-semibold text-white">Submit inquiry</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="manage" className="bg-[#171512] px-5 py-16 text-white lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-[#d7b56d]">Manage</p>
            <h2 className="mt-4 font-display text-5xl font-semibold tracking-tight">Broker command center for inventory, leads, media, and messaging.</h2>
            <p className="mt-5 max-w-xl leading-8 text-white/65">
              Give agents and broker teams a focused workspace to publish listings, review qualified demand, coordinate tours, manage stay reservations, and keep client conversations moving.
            </p>
          </div>

          <div className="grid gap-4">
            {LEADS.map((lead) => (
              <div key={lead.name} className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-white/60">{lead.name}</p>
                    <p className="mt-2 text-sm text-white/45">{lead.detail}</p>
                  </div>
                  <strong className="font-display text-4xl">{lead.value}</strong>
                </div>
              </div>
            ))}
            <div className="rounded-[1.5rem] bg-[#d7b56d] p-5 text-black">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-semibold">Next build target</p>
                  <p className="text-sm text-black/65">Persist listings, saved homes, inquiries, reservations, and broker dashboards behind real auth.</p>
                </div>
                <ArrowRight className="h-6 w-6" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function Field({ icon, label, value, onChange, options }: { icon: React.ReactNode; label: string; value: string; onChange: (value: string) => void; options?: string[] }) {
  return (
    <label className="rounded-2xl border border-black/10 bg-white px-4 py-3">
      <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
        {React.cloneElement(icon as React.ReactElement<{ className?: string }>, { className: 'h-4 w-4' })}
        {label}
      </span>
      {options ? (
        <select value={value} onChange={(event) => onChange(event.target.value)} className="mt-2 w-full bg-transparent text-sm font-semibold outline-none">
          {options.map((option) => <option key={option}>{option}</option>)}
        </select>
      ) : (
        <input value={value} onChange={(event) => onChange(event.target.value)} className="mt-2 w-full bg-transparent text-sm font-semibold outline-none" />
      )}
    </label>
  );
}

function Metric({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-[1.5rem] border border-black/10 bg-white p-5 shadow-xl shadow-black/5">
      <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-full bg-[#f4efe6] text-[#171512]">
        {React.cloneElement(icon as React.ReactElement<{ className?: string }>, { className: 'h-5 w-5' })}
      </div>
      <p className="font-display text-3xl font-semibold">{value}</p>
      <p className="text-sm text-neutral-500">{label}</p>
    </div>
  );
}

function ListingCard({ listing, active, saved, onSelect, onSave }: { listing: Listing; active: boolean; saved: boolean; onSelect: () => void; onSave: () => void }) {
  return (
    <article className={`rounded-[1.75rem] border bg-white p-4 shadow-xl shadow-black/5 transition ${active ? 'border-black' : 'border-black/10'}`}>
      <div className="flex flex-col gap-4 sm:flex-row">
        <button onClick={onSelect} className={`h-40 rounded-[1.25rem] bg-gradient-to-br ${listing.image} sm:w-44`} aria-label={`View ${listing.title}`} />
        <div className="flex flex-1 flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between gap-3">
              <span className="rounded-full bg-[#f4efe6] px-3 py-1 text-xs font-bold uppercase tracking-[0.2em]">{listing.intent}</span>
              <button onClick={onSave} className="rounded-full border border-black/10 p-2" aria-label={saved ? 'Remove saved listing' : 'Save listing'}>
                <Heart className={`h-4 w-4 ${saved ? 'fill-rose-500 text-rose-500' : ''}`} />
              </button>
            </div>
            <button onClick={onSelect} className="mt-3 text-left font-display text-2xl font-semibold leading-tight">{listing.title}</button>
            <p className="mt-1 text-sm text-neutral-500">{listing.location} · {listing.neighborhood}</p>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/10 pt-4">
            <strong>{listing.price}</strong>
            <span className="text-sm text-neutral-500">{listing.availability}</span>
          </div>
        </div>
      </div>
    </article>
  );
}

function Fact({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-black/10 p-4">
      <div className="flex items-center gap-2 text-neutral-500">
        {React.cloneElement(icon as React.ReactElement<{ className?: string }>, { className: 'h-4 w-4' })}
        <span className="text-xs uppercase tracking-[0.2em]">{label}</span>
      </div>
      <p className="mt-2 font-semibold">{value}</p>
    </div>
  );
}

function InfoPanel({ icon, title, body }: { icon: React.ReactNode; title: string; body: string }) {
  return (
    <div className="rounded-2xl bg-[#f4efe6] p-4">
      <div className="flex items-center gap-2 text-neutral-500">
        {React.cloneElement(icon as React.ReactElement<{ className?: string }>, { className: 'h-4 w-4' })}
        <span className="text-xs font-semibold uppercase tracking-[0.2em]">{title}</span>
      </div>
      <p className="mt-3 text-sm font-medium leading-6">{body}</p>
    </div>
  );
}
