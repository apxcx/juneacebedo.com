import {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'framer-motion';
import Nav from './components/Nav';
import {Hero, FeaturedCarousel, PortraitBanner, PillarSplit, AuthorityBlue, StoryBlock, CoachingAdvice} from './components/Top';
import {Results, EventBanner, Coaching, Catalog, Insights, VideoSection, FinalCta, Footer} from './components/Bottom';
import AboutPage from './components/AboutPage';
import ServicesPage from './components/ServicesPage';
import {Modal, type ModalState, scrollToId} from './components/ui';
import {usePath, goSection, takeScroll} from './router';
import {CalendarDays} from 'lucide-react';

export default function App(){
  const [modal,setModal]=useState<ModalState>(null);
  const path=usePath();
  const clean=path.replace(/\/+$/,'');
  const about=clean==='/about';const services=clean==='/services';const sub=about||services;
  useEffect(()=>{
    const id=takeScroll() ?? (window.location.hash?window.location.hash.slice(1):null);
    if(sub){const h=window.location.hash.slice(1);window.scrollTo(0,0);
      document.title=about?'About Dr. June Acebedo | NLP Master Trainer & Master Coach':'Our Services | Dr. June Acebedo, NLP Master Trainer & Master Coach';
      if(h){[80,400,1000,1800].forEach(t=>setTimeout(()=>scrollToId(h,true,160),t));}
      return;}
    document.title='June Acebedo | NLP Master Trainer & Master Coach';
    if(id){[60,400,900,1500,2200].forEach(t=>setTimeout(()=>scrollToId(id,true),t));if(document.readyState!=='complete')window.addEventListener('load',()=>setTimeout(()=>scrollToId(id,true),50),{once:true});}
  },[sub,about,path]);
  return <>
    <Nav page={sub?(about?'about':'services'):'home'} onBook={()=>setModal({kind:'clarity'})} onInquire={name=>setModal({kind:'program',name})}/>
    <motion.div key={sub?clean:'home'} initial={{opacity:0}} animate={{opacity:1}} transition={{duration:.3}}>
    {about
      ? <AboutPage onBook={setModal}/>
      : services ? <ServicesPage onBook={setModal}/>
      : <main>
          <Hero onBook={setModal}/>
          <FeaturedCarousel onInquire={name=>setModal({kind:'program',name})}/>
          <PortraitBanner/>
          <PillarSplit/>
          <CoachingAdvice onBook={()=>setModal({kind:'clarity'})}/>
          <AuthorityBlue/>
          <StoryBlock/>
          <Results/>
          <EventBanner onBook={setModal}/>
          <Coaching onBook={setModal}/>
          <Catalog onInquire={name=>setModal({kind:'program',name})}/>
          <Insights/>
          <VideoSection/>
          <FinalCta onBook={setModal}/>
        </main>}
    </motion.div>
    <Footer goTo={sub?goSection:undefined} onBook={setModal}/>
    <AnimatePresence>{modal&&<Modal state={modal} close={()=>setModal(null)}/>}</AnimatePresence>
    <button className="sticky-cta" onClick={()=>setModal({kind:'clarity'})}><CalendarDays size={16}/> Book a clarity session</button>
  </>;
}
