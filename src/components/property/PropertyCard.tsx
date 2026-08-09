import {Bath, BedDouble, Heart, MapPin, MoveUpRight, Ruler} from 'lucide-react';
import type {Property} from '../../types/property';
import {formatCurrency, formatNumber, labelize} from '../../lib/formatters';
import {Link} from '../ui/Link';

export function PropertyCard({property, saved, onSave, featured}: {property: Property; saved: boolean; onSave: (id: string) => void; featured?: boolean}) {
  return (
    <article className={`property-card group ${featured ? 'md:col-span-2' : ''}`}>
      <div className={`relative overflow-hidden bg-stone-200 ${featured ? 'aspect-[16/10]' : 'aspect-[4/3]'}`}>
        <img src={property.images[0].url} alt={property.images[0].alt} className="h-full w-full object-cover motion-safe:transition motion-safe:duration-700 group-hover:scale-[1.03]" loading={featured ? 'eager' : 'lazy'} />
        <button onClick={() => onSave(property.id)} className="absolute right-4 top-4 bg-[#F4EFE6]/95 p-3 text-[#171512] focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-[#D7B56D]" aria-label={saved ? `Remove ${property.title} from favorites` : `Save ${property.title}`}>
          <Heart className={`h-4 w-4 ${saved ? 'fill-rose-700 text-rose-700' : ''}`} />
        </button>
      </div>
      <div className="border-b border-stone-300 py-5">
        <div className="flex items-start justify-between gap-5">
          <div>
            <p className="font-serif-display text-2xl leading-none">{formatCurrency(property.pricing.price, property.intent, property.pricing.currency)}</p>
            <p className="mt-2 flex items-center gap-1 text-sm text-stone-600"><MapPin className="h-3.5 w-3.5" />{property.location.neighborhood}, {property.location.city}</p>
          </div>
          <Link to={`/properties/${property.slug}`} className="text-stone-500 hover:text-stone-950" aria-label={`View ${property.title}`}><MoveUpRight className="h-5 w-5" /></Link>
        </div>
        <h3 className="mt-5 font-serif-display text-2xl leading-tight"><Link to={`/properties/${property.slug}`}>{property.title}</Link></h3>
        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-stone-600">
          <span className="flex items-center gap-1"><BedDouble className="h-4 w-4" />{property.bedrooms || '—'} bd</span>
          <span className="flex items-center gap-1"><Bath className="h-4 w-4" />{property.bathrooms || '—'} ba</span>
          <span className="flex items-center gap-1"><Ruler className="h-4 w-4" />{formatNumber(property.squareFeet)} sqft</span>
          <span>{labelize(property.propertyType)}</span>
        </div>
      </div>
    </article>
  );
}
