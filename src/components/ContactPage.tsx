import {useState} from 'react';
import {motion} from 'framer-motion';
import {ArrowRight, CalendarDays, MessageCircle, Mail, MapPin, Phone, Send, Check} from 'lucide-react';
import {Reveal, type ModalState} from './ui';
import {navigate} from '../router';
import {bookingUrl} from '../data/juneAcebedoData';

const phone='09190999067';
const email='juneacebedo@juneacebedo.com';
const address='No. 56 Quezon St., Arevalo, Iloilo City';
const mapSrc='https://maps.google.com/maps?q=Quezon%20Street%2C%20Arevalo%2C%20Iloilo%20City&z=15&output=embed';

export default function ContactPage({onBook}:{onBook:(s:ModalState)=>void}){
  const [f,setF]=useState({name:'',email:'',phone:'',topic:'General inquiry',message:''});
  const [sent,setSent]=useState(false);
  const set=(k:keyof typeof f)=>(e:React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement|HTMLSelectElement>)=>setF(s=>({...s,[k]:e.target.value}));
  const submit=(e:React.FormEvent)=>{
    e.preventDefault();
    const body=`Name: ${f.name}\nEmail: ${f.email}\nMobile: ${f.phone}\nTopic: ${f.topic}\n\n${f.message}`;
    window.location.href=`mailto:${email}?subject=${encodeURIComponent('Website inquiry: '+f.topic)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  return <main className="contact-page">
    <section className="about-hero contact-hero">
      <div className="about-hero-in">
        <motion.div className="about-copy" initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.6,ease:[0.2,0.7,0.2,1]}}>
          <span className="eyebrow light">Contact Us</span>
          <h1>We’d love to connect with you.</h1>
          <p>If you’re interested to learn more, let’s keep in touch!</p>
          <div className="about-hero-cta">
            <a className="btn white" href={bookingUrl} target="_blank" rel="noreferrer"><CalendarDays size={16}/> Book a discovery session</a>
            <a className="link-arrow light" href={'tel:+63'+phone.slice(1)}>{phone} <ArrowRight size={14}/></a>
          </div>
        </motion.div>
        <motion.div className="about-portrait contact-portrait" initial={{opacity:0,scale:1.04}} animate={{opacity:1,scale:1}} transition={{duration:.8}} role="img" aria-label="Dr. June Acebedo"/>
      </div>
    </section>

    <section className="contact-main">
      <div className="contact-grid">
        <Reveal className="contact-info">
          <span className="eyebrow blue">Get in touch</span>
          <h2>You can reach us anytime.</h2>
          <ul className="contact-list">
            <li><a href={'tel:+63'+phone.slice(1)}><span className="ci-ic"><Phone size={18}/></span><span><small>Mobile</small><b>{phone}</b></span></a></li>
            <li><a href={'mailto:'+email}><span className="ci-ic"><Mail size={18}/></span><span><small>Email</small><b>{email}</b></span></a></li>
            <li><a href="https://www.facebook.com/nlptrainerjuneacebedo" target="_blank" rel="noreferrer"><span className="ci-ic">FB</span><span><small>Facebook</small><b>Check out our Facebook page</b></span></a></li>
            <li><a href={'https://maps.google.com/?q='+encodeURIComponent(address)} target="_blank" rel="noreferrer"><span className="ci-ic"><MapPin size={18}/></span><span><small>Office</small><b>{address}</b></span></a></li>
          </ul>
          <div className="contact-socials">
            <span>Follow Dr. June</span>
            <div>
              <a href="https://www.facebook.com/nlptrainerjuneacebedo" target="_blank" rel="noreferrer" aria-label="Facebook">FB</a>
              <a href="https://www.instagram.com/nlptrainer_june_acebedo/" target="_blank" rel="noreferrer" aria-label="Instagram">IG</a>
              <a href="https://www.youtube.com/@nlptrainerjuneacebedo4435" target="_blank" rel="noreferrer" aria-label="YouTube">YT</a>
            </div>
          </div>
        </Reveal>

        <Reveal className="contact-form" delay={.08}>
          {sent? <div className="contact-sent">
            <span className="success-icon"><Check size={26}/></span>
            <h3>Almost there!</h3>
            <p>Your email app should now open with your message ready to send to <b>{email}</b>. Just press Send.</p>
            <button className="link-arrow" onClick={()=>setSent(false)}>Write another message</button>
          </div>
          : <form onSubmit={submit}>
            <h3>Send us a message</h3>
            <div className="cf-row">
              <label>Your name<input required value={f.name} onChange={set('name')} autoComplete="name"/></label>
              <label>Email<input type="email" required value={f.email} onChange={set('email')} autoComplete="email"/></label>
            </div>
            <div className="cf-row">
              <label>Mobile<input type="tel" value={f.phone} onChange={set('phone')} autoComplete="tel"/></label>
              <label>I’m interested in
                <select value={f.topic} onChange={set('topic')}>
                  <option>General inquiry</option>
                  <option>One-on-one Performance Coaching</option>
                  <option>Power2Change Life Transformation Seminar</option>
                  <option>NLP Practitioner Certification</option>
                  <option>3 in 1 Practitioner Certification</option>
                  <option>4 in 1 Master Practitioner Certification</option>
                  <option>Mind Unlocked NLP Training and Consultancy</option>
                </select>
              </label>
            </div>
            <label>Message<textarea rows={5} required value={f.message} onChange={set('message')}/></label>
            <button className="btn blue" type="submit"><Send size={16}/> Send message</button>
            <p className="cf-note">Prefer to talk? <a onClick={()=>onBook({kind:'clarity'})} role="button" tabIndex={0}>Book a discovery session</a></p>
          </form>}
        </Reveal>
      </div>
    </section>

    <section className="contact-map">
      <iframe title="Dr. June Acebedo office location" src={mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade"/>
    </section>

    <section className="contact-cta">
      <Reveal><span className="eyebrow blue">Ready when you are</span><h2>Let me help you become the best version of yourself.</h2>
        <div className="about-hero-cta"><a className="btn blue" href={bookingUrl} target="_blank" rel="noreferrer"><CalendarDays size={16}/> Book a discovery session</a>
        <button className="link-arrow" onClick={()=>navigate('/services')}>See our services <ArrowRight size={14}/></button></div></Reveal>
    </section>
  </main>;
}
