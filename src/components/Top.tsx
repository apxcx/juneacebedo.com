import {useEffect, useRef, useState} from 'react';
import {ArrowRight, ArrowUpRight} from 'lucide-react';
import {motion, useMotionValue, useSpring, useTransform} from 'framer-motion';
import {featured, heroCard, pillars, certifications, storyTabs, clients} from '../data/juneAcebedoData';
import {Arrows, Reveal, scrollToId, type ModalState} from './ui';
import {navigate} from '../router';
import {MotionBg, Tilt, Parallax, reduced} from './Motion';
import {PORTRAIT_HERO, PORTRAIT_EDITORIAL} from '../data/assets';

type P=(m:ModalState)=>void;

const logoSrc:Record<string,string>={'ABNLP':'logo-abnlp.png','TLT':'logo-tlt.png','ABH':'logo-abh.png','NLP Coach':'lg-coach.png'};

const ease=[0.2,0.7,0.2,1] as const;
const rise=(d:number)=>({initial:{opacity:0,y:26},animate:{opacity:1,y:0},transition:{duration:.7,delay:d,ease}});

export function Hero({onBook}:{onBook:P}){
  const mx=useMotionValue(0), my=useMotionValue(0);
  const sx=useSpring(mx,{stiffness:70,damping:20}), sy=useSpring(my,{stiffness:70,damping:20});
  const rotY=useTransform(sx,[-1,1],[-7,7]), rotX=useTransform(sy,[-1,1],[5,-5]);
  const onMove=(e:React.MouseEvent<HTMLElement>)=>{ if(reduced()) return; const r=e.currentTarget.getBoundingClientRect(); mx.set((e.clientX-r.left)/r.width*2-1); my.set((e.clientY-r.top)/r.height*2-1); };
  const reset=()=>{ mx.set(0); my.set(0); };
  return <section className="hero" id="top" onMouseMove={onMove} onMouseLeave={reset}>
    <MotionBg variant="hero" className="hero-motion" opacity={.9}/>
    <div className="hero-aurora" aria-hidden="true"><i/><i/><i/></div>
    <div className="hero-grid">
      <div className="hero-copy">
        <motion.span className="hero-eyebrow" {...rise(.05)}><i className="live-dot" aria-hidden="true"/>NLP MASTER TRAINER &amp; MASTER COACH</motion.span>
        <motion.h1 {...rise(.15)}><span>Overcome self-doubt.</span><span>Be the hero of your life.</span></motion.h1>
        <motion.p {...rise(.28)}>I help Filipinos break free from self-doubt, fear and limiting beliefs — so they can build unshakable confidence and lead the life they were meant for.</motion.p>
        <motion.div className="hero-actions" {...rise(.4)}>
          <button className="btn white btn-shine" onClick={()=>onBook({kind:'clarity'})}>Book clarity session <ArrowUpRight size={16}/></button>
          <button className="btn outline" onClick={()=>scrollToId('services')}>Explore programs</button>
        </motion.div>
        <motion.div className="hero-trust" {...rise(.5)}>
          <span className="hero-trust-label"><b>4x</b> Board certified</span>
          <span className="hero-trust-logos">{certifications.map(c=><img key={c.abbr} src={'/assets/'+logoSrc[c.abbr]} alt={c.abbr} loading="lazy"/>)}</span>
        </motion.div>
        <motion.a className="hero-card" href="#events" onClick={e=>{e.preventDefault();scrollToId('events')}} {...rise(.6)}>
          <span className="hero-card-img" style={{backgroundImage:`url(${heroCard.image})`}} role="img" aria-label={heroCard.title}/>
          <span className="hero-card-txt"><span className="hero-card-label"><i/>NEXT EVENT</span><strong>{heroCard.title}</strong><em>{heroCard.sub}</em></span>
          <span className="hero-card-go" aria-hidden="true"><ArrowUpRight size={18}/></span>
        </motion.a>
      </div>
      <div className="hero-visual">
        <motion.div className="hero-frame" initial={{opacity:0,y:40,scale:.96}} animate={{opacity:1,y:0,scale:1}} transition={{duration:1,delay:.2,ease}} style={{rotateX:rotX,rotateY:rotY}}>
          <div className="hero-frame-bg" aria-hidden="true"><i className="ring ring-1"/><i className="ring ring-2"/></div>
          <img className="hero-portrait" src={PORTRAIT_HERO} alt="Dr. June Acebedo, NLP Master Trainer and Master Coach" decoding="async"/>
          <div className="hero-frame-fade" aria-hidden="true"/>
        </motion.div>
        <motion.div className="hero-chip hero-chip--a" initial={{opacity:0,x:-24}} animate={{opacity:1,x:0}} transition={{delay:.85,duration:.7,ease}}>
          <span className="hero-chip-ic">★</span><span>First Filipino<br/><b>NLP Master Trainer</b></span>
        </motion.div>
        <motion.div className="hero-chip hero-chip--b" initial={{opacity:0,x:24}} animate={{opacity:1,x:0}} transition={{delay:1,duration:.7,ease}}>
          <span className="hero-chip-ic">4x</span><span>Board<br/><b>Certified</b></span>
        </motion.div>
      </div>
    </div>
  </section>;
}

