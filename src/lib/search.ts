import type {Property, PropertyFilters} from '../types/property';

const toNumber = (value?: string) => value ? Number(value) : undefined;

export function filterProperties(properties: Property[], filters: PropertyFilters) {
  const location = filters.location?.trim().toLowerCase() || '';
  const minPrice = toNumber(filters.minPrice);
  const maxPrice = toNumber(filters.maxPrice);
  const bedrooms = toNumber(filters.bedrooms) || 0;
  const bathrooms = toNumber(filters.bathrooms) || 0;
  const minSquareFeet = toNumber(filters.minSquareFeet) || 0;
  const amenities = filters.amenities || [];

  return [...properties]
    .filter((property) => !filters.intent || filters.intent === 'all' || property.intent === filters.intent)
    .filter((property) => !filters.propertyType || filters.propertyType === 'all' || property.propertyType === filters.propertyType)
    .filter((property) => !location || [property.title, property.location.city, property.location.region, property.location.neighborhood, property.location.country].join(' ').toLowerCase().includes(location))
    .filter((property) => minPrice === undefined || property.pricing.price >= minPrice)
    .filter((property) => maxPrice === undefined || property.pricing.price <= maxPrice)
    .filter((property) => property.bedrooms >= bedrooms)
    .filter((property) => property.bathrooms >= bathrooms)
    .filter((property) => property.squareFeet >= minSquareFeet)
    .filter((property) => amenities.every((amenity) => property.amenities.includes(amenity)))
    .sort((a, b) => {
      if (filters.sort === 'price-asc') return a.pricing.price - b.pricing.price;
      if (filters.sort === 'price-desc') return b.pricing.price - a.pricing.price;
      if (filters.sort === 'newest') return Date.parse(b.createdAt) - Date.parse(a.createdAt);
      return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
    });
}

export function filtersToParams(filters: PropertyFilters) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (!value || value === 'all' || value === '0') return;
    if (Array.isArray(value)) {
      if (value.length) params.set(key, value.join(','));
      return;
    }
    params.set(key, String(value));
  });
  return params;
}
