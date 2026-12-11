import {X} from 'lucide-react';
import {useMemo, useState} from 'react';
import {properties} from '../data/properties';
import {filterProperties, filtersToParams} from '../lib/search';
import type {Amenity, PropertyFilters} from '../types/property';
import {SearchControls} from '../components/search/SearchControls';
import {PropertyCard} from '../components/property/PropertyCard';
import {navigate} from '../app/router';
import {labelize} from '../lib/formatters';

function readFilters(intentDefault?: 'buy' | 'rent'): PropertyFilters {
  const params = new URLSearchParams(window.location.search);
  return {
    intent: (params.get('intent') as PropertyFilters['intent']) || intentDefault || 'all',
    location: params.get('location') || '',
    minPrice: params.get('minPrice') || '',
    maxPrice: params.get('maxPrice') || '',
    propertyType: (params.get('propertyType') as PropertyFilters['propertyType']) || 'all',
    bedrooms: params.get('bedrooms') || '0',
    bathrooms: params.get('bathrooms') || '0',
    minSquareFeet: params.get('minSquareFeet') || '0',
    amenities: (params.get('amenities')?.split(',').filter(Boolean) as Amenity[]) || [],
    sort: (params.get('sort') as PropertyFilters['sort']) || 'relevant',
  };
}

export function SearchPage({favorites, onFavorite, intentDefault, title, intro}: {favorites: string[]; onFavorite: (id: string) => void; intentDefault?: 'buy' | 'rent'; title?: string; intro?: string}) {
  const [filters, setFilters] = useState<PropertyFilters>(() => readFilters(intentDefault));
  const results = useMemo(() => filterProperties(properties, filters), [filters]);
  const update = (next: PropertyFilters) => {
    setFilters(next);
    const query = filtersToParams(next).toString();
    navigate(`${window.location.pathname}${query ? `?${query}` : ''}`);
  };
  const active = Object.entries(filters).filter(([, value]) => Array.isArray(value) ? value.length : value && value !== 'all' && value !== '0' && value !== 'relevant');

  return (
    <main className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
      <section className="grid gap-6 border-b border-stone-300 pb-10 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <p className="eyebrow text-[#9a7a35]">Explore</p>
          <h1 className="mt-4 font-serif-display text-5xl leading-none tracking-[-0.035em] md:text-7xl">{title || 'Search exceptional homes'}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-600">{intro || 'Filter the demonstration collection by place, price, scale, property type, and amenities.'}</p>
        </div>
        <label className="text-sm text-stone-600">Sort
          <select value={filters.sort} onChange={(event) => update({...filters, sort: event.target.value as PropertyFilters['sort']})} className="ml-3 border border-stone-300 bg-transparent px-3 py-2">
            <option value="relevant">Most relevant</option>
            <option value="newest">Newest</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
        </label>
      </section>

      <section className="mt-8 grid gap-8 lg:grid-cols-[320px_1fr]">
        <aside className="hidden lg:block"><SearchControls filters={filters} onChange={update} compact /></aside>
        <div>
          <div className="lg:hidden"><SearchControls filters={filters} onChange={update} compact /></div>
          <div className="mt-0 flex flex-wrap items-center gap-2 lg:mt-0">
            <p className="mr-3 text-sm text-stone-500">{results.length} properties</p>
            {active.map(([key, value]) => <span key={key} className="inline-flex items-center gap-2 border border-stone-300 px-3 py-1 text-xs uppercase tracking-[0.16em] text-stone-600">{labelize(key)}: {Array.isArray(value) ? value.map(labelize).join(', ') : value}<X className="h-3 w-3" /></span>)}
          </div>
          {results.length ? <section className="mt-6 grid gap-9 md:grid-cols-2 xl:grid-cols-3">{results.map((property) => <PropertyCard key={property.id} property={property} saved={favorites.includes(property.id)} onSave={onFavorite} />)}</section> : <div className="mt-8 border border-stone-300 bg-white p-10 text-center"><h2 className="font-serif-display text-4xl">No matching properties</h2><p className="mt-3 text-stone-600">Try removing a filter or expanding your price range.</p><button onClick={() => update({intent: 'all', propertyType: 'all', sort: 'relevant', amenities: []})} className="mt-6 bg-[#171512] px-6 py-3 text-white">Clear filters</button></div>}
        </div>
      </section>
    </main>
  );
}
