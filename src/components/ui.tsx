import {useEffect, useState, type ReactNode} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import {ArrowUpRight, ArrowRight, ArrowLeft, Check, X, CalendarDays} from 'lucide-react';
import {bookingUrl} from '../data/juneAcebedoData';

export type ModalState = {kind:'clarity'} | {kind:'program'; name:string} | null;

export function scrollToId(id:string, instant=false, offset=80){
  const el=document.getElementById(id); if(!el) return;
  const reduce=instant||window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({top:el.getBoundingClientRect().top+window.scrollY-offset, behavior: reduce?'auto':'smooth'});
}
export function Reveal({children, className='', delay=0}:{children?:ReactNode; className?:string; delay?:number}){
  return <motion.div className={className} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.55,delay,ease:[0.2,0.7,0.2,1]}}>{children}</motion.div>;
}
export function Arrows({onPrev,onNext}:{onPrev:()=>void;onNext:()=>void}){
  return <div className="arrows"><button aria-label="Previous" onClick={onPrev}><ArrowLeft size={16}/></button><button aria-label="Next" onClick={onNext}><ArrowRight size={16}/></button></div>;
}

export function Modal({state, close}:{state:ModalState; close:()=>void}){
  const [sent,setSent]=useState(false);
  useEffect(()=>{
    setSent(false);
    const k=(e:KeyboardEvent)=>{if(e.key==='Escape')close()};
    window.addEventListener('keydown',k); document.body.style.overflow='hidden';
    return ()=>{window.removeEventListener('keydown',k); document.body.style.overflow=''};
  },[state,close]);
  if(!state) return null;
  const isClarity=state.kind==='clarity';
  return <motion.div className="modal-back" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onMouseDown={close} role="dialog" aria-modal="true" aria-label={isClarity?'Book a clarity session':'Program inquiry'}>
    <motion.div className="modal" initial={{y:28,opacity:0}} animate={{y:0,opacity:1}} exit={{y:20,opacity:0}} transition={{duration:.3}} onMouseDown={e=>e.stopPropagation()}>
      <button className="modal-close" onClick={close} aria-label="Close dialog"><X size={20}/></button>
      {sent ? <div className="success"><span className="success-icon"><Check size={26}/></span><span className="eyebrow blue">REQUEST RECEIVED</span><h2>Your next chapter starts here.</h2><p>Thank you. To pick your actual time slot, continue to the official booking calendar.</p><a className="btn blue" href={bookingUrl} target="_blank" rel="noreferrer">Open official calendar <ArrowUpRight size={16}/></a></div>
      : <>
        <span className="eyebrow blue">{isClarity?'60-MINUTE CLARITY SESSION':'PROGRAM INQUIRY'}</span>
        <h2>{isClarity?'Book a clarity session':'Apply to a program'}</h2>
        {state.kind==='program' && <p className="modal-intro"><strong>{state.name}</strong></p>}
        <p className="modal-note">This is a front-end demo—details are not sent anywhere yet.</p>
        <form onSubmit={e=>{e.preventDefault();setSent(true)}}>
          <label>Full name<input required placeholder="Your name" name="name" autoComplete="name"/></label>
          <label>Email<input required type="email" placeholder="you@example.com" name="email" autoComplete="email"/></label>
          <label>Phone<input required type="tel" placeholder="+63" name="tel" autoComplete="tel"/></label>
          <label>{isClarity?'Area of focus':'Program'}<select required defaultValue={state.kind==='program'?state.name:''} name="focus"><option value="" disabled>Select</option>
            {['One-on-One Performance Coaching','Power2Change Seminar','NLP Practitioner Certification','3-in-1 Practitioner Certification','4-in-1 Master Practitioner Certification','Mind Unlocked Training & Consultancy'].map(o=><option key={o}>{o}</option>)}</select></label>
          <label className="full">Preferred date / time<input type="datetime-local" name="preferred" required/></label>
          <label className="consent full"><input required type="checkbox"/> <span>I agree to be contacted about this inquiry and understand this is not a confirmed booking.</span></label>
          <button className="btn blue full" type="submit">Continue <ArrowRight size={16}/></button>
        </form>
      </>}
    </motion.div>
  </motion.div>;
}
export function BookingCta({children, onClick, variant='light'}:{children:ReactNode; onClick:()=>void; variant?:'light'|'white'|'outline'}){
  return <button className={'btn '+variant} onClick={onClick}>{children}<CalendarDays size={16}/></button>;
}
export {AnimatePresence, motion};
