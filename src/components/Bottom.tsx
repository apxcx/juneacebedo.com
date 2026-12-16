import {useRef, useState} from 'react';
import {ArrowRight, ArrowUpRight, CalendarDays, MapPin, Mail} from 'lucide-react';
import {stats, clients, catalog, featuredArticle, articles, footerCols} from '../data/juneAcebedoData';
import {Arrows, Reveal, scrollToId, type ModalState} from './ui';

type P=(m:ModalState)=>void;

export function Results(){
  const ref=useRef<HTMLDivElement>(null);
  const scroll=(d:number)=>ref.current?.scrollBy({left:d*(ref.current.clientWidth*.6),behavior:'smooth'});
  return <section className="results" id="results">
    <div className="res-head">
      <div className="res-title"><Reveal><h2>Training equals results</h2></Reveal><Arrows onPrev={()=>scroll(-1)} onNext={()=>scroll(1)}/></div>
      <Reveal><p>Changing the way you think changes what you’re able to do. These are real clients of Dr. Acebedo’s certification and coaching programs.</p>
        <div className="stat-row">{stats.map(s=><div className="stat" key={s.value}><strong>{s.value}</strong><b>{s.label}</b><span>{s.note}</span></div>)}</div></Reveal>
    </div>
    <div className="res-row" ref={ref}>
      {clients.map((c,i)=><Reveal key={c.name} delay={i*.07} className="client"><div className="client-img" style={{backgroundImage:`url(${c.image})`}}><span>{c.name}</span></div><p>{c.quote}</p><span className="role">{c.role}</span></Reveal>)}
    </div>
  </section>;
}

export function EventBanner({onBook}:{onBook:P}){
  return <section className="events" id="events">
    <Reveal className="ev-head"><h2>Become unshakeable</h2><p>Join an upcoming seminar or certification to break through limiting beliefs.</p></Reveal>
    <div className="ev-bar"><b>Featured seminar</b><a href="#programs" onClick={e=>{e.preventDefault();scrollToId('programs')}}>See all programs <ArrowRight size={14}/></a></div>
    <Reveal className="ev-card"><div className="ev-img"/><div className="ev-shade"/>
      <div className="ev-txt"><span className="eyebrow light">DR. JUNE ACEBEDO</span><h3>Create life<br/>according to your terms</h3><p>Power2Change: a 2-day live life transformation seminar.</p><button className="btn white" onClick={()=>onBook({kind:'program',name:'Power2Change Seminar'})}>Reserve your seat</button></div>
      <span className="ev-badge">POWER2CHANGE</span>
    </Reveal>
  </section>;
}

export function Coaching({onBook}:{onBook:P}){
  return <section className="coaching" id="coaching">
    <div className="coach-head"><span className="badge">1-ON-1 COACHING</span><Reveal><h2>Expert guidance for your path</h2></Reveal></div>
    <div className="coach-split">
      <Reveal className="coach-copy"><div className="mini-stats"><div><b>3-Step</b><span>Process</span></div><div><b>1-on-1</b><span>Private sessions</span></div></div>
        <p>One-on-One Performance Coaching is a limited-slot program for people who want to break free from what has been stopping them. Book a 60-minute clarity session with Dr. Acebedo and decide your next step together.</p>
        <div className="coach-btns"><button className="btn white" onClick={()=>onBook({kind:'clarity'})}>Book clarity session</button><button className="btn outline" onClick={()=>scrollToId('about')}>How it works</button></div></Reveal>
      <Reveal className="coach-photo"><img src="/assets/p2c-2.jpg" alt="Coaching session in progress"/></Reveal>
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
    <div className="ins-head"><h2>Latest insights &amp; stories</h2><a className="link-arrow" href="https://juneacebedo.com/" target="_blank" rel="noreferrer">Explore blog <ArrowRight size={14}/></a></div>
    <div className="ins-split">
      <a className="ins-feature" href={featuredArticle.href} target="_blank" rel="noreferrer"><div className="ins-feat-img" style={{backgroundImage:`url(${featuredArticle.image})`}}/><h3>{featuredArticle.title}</h3><p>{featuredArticle.excerpt}</p><span className="link-arrow">Read story <ArrowRight size={14}/></span></a>
      <div className="ins-list">{articles.map(a=><a key={a.title} className="ins-row" href={a.href} target="_blank" rel="noreferrer"><span className="ins-thumb" style={{backgroundImage:`url(${a.image})`}}/><b>{a.title}</b></a>)}</div>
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
    <div className="vid-head"><div><span className="vid-kicker">On YouTube</span><h2>Watch Dr. June</h2></div><a className="link-arrow light" href="https://www.youtube.com/@nlptrainerjuneacebedo4435" target="_blank" rel="noreferrer">Visit the channel <ArrowRight size={14}/></a></div>
    <div className="vid-split">
      <div className="vid-feature"><Thumb v={featured} big active={active===featured.id} onPlay={()=>setActive(featured.id)}/><h3>{featured.title}</h3></div>
      <div className="vid-list">{rest.map(v=><div key={v.id} className="vid-row"><Thumb v={v} active={active===v.id} onPlay={()=>setActive(v.id)}/><button className="vid-title" onClick={()=>setActive(v.id)}>{v.title}</button></div>)}</div>
    </div>
  </section>;
}

export function FinalCta({onBook}:{onBook:P}){
  return <section className="final">
    <div className="final-photo"/><div className="final-shade"/>
    <Reveal className="final-copy"><h2>Ready to live an extraordinary life?</h2><button className="btn white" onClick={()=>onBook({kind:'clarity'})}>Book your clarity session</button></Reveal>
  </section>;
}

export function Footer({onBook}:{onBook:P}){
  return <footer className="footer" id="contact">
    <div className="foot-grid">
      {footerCols.map(col=><div key={col.head}><b>{col.head}</b>{col.links.map(([l,h])=>h.startsWith('#')?<button key={l} onClick={()=>scrollToId(h.slice(1))}>{l}</button>:<a key={l} href={h} target="_blank" rel="noreferrer">{l}</a>)}</div>)}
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