export function FeaturedCarousel({onInquire}:{onInquire:(name:string)=>void}){
  const ref=useRef<HTMLDivElement>(null);
  const [page,setPage]=useState(0);
  const pages=3;
  const goTo=(p:number)=>{const el=ref.current;if(!el)return;el.scrollTo({left:Math.max(0,Math.min(p,pages-1))*el.scrollWidth/pages,behavior:'smooth'})};
  useEffect(()=>{
    const el=ref.current; if(!el) return;
    const onScroll=()=>{const max=el.scrollWidth-el.clientWidth; setPage(max>0?Math.round((el.scrollLeft/max)*(pages-1)):0)};
    el.addEventListener('scroll',onScroll,{passive:true}); onScroll();
    return ()=>el.removeEventListener('scroll',onScroll);
  },[]);
  useEffect(()=>{
    if(reduced()) return; let hover=false;
    const el=ref.current; if(!el) return;
    const enter=()=>hover=true, leave=()=>hover=false;
    el.addEventListener('pointerenter',enter); el.addEventListener('pointerleave',leave);
    const t=setInterval(()=>{ if(hover||document.hidden) return; const max=el.scrollWidth-el.clientWidth; if(max<=0) return; const atEnd=el.scrollLeft>=max-4; el.scrollTo({left:atEnd?0:el.scrollLeft+el.scrollWidth/pages,behavior:'smooth'}); },5200);
    return ()=>{clearInterval(t); el.removeEventListener('pointerenter',enter); el.removeEventListener('pointerleave',leave)};
  },[]);
  const scroll=(dir:number)=>{const el=ref.current;if(!el)return;el.scrollBy({left:dir*(el.clientWidth*.55),behavior:'smooth'})};
  return <section className="dark-section featured" id="services">
    <MotionBg variant="banner" className="featured-motion" opacity={.55}/>
    <div className="featured-grid">
      <Reveal className="featured-intro">
        <Tilt className="editorial-portrait" max={5}>
          <span className="ep-glow" aria-hidden="true"/>
          <img src={PORTRAIT_EDITORIAL} alt="Dr. June Acebedo smiling" loading="lazy" decoding="async"/>
          <span className="ep-tag"><small>DR. JUNE ACEBEDO</small>NLP Master Trainer &amp; Master Coach</span>
        </Tilt>
        <div className="featured-intro-txt">
          <span className="eyebrow light">HOW I CAN HELP</span>
          <p>Pick the path that fits where you are today. Every program is built to move you forward — mentally, emotionally and professionally.</p>
        </div>
      </Reveal>
      <div className="featured-main">
        <Reveal className="sec-head dark"><div className="sec-head-txt"><h2>Start your transformation</h2><button type="button" className="sec-sub" onClick={()=>navigate('/services')}>Choose your next step <ArrowRight size={14}/></button></div><Arrows onPrev={()=>scroll(-1)} onNext={()=>scroll(1)}/></Reveal>
        <div className="f-row" ref={ref}>
          {featured.map((f,i)=><Reveal key={f.title} delay={i*.07} className="f-card"><Tilt max={6} className="f-tilt"><button className="f-card-img" style={{backgroundImage:`url(${f.image})`}} onClick={()=>onInquire(f.cta)} aria-label={f.title}>
            <span className="f-card-shade"/><span className="f-card-txt"><small>DR. JUNE ACEBEDO</small><strong>{f.title}</strong><em>{f.sub}</em><span className="f-card-go">Explore <ArrowRight size={14}/></span></span></button></Tilt></Reveal>)}
        </div>
        <div className="dots" role="tablist" aria-label="Carousel pages">{Array.from({length:pages}).map((_,i)=><button key={i} role="tab" aria-selected={i===page} aria-label={'Go to page '+(i+1)} className={i===page?'on':''} onClick={()=>goTo(i)}/>)}</div>
      </div>
    </div>
  </section>;
}

