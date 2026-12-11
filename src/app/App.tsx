import {Header} from '../components/layout/Header';
import {Footer} from '../components/layout/Footer';
import {HomePage} from '../pages/HomePage';
import {SearchPage} from '../pages/SearchPage';
import {PropertyDetailsPage} from '../pages/PropertyDetailsPage';
import {FavoritesPage} from '../pages/FavoritesPage';
import {SellPage} from '../pages/SellPage';
import {AuthPage} from '../pages/AuthPage';
import {NotFoundPage} from '../pages/NotFoundPage';
import {useFavorites} from '../hooks/useFavorites';
import {useRoute} from './router';

export default function App() {
  const route = useRoute();
  const {favorites, toggleFavorite} = useFavorites();
  const propertyMatch = route.pathname.match(/^\/properties\/([^/]+)$/);

  let page: React.ReactNode = <NotFoundPage />;
  if (route.pathname === '/') page = <HomePage favorites={favorites} onFavorite={toggleFavorite} />;
  if (route.pathname === '/search') page = <SearchPage favorites={favorites} onFavorite={toggleFavorite} />;
  if (route.pathname === '/buy') page = <SearchPage favorites={favorites} onFavorite={toggleFavorite} intentDefault="buy" title="Buy with context, not clutter." intro="Explore demonstration homes for purchase using the same search engine and property cards as the wider marketplace." />;
  if (route.pathname === '/rent') page = <SearchPage favorites={favorites} onFavorite={toggleFavorite} intentDefault="rent" title="Rentals with a sense of place." intro="Filter refined rental residences by monthly price, scale, amenities, and readiness without duplicating search logic." />;
  if (route.pathname === '/favorites') page = <FavoritesPage favorites={favorites} onFavorite={toggleFavorite} />;
  if (route.pathname === '/sell') page = <SellPage />;
  if (route.pathname === '/login') page = <AuthPage mode="login" />;
  if (route.pathname === '/register') page = <AuthPage mode="register" />;
  if (propertyMatch) page = <PropertyDetailsPage slug={propertyMatch[1]} favorites={favorites} onFavorite={toggleFavorite} />;

  return <div className="min-h-screen bg-[#F4EFE6] text-[#171512]"><Header favoritesCount={favorites.length} />{page}<Footer /></div>;
}
