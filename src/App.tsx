import {useState} from 'react';
import {AnimatePresence} from 'framer-motion';
import Nav from './components/Nav';
import {Hero, FeaturedCarousel, PortraitBanner, PillarSplit, AuthorityBlue, StoryBlock, CoachingAdvice} from './components/Top';
import {Results, EventBanner, Coaching, Catalog, Insights, VideoSection, FinalCta, Footer} from './components/Bottom';
import {Modal, type ModalState} from './components/ui';
import {CalendarDays} from 'lucide-react';

export default function App(){
  const [modal,setModal]=useState<ModalState>(null);
  return <>
    <Nav onBook={()=>setModal({kind:'clarity'})} onInquire={name=>setModal({kind:'program',name})}/>
    <main>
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
    </main>
    <Footer onBook={setModal}/>
    <AnimatePresence>{modal&&<Modal state={modal} close={()=>setModal(null)}/>}</AnimatePresence>
    <button className="sticky-cta" onClick={()=>setModal({kind:'clarity'})}><CalendarDays size={16}/> Book a clarity session</button>
  </>;
}
