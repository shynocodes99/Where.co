import {useState} from 'react';
import {properties} from '../data/properties';
import type {PropertyFilters} from '../types/property';
import {SearchControls} from '../components/search/SearchControls';
import {PropertyCard} from '../components/property/PropertyCard';
import {FeaturedIntro, Markets, SellCta, TrustSection} from '../components/home/HomeSections';
import {navigate} from '../app/router';
import {architecturalImage} from '../lib/imagePlaceholders';
import {filtersToParams} from '../lib/search';

export function HomePage({favorites, onFavorite}: {favorites: string[]; onFavorite: (id: string) => void}) {
  const [filters, setFilters] = useState<PropertyFilters>({intent: 'buy', propertyType: 'all'});
  const featured = properties.filter((property) => property.featured).slice(0, 4);
  const submit = () => navigate(`/search?${filtersToParams(filters).toString()}`);

  return (
    <main>
      <section className="hero-section relative min-h-[760px] overflow-hidden bg-[#171512] text-white">
        <img src={architecturalImage('Private Residences', '#6b705c')} alt="Refined architectural residence with layered landscape" className="absolute inset-0 h-full w-full object-cover opacity-62" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(23,21,18,.82),rgba(23,21,18,.42),rgba(23,21,18,.08))]" />
        <div className="relative mx-auto flex min-h-[760px] max-w-7xl flex-col justify-end px-5 pb-10 pt-24 lg:px-8 lg:pb-16">
          <div className="max-w-4xl reveal-up">
            <p className="eyebrow text-[#D7B56D]">Premium real-estate discovery platform</p>
            <h1 className="mt-5 font-serif-display text-6xl leading-[0.92] tracking-[-0.055em] md:text-8xl lg:text-9xl">Describe your life.<br />Find your place.</h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/76">An editorial way to discover distinctive homes, refined rentals, rare parcels, and trusted advisors — without the noise of a mass marketplace.</p>
          </div>
          <div className="mt-10 max-w-6xl reveal-up delay-150"><SearchControls filters={filters} onChange={setFilters} onSubmit={submit} /></div>
        </div>
      </section>

      <FeaturedIntro />
      <section className="mx-auto grid max-w-7xl gap-8 px-5 pb-20 md:grid-cols-2 lg:grid-cols-3 lg:px-8">
        {featured.map((property, index) => <PropertyCard key={property.id} property={property} featured={index === 0} saved={favorites.includes(property.id)} onSave={onFavorite} />)}
      </section>
      <Markets />
      <TrustSection />
      <SellCta />
    </main>
  );
}