export function PortraitBanner(){
  return <section className="portrait-banner">
    <MotionBg variant="banner" className="pb-motion" opacity={.7}/>
    <div className="pb-photo"/><div className="pb-shade"/>
    <Reveal className="pb-copy"><h2>Master every area of your life</h2><p>Close the gap between where you are and where you want to be—starting with the way you think.</p><button className="btn white" onClick={()=>scrollToId('coaching')}>Explore coaching</button></Reveal>
  </section>;
}

export function PillarSplit(){
  const [i,setI]=useState(0);
  return <section className="pillars">
    <div className="pillar-list"><span className="eyebrow">PILLARS FOR A TRANSFORMED LIFE</span>
      {pillars.map((p,k)=><motion.button key={p.name} className={'pillar'+(k===i?' on':'')} onClick={()=>setI(k)} aria-pressed={k===i} onMouseEnter={()=>setI(k)} onFocus={()=>setI(k)} initial={{opacity:0,x:-20}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{delay:k*.04}}>{p.name}</motion.button>)}
      <p className="pillar-text" key={i}>{pillars[i].text}</p>
    </div>
    <div className="pillar-photo">{pillars.map((p,k)=><motion.div key={p.name} className="pillar-img" style={{backgroundImage:`url(${p.image})`}} initial={{scale:1.12}} animate={{opacity:k===i?1:0,scale:k===i?1:1.12}} transition={{duration:.7,ease}}/>)}</div>
  </section>;
}

export function AuthorityBlue(){
  const quotes=clients.filter(c=>!c.isPhoto).slice(0,3);
  const [i,setI]=useState(0);
  const q=quotes[i];
  useEffect(()=>{ if(reduced()) return; const t=setInterval(()=>setI(v=>(v+1)%quotes.length),7000); return ()=>clearInterval(t); },[quotes.length]);
  return <section className="authority">
    <div className="auth-top">
      <motion.div key={q.name+'-img'} className="auth-photo" initial={{opacity:0,scale:1.03}} animate={{opacity:1,scale:1}} transition={{duration:.6}} style={{backgroundImage:`url(${q.image})`}} role="img" aria-label={q.name}/>
      <Reveal className="auth-quote">
        <span className="eyebrow light">FROM OUR CLIENTS</span>
        <span className="auth-mark" aria-hidden="true">“</span>
        <motion.blockquote key={q.name} initial={{opacity:0,y:14,filter:'blur(6px)'}} animate={{opacity:1,y:0,filter:'blur(0px)'}} transition={{duration:.6,ease}}>{q.quote}</motion.blockquote><div className="auth-progress" key={'p'+q.name} aria-hidden="true"><i/></div>
        <div className="auth-by"><div><b>{q.name}</b><span className="role">{q.role}</span></div>
          <div className="auth-ctrl">
            <button aria-label="Previous testimonial" onClick={()=>setI((i-1+quotes.length)%quotes.length)}>&larr;</button>
            <div className="auth-dots">{quotes.map((x,k)=><button key={x.name} className={k===i?'on':''} aria-label={'Testimonial from '+x.name} onClick={()=>setI(k)}/>)}</div>
            <button aria-label="Next testimonial" onClick={()=>setI((i+1)%quotes.length)}>&rarr;</button>
          </div>
        </div>
      </Reveal>
    </div>
    <div className="certs">{certifications.map(c=><div className="cert" key={c.abbr}><span className="cert-badge cert-badge--logo"><img src={'/assets/'+logoSrc[c.abbr]} alt={c.abbr} loading="lazy"/></span><div><b>{c.name}</b><span>{c.role}</span></div></div>)}</div>
  </section>;
}

