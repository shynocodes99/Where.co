import React from 'react';
import { ArrowRight, Compass, Heart, ShieldCheck } from 'lucide-react';
import { properties } from '../data/properties';
import PropertyCard from '../components/PropertyCard';
import { SearchBar, SectionHeading } from '../components/SiteChrome';

export default function Home({ saved, onSave }: { saved: string[]; onSave: (id:string)=>void }) {
 const featured = properties.filter(p=>p.featured).slice(0,4);
 const neighborhoods = [
  {name:'San Francisco', copy:'Architectural homes, quiet streets, ocean light.', image:properties[0].images[0]},
  {name:'New York', copy:'City residences with character and proportion.', image:properties[1].images[0]},
  {name:'Malibu', copy:'Coastal villas shaped around the horizon.', image:properties[3].images[0]},
 ];
 return <>
  <main>
   <section className="hero"><img src={properties[3].images[0].src} alt="Quiet modern coastal home" className="hero-image"/><div className="hero-overlay"/><div className="container hero-content"><span className="eyebrow hero-eyebrow">A different way to discover property</span><h1>Describe your life.<br/><em>Find your place.</em></h1><p>Curated homes and spaces for the way you actually want to live.</p><SearchBar/></div></section>
   <section className="section section--cream"><div className="container"><SectionHeading eyebrow="Selected properties" title="Places worth slowing down for" copy="A small, considered collection of demo properties. No noise. Just the details that matter."/><div className="property-grid property-grid--featured">{featured.map(p=><PropertyCard key={p.id} property={p} saved={saved.includes(p.id)} onSave={()=>onSave(p.id)}/>)}</div><div className="section-action"><a href="/search" className="text-link">Explore the collection <ArrowRight size={16}/></a></div></div></section>
   <section className="section section--dark"><div className="container editorial-intro"><div><span className="eyebrow eyebrow--light">The Where.co difference</span><h2>Less marketplace.<br/><em>More point of view.</em></h2></div><p>Where.co is built around discovery rather than endless inventory. We make space for architecture, neighborhoods, context, and the people behind a property.</p></div><div className="container trust-grid"><div><Compass/><h3>Curated discovery</h3><p>Search a focused collection instead of fighting through noise.</p></div><div><ShieldCheck/><h3>Clear information</h3><p>Property facts, imagery, amenities, and broker context stay together.</p></div><div><Heart/><h3>Personal shortlist</h3><p>Save places locally and return to them whenever you are ready.</p></div></div></section>
   <section className="section"><div className="container"><SectionHeading eyebrow="Neighborhoods" title="Start with how you want to live"/><div className="neighborhood-grid">{neighborhoods.map(n=><a className="neighborhood" href={`/search?location=${encodeURIComponent(n.name)}`} key={n.name}><img src={n.image.src} alt={n.image.alt}/><div><span>{n.name}</span><p>{n.copy}</p></div></a>)}</div></div></section>
   <section className="sell-cta"><div className="container sell-cta__inner"><div><span className="eyebrow">For owners</span><h2>Have a place worth discovering?</h2><p>Tell us about the property. This demo prepares the intake for a future broker workflow.</p></div><a href="/sell" className="button button--dark">List your property <ArrowRight size={17}/></a></div></section>
  </main>
 </>;
}
