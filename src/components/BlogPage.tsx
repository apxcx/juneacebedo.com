import {motion} from 'framer-motion';
import {ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, Clock, Share2, ExternalLink, Play} from 'lucide-react';
import {Reveal, type ModalState} from './ui';
import {navigate} from '../router';
import {posts, getPost, fmtDate, type Post} from '../data/blog';

const bold=(t:string)=>t.split(/\*\*(.+?)\*\*/g).map((s,i)=>i%2?<strong key={i}>{s}</strong>:s);
const readMin=(p:Post)=>Math.max(2,Math.round(p.body.join(' ').split(' ').length/200));
const dateLabel=(p:Post)=>p.iso==='2023-01-03'?p.date:fmtDate(p.iso);

function Cta({onBook}:{onBook:(s:ModalState)=>void}){
  return <section className="about-cta">
    <div className="about-cta-photo"/><div className="about-cta-shade"/>
    <Reveal className="about-cta-copy"><h2>If it helped me and thousands of people out there, it will help you too.</h2>
      <p>Let me help you overcome your self-doubts, develop your self-confidence, and be the hero of your life.</p>
      <button className="btn white" onClick={()=>onBook({kind:'clarity'})}><CalendarDays size={16}/> Book a discovery session</button></Reveal>
  </section>;
}

function Card({p,i,feature}:{p:Post;i:number;feature?:boolean}){
  return <Reveal delay={i*.07} className={feature?'bcard bcard--feature':'bcard'}>
    <button className="bcard-hit" onClick={()=>navigate('/blog/'+p.slug)} aria-label={'Read: '+p.title}>
      <div className="bcard-img" style={{backgroundImage:`url(${p.image})`,backgroundPosition:p.imagePos||'center'}}/>
      <div className="bcard-body">
        <span className="bcard-meta"><span>NLP</span>{dateLabel(p)} · {readMin(p)} min read</span>
        <h3>{p.title}</h3>
        <p>{p.excerpt}</p>
        <span className="bcard-more">Read the story <ArrowRight size={15}/></span>
      </div>
    </button>
  </Reveal>;
}

export function BlogIndex({onBook}:{onBook:(s:ModalState)=>void}){
  const featured=posts[1];const rest=[posts[0],...posts.slice(2)];
  return <main className="blog-page">
    <section className="about-hero blog-hero">
      <div className="about-hero-in blog-hero-in">
        <motion.div className="about-copy" initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.6,ease:[0.2,0.7,0.2,1]}}>
          <span className="eyebrow light">The Blog</span>
          <h1>Unleash the power of your mind.</h1>
          <p>Stories, lessons and real results from Neuro-Linguistic Programming, Time Line Therapy® and Hypnotherapy.</p>
          <div className="about-hero-cta">
            <button className="btn white" onClick={()=>onBook({kind:'clarity'})}>Book a discovery session</button>
            <button className="link-arrow light" onClick={()=>navigate('/services')}>Our services <ArrowRight size={14}/></button>
          </div>
        </motion.div>
        <motion.div className="blog-hero-photo" initial={{opacity:0,scale:1.04}} animate={{opacity:1,scale:1}} transition={{duration:.8}} role="img" aria-label="Dr. June Acebedo"/>
      </div>
    </section>

    <section className="blog-list">
      <Reveal className="blog-feature"><Card p={featured} i={0} feature/></Reveal>
      <div className="blog-grid">{rest.map((p,i)=><Card key={p.slug} p={p} i={i+1}/>)}</div>
    </section>

    <section className="blog-news">
      <Reveal className="blog-news-in">
        <div><span className="eyebrow blue">New stories soon</span><h2>Get the next article in your inbox.</h2></div>
        <form className="news news--big" onSubmit={e=>{e.preventDefault();(e.currentTarget.querySelector('button') as HTMLButtonElement).textContent='Not connected yet'}}>
          <input type="email" required placeholder="Your email address" aria-label="Your email address"/><button type="submit">Notify me <ArrowUpRight size={16}/></button>
        </form>
      </Reveal>
    </section>

    <Cta onBook={onBook}/>
  </main>;
}

export function BlogPost({slug,onBook}:{slug:string;onBook:(s:ModalState)=>void}){
  const p=getPost(slug);
  if(!p) return <BlogNotFound/>;
  const others=posts.filter(o=>o.slug!==p.slug).slice(0,3);
  const share=encodeURIComponent(window.location.origin+'/blog/'+p.slug);
  return <main className="blog-page">
    <article className="post">
      <div className="post-head">
        <button className="post-back" onClick={()=>navigate('/blog')}><ArrowLeft size={16}/> All articles</button>
        <span className="eyebrow blue">NLP</span>
        <h1>{p.title}</h1>
        <div className="post-meta"><span>{dateLabel(p)}</span><span><Clock size={14}/> {readMin(p)} min read</span><span>By Dr. June Acebedo</span></div>
      </div>
      <motion.div className="post-cover" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:.5}} style={{backgroundImage:`url(${p.image})`,backgroundPosition:p.imagePos||'center'}} role="img" aria-label={p.title}/>
      <div className="post-body">
        {p.body.map((t,i)=><p key={i}>{bold(t)}</p>)}
        {p.youtube&&<div className="post-video"><iframe src={`https://www.youtube.com/embed/${p.youtube}`} title={p.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen loading="lazy"/></div>}
        {p.fbLive&&<a className="post-fblive" href={p.fbLive} target="_blank" rel="noreferrer"><ExternalLink size={16}/> Watch the full video on Facebook</a>}
        <div className="post-share"><span>Share</span><a href={'https://www.facebook.com/sharer/sharer.php?u='+share} target="_blank" rel="noreferrer" aria-label="Share on Facebook"><Share2 size={18}/></a></div>
        <div className="post-cta">
          <p>If you want to learn more about Neuro-Linguistic Programming and become a Certified NLP Practitioner, let’s connect!</p>
          <button className="btn blue" onClick={()=>onBook({kind:'clarity'})}><CalendarDays size={16}/> Book a discovery session</button>
        </div>
      </div>
    </article>
    <section className="blog-more">
      <div className="blog-more-in"><h2>More articles</h2><div className="blog-grid">{others.map((o,i)=><Card key={o.slug} p={o} i={i}/>)}</div></div>
    </section>
    <Cta onBook={onBook}/>
  </main>;
}

function BlogNotFound(){
  return <main className="blog-page blog-404"><h1>Article not found</h1><p>That article may have moved.</p><button className="btn blue" onClick={()=>navigate('/blog')}>Back to the blog</button></main>;
}
