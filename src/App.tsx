/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { User, Heart, ShoppingBag, X, Check, ArrowRight, Search } from 'lucide-react';
import React, { useState, useRef, useEffect } from 'react';

const PROPERTIES = [
  { category: 'RENT', name: 'Brutalist Concrete Villa', location: 'Berlin, DE', price: '€4,200 / mo', desc: 'Raw texture meets expansive glass walls.' },
  { category: 'RENT', name: 'Minimalist Loft Space', location: 'Tokyo, JP', price: '¥650,000 / mo', desc: 'Sleek industrial simplicity in the heart of Shibuya.' },
  { category: 'RENT', name: 'Scandi Glass Pavilion', location: 'Oslo, NO', price: 'kr32,000 / mo', desc: 'Surrounded by quiet woods and natural light.' },
  { category: 'BUY', name: 'Monolithic Stone Estate', location: 'Milos, GR', price: '€2,400,000', desc: 'Perched on cliffs overlooking the Aegean sea.' },
  { category: 'BUY', name: 'Architectural Sanctuary', location: 'Kyoto, JP', price: '¥310,000,000', desc: 'Traditional joinery combined with modern steel.' },
  { category: 'BUY', name: 'Sable Dunes Retreat', location: 'Joshua Tree, US', price: '$1,850,000', desc: 'Solitude and starlight on desert terrain.' },
  { category: 'LAND', name: 'Coastal Plateau Parcel', location: 'Algarve, PT', price: '€850,000', desc: 'Prime south-facing ocean views.' },
  { category: 'LAND', name: 'Volcanic Edge Acreage', location: 'Reykjavík, IS', price: '€1,100,000', desc: 'Wild moss-covered plains on hot springs.' },
  { category: 'STAYS', name: 'Desert Oasis Obsidian', location: 'Nevada, US', price: '$650 / night', desc: 'Mirrored exterior reflecting deep sands.' },
  { category: 'STAYS', name: 'Clifftop Minimalist Studio', location: 'Amalfi, IT', price: '€450 / night', desc: 'Classic limestone and absolute horizon.' },
  { category: 'STAYS', name: 'Raw Timber Alpine Cabin', location: 'Vals, CH', price: 'CHF 720 / night', desc: 'Thermal bath access and private pine vistas.' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('RENT');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProperty, setSelectedProperty] = useState<typeof PROPERTIES[0] | null>(null);
  const [isBooked, setIsBooked] = useState(false);
  const [showWishlist, setShowWishlist] = useState(false);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cart, setCart] = useState<string[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  // Custom Smooth Scroll Progress Tracker
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [scrollTop, setScrollTop] = useState(0);
  const [scrollHeight, setScrollHeight] = useState(200);
  const [clientHeight, setClientHeight] = useState(100);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    setScrollTop(target.scrollTop);
    setScrollHeight(target.scrollHeight);
    setClientHeight(target.clientHeight);
  };

  useEffect(() => {
    if (containerRef.current) {
      setScrollHeight(containerRef.current.scrollHeight);
      setClientHeight(containerRef.current.clientHeight);
    }
  }, []);

  const navItems = ['RENT', 'BUY', 'LAND', 'STAYS'];

  // Filter properties based on selected tab and search query
  const filteredProperties = PROPERTIES.filter(p => {
    const matchesCategory = p.category === activeTab;
    const matchesSearch = searchQuery 
      ? p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        p.location.toLowerCase().includes(searchQuery.toLowerCase())
      : true;

    return matchesCategory && matchesSearch;
  });

  const handleSelectProperty = (prop: typeof PROPERTIES[0]) => {
    setSelectedProperty(prop);
    setIsBooked(false);
  };

  const toggleWishlist = (name: string) => {
    setWishlist(prev => 
      prev.includes(name) ? prev.filter(item => item !== name) : [...prev, name]
    );
  };

  const toggleCart = (name: string) => {
    setCart(prev => 
      prev.includes(name) ? prev.filter(item => item !== name) : [...prev, name]
    );
  };

  return (
    <div className="min-h-screen bg-[#111] flex flex-col items-center justify-center p-2 sm:p-8 select-none">
      {/* 16:9 Aspect Ratio Container */}
      <div 
        ref={containerRef}
        onScroll={handleScroll}
        className="relative w-full max-w-[calc(100vh*1.777)] max-h-[100vh] aspect-video bg-[#EFEDE6] text-[#1a1a1a] overflow-y-auto snap-y snap-mandatory scroll-smooth shadow-2xl @container flex flex-col scrollbar-none"
      >
        {/* FIRST PAGE: HERO & REAL ESTATE PORTAL */}
        <section className="relative w-full h-full shrink-0 snap-start flex flex-col justify-between">
          {/* Header */}
          <header className="absolute top-[6%] left-[6%] right-[6%] flex justify-between items-center text-[min(1.2cqw,12px)] font-sans font-medium tracking-tight z-20">
            {/* Left Nav */}
            <nav className="flex gap-[min(3cqw,32px)]">
              {navItems.map((item) => (
                <button 
                  key={item}
                  onClick={() => {
                    setActiveTab(item);
                    setSelectedProperty(null);
                    setIsBooked(false);
                    setSearchQuery('');
                    const container = document.querySelector('.snap-y');
                    if (container) container.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="relative pb-[min(0.5cqw,4px)] cursor-pointer transition-all duration-300 hover:text-neutral-500 uppercase"
                >
                  {item}
                  <span className={`absolute left-0 -bottom-1 h-[1.5px] bg-[#1a1a1a] transition-all duration-300 ${activeTab === item ? 'w-full opacity-100' : 'w-0 opacity-0 group-hover:w-full'}`}></span>
                </button>
              ))}
            </nav>

            {/* Logo */}
            <div className="font-display text-[min(4cqw,42px)] font-medium tracking-tight absolute left-1/2 -translate-x-1/2 lowercase select-none cursor-default">
              where<span className="text-[#8C8476] transition-colors duration-500 hover:text-[#1a1a1a]">.co</span>
            </div>

            {/* Right Nav */}
            <div className="flex gap-[min(2.5cqw,28px)] items-center">
              <button 
                onClick={() => setShowLogin(!showLogin)} 
                className={`flex items-center gap-[0.5cqw] cursor-pointer transition-all duration-300 hover:scale-105 active:scale-95 ${showLogin ? 'text-[#8C8476]' : 'hover:text-neutral-500'}`}
              >
                <User className="w-[min(1.8cqw,18px)] h-[min(1.8cqw,18px)]" strokeWidth={1.5} />
                <span className="hidden @md:inline">LOGIN</span>
              </button>
              <button 
                onClick={() => setShowWishlist(!showWishlist)} 
                className={`flex items-center gap-[0.5cqw] cursor-pointer transition-all duration-300 hover:scale-105 active:scale-95 ${showWishlist ? 'text-[#8C8476]' : 'hover:text-neutral-500'}`}
              >
                <Heart className={`w-[min(1.8cqw,18px)] h-[min(1.8cqw,18px)] ${wishlist.length > 0 ? 'fill-red-500 stroke-red-500' : ''}`} strokeWidth={1.5} />
                <span className="hidden @md:inline">WISHLIST {wishlist.length > 0 && `(${wishlist.length})`}</span>
              </button>
              <button 
                onClick={() => setShowCart(!showCart)} 
                className={`flex items-center gap-[0.5cqw] cursor-pointer transition-all duration-300 hover:scale-105 active:scale-95 ${showCart ? 'text-[#8C8476]' : 'hover:text-neutral-500'}`}
              >
                <ShoppingBag className="w-[min(1.8cqw,18px)] h-[min(1.8cqw,18px)]" strokeWidth={1.5} />
                <span className="hidden @md:inline">CART ({cart.length})</span>
              </button>
            </div>
          </header>

          {/* Main Content Area */}
          <div className="relative w-full h-full">
            
            {/* Headline with precision smooth gap */}
            <div className="absolute top-[22%] left-[6%] font-display font-medium tracking-[0.4em] leading-[1.3] text-[min(2cqw,24px)] uppercase flex flex-col gap-[min(1.2cqw,14px)]">
              <div>DESCRIBE YOUR LIFE.</div>
              <div className="text-neutral-600">FIND YOUR PLACE</div>
              <div className="w-[min(8cqw,64px)] h-[1.5px] bg-[#1a1a1a] mt-[min(0.5cqw,4px)] transition-all duration-500 hover:w-[min(12cqw,96px)]"></div>
            </div>

            {/* Interactive Search Bar placed perfectly below the Headline */}
            <div className="absolute top-[52%] left-[6%] w-[min(44cqw,420px)] z-10">
              <div className="relative flex items-center border-b border-[#1a1a1a]/30 focus-within:border-[#1a1a1a] transition-all duration-300 py-[min(0.8cqw,8px)]">
                <Search className="w-[min(1.8cqw,18px)] h-[min(1.8cqw,18px)] text-[#1a1a1a]/50" strokeWidth={1.5} />
                <input 
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={`Search ${activeTab.toLowerCase()} properties...`}
                  className="w-full bg-transparent border-none outline-none pl-[min(1.2cqw,12px)] pr-[min(1.2cqw,12px)] font-sans text-[min(1.2cqw,13px)] tracking-wider text-[#1a1a1a] placeholder:text-[#1a1a1a]/40"
                />
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="text-[min(1cqw,11px)] text-neutral-500 hover:text-black cursor-pointer uppercase font-sans font-medium"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Real-time search suggestions with elegant glassmorphism and minimal borders */}
              {searchQuery && (
                <div className="absolute top-[110%] left-0 w-full bg-[#EFEDE6]/95 border border-[#1a1a1a]/10 backdrop-blur-md p-[min(1.5cqw,16px)] shadow-xl flex flex-col gap-[min(1cqw,10px)] rounded-sm animate-in fade-in slide-in-from-top-2 duration-300">
                  <span className="text-[min(0.8cqw,9px)] font-sans font-bold tracking-widest text-[#1a1a1a]/40 uppercase">SUGGESTIONS IN {activeTab}</span>
                  <div className="flex flex-col gap-[min(0.5cqw,6px)]">
                    {filteredProperties.length > 0 ? (
                      filteredProperties.map((prop, idx) => (
                        <button 
                          key={idx}
                          onClick={() => handleSelectProperty(prop)}
                          className="text-left font-display text-[min(1.2cqw,13px)] font-medium text-[#1a1a1a] hover:text-[#8C8476] transition-all flex justify-between items-center group cursor-pointer py-1"
                        >
                          <span>{prop.name}</span>
                          <span className="text-[min(0.9cqw,10px)] text-neutral-400 group-hover:text-neutral-600 transition-colors">{prop.location}</span>
                        </button>
                      ))
                    ) : (
                      <span className="text-[min(1.1cqw,12px)] text-neutral-500 font-sans italic">No matching spaces found.</span>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Detailed Property Showcase panel when user selects a destination */}
            {selectedProperty && (
              <div className="absolute top-[22%] right-[6%] w-[min(38cqw,360px)] bg-[#FAF9F5] border border-[#1a1a1a]/10 p-[min(2.5cqw,24px)] shadow-xl rounded-sm animate-in fade-in slide-in-from-right-4 duration-500 flex flex-col gap-[min(1.5cqw,16px)] z-20">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[min(0.8cqw,9px)] font-sans font-semibold tracking-widest text-[#8C8476] uppercase">{selectedProperty.category} // EXCLUSIVE</span>
                    <h3 className="font-display font-medium text-[min(1.8cqw,18px)] text-[#1a1a1a] leading-tight mt-1">{selectedProperty.name}</h3>
                    <p className="text-[min(1.1cqw,12px)] text-neutral-500 mt-1">{selectedProperty.location}</p>
                  </div>
                  <button 
                    onClick={() => setSelectedProperty(null)}
                    className="p-1 hover:bg-neutral-100 transition-colors rounded-full cursor-pointer"
                  >
                    <X className="w-4 h-4 text-neutral-400 hover:text-black" />
                  </button>
                </div>

                <p className="text-[min(1.1cqw,12px)] font-sans text-neutral-600 leading-relaxed italic border-l-2 border-[#8C8476] pl-3">
                  "{selectedProperty.desc}"
                </p>

                <div className="flex justify-between items-center border-t border-[#1a1a1a]/10 pt-[min(1.5cqw,16px)]">
                  <div>
                    <span className="text-[min(0.8cqw,9px)] font-sans text-neutral-400 block uppercase">VALUATION</span>
                    <span className="text-[min(1.4cqw,15px)] font-sans font-semibold text-[#1a1a1a]">{selectedProperty.price}</span>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => toggleWishlist(selectedProperty.name)}
                      className="p-2 border border-[#1a1a1a]/15 hover:border-[#1a1a1a] transition-all rounded-sm cursor-pointer"
                    >
                      <Heart className={`w-4 h-4 ${wishlist.includes(selectedProperty.name) ? 'fill-red-500 stroke-red-500' : 'text-neutral-600'}`} />
                    </button>
                    <button 
                      onClick={() => {
                        if (isBooked) return;
                        setIsBooked(true);
                        toggleCart(selectedProperty.name);
                      }}
                      className={`px-[min(2cqw,20px)] py-[min(1cqw,10px)] rounded-sm text-[min(1cqw,11px)] font-bold tracking-widest uppercase transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                        isBooked 
                          ? 'bg-emerald-600 text-white' 
                          : 'bg-[#111] text-white hover:bg-black'
                      }`}
                    >
                      {isBooked ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          SECURED
                        </>
                      ) : (
                        'RESERVE'
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Slider Drawer: Wishlist Overlay */}
            {showWishlist && (
              <div className="absolute top-[22%] right-[6%] w-[min(38cqw,360px)] bg-[#FAF9F5] border border-[#1a1a1a]/10 p-[min(2.5cqw,24px)] shadow-xl rounded-sm animate-in fade-in slide-in-from-right-4 duration-500 flex flex-col gap-[min(1.5cqw,16px)] z-20">
                <div className="flex justify-between items-center">
                  <h3 className="font-display font-medium text-[min(1.5cqw,16px)] text-[#1a1a1a] tracking-wider uppercase">MY WISHLIST</h3>
                  <button onClick={() => setShowWishlist(false)} className="p-1 cursor-pointer"><X className="w-4 h-4" /></button>
                </div>
                <div className="flex flex-col gap-3 max-h-[180px] overflow-y-auto">
                  {wishlist.length > 0 ? (
                    wishlist.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center border-b border-neutral-100 pb-2">
                        <span className="font-sans text-[min(1.2cqw,13px)] text-neutral-800">{item}</span>
                        <button onClick={() => toggleWishlist(item)} className="text-red-500 text-xs hover:underline cursor-pointer">Remove</button>
                      </div>
                    ))
                  ) : (
                    <p className="text-neutral-400 italic text-[min(1.1cqw,12px)] font-sans">Your wishlist is empty.</p>
                  )}
                </div>
              </div>
            )}

            {/* Slider Drawer: Cart Overlay */}
            {showCart && (
              <div className="absolute top-[22%] right-[6%] w-[min(38cqw,360px)] bg-[#FAF9F5] border border-[#1a1a1a]/10 p-[min(2.5cqw,24px)] shadow-xl rounded-sm animate-in fade-in slide-in-from-right-4 duration-500 flex flex-col gap-[min(1.5cqw,16px)] z-20">
                <div className="flex justify-between items-center">
                  <h3 className="font-display font-medium text-[min(1.5cqw,16px)] text-[#1a1a1a] tracking-wider uppercase">SECURED HOLDINGS</h3>
                  <button onClick={() => setShowCart(false)} className="p-1 cursor-pointer"><X className="w-4 h-4" /></button>
                </div>
                <div className="flex flex-col gap-3 max-h-[180px] overflow-y-auto">
                  {cart.length > 0 ? (
                    cart.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center border-b border-neutral-100 pb-2">
                        <span className="font-sans text-[min(1.2cqw,13px)] text-neutral-800">{item}</span>
                        <button onClick={() => toggleCart(item)} className="text-xs hover:underline text-neutral-500 cursor-pointer">Release</button>
                      </div>
                    ))
                  ) : (
                    <p className="text-neutral-400 italic text-[min(1.1cqw,12px)] font-sans">No properties reserved yet.</p>
                  )}
                </div>
              </div>
            )}

            {/* Slider Drawer: Login Modal */}
            {showLogin && (
              <div className="absolute top-[22%] right-[6%] w-[min(38cqw,360px)] bg-[#FAF9F5] border border-[#1a1a1a]/10 p-[min(2.5cqw,24px)] shadow-xl rounded-sm animate-in fade-in slide-in-from-right-4 duration-500 flex flex-col gap-[min(1.5cqw,16px)] z-20">
                <div className="flex justify-between items-center">
                  <h3 className="font-display font-medium text-[min(1.5cqw,16px)] text-[#1a1a1a] tracking-wider uppercase">PORTAL ACCESS</h3>
                  <button onClick={() => setShowLogin(false)} className="p-1 cursor-pointer"><X className="w-4 h-4" /></button>
                </div>
                <form onSubmit={(e) => { e.preventDefault(); setShowLogin(false); }} className="flex flex-col gap-3">
                  <input 
                    type="email" 
                    placeholder="DIGITAL KEY (EMAIL)" 
                    className="w-full bg-transparent border-b border-[#1a1a1a]/30 focus:border-[#1a1a1a] outline-none py-2 text-[min(1.2cqw,13px)] font-sans tracking-widest placeholder:text-neutral-300"
                    required 
                  />
                  <button type="submit" className="bg-[#111] text-white py-2.5 text-[min(1cqw,11px)] font-bold tracking-widest uppercase hover:bg-black transition-colors rounded-sm cursor-pointer mt-2">
                    ENTER ENVIRONMENT
                  </button>
                </form>
              </div>
            )}

            {/* Bottom Left: Actions */}
            <div className="absolute bottom-[10%] left-[6%] flex items-center gap-[min(4cqw,48px)]">
              <button 
                onClick={() => {
                  const defaultProp = filteredProperties[0];
                  if (defaultProp) handleSelectProperty(defaultProp);
                }}
                className="bg-[#111] text-white px-[min(4cqw,40px)] py-[min(1.5cqw,16px)] text-[min(1cqw,11px)] font-sans font-semibold tracking-tight cursor-pointer transition-all duration-300 hover:bg-[#252525] hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 active:scale-95 uppercase"
              >
                BOOK NOW
              </button>
              <button 
                onClick={() => {
                  const defaultProp = filteredProperties[0];
                  if (defaultProp) handleSelectProperty(defaultProp);
                }}
                className="text-[min(1cqw,11px)] font-sans font-medium tracking-tight uppercase flex flex-col items-start gap-[min(0.5cqw,4px)] group cursor-pointer transition-all duration-300 hover:text-neutral-500"
              >
                EXPLORE NEW IN
                <span className="w-full h-[1.5px] bg-[#1a1a1a] transition-all duration-300 group-hover:bg-neutral-500 group-hover:translate-x-1"></span>
              </button>
            </div>

            {/* Bottom Right: Info / Collection */}
            <div className="absolute bottom-[10%] right-[6%] flex flex-col items-end gap-3">
              <div className="font-display font-medium tracking-[0.4em] leading-[2.2] text-[min(1cqw,11px)] text-right flex flex-col items-end uppercase">
                <div>NEW</div>
                <div>COLLECTION</div>
                <div>2026</div>
                <div className="w-[min(4cqw,32px)] h-[1.5px] bg-[#1a1a1a] mt-[min(1.5cqw,16px)]"></div>
              </div>

              {/* Elegant floating link to Section 2 */}
              <button 
                onClick={() => {
                  const container = document.querySelector('.snap-y');
                  if (container) {
                    container.scrollTo({ top: container.clientHeight, behavior: 'smooth' });
                  }
                }}
                className="group flex items-center gap-1 text-[min(0.9cqw,10px)] font-sans font-medium tracking-widest text-[#1a1a1a]/60 hover:text-black cursor-pointer uppercase transition-all"
              >
                Discover Collections 
                <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </section>

        {/* SECOND PAGE: SPOTLIGHT COLLECTIONS SECTION */}
        <section className="relative w-full h-full shrink-0 snap-start bg-[#0D0D0D] text-white flex flex-col justify-center items-center px-[6%] py-[4%]">

          {/* Three Grid Columns exactly like requested in original black image */}
          <div className="grid grid-cols-3 gap-[min(4cqw,48px)] w-full max-w-5xl items-center">
            
            {/* COLUMN 1: MEN */}
            <div className="flex items-center gap-[min(2cqw,24px)] group">
              {/* Thin white border square placeholder box with high fashion visual */}
              <div className="w-[min(14cqw,140px)] h-[min(14cqw,140px)] aspect-square border border-white/20 relative overflow-hidden flex-shrink-0 transition-all duration-500 group-hover:border-white bg-[#151515]">
              </div>
              <div className="flex flex-col items-start text-left">
                <h3 className="font-display font-medium text-[min(1.8cqw,20px)] tracking-widest uppercase">MEN</h3>
                <p className="text-[min(1.1cqw,12px)] text-neutral-400 font-sans tracking-wide mt-1 leading-snug">
                  Elevated everyday essentials.
                </p>
                <button 
                  onClick={() => {
                    setActiveTab('RENT');
                    setSearchQuery('');
                    const container = document.querySelector('.snap-y');
                    if (container) container.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="mt-[min(1.5cqw,16px)] text-[min(1cqw,11px)] font-sans font-semibold tracking-widest uppercase flex items-center gap-1 group/btn cursor-pointer"
                >
                  <span className="border-b border-white pb-0.5 group-hover/btn:text-neutral-300 transition-colors">SHOP MEN</span>
                  <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* COLUMN 2: WOMEN */}
            <div className="flex items-center gap-[min(2cqw,24px)] group">
              {/* Thin white border square placeholder box with high fashion visual */}
              <div className="w-[min(14cqw,140px)] h-[min(14cqw,140px)] aspect-square border border-white/20 relative overflow-hidden flex-shrink-0 transition-all duration-500 group-hover:border-white bg-[#151515]">
              </div>
              <div className="flex flex-col items-start text-left">
                <h3 className="font-display font-medium text-[min(1.8cqw,20px)] tracking-widest uppercase">WOMEN</h3>
                <p className="text-[min(1.1cqw,12px)] text-neutral-400 font-sans tracking-wide mt-1 leading-snug">
                  Effortless style for every you.
                </p>
                <button 
                  onClick={() => {
                    setActiveTab('BUY');
                    setSearchQuery('');
                    const container = document.querySelector('.snap-y');
                    if (container) container.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="mt-[min(1.5cqw,16px)] text-[min(1cqw,11px)] font-sans font-semibold tracking-widest uppercase flex items-center gap-1 group/btn cursor-pointer"
                >
                  <span className="border-b border-white pb-0.5 group-hover/btn:text-neutral-300 transition-colors">SHOP WOMEN</span>
                  <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* COLUMN 3: KIDS */}
            <div className="flex items-center gap-[min(2cqw,24px)] group">
              {/* Thin white border square placeholder box with high fashion visual */}
              <div className="w-[min(14cqw,140px)] h-[min(14cqw,140px)] aspect-square border border-white/20 relative overflow-hidden flex-shrink-0 transition-all duration-500 group-hover:border-white bg-[#151515]">
              </div>
              <div className="flex flex-col items-start text-left">
                <h3 className="font-display font-medium text-[min(1.8cqw,20px)] tracking-widest uppercase">KIDS</h3>
                <p className="text-[min(1.1cqw,12px)] text-neutral-400 font-sans tracking-wide mt-1 leading-snug">
                  Comfort meets cool everyday.
                </p>
                <button 
                  onClick={() => {
                    setActiveTab('STAYS');
                    setSearchQuery('');
                    const container = document.querySelector('.snap-y');
                    if (container) container.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="mt-[min(1.5cqw,16px)] text-[min(1cqw,11px)] font-sans font-semibold tracking-widest uppercase flex items-center gap-1 group/btn cursor-pointer"
                >
                  <span className="border-b border-white pb-0.5 group-hover/btn:text-neutral-300 transition-colors">SHOP KIDS</span>
                  <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

          </div>

        </section>

      </div>
    </div>
  );
}

