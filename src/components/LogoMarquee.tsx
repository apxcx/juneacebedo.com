const logos:[string,string][]=[
  ['/assets/lg-script.png','June Acebedo'],
  ['/assets/lg-anlp.png','ANLP Trainer Member'],
  ['/assets/lg-abnlp.png','American Board of Neuro-Linguistic Programming'],
  ['/assets/lg-tlt.png','Time Line Therapy® Association'],
  ['/assets/lg-abh.png','American Board of Hypnotherapy'],
  ['/assets/lg-coach.png','Coaching Division of the American Board of NLP'],
];

export default function LogoMarquee(){
  const row=logos.map(([src,alt])=><li key={alt}><img src={src} alt={alt} loading="lazy"/></li>);
  return <section className="logos" aria-label="Credentials and memberships">
    <div className="logos-head"><span className="eyebrow blue">Credentials &amp; memberships</span></div>
    <div className="logos-track"><ul className="logos-row" aria-hidden="false">{row}</ul><ul className="logos-row" aria-hidden="true">{row}</ul><ul className="logos-row" aria-hidden="true">{row}</ul></div>
  </section>;
}
