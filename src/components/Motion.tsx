import {useEffect, useRef, useState, type ReactNode, type MouseEvent} from 'react';
import {motion, useInView, useMotionValue, useSpring, useTransform, animate, type HTMLMotionProps} from 'framer-motion';

export const BG = {
  hero:  {webm:'/manus-storage/public/hero-bg_ae172dbe.webm',  mp4:'/manus-storage/public/hero-bg_4f3e8e5d.mp4',  poster:'/manus-storage/public/hero-poster_ecdf0211.jpg'},
  coach: {webm:'/manus-storage/public/coach-bg_08920d0f.webm', mp4:'/manus-storage/public/coach-bg_39d171db.mp4', poster:'/manus-storage/public/coach-poster_8a71334d.jpg'},
  final: {webm:'/manus-storage/public/final-bg_20618e2d.webm', mp4:'/manus-storage/public/final-bg_a17155fa.mp4', poster:'/manus-storage/public/final-poster_73bf7233.jpg'},
  banner:{webm:'/manus-storage/public/banner-bg_14fc944f.webm',mp4:'/manus-storage/public/banner-bg_39840ab4.mp4',poster:'/manus-storage/public/banner-poster_a21f9a28.jpg'},
};

export const reduced = () =>
  typeof window!=='undefined' && (window.matchMedia('(prefers-reduced-motion: reduce)').matches || new URLSearchParams(window.location.search).has('reducedMotion'));

/** Lightweight looping abstract background. Plays only while visible; pauses off-screen. */
export function MotionBg({variant, className='', opacity=1, speed=1}:{variant:keyof typeof BG; className?:string; opacity?:number; speed?:number}){
  const ref = useRef<HTMLVideoElement>(null);
  const src = BG[variant];
  useEffect(()=>{
    const v = ref.current; if(!v) return;
    if(reduced()){ v.pause(); return; }
    v.playbackRate = speed;
    const io = new IntersectionObserver(([e])=>{
      if(e.isIntersecting) v.play().catch(()=>{}); else v.pause();
    },{rootMargin:'120px'});
    io.observe(v);
    const vis = ()=>document.hidden ? v.pause() : (v.play().catch(()=>{}));
    document.addEventListener('visibilitychange', vis);
    return ()=>{io.disconnect(); document.removeEventListener('visibilitychange', vis);};
  },[speed]);
  return <div className={'motion-bg '+className} aria-hidden="true" style={{opacity}}>
    <video ref={ref} muted loop playsInline autoPlay preload="metadata" poster={src.poster} tabIndex={-1}>
      <source src={src.webm} type="video/webm"/>
      <source src={src.mp4} type="video/mp4"/>
    </video>
    <span className="motion-bg-tint"/>
  </div>;
}

/** 3D pointer tilt with optional parallax children. */
export function Tilt({children, className='', max=8, scale=1, ...rest}:{children:ReactNode; className?:string; max?:number; scale?:number}&HTMLMotionProps<'div'>){
  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx,{stiffness:90,damping:18,mass:.6}), sy = useSpring(my,{stiffness:90,damping:18,mass:.6});
  const rx = useTransform(sy,[-1,1],[max,-max]);
  const ry = useTransform(sx,[-1,1],[-max,max]);
  const [off,setOff] = useState(false);
  const move=(e:MouseEvent<HTMLDivElement>)=>{ if(reduced()) return; const r=e.currentTarget.getBoundingClientRect(); mx.set((e.clientX-r.left)/r.width*2-1); my.set((e.clientY-r.top)/r.height*2-1); };
  const leave=()=>{ mx.set(0); my.set(0); setOff(false); };
  return <motion.div className={'tilt '+className} style={{rotateX:rx, rotateY:ry, transformPerspective:1000, scale: off?scale:1}} onMouseMove={move} onMouseEnter={()=>setOff(true)} onMouseLeave={leave} {...rest}>
    {children}
  </motion.div>;
}

/** Pointer-follow parallax wrapper for a child element. */
export function Parallax({children, depth=20, className=''}:{children:ReactNode; depth?:number; className?:string}){
  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx,{stiffness:60,damping:20}), sy = useSpring(my,{stiffness:60,damping:20});
  const x = useTransform(sx,[-1,1],[-depth,depth]), y = useTransform(sy,[-1,1],[-depth/1.4,depth/1.4]);
  const onMove=(e:React.PointerEvent)=>{ if(reduced()) return; const el=e.currentTarget as HTMLElement; el.dataset.mx='1'; const r=el.getBoundingClientRect(); mx.set((e.clientX-r.left)/r.width*2-1); my.set((e.clientY-r.top)/r.height*2-1); };
  return <div className={'parallax '+className} onPointerMove={onMove} onPointerLeave={()=>{mx.set(0);my.set(0);}}>
    <motion.div style={{x,y}}>{children}</motion.div>
  </div>;
}

/** Animated count-up. Handles values like "4x" or "60-Min". */
export function Counter({value, duration=1.4, className=''}:{value:string; duration?:number; className?:string}){
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref,{once:true,margin:'-10% 0px'});
  const m = /^(\D*)(\d+)(.*)$/.exec(value);
  const [n,setN] = useState(m?0:null);
  useEffect(()=>{
    if(!m||!inView) return;
    if(reduced()){ setN(Number(m[2])); return; }
    const c = animate(0, Number(m[2]), {duration, ease:[0.2,0.7,0.2,1], onUpdate:v=>setN(Math.round(v))});
    return ()=>c.stop();
  },[inView]);
  return <span ref={ref} className={className}>{m ? `${m[1]}${n ?? 0}${m[3]}` : value}</span>;
}

/** Thin scroll-progress bar. */
export function ScrollProgress(){
  const [p,setP] = useState(0);
  useEffect(()=>{
    const h=()=>{const d=document.documentElement; const max=d.scrollHeight-innerHeight; setP(max>0?d.scrollTop/max:0);};
    h(); window.addEventListener('scroll',h,{passive:true}); window.addEventListener('resize',h);
    return ()=>{window.removeEventListener('scroll',h); window.removeEventListener('resize',h);};
  },[]);
  return <div className="scroll-progress" aria-hidden="true"><i style={{transform:`scaleX(${p})`}}/></div>;
}

/** Continuously moving keyword ticker. */
export function Ticker({items, className=''}:{items:string[]; className?:string}){
  const row = [...items,...items];
  return <div className={`ticker ${className}`} aria-label={items.join(', ')}>
    <div className="ticker-track">
      {row.map((t,i)=><span key={i} className="ticker-item">{t}<b className="ticker-dot" aria-hidden="true">✦</b></span>)}
    </div>
  </div>;
}

/** Adds staggered entrance reveals to elements that do not use the framer Reveal component. */
export function useAutoReveal(key:string){
  useEffect(()=>{
    if(reduced()) return;
    const sel='.svc-jump-in, .svc-grads>.about-head, .blog-news-in, .post-head, .post-cover, .post-body, .contact-info, .contact-form, .contact-cta>div, .about-cta-copy, .about-org, .svc-list>.svc-anchor, .blog-list>.bcard, .foot-contact, .foot-bottom, .hero-cards, .chapter';
    const els=[...document.querySelectorAll<HTMLElement>(sel)];
    const io=new IntersectionObserver((es)=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in'); io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
    els.forEach((el,i)=>{ if(el.classList.contains('in')) return; el.classList.add('rv'); if(el.parentElement) el.style.setProperty('--i',String(Math.min(i,6))); io.observe(el); });
    return ()=>io.disconnect();
  },[key]);
}

export {motion};
