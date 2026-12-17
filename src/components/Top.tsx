import {useEffect, useRef, useState} from 'react';
import {ArrowRight, ArrowUpRight} from 'lucide-react';
import {motion} from 'framer-motion';
import {featured, heroCard, pillars, certifications, storyTabs, clients} from '../data/juneAcebedoData';
import {Arrows, Reveal, scrollToId, type ModalState} from './ui';
import {navigate} from '../router';

type P=(m:ModalState)=>void;

const logoSrc:Record<string,string>={'ABNLP':'logo-abnlp.png','TLT':'logo-tlt.png','ABH':'logo-abh.png','NLP Coach':'lg-coach.png'};

export function Hero({onBook}:{onBook:P}){
  return <section className="hero" id="top">
    <div className="hero-photo"/><div className="hero-shade"/><img className="hero-subject" src="/assets/june-cutout.webp" alt="Dr. June Acebedo"/>
    <div className="hero-inner">
      <div className="hero-copy">
        <motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:.7,ease:[0.2,0.7,0.2,1]}}><span>Overcome self-doubt.</span><span>Be the hero of your life.</span></motion.h1>
        <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.25}}>Dr. June Acebedo — NLP Master Trainer &amp; Master Coach</motion.p>
        <motion.button className="btn white" initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:.35}} onClick={()=>onBook({kind:'clarity'})}>Book clarity session</motion.button>
      </div>
      <motion.a className="hero-card" href="#events" onClick={e=>{e.preventDefault();scrollToId('events')}} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.45}}>
        <span className="hero-card-label"><i/>NEXT EVENT</span>
        <div className="hero-card-img" style={{backgroundImage:`url(${heroCard.image})`}}><span>{heroCard.title}</span><em>{heroCard.sub}</em></div>
      </motion.a>
    </div>
  </section>;
}

export function FeaturedCarousel({onInquire}:{onInquire:(name:string)=>void}){
  const ref=useRef<HTMLDivElement>(null);
  const scroll=(dir:number)=>{const el=ref.current;if(!el)return;el.scrollBy({left:dir*(el.clientWidth*.55),behavior:'smooth'})};
  return <section className="dark-section featured" id="services">
    <div className="sec-head dark"><h2>Start your transformation</h2><button type="button" className="sec-sub" onClick={()=>navigate('/services')}>Choose your next step <ArrowRight size={14}/></button><Arrows onPrev={()=>scroll(-1)} onNext={()=>scroll(1)}/></div>
    <div className="f-row" ref={ref}>
      {featured.map((f,i)=><Reveal key={f.title} delay={i*.06} className="f-card"><button className="f-card-img" style={{backgroundImage:`url(${f.image})`}} onClick={()=>onInquire(f.cta)} aria-label={f.title}>
        <span className="f-card-shade"/><span className="f-card-txt"><small>DR. JUNE ACEBEDO</small><strong>{f.title}</strong><em>{f.sub}</em></span></button></Reveal>)}
    </div>
    <div className="dots"><i className="on"/><i/></div>
  </section>;
}

export function PortraitBanner(){
  return <section className="portrait-banner">
    <div className="pb-photo"/><div className="pb-shade"/>
    <Reveal className="pb-copy"><h2>Master every area of your life</h2><p>Close the gap between where you are and where you want to be—starting with the way you think.</p><button className="btn white" onClick={()=>scrollToId('coaching')}>Explore coaching</button></Reveal>
  </section>;
}

export function PillarSplit(){
  const [i,setI]=useState(0);
  return <section className="pillars">
    <div className="pillar-list"><span className="eyebrow">PILLARS FOR A TRANSFORMED LIFE</span>
      {pillars.map((p,k)=><motion.button key={p.name} className={'pillar'+(k===i?' on':'')} onClick={()=>setI(k)} onMouseEnter={()=>setI(k)} onFocus={()=>setI(k)} initial={{opacity:0,x:-20}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{delay:k*.04}}>{p.name}</motion.button>)}
      <p className="pillar-text" key={i}>{pillars[i].text}</p>
    </div>
    <div className="pillar-photo">{pillars.map((p,k)=><motion.div key={p.name} className="pillar-img" style={{backgroundImage:`url(${p.image})`}} animate={{opacity:k===i?1:0}} transition={{duration:.4}}/>)}</div>
  </section>;
}

export function AuthorityBlue(){
  const quotes=clients.filter(c=>!c.isPhoto).slice(0,3);
  const [i,setI]=useState(0);
  const q=quotes[i];
  return <section className="authority">
    <div className="auth-top">
      <motion.div key={q.name+'-img'} className="auth-photo" initial={{opacity:0,scale:1.03}} animate={{opacity:1,scale:1}} transition={{duration:.6}} style={{backgroundImage:`url(${q.image})`}} role="img" aria-label={q.name}/>
      <Reveal className="auth-quote">
        <span className="eyebrow light">FROM OUR CLIENTS</span>
        <span className="auth-mark" aria-hidden="true">“</span>
        <motion.blockquote key={q.name} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.45}}>{q.quote}</motion.blockquote>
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
      <Reveal className="story-copy"><p>I wasn’t always the man on stage with answers. Before I found the tools that changed my life, I was stuck in cycles of self-doubt and fears I couldn’t explain. Everything shifted when I discovered Neuro-Linguistic Programming, Time Line Therapy®, and Hypnotherapy.</p><a className="btn ghost" href="https://juneacebedo.com/about-me/" target="_blank" rel="noreferrer">Read full story</a></Reveal>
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
