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
