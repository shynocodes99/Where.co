import {Link} from '../components/ui/Link';
export function NotFoundPage() {
  return <main className="mx-auto max-w-4xl px-5 py-24 text-center"><p className="eyebrow text-[#9a7a35]">404</p><h1 className="mt-4 font-serif-display text-6xl">This address is not in the collection.</h1><Link to="/search" className="mt-8 inline-block bg-[#171512] px-6 py-4 text-white">Explore properties</Link></main>;
}
