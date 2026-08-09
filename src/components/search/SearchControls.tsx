import {Search, SlidersHorizontal, X} from 'lucide-react';
import {useState} from 'react';
import type {Amenity, PropertyFilters, PropertyType} from '../../types/property';
import {labelize} from '../../lib/formatters';

const types: Array<PropertyType | 'all'> = ['all', 'house', 'penthouse', 'apartment', 'villa', 'townhouse', 'estate', 'land'];
const amenities: Amenity[] = ['pool', 'garden', 'waterfront', 'parking', 'furnished', 'fireplace', 'doorman', 'terrace'];

export function SearchControls({filters, onChange, compact, onSubmit}: {filters: PropertyFilters; onChange: (filters: PropertyFilters) => void; compact?: boolean; onSubmit?: () => void}) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const update = (key: keyof PropertyFilters, value: string) => onChange({...filters, [key]: value});
  const toggleAmenity = (amenity: Amenity) => {
    const selected = filters.amenities || [];
    onChange({...filters, amenities: selected.includes(amenity) ? selected.filter((item) => item !== amenity) : [...selected, amenity]});
  };

  const AdvancedFilters = () => (
    <div className="grid gap-3 md:grid-cols-4">
      <select value={filters.bedrooms || '0'} onChange={(e) => update('bedrooms', e.target.value)} className="filter-input"><option value="0">Any bedrooms</option><option value="2">2+ bedrooms</option><option value="3">3+ bedrooms</option><option value="4">4+ bedrooms</option><option value="5">5+ bedrooms</option></select>
      <select value={filters.bathrooms || '0'} onChange={(e) => update('bathrooms', e.target.value)} className="filter-input"><option value="0">Any bathrooms</option><option value="2">2+ bathrooms</option><option value="3">3+ bathrooms</option><option value="4">4+ bathrooms</option></select>
      <select value={filters.minSquareFeet || '0'} onChange={(e) => update('minSquareFeet', e.target.value)} className="filter-input"><option value="0">Any size</option><option value="1500">1,500+ sqft</option><option value="3000">3,000+ sqft</option><option value="5000">5,000+ sqft</option></select>
      <div className="grid grid-cols-2 gap-2 md:col-span-4">
        {amenities.map((amenity) => <button key={amenity} onClick={() => toggleAmenity(amenity)} className={`border px-3 py-2 text-left text-xs uppercase tracking-[0.16em] ${filters.amenities?.includes(amenity) ? 'border-[#171512] bg-[#171512] text-white' : 'border-stone-300 text-stone-600'}`}>{labelize(amenity)}</button>)}
      </div>
    </div>
  );

  return (
    <div className={compact ? 'border border-stone-300 bg-[#F4EFE6] p-4' : 'bg-[#F4EFE6]/95 p-3'}>
      <div className="grid gap-3 lg:grid-cols-[0.8fr_1.2fr_0.8fr_0.8fr_1fr_auto]">
        <div className="flex border border-stone-300 p-1">
          {(['buy', 'rent'] as const).map((intent) => <button key={intent} onClick={() => update('intent', intent)} className={`flex-1 px-4 py-3 text-sm font-medium capitalize ${filters.intent === intent ? 'bg-[#171512] text-white' : 'text-stone-700'}`}>{intent}</button>)}
        </div>
        <label className="field-shell"><span>Location</span><input value={filters.location || ''} onChange={(e) => update('location', e.target.value)} placeholder="City or neighborhood" /></label>
        <label className="field-shell"><span>Min price</span><input inputMode="numeric" value={filters.minPrice || ''} onChange={(e) => update('minPrice', e.target.value)} placeholder="Any" /></label>
        <label className="field-shell"><span>Max price</span><input inputMode="numeric" value={filters.maxPrice || ''} onChange={(e) => update('maxPrice', e.target.value)} placeholder="Any" /></label>
        <label className="field-shell"><span>Property type</span><select value={filters.propertyType || 'all'} onChange={(e) => update('propertyType', e.target.value)}>{types.map((type) => <option key={type} value={type}>{labelize(type)}</option>)}</select></label>
        <button onClick={onSubmit} className="inline-flex items-center justify-center gap-2 bg-[#171512] px-6 py-4 text-sm font-semibold text-white"><Search className="h-4 w-4" />Search</button>
      </div>
      {compact && <div className="mt-4 hidden lg:block"><AdvancedFilters /></div>}
      {compact && <button onClick={() => setDrawerOpen(true)} className="mt-4 inline-flex items-center gap-2 border border-stone-300 px-4 py-3 text-sm lg:hidden"><SlidersHorizontal className="h-4 w-4" />Open filters</button>}
      {drawerOpen && <div className="fixed inset-0 z-[60] bg-black/45 p-4 lg:hidden"><div className="ml-auto flex h-full max-w-sm flex-col bg-[#F4EFE6] p-5 motion-safe:animate-drawer"><div className="mb-6 flex items-center justify-between"><p className="font-serif-display text-3xl">Filters</p><button onClick={() => setDrawerOpen(false)} aria-label="Close filters"><X /></button></div><AdvancedFilters /><button onClick={() => setDrawerOpen(false)} className="mt-auto bg-[#171512] px-5 py-4 text-white">Apply filters</button></div></div>}
    </div>
  );
}
