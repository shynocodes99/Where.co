import type {Property} from '../../types/property';

export function PropertyGallery({property}: {property: Property}) {
  return (
    <div className="grid gap-3 lg:grid-cols-[1.4fr_.8fr]">
      <div className="aspect-[16/10] overflow-hidden bg-stone-200"><img src={property.images[0].url} alt={property.images[0].alt} className="h-full w-full object-cover motion-safe:animate-image-reveal" /></div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
        {property.images.slice(1, 3).map((image) => <div key={image.id} className="aspect-[16/10] overflow-hidden bg-stone-200"><img src={image.url} alt={image.alt} className="h-full w-full object-cover" loading="lazy" /></div>)}
      </div>
    </div>
  );
}
