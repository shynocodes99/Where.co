import React from 'react';
import { Header, Footer } from './components/SiteChrome';
import Home from './pages/Home';
import SearchPage from './pages/Search';
import PropertyDetails from './pages/PropertyDetails';
import Favorites from './pages/Favorites';
import { Sell, Auth } from './pages/Forms';
import './index.css';

function NotFound(){return <main className="not-found"><div className="container"><span className="eyebrow">404</span><h1>That place doesn't exist here.</h1><p>Try returning to discovery.</p><a href="/search" className="button button--dark">Explore properties</a></div></main>}
export default function App(){
 const [path,setPath]=React.useState(window.location.pathname); const [saved,setSaved]=React.useState<string[]>(()=>{try{return JSON.parse(localStorage.getItem('where-favorites')||'[]')}catch{return []}});
 React.useEffect(()=>{const onPop=()=>setPath(window.location.pathname);window.addEventListener('popstate',onPop);return()=>window.removeEventListener('popstate',onPop)},[]);
 React.useEffect(()=>{localStorage.setItem('where-favorites',JSON.stringify(saved))},[saved]);
 React.useEffect(()=>{const onClick=(e:MouseEvent)=>{const a=(e.target as HTMLElement).closest('a');if(!a||a.target==='_blank')return;const href=a.getAttribute('href');if(!href||!href.startsWith('/'))return;e.preventDefault();history.pushState({},'',href);setPath(new URL(href,window.location.origin).pathname);window.scrollTo({top:0,behavior:'smooth'})};document.addEventListener('click',onClick);return()=>document.removeEventListener('click',onClick)},[]);
 const toggle=(id:string)=>setSaved(s=>s.includes(id)?s.filter(x=>x!==id):[...s,id]);
 let page:React.ReactNode;
 if(path==='/') return <div className="app"><Home saved={saved} onSave={toggle}/></div>;
 if(path==='/search') page=<SearchPage saved={saved} onSave={toggle}/>;
 else if(path==='/buy') page=<SearchPage forcedIntent="buy" saved={saved} onSave={toggle}/>;
 else if(path==='/rent') page=<SearchPage forcedIntent="rent" saved={saved} onSave={toggle}/>;
 else if(path==='/favorites') page=<Favorites saved={saved} onSave={toggle}/>;
 else if(path==='/sell') page=<Sell/>;
 else if(path==='/login') page=<Auth mode="login"/>;
 else if(path==='/register') page=<Auth mode="register"/>;
 else if(path.startsWith('/properties/')) page=<PropertyDetails slug={decodeURIComponent(path.split('/')[2]||'')} saved={saved} onSave={toggle}/>;
 else page=<NotFound/>;
 return <div className="app"><Header savedCount={saved.length}/>{page}<Footer/></div>;
}
