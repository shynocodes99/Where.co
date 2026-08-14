import React from 'react';
import { Menu, X, Heart, ArrowRight } from 'lucide-react';

export function Header({ savedCount }: { savedCount: number }) {
  const [open, setOpen] = React.useState(false);
  return <header className="site-header">
    <div className="container header-inner">
      <a href="/" className="brand" aria-label="Where.co home">Where<span>.co</span></a>
      <nav className="desktop-nav" aria-label="Primary">
        <a href="/buy">Buy</a><a href="/rent">Rent</a><a href="/search">Explore</a><a href="/sell">Sell</a>
      </nav>
      <div className="header-actions"><a href="/favorites" className="favorites-link"><Heart size={17}/><span>Favorites</span>{savedCount > 0 && <b>{savedCount}</b>}</a><a href="/login" className="sign-in">Sign in</a><button className="mobile-menu-button" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button></div>
    </div>
    {open && <nav className="mobile-nav"><a href="/buy" onClick={() => setOpen(false)}>Buy</a><a href="/rent" onClick={() => setOpen(false)}>Rent</a><a href="/search" onClick={() => setOpen(false)}>Explore</a><a href="/sell" onClick={() => setOpen(false)}>Sell</a><a href="/favorites" onClick={() => setOpen(false)}>Favorites</a><a href="/login" onClick={() => setOpen(false)}>Sign in</a></nav>}
  </header>;
}

export function Footer() { return <footer className="footer"><div className="container footer-grid"><div><a href="/" className="footer-brand">Where.co</a><p>Describe your life. Find your place.</p></div><div><h4>Discover</h4><a href="/buy">Buy</a><a href="/rent">Rent</a><a href="/search">Explore</a></div><div><h4>Company</h4><a href="/sell">List a property</a><a href="/login">Sign in</a><a href="/register">Register</a></div><div><h4>Contact</h4><a href="mailto:hello@where.co">hello@where.co</a><span>Demo experience · 2026</span></div></div><div className="container footer-bottom"><span>© 2026 Where.co. Demonstration content.</span><span>Privacy · Terms</span></div></footer> }

export function SectionHeading({ eyebrow, title, copy }: { eyebrow?: string; title: string; copy?: string }) { return <div className="section-heading reveal"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{copy && <p>{copy}</p>}</div> }

export function SearchBar({ initialIntent = 'buy' }: { initialIntent?: 'buy'|'rent' }) {
  return <form className="search-bar" action="/search" method="get">
    <label><span>Looking to</span><select name="intent" defaultValue={initialIntent}><option value="buy">Buy</option><option value="rent">Rent</option></select></label>
    <label><span>Location</span><input name="location" placeholder="City or neighborhood" /></label>
    <label><span>Price</span><select name="maxPrice" defaultValue=""><option value="">Any price</option><option value="1000000">Under $1M</option><option value="3000000">Under $3M</option><option value="10000000">Under $10M</option></select></label>
    <label><span>Property</span><select name="propertyType" defaultValue=""><option value="">Any type</option><option>House</option><option>Apartment</option><option>Penthouse</option><option>Villa</option><option>Townhouse</option></select></label>
    <button type="submit" className="button button--dark">Search <ArrowRight size={16}/></button>
  </form>;
}
