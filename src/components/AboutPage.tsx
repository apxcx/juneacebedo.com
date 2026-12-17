import {motion} from 'framer-motion';
import {ArrowRight, Check, CalendarDays} from 'lucide-react';
import {Reveal, type ModalState} from './ui';
import {goHome, navigate} from '../router';
import {certifications} from '../data/juneAcebedoData';

const chapters = [
  {
    n:'01', key:'ordinary', title:'Ordinary and mediocre',
    body:[
      'Growing up, I didn’t know what I really wanted to be in life. I just settled for what was available, and that was to continue our family’s legacy as an optometrist.',
      'I didn’t grow up with solid mentors. Even my parents had it rough because of the financial challenges they had to face early on.',
      'So how would I survive? I just went with the flow. I drifted through life.',
    ],
    line:'Are you the same? You’re not alone.',
  },
  {
    n:'02', key:'enough', title:'Enough was enough',
    body:[
      'Not knowing who I was, and what I was truly meant to do, wasn’t a great experience. That went on for almost 27 years, until finally I had enough.',
      'As an employee I met many different kinds of people. Along the way I met successful individuals, and read about many more.',
      'What struck me most was that most of them weren’t rich when they started. They literally went from rags to riches. If they can make it, why can’t I? We all have the same 24 hours a day. There must be a process they knew about, and I wanted to learn it.',
    ],
  },
  {
    n:'03', key:'search', title:'Reading my way forward',
    body:[
      'I read a ton of books on self-development and applied the principles in my life. Some worked and some were just okay. But those that worked helped me take the first steps toward changing my life.',
      'After a couple of years, I broke free and created my own legacy. I became an entrepreneur and built different businesses.',
      'But something was missing. I still felt empty inside. How could I truly live a fulfilled life?',
    ],
  },
];

const logos:Record<string,string>={'ABNLP':'abnlp','TLT':'tlt','ABH':'abh','NLP Coach':'nlpcoach'};
const turned = [
  'My income increased year to year.',
  'My relationship with my family became better.',
  'My relationship with myself grew stronger.',
  'I finally experienced what it means to forgive and forget.',
  'I focused on what I wanted, and got the results to back it up.',
  'I became the best, because that’s what I set out to be.',
];

export default function AboutPage({onBook}:{onBook:(s:ModalState)=>void}){
  return <main className="about-page">
    <section className="about-hero">
      <div className="about-hero-in">
        <motion.div className="about-copy" initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.6,ease:[0.2,0.7,0.2,1]}}>
          <span className="eyebrow light">About Dr. June Acebedo</span>
          <h1>Success has never been my cup of tea.</h1>
          <p>I help you overcome your self-doubts and fears, develop your self-confidence, and be the <em>HERO</em> of your life.</p>
          <div className="about-hero-cta">
            <button className="btn white" onClick={()=>onBook({kind:'clarity'})}>Book a discovery session</button>
            <button className="link-arrow light" onClick={()=>navigate('/services')}>Our services <ArrowRight size={14}/></button>
          </div>
        </motion.div>
        <motion.div className="about-portrait" initial={{opacity:0,scale:1.04}} animate={{opacity:1,scale:1}} transition={{duration:.8}} role="img" aria-label="Dr. June Acebedo"/>
      </div>
    </section>

    <section className="about-story">
      <Reveal className="about-intro"><p className="about-lead">For most of my life, success wasn’t something I understood. This is how I found it, and what it can mean for you.</p></Reveal>
      {chapters.map(ch=><Reveal key={ch.key} className="chapter">
        <div className="chapter-n">{ch.n}</div>
        <div className="chapter-body">
          <h2>{ch.title}</h2>
          {ch.body.map(p=><p key={p}>{p}</p>)}
          {ch.line&&<p className="chapter-line">{ch.line}</p>}
        </div>
      </Reveal>)}
    </section>

    <section className="about-pull">
      <Reveal><p className="pull-q">“Success is possible!”</p><p className="pull-s">I kept saying it to myself. Then I proved it.</p></Reveal>
    </section>

    <section className="about-discovery">
      <Reveal className="about-head"><span className="eyebrow blue">The turning point</span><h2>It wasn’t until I discovered NLP, Time Line Therapy® and Hypnotherapy.</h2>
        <p>It was all inside me all along. My way of thinking was wrong. I grew up with the wrong mindset and strategies, and my parents didn’t know any better either. What they learned, they also installed in me.</p></Reveal>
      <div className="disc-grid">
        <Reveal className="disc-card"><span>NLP</span><h3>Neuro-Linguistic Programming</h3><p>I learned what the blocks in my life were, and how to change the way I think for the better.</p></Reveal>
        <Reveal className="disc-card" delay={.08}><span>TLT</span><h3>Time Line Therapy®</h3><p>I found a method to finally release the negative emotions that had been dragging me down.</p></Reveal>
        <Reveal className="disc-card" delay={.16}><span>HYPNOTHERAPY</span><h3>Hypnotherapy</h3><p>I asked the right questions, handled my inner conflicts, and turned the page on old stories.</p></Reveal>
      </div>
    </section>

    <section className="about-turn">
      <div className="turn-in">
        <Reveal className="turn-copy"><span className="eyebrow light">What happened next</span><h2>My life took a 180-degree turn.</h2>
          <ul className="turn-list">{turned.map(t=><li key={t}><Check size={18}/>{t}</li>)}</ul></Reveal>
        <Reveal className="turn-photo" delay={.1}/>
      </div>
    </section>

    <section className="about-creds">
      <Reveal className="about-head"><span className="eyebrow blue">Credentials</span><h2>Certified by the boards that set the standard.</h2></Reveal>
      <div className="certs about-certs">{certifications.map(c=><div className="cert" key={c.abbr}>{logos[c.abbr]?<img className="cert-logo" src={`/assets/logo-${logos[c.abbr]}.png`} alt={c.abbr} loading="lazy"/>:<span className="cert-badge">{c.abbr}</span>}<div><b>{c.name}</b><span>{c.role}</span></div></div>)}</div>
      <Reveal className="creds-note">
        <p>I’m currently in the 5-year Master NLP Trainer Program together with select NLP Trainers worldwide, and I’m the only Filipino Certified NLP Trainer from the Philippines certified by the American Board of Neuro-Linguistic Programming.</p>
        <p>I’m also the first and only Filipino Certified Time Line Therapy® Trainer, a Certified NLP Coach Trainer, and a Certified Hypnotherapy Trainer.</p>
      </Reveal>
    </section>

    <section className="about-org">
      <Reveal><span className="eyebrow blue">For organizations</span><h2>This isn’t only for individuals. It works for organizations too.</h2>
        <p>Imagine a thriving organization where all your employees are content, happy, and at the same time super productive. What would that do for you, or for your organization?</p>
        <button className="btn blue" onClick={()=>onBook({kind:'program',name:'Mind Unlocked Training & Consultancy'})}>Talk to Dr. June about your team</button></Reveal>
    </section>

    <section className="about-cta">
      <div className="about-cta-photo"/><div className="about-cta-shade"/>
      <Reveal className="about-cta-copy"><h2>Let me help you become the best version of yourself.</h2>
        <p>Take the first step and change your life. Let me help you overcome your self-doubts, develop your self-confidence, and be the hero of your life.</p>
        <button className="btn white" onClick={()=>onBook({kind:'clarity'})}><CalendarDays size={16}/> Book a discovery session</button></Reveal>
    </section>
  </main>;
}
