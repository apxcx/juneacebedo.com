import {useEffect, useState} from 'react';
import {AnimatePresence} from 'framer-motion';
import Nav from './components/Nav';
import {Hero, FeaturedCarousel, PortraitBanner, PillarSplit, AuthorityBlue, StoryBlock, CoachingAdvice} from './components/Top';
import {Results, EventBanner, Coaching, Catalog, Insights, VideoSection, FinalCta, Footer} from './components/Bottom';
import AboutPage from './components/AboutPage';
import {Modal, type ModalState, scrollToId} from './components/ui';
import {usePath} from './router';
import {CalendarDays} from 'lucide-react';

export default function App(){
  const [modal,setModal]=useState<ModalState>(null);
  const path=usePath();
  const about=path.replace(/\/+$/,'')==='/about';
  useEffect(()=>{
    if(about){window.scrollTo(0,0);document.title='About Dr. June Acebedo | NLP Master Trainer & Master Coach';return;}
    document.title='June Acebedo | NLP Master Trainer & Master Coach';
    if(window.location.hash){const id=window.location.hash.slice(1);setTimeout(()=>scrollToId(id),120);}
  },[about,path]);
  return <>
    <Nav page={about?'about':'home'} onBook={()=>setModal({kind:'clarity'})} onInquire={name=>setModal({kind:'program',name})}/>
    {about
      ? <AboutPage onBook={setModal}/>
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
    <Footer goTo={about?(id)=>{window.location.href='/'+'#'+id}:undefined} onBook={setModal}/>
    <AnimatePresence>{modal&&<Modal state={modal} close={()=>setModal(null)}/>}</AnimatePresence>
    <button className="sticky-cta" onClick={()=>setModal({kind:'clarity'})}><CalendarDays size={16}/> Book a clarity session</button>
  </>;
}
