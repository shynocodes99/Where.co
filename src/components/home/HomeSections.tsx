import {ArrowRight, CheckCircle2} from 'lucide-react';
import {Link} from '../ui/Link';
import {architecturalImage} from '../../lib/imagePlaceholders';

const markets = [
  {name: 'San Francisco', descriptor: 'Garden homes, hill views, and design-led city living.', accent: '#6b705c'},
  {name: 'New York', descriptor: 'Penthouses, classic residences, and private rentals.', accent: '#57534e'},
  {name: 'Los Angeles', descriptor: 'Coastal villas, canyon retreats, and architectural icons.', accent: '#8b6f47'},
  {name: 'Miami', descriptor: 'Waterfront apartments and sunlit resort-style residences.', accent: '#42616b'},
  {name: 'London', descriptor: 'Garden flats, period homes, and understated city elegance.', accent: '#31473a'},
];

export function FeaturedIntro() {
  return <section className="mx-auto max-w-7xl px-5 pb-8 pt-24 lg:px-8"><p className="eyebrow text-[#9a7a35]">Selected properties</p><div className="mt-4 grid gap-6 md:grid-cols-[1.1fr_.9fr]"><h2 className="font-serif-display text-5xl leading-none tracking-[-0.035em] md:text-7xl">A concise edit of homes with presence.</h2><p className="max-w-md self-end text-lg leading-8 text-stone-600">Each demonstration listing is structured like a real property record, with location, pricing, features, imagery, and advisor context ready for future data integration.</p></div></section>;
}

export function Markets() {
  return <section className="bg-white px-5 py-24 lg:px-8"><div className="mx-auto max-w-7xl"><p className="eyebrow text-[#9a7a35]">Neighborhoods</p><h2 className="mt-4 max-w-4xl font-serif-display text-5xl leading-none tracking-[-0.035em] md:text-7xl">Discover places by atmosphere, not just address.</h2><div className="mt-12 grid gap-4 md:grid-cols-5">{markets.map((market) => <Link key={market.name} to={`/search?location=${encodeURIComponent(market.name)}`} className="group block"><div className="aspect-[3/4] overflow-hidden bg-stone-200"><img src={architecturalImage(market.name, market.accent)} alt={`${market.name} architectural market preview`} className="h-full w-full object-cover motion-safe:transition motion-safe:duration-700 group-hover:scale-[1.03]" loading="lazy" /></div><h3 className="mt-5 font-serif-display text-3xl">{market.name}</h3><p className="mt-2 text-sm leading-6 text-stone-600">{market.descriptor}</p></Link>)}</div></div></section>;
}

export function TrustSection() {
  const items = ['Curated discovery over endless feeds', 'Property information presented with context', 'Direct relationships with trusted advisors'];
  return <section className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-[.85fr_1.15fr] lg:px-8"><div><p className="eyebrow text-[#9a7a35]">Why Where.co</p><h2 className="mt-4 font-serif-display text-5xl leading-none tracking-[-0.035em] md:text-7xl">Quiet confidence for serious property decisions.</h2></div><div className="grid gap-8 border-l border-stone-300 pl-8">{items.map((item) => <div key={item} className="flex gap-5"><CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#9a7a35]" /><p className="text-2xl leading-9 text-stone-800">{item}</p></div>)}<p className="text-sm leading-6 text-stone-500">Where.co demo content is for product presentation only. Production listing verification, broker licensing, and disclosures should be connected in a later backend phase.</p></div></section>;
}

export function SellCta() {
  return <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8"><div className="grid bg-[#171512] text-white lg:grid-cols-[.9fr_1.1fr]"><div className="p-8 md:p-14"><p className="eyebrow text-[#D7B56D]">Sell or lease</p><h2 className="mt-5 font-serif-display text-5xl leading-none tracking-[-0.035em] md:text-7xl">Have a place worth discovering?</h2><p className="mt-6 max-w-lg text-lg leading-8 text-white/68">Begin with a private listing intake. We will keep the Phase 1 form honest: it validates locally and does not pretend to be connected to a backend.</p><Link to="/sell" className="mt-9 inline-flex items-center gap-2 border border-white/35 px-6 py-4 text-sm font-semibold hover:bg-white hover:text-[#171512]">List your property <ArrowRight className="h-4 w-4" /></Link></div><img src={architecturalImage('Private Listing', '#785c43')} alt="Editorial listing presentation preview" className="h-full min-h-[420px] w-full object-cover" loading="lazy" /></div></section>;
}
