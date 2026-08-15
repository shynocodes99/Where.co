import React from 'react';
import './HomeReimagined.css';
import { ArrowRight, Search, ChevronDown } from 'lucide-react';
import { properties } from '../data/properties';

export default function Home(_props: { saved?: string[]; onSave?: (id: string) => void }) {
 const hero = properties[3]; const cards = [properties[0], properties[2], properties[3]];
 return <main className="wc-home">
  <div className="wc-container">
   <nav className="wc-nav"><div className="wc-brand">where.co<small>BROKERED DISCOVERY</small></div><div className="wc-links"><a href="/">Discover</a><a href="/search">Evaluate</a><a href="/sell">Act</a><a href="/favorites">Manage</a></div><a href="/login" className="wc-broker">Broker sign in</a></nav>
   <section className="wc-hero">
    <div className="wc-hero-copy"><div className="wc-kicker">ARCHITECTURE / COAST / CITY</div><h1>Describe your life.<br/>Find your place.</h1><p className="wc-hero-desc">A quieter way to discover exceptional places — matched by how you want to live, not just where you want to look.</p><div className="wc-pills"><span className="wc-pill">California</span><span className="wc-pill">Coastal calm</span><span className="wc-pill">$1M+</span></div>
      <div className="wc-search-expanded">
       <div className="wc-search-field"><span>LOOKING TO</span><button>Buy <ChevronDown size={16}/></button></div>
       <div className="wc-search-field wc-search-location"><span>LOCATION</span><input aria-label="Location" placeholder="City or neighborhood" /></div>
       <div className="wc-search-field"><span>PRICE</span><button>Any price <ChevronDown size={16}/></button></div>
       <div className="wc-search-field"><span>PROPERTY</span><button>Any type <ChevronDown size={16}/></button></div>
       <a href="/search" className="wc-search-submit">Search <Search size={19}/></a>
      </div>
      <div className="wc-brief"><div className="wc-brief-label">YOUR BRIEF</div><div className="wc-brief-location">Malibu, California</div><div className="wc-brief-row"><span>Stay / Buy</span><span>Browse curated collection</span><a href="/search" className="wc-explore">Explore <ArrowRight size={13}/></a></div></div></div>
    <div className="wc-hero-art"><img src={hero.images[3].src} alt={hero.images[3].alt}/><div className="wc-art-overlay"/></div>
   </section>
   <section className="wc-section"><div className="wc-index">01</div><h2 className="wc-section-title">Places with a point of view.</h2><p className="wc-section-copy">We curate residences, stays, land and trusted brokers around the feeling you are trying to create.</p><div className="wc-rule"/>
    <div className="wc-cards">{cards.map((p,i)=><a href={`/properties/${p.slug}`} className="wc-card" key={p.id}><div className="wc-card-art"><img src={p.images[0].src} alt={p.images[0].alt}/><span className="wc-card-tag">{p.intent === 'buy' ? 'BUY' : 'STAY'}</span></div><div className="wc-card-body"><div className="wc-card-number">0{i+1}</div><h3>{p.title}</h3><div className="wc-card-meta"><span>{p.location.city}, {p.location.region}</span><strong>{p.pricing.label ? `$${p.pricing.amount.toLocaleString()} / mo` : `$${p.pricing.amount.toLocaleString()}`}</strong></div></div></a>)}</div>
   </section>
   <section className="wc-cta"><div><h2>For people who care where they land.</h2><p>Owners, brokers and seekers — bring your next move into focus.</p></div><a href="/search">Enter Where.co</a></section>
  </div>
 </main>;
}
