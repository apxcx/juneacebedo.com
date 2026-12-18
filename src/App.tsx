import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import Nav from './components/Nav';
import {Hero, FeaturedCarousel, PortraitBanner, PillarSplit, AuthorityBlue, StoryBlock, CoachingAdvice} from './components/Top';
import {Results, EventBanner, Coaching, Catalog, Insights, VideoSection, FinalCta, Footer} from './components/Bottom';
import AboutPage from './components/AboutPage';
import ServicesPage from './components/ServicesPage';
import {BlogIndex, BlogPost} from './components/BlogPage';
import ContactPage from './components/ContactPage';
import {Modal, type ModalState, scrollToId} from './components/ui';
import {usePath, goSection, takeScroll} from './router';
import {CalendarDays} from 'lucide-react';
import {ScrollProgress, Ticker, useAutoReveal} from './components/Motion';
import {bookingUrl} from './data/juneAcebedoData';

export default function App(){
  const [modal,setModal]=useState<ModalState>(null);
  const book=(s:ModalState)=>{ if(s&&s.kind==='clarity'){ window.open(bookingUrl,'_blank','noopener'); return; } setModal(s); };
  const path=usePath();
  useAutoReveal(path);
  const clean=path.replace(/\/+$/,'');
  const about=clean==='/about';const services=clean==='/services';const blog=clean==='/blog'||clean.startsWith('/blog/');const contact=clean==='/contact';const sub=about||services||blog||contact;
  const postSlug=clean.startsWith('/blog/')?clean.slice(6):null;
  const view: 'home'|'about'|'services'|'blog'|'contact'=about?'about':services?'services':blog?'blog':contact?'contact':'home';
  useEffect(()=>{
    const id=takeScroll() ?? (window.location.hash?window.location.hash.slice(1):null);
    if(sub){const h=window.location.hash.slice(1);window.scrollTo(0,0);
      document.title={about:'About Dr. June Acebedo | NLP Master Trainer & Master Coach',services:'Our Services | Dr. June Acebedo, NLP Master Trainer & Master Coach',blog:'Blog | Dr. June Acebedo, NLP Master Trainer & Master Coach',contact:'Contact | Dr. June Acebedo, NLP Master Trainer & Master Coach'}[view as 'about'|'services'|'blog'|'contact'] ?? 'June Acebedo';
      if(h){[80,400,1000,1800].forEach(t=>setTimeout(()=>scrollToId(h,true,160),t));}
      return;}
    document.title='June Acebedo | NLP Master Trainer & Master Coach';
    if(id){[60,400,900,1500,2200].forEach(t=>setTimeout(()=>scrollToId(id,true),t));if(document.readyState!=='complete')window.addEventListener('load',()=>setTimeout(()=>scrollToId(id,true),50),{once:true});}
  },[sub,view,path]);
  return <>
    <ScrollProgress/>
    <Nav page={view} onBook={()=>book({kind:'clarity'})} onInquire={name=>setModal({kind:'program',name})}/>
    <motion.div key={clean||'home'} className="page-enter" initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{duration:.5,ease:[0.2,0.7,0.2,1]}}>
    {about
      ? <AboutPage onBook={book}/>
      : services ? <ServicesPage onBook={book}/>
      : blog ? (postSlug? <BlogPost slug={postSlug} onBook={book}/> : <BlogIndex onBook={book}/>)
      : contact ? <ContactPage onBook={book}/>
      : <main>
          <Hero onBook={book}/>
          <Ticker items={['Mindset','Self-Mastery','Leadership','Career & Business','Relationships','Emotional Freedom','Fulfillment']}/>
          <FeaturedCarousel onInquire={name=>setModal({kind:'program',name})}/>
          <PortraitBanner/>
          <PillarSplit/>
          <CoachingAdvice onBook={()=>book({kind:'clarity'})}/>
          <AuthorityBlue/>
          <StoryBlock/>
          <Results/>
          <EventBanner onBook={book}/>
          <Coaching onBook={book}/>
          <Catalog onInquire={name=>setModal({kind:'program',name})}/>
          <Insights/>
          <VideoSection/>
          <FinalCta onBook={book}/>
        </main>}
    </motion.div>
    <Footer goTo={sub?goSection:undefined} onBook={book}/>
    <AnimatePresence>{modal&&<Modal state={modal} close={()=>setModal(null)}/>}</AnimatePresence>
    <a className="sticky-cta" href={bookingUrl} target="_blank" rel="noreferrer"><CalendarDays size={16}/> Book a clarity session</a>
  </>;
}
