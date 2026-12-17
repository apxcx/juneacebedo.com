import {useEffect, useState} from 'react';
export function navigate(to:string){
  if(to.startsWith('/#')){
    const id=to.slice(2);
    if(window.location.pathname!=='/'){window.location.href=to;}
    else {history.replaceState(null,'',to);}
    return;
  }
  history.pushState(null,'',to); window.dispatchEvent(new Event('route'));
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
