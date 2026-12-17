import {useEffect, useState} from 'react';

let pendingScroll:string|null=null;
if('scrollRestoration' in history) history.scrollRestoration='manual';
export function takeScroll(){const s=pendingScroll;pendingScroll=null;return s;}

function push(to:string){history.pushState(null,'',to);window.dispatchEvent(new Event('route'));}

/** Go to the homepage, optionally to a section id. */
export function goHome(id?:string){
  const target=id&&id!=='top'?id:null;
  if(window.location.pathname!=='/'){pendingScroll=target;push('/');return;}
  if(target){pendingScroll=target;}
  if(window.location.hash) history.replaceState(null,'','/');
  window.dispatchEvent(new Event('route'));
}
/** Navigate to a site section from anywhere. */
export function goSection(id:string){
  if(id==='about') return navigate('/about');
  if(id==='services') return navigate('/services');
  if(id==='blog') return navigate('/blog');
  if(id==='contact') return navigate('/contact');
  goHome(id);
}
export function navigate(to:string){
  if(to==='/') return goHome();
  push(to);
}
export function usePath(){
  const [p,setP]=useState(window.location.pathname);
  useEffect(()=>{
    const h=()=>setP(window.location.pathname);
    window.addEventListener('route',h);window.addEventListener('popstate',h);
    return()=>{window.removeEventListener('route',h);window.removeEventListener('popstate',h)};
  },[]);
  return p;
}
