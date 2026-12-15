import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {Menu, X, ArrowRight, CalendarDays} from 'lucide-react';
import {scrollToId} from './ui';

const links:[string,string][]=[['Programs','programs'],['Coaching','coaching'],['Power2Change','events'],['About','about'],['Blog','blog']];
export default function Nav({onBook}:{onBook:()=>void}){
  const [solid,setSolid]=useState(false); const [open,setOpen]=useState(false);
  useEffect(()=>{const h=()=>setSolid(window.scrollY>40);h();window.addEventListener('scroll',h,{passive:true});return()=>window.removeEventListener('scroll',h)},[]);
  const go=(id:string)=>{setOpen(false);scrollToId(id)};
  return <>
    <header className={'nav'+(solid?' nav--solid':'')}>
      <a className="brand" href="#top" onClick={e=>{e.preventDefault();window.scrollTo({top:0,behavior:'smooth'})}} aria-label="June Acebedo home"><img src="/assets/june-story.png" alt="June Acebedo"/></a>
      <nav className="nav-links">{links.map(([l,id])=><button key={id} onClick={()=>go(id)}>{l}</button>)}</nav>
      <button className="btn white small nav-cta" onClick={onBook}>Book clarity session <CalendarDays size={14}/></button>
      <button className="burger" aria-label="Open menu" onClick={()=>setOpen(true)}><Menu size={26}/></button>
    </header>
    <AnimatePresence>{open&&<motion.aside className="drawer" initial={{x:'100%'}} animate={{x:0}} exit={{x:'100%'}} transition={{duration:.3}}>
      <div className="drawer-top"><img src="/assets/june-story.png" alt="June Acebedo"/><button className="burger" aria-label="Close menu" onClick={()=>setOpen(false)}><X size={26}/></button></div>
      {links.map(([l,id])=><button key={id} className="drawer-link" onClick={()=>go(id)}>{l}<ArrowRight size={20}/></button>)}
      <button className="btn white" onClick={()=>{setOpen(false);onBook()}}>Book a clarity session</button>
    </motion.aside>}</AnimatePresence>
  </>;
}
