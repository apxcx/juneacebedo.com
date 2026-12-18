import {useRef, useState} from 'react';
import {ArrowRight, ArrowUpRight, CalendarDays, MapPin, Mail} from 'lucide-react';
import {bookingUrl, stats, clients, catalog, featuredArticle, articles, footerCols} from '../data/juneAcebedoData';
import {Arrows, Reveal, scrollToId, type ModalState} from './ui';
import {navigate} from '../router';
import {MotionBg, Counter, Tilt} from './Motion';

type P=(m:ModalState)=>void;

export function Results(){
  return <section className="results" id="results">
    <div className="res-head">
      <div className="res-title"><Reveal><h2>Training equals results</h2></Reveal></div>
      <Reveal><p>Changing the way you think changes what you’re able to do. These are the results of Dr. Acebedo’s certification and coaching programs.</p>
        <div className="stat-row">{stats.map((s,i)=><Reveal key={s.value} delay={i*.1} className="stat"><strong><Counter value={s.value}/></strong><b>{s.label}</b><span>{s.note}</span></Reveal>)}</div></Reveal>
    </div>
  </section>;
}

export function EventBanner({onBook}:{onBook:P}){
  return <section className="events" id="events">
    <Reveal className="ev-head"><h2>Become unshakeable</h2><p>Join an upcoming seminar or certification to break through limiting beliefs.</p></Reveal>
    <div className="ev-bar"><b>Featured seminar</b></div>
    <Reveal className="ev-card"><Tilt max={3} className="ev-tilt"><div className="ev-img"/><div className="ev-shade"/>
      <div className="ev-txt"><span className="eyebrow light">DR. JUNE ACEBEDO</span><h3>Create life<br/>according to your terms</h3><p>Power2Change: a 2-day live life transformation seminar.</p><a className="btn white" href={bookingUrl} target="_blank" rel="noreferrer">Reserve your seat</a></div>
      <span className="ev-badge">POWER2CHANGE</span></Tilt>
    </Reveal>
  </section>;
}

export function Coaching({onBook}:{onBook:P}){
  return <section className="coaching" id="coaching">
    <MotionBg variant="coach" className="coach-motion" opacity={.6}/>
    <div className="coach-head"><span className="badge">1-ON-1 COACHING</span><Reveal><h2>Expert guidance for your path</h2></Reveal></div>
    <div className="coach-split">
      <Reveal className="coach-copy"><div className="mini-stats"><div><b>3-Step</b><span>Process</span></div><div><b>1-on-1</b><span>Private sessions</span></div></div>
        <p>One-on-One Performance Coaching is a limited-slot program for people who want to break free from what has been stopping them. Book a 60-minute clarity session with Dr. Acebedo and decide your next step together.</p>
        <div className="coach-btns"><button className="btn white" onClick={()=>onBook({kind:'clarity'})}>Book clarity session</button><button className="btn outline" onClick={()=>scrollToId('about')}>How it works</button></div></Reveal>
      <Reveal className="coach-photo"><Tilt max={5}><img src="/assets/p2c-2.jpg" alt="Coaching session in progress"/></Tilt></Reveal>
    </div>
  </section>;
}

export function Catalog({onInquire}:{onInquire:(n:string)=>void}){
  return <section className="catalog" id="catalog">
    <Reveal className="cat-head"><h2>Explore programs &amp; certifications</h2><p>Find the right training for your next level—whether you’re transforming yourself or building a practice.</p></Reveal>
    <div className="cat-grid">{catalog.map((c,i)=><Reveal key={c.title} delay={i*.06} className="cat-card"><div className="cat-img" style={{backgroundImage:`url(${c.image})`}}/><div className="cat-body"><h3>{c.title}</h3><p>{c.desc}</p><button className="cat-go" aria-label={'Inquire about '+c.title} onClick={()=>onInquire(c.tag)}><ArrowRight size={18}/></button></div></Reveal>)}</div>
  </section>;
}

export function Insights(){
  return <section className="insights" id="blog">
    <div className="ins-head"><h2>Latest insights &amp; stories</h2><a className="link-arrow" href="/blog" onClick={e=>{e.preventDefault();navigate('/blog')}}>Explore blog <ArrowRight size={14}/></a></div>
    <div className="ins-split">
      <a className="ins-feature" href={featuredArticle.href} target="_blank" rel="noreferrer"><div className="ins-feat-img" style={{backgroundImage:`url(${featuredArticle.image})`}}/><h3>{featuredArticle.title}</h3><p>{featuredArticle.excerpt}</p><span className="link-arrow">Read story <ArrowRight size={14}/></span></a>
      <div className="ins-list">{articles.map((a,ix)=><Reveal key={a.title} delay={ix*.08} className="ins-row"><a href={a.href} target="_blank" rel="noreferrer" className="ins-row-in"><span className="ins-thumb" style={{backgroundImage:`url(${a.image})`}}/><b>{a.title}</b><span className="ins-go"><ArrowUpRight size={18}/></span></a></Reveal>)}</div>
    </div>
  </section>;
}

