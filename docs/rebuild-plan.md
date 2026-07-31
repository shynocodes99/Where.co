# Where.co Landing Page Review and Rebuild Plan

## Existing landing page summary

The extracted app is a Vite + React single-page app with an Express server. The client renders a luxury real-estate themed landing experience for `where.co`, backed by hard-coded sample listings across `RENT`, `BUY`, `LAND`, and `STAYS` categories.

### What is already built

- **Frontend shell:** A 16:9, scroll-snapped experience with a neutral luxury visual style, a centered `where.co` logo, category navigation, and hero copy.
- **Listing data:** Static property records for rent, buy, land, and stay use cases.
- **Search and filtering:** The active category filters listings, and the search input filters by property name or location.
- **Property preview:** Selecting a listing opens a detail panel with category, name, location, description, valuation, wishlist, and reserve controls.
- **Lightweight account/commercial UI:** Header controls can open login, wishlist, and reserved-holdings drawers. These are local state only.
- **Second section:** A dark spotlight collection section exists, but it still contains fashion placeholders (`MEN`, `WOMEN`, `KIDS`) and should be replaced with real-estate/broker content.
- **Backend API stub:** Express exposes `/api/gemini/describe`, intended to transform a natural-language lifestyle prompt into curated property recommendations through Gemini.

### Key gaps

- The app is still mostly a landing-page prototype, not a working marketplace.
- Listings are hard-coded and have no images, availability, structured attributes, broker data, coordinates, or detail pages.
- Login, wishlist, reservation, and cart/holdings are local UI state only and do not persist.
- The second page includes unrelated fashion language that should be replaced.
- There is no routing, database, authentication, payment flow, broker dashboard, listing-management flow, or production-ready API contract.
- Dependency installation is currently blocked in this environment because the registry returns `403 Forbidden` for `@google/genai`.

## Rebuild direction

Rebuild Where.co as a premium real-estate discovery and broker platform with an Airbnb-style flow:

1. **Discover:** Users search by location, dates/availability, price range, property type, lifestyle vibe, and transaction intent (`rent`, `buy`, `land`, `stay`).
2. **Evaluate:** Users view listing cards, maps, galleries, amenities, neighborhood insights, broker notes, fees, and availability.
3. **Act:** Users save listings, request tours, reserve stays, submit purchase/rental inquiries, or contact a verified agent/broker.
4. **Manage:** Brokers create and manage listings, leads, media, availability, pricing, and messages.

## MVP coding tasks

### Phase 1: Make the prototype runnable and clean

- Replace the placeholder `react-example` package name with `where-co`.
- Resolve package installation by validating whether `@google/genai` is required for MVP or should be isolated behind an optional AI feature.
- Replace the empty `package-lock.json` with a real generated lockfile once installs succeed.
- Split `src/App.tsx` into smaller components: `Header`, `HeroSearch`, `PropertyPanel`, `WishlistDrawer`, `ReserveDrawer`, `LoginDrawer`, and `SpotlightCollections`.
- Replace the fashion `MEN/WOMEN/KIDS` spotlight section with real-estate categories such as `Luxury Rentals`, `Homes for Sale`, and `Short Stays`.

### Phase 2: Real marketplace UI

- Create a typed listing model with fields for id, title, address, city, state/country, lat/lng, price, transaction type, bedrooms, bathrooms, square footage, lot size, images, amenities, broker id, and availability.
- Add a listing-card grid and detail view.
- Add search filters for destination/location, dates, guests, price, transaction type, property type, beds/baths, amenities, and verified broker status.
- Add empty, loading, and error states.
- Add responsive mobile layouts instead of relying only on the current fixed 16:9 presentation.

### Phase 3: Data and persistence

- Choose a backend/data stack for MVP, for example Supabase/Postgres, Firebase, or a simple Express + Postgres API.
- Add persistent users, saved listings, inquiries, tour requests, reservations, and broker profiles.
- Replace local wishlist/cart state with API-backed state.
- Add seed data for real-looking properties and broker profiles.

### Phase 4: Broker and lead workflows

- Add broker onboarding and profile pages.
- Add broker listing creation/editing forms.
- Add lead capture forms: `Request a tour`, `Contact broker`, `Apply to rent`, `Make an offer`, and `Reserve stay`.
- Add broker dashboard views for leads, listing status, and upcoming tours/reservations.

### Phase 5: Trust, compliance, and launch polish

- Add authentication and role-based access for guests, buyers/renters, brokers, and admins.
- Add image upload/storage for listings.
- Add analytics events for search, save, inquiry, reservation, and lead conversion.
- Add legal copy placeholders for fair housing, privacy, terms, broker licensing, fees, and local compliance.
- Add automated checks and deployment configuration.
