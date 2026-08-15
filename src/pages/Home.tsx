import React from 'react';
import './HomeReimagined.css';
import { ArrowRight } from 'lucide-react';

export default function Home(_props: { saved?: string[]; onSave?: (id: string) => void }) {
 return <main className="wc-home">
  <div className="wc-container">
   <nav className="wc-nav">
    <div className="wc-brand">where.co<small>BROKERED DISCOVERY</small></div>
    <div className="wc-links"><a href="/">Discover</a><a href="/search">Evaluate</a><a href="/sell">Act</a><a href="/favorites">Manage</a></div>
    <a href="/login" className="wc-broker">Broker sign in</a>
   </nav>
   <section className="wc-hero">
    <div className="wc-hero-copy">
     <div className="wc-kicker">ARCHITECTURE / COAST / CITY</div>
     <h1>Describe your life.<br/>Find your place.</h1>
     <p className="wc-hero-desc">A quieter way to discover exceptional places — matched by how you want to live, not just where you want to look.</p>
     <div className="wc-pills"><span className="wc-pill">California</span><span className="wc-pill">Coastal calm</span><span className="wc-pill">$1M+</span></div>
     <div className="wc-brief"><div className="wc-brief-label">YOUR BRIEF</div><div className="wc-brief-location">Malibu, California</div><div className="wc-brief-row"><span>Stay / Buy</span><span>Browse curated collection</span><a href="/search" className="wc-explore">Explore <ArrowRight size={13}/></a></div></div>
    </div>
    <div className="wc-hero-art"><div className="wc-art-a"/><div className="wc-art-b"/><div className="wc-art-c"/></div>
   </section>
   <section className="wc-section">
    <div className="wc-index">01</div><h2 className="wc-section-title">Places with a point of view.</h2><p className="wc-section-copy">We curate residences, stays, land and trusted brokers around the feeling you are trying to create.</p><div className="wc-rule"/>
    <div className="wc-cards">
      <article className="wc-card"><div className="wc-card-art"><span className="wc-card-tag">STAY</span></div><div className="wc-card-body"><div className="wc-card-number">01</div><h3>Pacific Glass House</h3><div className="wc-card-meta"><span>Point Dume, Malibu</span><strong>$1,250 / night</strong></div></div></article>
      <article className="wc-card"><div className="wc-card-art"><span className="wc-card-tag">STAY</span></div><div className="wc-card-body"><div className="wc-card-number">02</div><h3>Casa Sol</h3><div className="wc-card-meta"><span>Palm Springs, California</span><strong>From $980 / night</strong></div></div></article>
      <article className="wc-card"><div className="wc-card-art"><span className="wc-card-tag">BUY</span></div><div className="wc-card-body"><div className="wc-card-number">03</div><h3>Canyon House</h3><div className="wc-card-meta"><span>Ojai, California</span><strong>$3.8M</strong></div></div></article>
    </div>
   </section>
   <section className="wc-cta"><div><h2>For people who care where they land.</h2><p>Owners, brokers and seekers — bring your next move into focus.</p></div><a href="/search">Enter Where.co</a></section>
  </div>
 </main>;
}
