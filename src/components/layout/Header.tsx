import {Heart, Home, Menu, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {Link} from '../ui/Link';

const nav = [
  {label: 'Buy', to: '/buy'},
  {label: 'Rent', to: '/rent'},
  {label: 'Explore', to: '/search'},
  {label: 'Sell', to: '/sell'},
];

export function Header({favoritesCount}: {favoritesCount: number}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 bg-[#F4EFE6]/94 backdrop-blur transition-shadow ${scrolled ? 'border-b border-stone-300 shadow-sm' : 'border-b border-transparent'}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <Link to="/" className="flex items-center gap-3" aria-label="Where.co home">
          <span className="flex h-10 w-10 items-center justify-center bg-[#171512] text-white"><Home className="h-4 w-4" /></span>
          <span className="font-serif-display text-3xl leading-none tracking-[-0.04em]">Where.co</span>
        </Link>
        <nav className="hidden items-center gap-9 text-sm font-medium text-stone-700 lg:flex" aria-label="Primary navigation">
          {nav.map((item) => <Link key={item.to} to={item.to} className="hover:text-[#171512]">{item.label}</Link>)}
        </nav>
        <div className="flex items-center gap-3">
          <Link to="/favorites" className="inline-flex items-center gap-2 border border-stone-300 px-3 py-2 text-sm"><Heart className="h-4 w-4" /><span className="hidden sm:inline">Favorites</span>{favoritesCount > 0 && <span>{favoritesCount}</span>}</Link>
          <Link to="/login" className="hidden bg-[#171512] px-5 py-2.5 text-sm font-semibold text-white lg:inline-block">Sign in</Link>
          <button className="lg:hidden" onClick={() => setOpen(true)} aria-label="Open navigation"><Menu /></button>
        </div>
      </div>
      {open && <div className="fixed inset-0 z-50 bg-[#171512] p-6 text-white motion-safe:animate-fade-in lg:hidden">
        <div className="flex items-center justify-between"><span className="font-serif-display text-4xl">Where.co</span><button onClick={() => setOpen(false)} aria-label="Close navigation"><X /></button></div>
        <nav className="mt-12 grid gap-6 font-serif-display text-4xl" aria-label="Mobile navigation">
          {[...nav, {label: 'Favorites', to: '/favorites'}, {label: 'Sign in', to: '/login'}].map((item) => <Link key={item.to} to={item.to} className="border-b border-white/12 pb-5" onClickCapture={() => setOpen(false)}>{item.label}</Link>)}
        </nav>
      </div>}
    </header>
  );
}
