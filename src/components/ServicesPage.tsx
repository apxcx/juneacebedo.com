import {motion} from 'framer-motion';
import {ArrowRight, Check, CalendarDays} from 'lucide-react';
import {Reveal, type ModalState} from './ui';
import {goHome} from '../router';
import {bookingUrl} from '../data/juneAcebedoData';

type Svc = {
  n:string; key:string; short:string; title:string;
  qs?:string[]; lead?:string; body:string[]; learn?:string[];
  facts:string[]; photo:string; cta:string;
};

const services:Svc[] = [
  {
    n:'01', key:'coaching', short:'One-on-one coaching', title:'One-on-one Performance Coaching',
    qs:[
      'Do you feel alone in your journey?',
      'Do you have self-doubts, fears and other negative emotions that are holding you back?',
      'Do you feel that you are destined for more but couldn’t seem to figure out what’s holding you back?',
    ],
    lead:'Let’s work together and let me help you break free from all the walls that were keeping you back from truly experiencing your purpose and mission.',
    body:[
      'One-on-one coaching is a personal and intimate process where I will personally help you discover yourself and what has been preventing you from living the life that you want, using state of the art Neuro-Linguistic Programming techniques, Time Line Therapy® and Hypnotherapy.',
      'A coach will help you uncover your blind spots: those areas, beliefs, programs and strategies about yourself that no matter how hard you try, you just can’t seem to figure out. The areas responsible for your situation right now.',
      'Each session is around 2 hours, and it usually takes around 6–7 sessions to really help you uncover who you are and change what needs to be changed in your life.',
    ],
    learn:[
      'Operate at your peak performance in all areas of your life.',
      'Reach your goals while letting go of all the negative emotions, limiting beliefs and inner conflicts that have been holding you back.',
      'Experience how it truly feels to “Forgive and Forget.”',
    ],
    facts:['Around 2 hours per session','6–7 sessions','Only 3 clients per month'],
    photo:'/assets/june-coach.jpg', cta:'Book a discovery session',
  },
  {
    n:'02', key:'power2change', short:'Power2Change seminar', title:'Power2Change Life Transformation Seminar',
    qs:[
      'Do you want to experience change with other people?',
      'Do you have a goal that you want to crush but something’s holding you back?',
      'Are your mind programs and software giving you results that you’re not satisfied with?',
    ],
    lead:'Time to let it go and take the first steps towards change! Join us in our one of a kind life transformation seminar.',
    body:[
      'The first of its kind in the Philippines. I’m the only trainer certified to conduct this seminar in the Philippines.',
      'This program has been in the US and Australia.',
    ],
    learn:[
      'Learn powerful mindsets that will help you change your life and results.',
      'Learn how to build rapport and communicate effectively with others.',
      'Learn how to be in a winning state using the WIN EFFECT!',
      'Learn the 5-step sales process that you can apply in your day to day life.',
      'Discover the process to finally let go of negative emotions like anger, sadness, fear and guilt.',
      'Discover the process to let go of your limiting beliefs.',
      'Set your goals in your mind that you will completely crush!',
      'And so much more!',
    ],
    facts:['Seminar','First of its kind in the Philippines','US & Australia program'],
    photo:'/assets/p2c-1.jpg', cta:'Ask about dates',
  },
  {
    n:'03', key:'practitioner', short:'NLP Practitioner', title:'ABNLP Approved Neuro-Linguistic Programming Practitioner Certification Program',
    qs:[
      'Do you want to have the tools to truly become the leader in your industry and in your life?',
      'Do you want to be the expert in what you do?',
    ],
    lead:'2 weeks is enough to change your life! Neuro-Linguistic Programming is the study of excellence.',
    body:[
      'It is a model of communication that leaves behind a trail of techniques towards achieving the life that you really want.',
      'Neuro comes from our 5 senses: visual, auditory, kinesthetic, olfactory and gustatory. Linguistic are the labels that we put on our experiences in life: the pictures, sounds, feelings, taste and smell, and our self-talk. Programming are our inner mental programs, or the mental programs and beliefs of others, that help us achieve our desired outcomes and goals in life.',
      'It breaks down excellence into different processes that we can all learn and apply in our lives. When you study with us, you get to be certified under the American Board of Neuro-Linguistic Programming, the Gold Standard in NLP. Be part of our growing community worldwide and connect with fellow ABNLP NLP Practitioners.',
    ],
    learn:[
      'Presuppositions of NLP', 'Themes', 'Hierarchy of Ideas', 'Rapport', 'Effective Communication',
      'Meta model', 'Milton model', 'Submodalities: Like to Dislike, Belief Change, Swish Pattern',
      'Anchoring: how to create a resource anchor, collapse anchor, chaining anchors',
      'Eye patterns', 'Strategy elicitation', 'Parts integration', 'And a whole lot more…',
    ],
    facts:['130 hours incl. pre-study','Online via Zoom, 6 days','Max 25 students per batch','1 batch per quarter'],
    photo:'/assets/stage-1.jpg', cta:'Book a discovery session',
  },
  {
    n:'04', key:'three-in-one', short:'3-in-1 Practitioner', title:'3 in 1 Time Line Therapy®, Hypnotherapy and NLP Coach Practitioner Certification',
    qs:[
      'Do you have the passion to help others?',
      'Do you want a business where you decide your working hours and take in only a handful of clients per month?',
    ],
    lead:'You’re already an ABNLP Certified NLP Practitioner. What next? Help others the right way, with the right tools.',
    body:[
      'Our intention might be good, but without the proper training you might be causing more harm than good. Time Line Therapy® was created by Tad James in the early 80’s and has helped thousands of individuals release their negative emotions and limiting beliefs. It is content free: as coaches, we don’t need to know what the client is remembering or processing, which gives them the peace of mind and confidentiality they want.',
      'In less than 2 hours, clients let go of negative emotions they have been holding on to for decades, as long as they surrender to the process and commit 100%.',
      'You also get certified in Hypnotherapy under the American Board of Hypnotherapy, and in NLP Coach Certification approved and recognized by the ABNLP Coaching Division. With your Practitioner certification, that’s 4 certifications to fully equip you to become the best in the industry.',
    ],
    learn:[
      'Letting go of major negative emotions: anger, sadness, fear, hurt and guilt',
      'Letting go of limiting beliefs', 'Change your Time Line', 'Letting go of phobias',
      'How to overcome anxiety', 'Setting goals in your future',
      'Hypnosis: Ericksonian script, pendulum, the pre-talk, convincers and more',
      'The right flow for powerful coaching sessions',
    ],
    facts:['Time Line Therapy® Association','American Board of Hypnotherapy','ABNLP Coaching Division','Twice a year, 6 days online'],
    photo:'/assets/hypno-2.jpg', cta:'Book a discovery session',
  },
  {
    n:'05', key:'master', short:'4-in-1 Master Practitioner', title:'4 in 1 NLP, Time Line Therapy®, Hypnotherapy and NLP Coach Master Practitioner Certification',
    qs:['Be among the elite!'],
    lead:'16 days of transformation to completely seal your credibility and have solid tools for change.',
    body:[
      'Learn how to conduct a full breakthrough session with your client and experience that change in your own life.',
    ],
    learn:[
      'Modeling', '4-mat system', 'How to deliver effectively to groups', 'Quantum Linguistics', 'Meta Programs',
      'Milton model', 'Values and values hierarchy', 'Elman script', 'Pendulum for increased metabolism',
      'Deepening techniques', 'Convincers', 'Drop down through technique', 'Pain paradigm',
      'Past life regression', 'Blow out technique', 'Tasking for coaching', 'And so much more!',
    ],
    facts:['16 days','ABNLP · TLT · ABH · NLP Coach'],
    photo:'/assets/june-stage.jpg', cta:'Book a discovery session',
  },
  {
    n:'06', key:'mind-unlocked', short:'Mind Unlocked', title:'Mind Unlocked NLP Training and Consultancy',
    qs:['For organizations and teams'],
    lead:'Imagine a thriving organization where all your employees are content, happy, and at the same time super productive. What would that do for you, or for your organization?',
    body:[
      'Mind Unlocked brings Neuro-Linguistic Programming training and consultancy to companies and groups, so the same tools that changed the lives of my clients can work for your team.',
    ],
    facts:['Training & consultancy','For companies and teams'],
    photo:'/assets/placeholder-mind-unlocked.svg', cta:'Talk to Dr. June about your team',
  },
];