const videos=[
  {id:'hwBHimKrbjg',title:'Unlocking the Power of NLP, Time Line Therapy & Hypnotherapy'},
  {id:'ouvkW8qhXAU',title:'Real Stories. Real Transformations.'},
  {id:'rUcaAaDkra4',title:'It\u2019s Not Yet Too Late!'},
  {id:'BP9FngbsTNs',title:'Sometimes Love Isn\u2019t Enough\u2026'},
];
function Thumb({v,active,onPlay,big}:{v:(typeof videos)[number];active:boolean;onPlay:()=>void;big?:boolean}){
  if(active) return <div className={'vid-frame'+(big?' big':'')}><iframe src={'https://www.youtube-nocookie.com/embed/'+v.id+'?autoplay=1&rel=0'} title={v.title} allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/></div>;
  return <button className={'vid-thumb'+(big?' big':'')} onClick={onPlay} aria-label={'Play video: '+v.title} style={{backgroundImage:`url(https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg),url(https://i.ytimg.com/vi/${v.id}/hqdefault.jpg)`}}>
    <span className="vid-play"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>
  </button>;
}

export function VideoSection(){
  const [active,setActive]=useState<string|null>(null);
  const [featured,...rest]=videos;
  return <section className="videos" id="watch">
    <MotionBg variant="banner" className="vid-motion" opacity={.4}/>
    <Reveal className="vid-head"><div><span className="vid-kicker">On YouTube</span><h2>Watch Dr. June</h2></div><a className="link-arrow light" href="https://www.youtube.com/@nlptrainerjuneacebedo4435" target="_blank" rel="noreferrer">Visit the channel <ArrowRight size={14}/></a></Reveal>
    <div className="vid-split">
      <Reveal className="vid-feature" delay={.1}><Thumb v={featured} big active={active===featured.id} onPlay={()=>setActive(featured.id)}/><h3>{featured.title}</h3></Reveal>
      <div className="vid-list">{rest.map((v,i)=><Reveal key={v.id} delay={.2+i*.08} className="vid-row"><Thumb v={v} active={active===v.id} onPlay={()=>setActive(v.id)}/><button className="vid-title" onClick={()=>setActive(v.id)}>{v.title}</button></Reveal>)}</div>
    </div>
  </section>;
}

export function FinalCta({onBook}:{onBook:P}){
  return <section className="final">
    <MotionBg variant="final" className="final-motion" opacity={.85}/>
    <div className="final-photo"/><div className="final-shade"/>
    <Reveal className="final-copy"><h2>Ready to live an extraordinary life?</h2><button className="btn white" onClick={()=>onBook({kind:'clarity'})}>Book your clarity session</button></Reveal>
  </section>;
}

export function Footer({onBook,goTo=scrollToId}:{onBook:P;goTo?:(id:string)=>void}){
  return <footer className="footer" id="contact">
    <div className="foot-grid">
      {footerCols.map((col,ci)=><Reveal key={col.head} delay={ci*.08} className="foot-col"><b>{col.head}</b>{col.links.map(([l,h])=><a key={l} href={h} onClick={e=>{if(h.startsWith('/')){e.preventDefault();navigate(h)}else if(h.startsWith('#')&&goTo){e.preventDefault();goTo(h.slice(1))}}}>{l}</a>)}</Reveal>)}
      <div className="foot-contact">
        <div><MapPin size={16}/> No. 56 Quezon St., Arevalo, Iloilo City</div>
        <a href="mailto:juneacebedo@juneacebedo.com"><Mail size={16}/> juneacebedo@juneacebedo.com</a>
        <form className="news" onSubmit={e=>{e.preventDefault();(e.currentTarget.querySelector('button') as HTMLButtonElement).textContent='Not connected yet'}}>
          <input type="email" required placeholder="Email for updates" aria-label="Email for updates"/><button type="submit" aria-label="Sign up"><ArrowUpRight size={18}/></button>
        </form>
        <div className="socials"><a href="https://www.facebook.com/nlptrainerjuneacebedo" target="_blank" rel="noreferrer" aria-label="Facebook">FB</a><a href="https://www.instagram.com/nlptrainer_june_acebedo/" target="_blank" rel="noreferrer" aria-label="Instagram">IG</a><a href="https://www.youtube.com/@nlptrainerjuneacebedo4435" target="_blank" rel="noreferrer" aria-label="YouTube">YT</a></div>
      </div>
    </div>
    <div className="foot-bottom"><span>© {new Date().getFullYear()} Dr. June Acebedo. All rights reserved.</span><span className="links"><span>Privacy</span><span>Terms</span></span></div>
  </footer>;
}
