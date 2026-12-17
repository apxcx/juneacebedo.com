import {useEffect, useRef, useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {Menu, X, ArrowRight, ChevronDown, CalendarDays} from 'lucide-react';
import {scrollToId} from './ui';
import {navigate, goHome, goSection} from '../router';
import {bookingUrl} from '../data/juneAcebedoData';
import {catalog} from '../data/juneAcebedoData';

const links:[string,string][]=[['Home','top'],['About Me','about'],['Our Services','services'],['Blog','blog'],['Contact Us','contact']];
const services=catalog.map(c=>c.title);
export default function Nav({onBook,onInquire,page='home'}:{onBook:()=>void;onInquire:(n:string)=>void;page?:'home'|'about'|'services'|'blog'|'contact'}){
  const [solid,setSolid]=useState(false);const [open,setOpen]=useState(false);const [drop,setDrop]=useState(false);
  const box=useRef<HTMLLIElement>(null);
  useEffect(()=>{const h=()=>setSolid(window.scrollY>10);h();window.addEventListener('scroll',h,{passive:true});return()=>window.removeEventListener('scroll',h)},[]);
  useEffect(()=>{const k=(e:MouseEvent)=>{if(box.current&&!box.current.contains(e.target as Node))setDrop(false)};document.addEventListener('mousedown',k);return()=>document.removeEventListener('mousedown',k)},[]);
  const go=(id:string)=>{
    setOpen(false);setDrop(false);
    if(page==='home'){ if(window.location.hash) history.replaceState(null,'','/'); if(id==='top'){window.scrollTo({top:0,behavior:'smooth'})} else scrollToId(id); return; }
    if(id==='top'){ window.scrollTo({top:0,behavior:'smooth'}); return; }
    goSection(id);
  };
  return <>
    <header className={'nav'+(solid?' nav--solid':'')}>
      <a className="brand" href="/" onClick={e=>{e.preventDefault(); if(page==='home'){window.scrollTo({top:0,behavior:'smooth'})} else navigate('/')}} aria-label="June Acebedo home"><span className="brand-name">June Acebedo</span></a>
      <ul className="nav-links">
        {links.map(([l,id])=>id==='about'
          ? <li key={id}><button className={page==='about'?'active':''} onClick={()=>page==='about'?window.scrollTo({top:0,behavior:'smooth'}):navigate('/about')}>{l}</button></li>
          : id==='services'
          ? <li key={id}><button className={page==='services'?'active':''} onClick={()=>page==='services'?window.scrollTo({top:0,behavior:'smooth'}):navigate('/services')}>{l}</button></li>
          : id==='blog'
          ? <li key={id}><button className={page==='blog'?'active':''} onClick={()=>page==='blog'?window.scrollTo({top:0,behavior:'smooth'}):navigate('/blog')}>{l}</button></li>
          : id==='contact'
          ? <li key={id}><button className={page==='contact'?'active':''} onClick={()=>page==='contact'?window.scrollTo({top:0,behavior:'smooth'}):navigate('/contact')}>{l}</button></li>
          : <li key={id}><button onClick={()=>go(id)}>{l}</button></li>)}
      </ul>
      <a className="btn white small nav-cta" href={bookingUrl} target="_blank" rel="noreferrer">Book clarity session</a>
      <button className="burger" aria-label="Open menu" onClick={()=>setOpen(true)}><Menu size={26}/></button>
    </header>
    <AnimatePresence>{open&&<motion.aside className="drawer" initial={{x:'100%'}} animate={{x:0}} exit={{x:'100%'}} transition={{duration:.3}}>
      <div className="drawer-top"><img src="/assets/june-story.png" alt="June Acebedo"/><button className="burger" aria-label="Close menu" onClick={()=>setOpen(false)}><X size={26}/></button></div>
      {links.map(([l,id])=><button key={id} className="drawer-link" onClick={()=>id==='about'?navigate('/about'):id==='services'?navigate('/services'):id==='blog'?navigate('/blog'):id==='contact'?navigate('/contact'):go(id)}>{l}<ArrowRight size={20}/></button>)}
      <a className="btn white" href={bookingUrl} target="_blank" rel="noreferrer"><CalendarDays size={16}/> Book a clarity session</a>
    </motion.aside>}</AnimatePresence>
  </>;
}