const grads = [
  {img:'/assets/randi.jpg', name:'Dr. Randi “Arbs” Ponciano'},
  {img:'/assets/mayella.jpg', name:'Dr. Mayella'},
  {img:'/assets/angelica.jpg', name:'Angelica'},
  {img:'/assets/p2c-2.jpg', name:'Power2Change participants'},
];

export default function ServicesPage({onBook}:{onBook:(s:ModalState)=>void}){
  const act=(s:Svc)=> s.key==='power2change'||s.key==='mind-unlocked'
    ? onBook({kind:'program',name:s.title})
    : onBook({kind:'clarity'});
  return <main className="svc-page">
    <section className="about-hero svc-hero">
      <div className="about-hero-in">
        <motion.div className="about-copy" initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.6,ease:[0.2,0.7,0.2,1]}}>
          <span className="eyebrow light">Our Services</span>
          <h1><span>Break free from the walls</span><span>that were keeping you back.</span></h1>
          <p>One-on-one coaching, life-changing seminars, and ABNLP-approved NLP certifications, all led by Dr. June Acebedo.</p>
          <div className="about-hero-cta">
            <button className="btn white" onClick={()=>onBook({kind:'clarity'})}>Book a discovery session</button>
            <button className="link-arrow light" onClick={()=>goHome('about')}>About June <ArrowRight size={14}/></button>
          </div>
        </motion.div>
        <motion.div className="about-portrait svc-portrait" initial={{opacity:0,scale:1.04}} animate={{opacity:1,scale:1}} transition={{duration:.8}} role="img" aria-label="Dr. June Acebedo"/>
      </div>
    </section>

    <nav className="svc-jump" aria-label="Services"><div className="svc-jump-in">
      {services.map(s=><a key={s.key} href={'#svc-'+s.key}>{s.n}. {s.short}</a>)}
    </div></nav>

    <section className="svc-list">
      {services.map((s,i)=><div key={s.key} id={'svc-'+s.key} className="svc-anchor"><Reveal className={'svc'+(i%2?' svc--flip':'')}>
        <div className="svc-media"><div className="svc-photo" role="img" aria-label={s.title} style={{backgroundImage:`url(${s.photo})`}}/>
          <ul className="svc-facts">{s.facts.map(f=><li key={f}>{f}</li>)}</ul></div>
        <div className="svc-copy">
          <span className="svc-n">Service {s.n}</span>
          <h2>{s.title}</h2>
          {s.qs&&<div className="svc-qs">{s.qs.map(q=><p key={q}>{q}</p>)}</div>}
          <p className="svc-lead">{s.lead}</p>
          {s.body.map(b=><p key={b}>{b}</p>)}
          {s.learn&&<div className="svc-learn"><h3>You’ll learn</h3><ul>{s.learn.map(l=><li key={l}><Check size={16}/>{l}</li>)}</ul></div>}
          {s.cta==='Ask about dates'||s.cta==='Talk to Dr. June about your team'
            ? <a className="btn blue" href={bookingUrl} target="_blank" rel="noreferrer">{s.cta}</a>
            : <button className="btn blue" onClick={()=>act(s)}>{s.cta==='Book a discovery session'&&<CalendarDays size={16}/>}{s.cta}</button>}
        </div>
      </Reveal></div>)}
    </section>

    <section className="svc-grads">
      <Reveal className="about-head"><span className="eyebrow blue">Graduates</span><h2>Be part of our growing community.</h2>
        <p>All our graduates are affiliated with our company, and they get to be featured once they get certified. Connect with like-minded individuals and share your journey of success.</p></Reveal>
      <div className="grad-grid">{grads.map((g,i)=><Reveal key={g.name} className="grad" delay={i*.06}><div className="grad-photo" style={{backgroundImage:`url(${g.img})`}} role="img" aria-label={g.name}/><span>{g.name}</span></Reveal>)}</div>
    </section>

    <section className="about-cta">
      <div className="about-cta-photo"/><div className="about-cta-shade"/>
      <Reveal className="about-cta-copy"><h2>If you’re ready for the next step, let’s connect.</h2>
        <p>Book a discovery session and let me help you overcome your self-doubts, develop your self-confidence, and be the hero of your life.</p>
        <button className="btn white" onClick={()=>onBook({kind:'clarity'})}><CalendarDays size={16}/> Book a discovery session</button></Reveal>
    </section>
  </main>;
}
