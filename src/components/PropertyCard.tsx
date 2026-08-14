import React from 'react';
import { Heart, BedDouble, Bath, Ruler, ArrowUpRight } from 'lucide-react';
import { Property, formatPrice } from '../data/properties';

export default function PropertyCard({ property, saved, onSave }: { property: Property; saved: boolean; onSave: () => void }) {
  return <article className="property-card">
    <div className="property-card__image-wrap">
      <a href={`/properties/${property.slug}`} aria-label={`View ${property.title}`}>
        <img className="property-card__image" src={property.images[0].src} alt={property.images[0].alt} loading="lazy" />
      </a>
      <button className={`favorite-button ${saved ? 'is-saved' : ''}`} onClick={onSave} aria-label={saved ? `Remove ${property.title} from favorites` : `Save ${property.title}`}>
        <Heart size={18} fill={saved ? 'currentColor' : 'none'} />
      </button>
      {property.verified && <span className="property-card__tag">Verified demo</span>}
    </div>
    <div className="property-card__body">
      <div className="property-card__topline"><span>{property.propertyType}</span><span>{property.intent === 'rent' ? 'For rent' : 'For sale'}</span></div>
      <a href={`/properties/${property.slug}`}><h3>{property.title}</h3></a>
      <p className="property-card__location">{property.location.city}, {property.location.region}</p>
      <p className="property-card__price">{formatPrice(property)}</p>
      <div className="property-card__facts">
        {property.bedrooms > 0 && <span><BedDouble size={15}/>{property.bedrooms}</span>}
        {property.bathrooms > 0 && <span><Bath size={15}/>{property.bathrooms}</span>}
        {property.squareFeet > 0 && <span><Ruler size={15}/>{property.squareFeet.toLocaleString()} ft²</span>}
        <a href={`/properties/${property.slug}`} className="card-arrow" aria-label={`Open ${property.title}`}><ArrowUpRight size={17}/></a>
      </div>
    </div>
  </article>;
}
