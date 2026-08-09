import {Link} from '../ui/Link';

export function Footer() {
  return (
    <footer className="bg-[#171512] px-5 py-16 text-white lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <p className="font-serif-display text-4xl tracking-[-0.04em]">Where.co</p>
          <p className="mt-5 max-w-sm text-sm leading-6 text-white/58">Premium real-estate discovery for demonstration purposes. Future phases can connect verified listings, inquiries, and broker workflows.</p>
        </div>
        <FooterGroup title="Navigate" items={[['Buy', '/buy'], ['Rent', '/rent'], ['Explore', '/search'], ['Sell', '/sell']]} />
        <FooterGroup title="Account" items={[['Favorites', '/favorites'], ['Sign in', '/login'], ['Register', '/register']]} />
        <div><p className="eyebrow text-[#D7B56D]">Contact</p><div className="mt-5 grid gap-3 text-sm text-white/65"><span>hello@where.co</span><span>Instagram</span><span>LinkedIn</span><span>Privacy · Terms · Fair housing</span></div></div>
      </div>
    </footer>
  );
}

function FooterGroup({title, items}: {title: string; items: Array<[string, string]>}) {
  return <div><p className="eyebrow text-[#D7B56D]">{title}</p><div className="mt-5 grid gap-3 text-sm text-white/65">{items.map(([label, to]) => <Link key={to} to={to} className="hover:text-white">{label}</Link>)}</div></div>;
}
