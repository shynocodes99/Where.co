import {properties} from '../data/properties';
import {PropertyCard} from '../components/property/PropertyCard';
import {Link} from '../components/ui/Link';

export function FavoritesPage({favorites, onFavorite}: {favorites: string[]; onFavorite: (id: string) => void}) {
  const saved = properties.filter((property) => favorites.includes(property.id));
  return <main className="mx-auto max-w-7xl px-5 py-14 lg:px-8"><p className="eyebrow text-[#9a7a35]">Saved residences</p><h1 className="mt-4 font-serif-display text-6xl leading-none tracking-[-0.04em] md:text-8xl">Favorites</h1>{saved.length ? <section className="mt-10 grid gap-9 md:grid-cols-2 lg:grid-cols-3">{saved.map((property) => <PropertyCard key={property.id} property={property} saved onSave={onFavorite} />)}</section> : <div className="mt-12 border border-stone-300 bg-white p-12 text-center"><h2 className="font-serif-display text-5xl">No favorites yet.</h2><p className="mx-auto mt-4 max-w-md text-lg leading-8 text-stone-600">Save properties while browsing. Your collection persists locally on this device.</p><Link to="/search" className="mt-8 inline-block bg-[#171512] px-6 py-4 text-white">Explore properties</Link></div>}</main>;
}