export function StoryBlock(){
  const [t,setT]=useState(0);
  return <section className="story" id="about">
    <Reveal><h2>Do you have a hunger to<br/>increase the quality of your life?</h2></Reveal>
    <div className="story-split">
      <div className="story-card" role="img" aria-label="Dr. June Acebedo"/>
      <Reveal className="story-copy"><p>I wasn’t always the man on stage with answers. Before I found the tools that changed my life, I was stuck in cycles of self-doubt and fears I couldn’t explain. Everything shifted when I discovered Neuro-Linguistic Programming, Time Line Therapy®, and Hypnotherapy.</p><button className="btn ghost" onClick={()=>navigate('/about')}>Read full story</button></Reveal>
    </div>
    <div className="tab-bar tab-bar-wide">{storyTabs.map((s,k)=><button key={s.key} className={k===t?'on':''} onClick={()=>setT(k)}>{s.key}</button>)}</div>
    <div className="tabs">
      <div className="tab-body"><motion.div key={t} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}}><p>{storyTabs[t].body}</p></motion.div></div>
      <div className="tab-thumb" style={{backgroundImage:`url(${storyTabs[t].image})`}}/>
    </div>
  </section>;
}

import {Target, Brain, CalendarDays} from 'lucide-react';
export function CoachingAdvice({onBook}:{onBook:()=>void}){
  const pts=[
    {icon:<Target size={30}/>,h:'Coaching isn’t just about solving problems. It’s about transforming the person behind them.'},
    {icon:<Brain size={30}/>,h:'The right coaching helps you unlock clarity, shift your mindset, and create lasting change from the inside out.'},
    {icon:<CalendarDays size={30}/>,h:'Ready to invest in you?',link:true},
  ];
  return <section className="advice">
    <div className="advice-top">
      <Reveal className="advice-copy">
        <span className="eyebrow blue">COACHING ADVICE FROM DR. JUNE ACEBEDO</span>
        <h2>You don’t rise to your goals.<br/><span className="hl">You grow to become <em>someone</em> who can achieve them.</span></h2>
        <p>Invest in your mindset.<br/>Everything else will follow from who you choose to be.</p>
      </Reveal>
      <div className="advice-photo"><img src="/assets/june-coach.jpg" alt="Dr. June Acebedo"/><span className="advice-badge"><b>DR. JUNE ACEBEDO</b>First Filipino NLP Master Trainer<br/>Master Coach</span></div>
    </div>
    <div className="advice-band">{pts.map((p,i)=><div className="advice-pt" key={i}><span className="advice-ic">{p.icon}</span>{p.link?<button onClick={onBook}><b>{p.h}</b> Book your discovery call today.</button>:<p>{p.h}</p>}</div>)}</div>
    <p className="advice-foot"><b>Change the root, change your life.</b><i>Deep change. Lasting freedom.</i></p>
  </section>;
}
