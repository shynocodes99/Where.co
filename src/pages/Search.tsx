import React from 'react';
import { SlidersHorizontal, X, ArrowUpDown } from 'lucide-react';
import { properties, Property, PropertyType } from '../data/properties';
import PropertyCard from '../components/PropertyCard';

function getParams(){ return new URLSearchParams(window.location.search); }
export default function SearchPage({ saved, onSave, forcedIntent }: { saved:string[]; onSave:(id:string)=>void; forcedIntent?:'buy'|'rent' }) {
 const params=getParams();
 const [intent,setIntent]=React.useState(forcedIntent || params.get('intent') || '');
 const [location,setLocation]=React.useState(params.get('location') || '');
 const [type,setType]=React.useState(params.get('propertyType') || '');
 const [min,setMin]=React.useState(params.get('minPrice') || '');
 const [max,setMax]=React.useState(params.get('maxPrice') || '');
 const [beds,setBeds]=React.useState(params.get('bedrooms') || '');
 const [sort,setSort]=React.useState(params.get('sort') || 'relevant');
 const [filtersOpen,setFiltersOpen]=React.useState(false);
 const result=React.useMemo(()=>{
  let list=properties.filter(p=>(!intent||p.intent===intent)&&(!location||`${p.location.city} ${p.location.region} ${p.location.address}`.toLowerCase().includes(location.toLowerCase()))&&(!type||p.propertyType===type)&&(!min||p.pricing.amount>=Number(min))&&(!max||p.pricing.amount<=Number(max))&&(!beds||p.bedrooms>=Number(beds)));
  if(sort==='low') list=[...list].sort((a,b)=>a.pricing.amount-b.pricing.amount); if(sort==='high') list=[...list].sort((a,b)=>b.pricing.amount-a.pricing.amount); if(sort==='newest') list=[...list].sort((a,b)=>b.createdAt.localeCompare(a.createdAt)); return list;
 },[intent,location,type,min,max,beds,sort]);
 const sync=()=>{ const p=new URLSearchParams(); if(intent)p.set('intent',intent);if(location)p.set('location',location);if(type)p.set('propertyType',type);if(min)p.set('minPrice',min);if(max)p.set('maxPrice',max);if(beds)p.set('bedrooms',beds);if(sort!=='relevant')p.set('sort',sort); history.replaceState({},'',`/search?${p}`); };
 React.useEffect(()=>sync(),[intent,location,type,min,max,beds,sort]);
 const clear=()=>{setIntent(forcedIntent||'');setLocation('');setType('');setMin('');setMax('');setBeds('');setSort('relevant')};
 const Filters=()=> <div className="filters-panel"><div className="filters-title"><strong>Filter</strong><button onClick={clear}>Clear all</button></div><label>Intent<select value={intent} onChange={e=>setIntent(e.target.value)}><option value="">Buy or rent</option><option value="buy">Buy</option><option value="rent">Rent</option></select></label><label>Location<input value={location} onChange={e=>setLocation(e.target.value)} placeholder="City or neighborhood"/></label><label>Property type<select value={type} onChange={e=>setType(e.target.value)}><option value="">Any type</option>{(['House','Penthouse','Apartment','Villa','Townhouse','Estate','Land'] as PropertyType[]).map(t=><option key={t}>{t}</option>)}</select></label><div className="filter-two"><label>Min price<input type="number" value={min} onChange={e=>setMin(e.target.value)} placeholder="0"/></label><label>Max price<input type="number" value={max} onChange={e=>setMax(e.target.value)} placeholder="No max"/></label></div><label>Bedrooms<select value={beds} onChange={e=>setBeds(e.target.value)}><option value="">Any</option><option value="1">1+</option><option value="2">2+</option><option value="3">3+</option><option value="4">4+</option></select></label></div>;
 return <main className="search-page"><div className="container search-shell"><aside className={`search-sidebar ${filtersOpen?'is-open':''}`}><button className="mobile-close" onClick={()=>setFiltersOpen(false)}><X/></button><Filters/></aside><section className="results"><div className="results-head"><div><span className="eyebrow">Property discovery</span><h1>{forcedIntent==='buy'?'Homes for sale':forcedIntent==='rent'?'Homes for rent':'Explore properties'}</h1><p>{result.length} demo properties match your criteria.</p></div><div className="results-actions"><button className="filter-toggle" onClick={()=>setFiltersOpen(true)}><SlidersHorizontal size={16}/> Filters</button><label className="sort"><ArrowUpDown size={15}/><select value={sort} onChange={e=>setSort(e.target.value)}><option value="relevant">Most relevant</option><option value="newest">Newest</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label></div></div>{result.length?<div className="property-grid">{result.map(p=><PropertyCard key={p.id} property={p} saved={saved.includes(p.id)} onSave={()=>onSave(p.id)}/>)}</div>:<div className="empty-state"><h2>No properties match that search.</h2><p>Try a broader location, price range, or property type.</p><button className="button button--dark" onClick={clear}>Reset filters</button></div>}</section></div></main>;
}
