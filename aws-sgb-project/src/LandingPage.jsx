import { useState, useEffect, useRef, useCallback } from "react";

const C = {
  teal:"#005E63",tealD:"#004A4F",tealL:"#1B8080",tealXL:"rgba(0,94,99,.07)",
  cream:"#F5EDE3",sand:"#EDE0D0",card:"#FFFFFF",
  gold:"#C8963A",goldL:"#E8B840",purple:"#7D6A8F",
  text:"#1A2E2E",textM:"#4A6868",textS:"#8AABAC",
  border:"rgba(0,94,99,.12)",bord2:"rgba(0,94,99,.22)",
};

/* ── DATA ── */
const EVENTS = [
  {icon:"🎙",title:"AWS Cloud Practitioner Workshop",date:"Dec 15, 2024 · Virtual",  status:"Open"     },
  {icon:"💻",title:"Solutions Architect Bootcamp",   date:"Dec 20, 2024 · Hybrid",   status:"Few Spots"},
  {icon:"🔒",title:"Security Specialty Deep Dive",   date:"Jan 5, 2025 · In-Person", status:"Open"     },
  {icon:"🤖",title:"AI/ML on AWS Masterclass",       date:"Jan 12, 2025 · Virtual",  status:"Upcoming" },
];

/* Features use SVG icons — no emojis */
const FEATURES = [
  {svg:"M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 3a3 3 0 110 6 3 3 0 010-6zm0 14.2a7.2 7.2 0 01-6-3.22c.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08a7.2 7.2 0 01-6 3.22z", title:"About Us",          desc:"Our mission, vision, achievements and community impact.",         color:C.teal  },
  {svg:"M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V6a2 2 0 00-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2zM7 12h5v5H7z",                                           title:"Events",            desc:"Workshops, hackathons, bootcamps and speaker sessions.",          color:C.tealL },
  {svg:"M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z",                                                  title:"Gallery",           desc:"Memorable moments, event highlights and community experiences.",   color:C.purple},
  {svg:"M12 3L1 9l11 6 9-4.91V17h2V9L12 3zm-7 9.74V16l7 3.83 7-3.83v-3.26L12 16.5 5 12.74z",                                                                                           title:"Courses",           desc:"Structured paths: Cloud · AI · DevOps · Security.",              color:C.teal  },
  {svg:"M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",                                                                                title:"Certifications",    desc:"Exam prep, mock tests and achievement guidance.",                 color:C.gold  },
  {svg:"M20.5 3l-.16.03L15 5.1 9 3 3.36 4.9c-.21.07-.36.25-.36.48V20.5c0 .28.22.5.5.5l.16-.03L9 18.9l6 2.1 5.64-1.9c.21-.07.36-.25.36-.48V3.5c0-.28-.22-.5-.5-.5zM10 5.47l4 1.4v11.66l-4-1.4V5.47zm-5 .99l3-1.01v11.7l-3 1.16V6.46zm14 11.08l-3 1.01V6.86l3-1.16v11.84z",title:"Learning Roadmaps",desc:"Clear career pathways for cloud and technology roles.",           color:C.tealD },
  {svg:"M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8zm-1-5h2V7h-2v8zm0 4h2v-2h-2v2z",     title:"Quiz Arena",        desc:"Challenges, leaderboards and gamified cloud learning.",           color:C.purple},
  {svg:"M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z",                                                           title:"Channels",          desc:"Focused communities — collaborate and grow with peers.",          color:C.tealL },
];

const DOMAINS = [
  "☁ Cloud Computing","🤖 Artificial Intelligence","⚙ DevOps",
  "🔒 Security","📊 Data Analytics","🚀 Serverless",
  "📦 Containers","💻 Full Stack","🌐 Networking","🔧 MLOps",
];

const BENEFITS = [
  {icon:"🛠",t:"Hands-on Workshops",  d:"Real AWS labs and cloud projects — not just theory.",         c:C.teal  },
  {icon:"🌐",t:"Industry Networking", d:"Connect with professionals, alumni and AWS practitioners.",    c:C.tealL },
  {icon:"🏅",t:"AWS Certifications",  d:"Structured prep, mock exams and achievement tracking.",        c:C.gold  },
  {icon:"🤝",t:"Community Learning",  d:"Peer-to-peer knowledge sharing at its best.",                  c:C.purple},
  {icon:"💡",t:"Real Projects",       d:"Build production-grade apps for your portfolio.",              c:C.tealD },
  {icon:"📈",t:"Career Growth",       d:"Mentorship, referrals and job-ready cloud skills.",            c:C.gold  },
];

const TESTIMONIALS = [
  {n:"Priya K.",  r:"Cloud Practitioner",  q:"The workshops are incredibly practical. I went from zero to deploying on AWS in just a few sessions. Community support is unmatched.", init:"P"},
  {n:"Arjun M.",  r:"AWS Certified SAA",   q:"SGB REC's roadmaps and mock exam sessions helped me ace the Solutions Architect exam in 3 months. World-class structured approach.",  init:"A"},
  {n:"Sneha R.",  r:"DevOps Enthusiast",   q:"Quiz Arena made learning fun and competitive. I learned more in two weeks of quizzes than months of solo study. Genuinely addictive.",  init:"S"},
  {n:"Rahul S.",  r:"Cloud Intern",        q:"The hackathon I joined through SGB REC gave me real project experience that directly landed me my internship. Life-changing.",           init:"R"},
  {n:"Divya L.",  r:"AI/ML Student",       q:"The Channels feature keeps me connected to the best cloud minds daily. It's like having a professional Slack for AWS learners.",         init:"D"},
  {n:"Karthik V.",r:"Security Specialist", q:"The certification guidance here is better than any paid course I've tried. The community keeps pushing you forward.",                    init:"K"},
];

/* Gallery photos — uploaded images */
const GALLERY = [
  {src:"https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900&q=85", label:"Cloud Practitioner Workshop"},
  {src:"/mnt/user-data/uploads/1780837945352_image.png",                           label:"AWS Session — REC Campus"},
  {src:"/mnt/user-data/uploads/1780837978309_image.png",                           label:"Certification Drive — REC"},
  {src:"https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=900&q=85", label:"Community Hackathon"},
  {src:"https://images.unsplash.com/photo-1511512578047-dfb367046420?w=900&q=85", label:"Quiz Arena Finals"},
  {src:"https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900&q=85", label:"Peer Learning Session"},
];

/* ── CSS ── */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800;900&display=swap');
*,*::before,*::after{margin:0;padding:0;box-sizing:border-box;}
html{scroll-behavior:smooth;}
body{background:#F5EDE3;color:#1A2E2E;font-family:'Plus Jakarta Sans',sans-serif;overflow-x:hidden;cursor:none;-webkit-font-smoothing:antialiased;}
*{cursor:none!important;}
::-webkit-scrollbar{width:4px;}
::-webkit-scrollbar-track{background:#F5EDE3;}
::-webkit-scrollbar-thumb{background:linear-gradient(#005E63,#E8B840);border-radius:4px;}

#CUR_D{position:fixed;width:9px;height:9px;background:#005E63;border-radius:50%;pointer-events:none;z-index:9999;transform:translate(-50%,-50%);transition:width .18s,height .18s,background .18s;}
#CUR_R{position:fixed;width:36px;height:36px;border:1.5px solid #005E63;border-radius:50%;pointer-events:none;z-index:9998;transform:translate(-50%,-50%);opacity:.3;transition:width .28s,height .28s,opacity .28s,border-color .18s;}
body.hov #CUR_D{width:5px;height:5px;background:#E8B840;}
body.hov #CUR_R{width:54px;height:54px;opacity:.18;border-color:#E8B840;}

.wrap{max-width:1160px;margin:0 auto;padding:0 44px;}
.ey{display:inline-flex;align-items:center;gap:8px;font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#005E63;margin-bottom:14px;}
.ey::before{content:'';width:18px;height:1.5px;background:#005E63;border-radius:2px;}

.btn{display:inline-flex;align-items:center;gap:8px;padding:13px 28px;border-radius:100px;font-family:'Plus Jakarta Sans',sans-serif;font-weight:700;font-size:14px;background:#005E63;color:#fff;border:none;transition:all .28s;box-shadow:0 4px 18px rgba(0,94,99,.28);position:relative;overflow:hidden;}
.btn::after{content:'';position:absolute;inset:0;background:radial-gradient(circle at center,rgba(255,255,255,.18) 0%,transparent 70%);opacity:0;transition:opacity .3s;}
.btn:hover{background:#004A4F;transform:translateY(-2px);box-shadow:0 10px 30px rgba(0,94,99,.38);}
.btn:hover::after{opacity:1;}

.btn-o{display:inline-flex;align-items:center;gap:7px;padding:13px 28px;border-radius:100px;font-family:'Plus Jakarta Sans',sans-serif;font-weight:600;font-size:14px;background:transparent;color:#005E63;border:1.5px solid #005E63;transition:all .28s;}
.btn-o:hover{background:rgba(0,94,99,.07);transform:translateY(-2px);}

.modal-bg{position:fixed;inset:0;background:rgba(8,22,22,.72);backdrop-filter:blur(20px);z-index:900;display:flex;align-items:center;justify-content:center;animation:fadeIn .2s ease;}
.modal-box{background:#fff;border:1px solid rgba(0,94,99,.12);border-radius:22px;padding:42px 38px;width:100%;max-width:420px;position:relative;animation:scaleIn .28s ease;box-shadow:0 32px 72px rgba(0,0,0,.15);}
.inp{width:100%;padding:11px 15px;background:#F5EDE3;border:1.5px solid rgba(0,94,99,.12);border-radius:11px;color:#1A2E2E;font-family:'Plus Jakarta Sans',sans-serif;font-size:14px;outline:none;transition:border-color .2s,box-shadow .2s;}
.inp:focus{border-color:#005E63;background:#fff;box-shadow:0 0 0 3px rgba(0,94,99,.09);}
.inp::placeholder{color:#8AABAC;}
label{display:block;font-size:10px;font-weight:700;color:#4A6868;text-transform:uppercase;letter-spacing:.09em;margin-bottom:6px;}

/* FEATURE CARDS — neon glow on hover */
.fc{background:#fff;border:1px solid rgba(0,94,99,.12);border-radius:18px;padding:26px;transition:transform .32s cubic-bezier(.34,1.56,.64,1),box-shadow .3s,border-color .3s;position:relative;overflow:hidden;}
.fc::before{content:'';position:absolute;inset:0;background:linear-gradient(135deg,rgba(0,94,99,.03) 0%,transparent 100%);opacity:0;transition:opacity .3s;}
.fc::after{content:'';position:absolute;top:0;left:-100%;width:60%;height:2.5px;background:linear-gradient(90deg,transparent,var(--fcc,#005E63),transparent);transition:left .55s ease;}
.fc:hover{transform:translateY(-9px) scale(1.01);box-shadow:0 0 0 1.5px var(--fcc,#005E63), 0 24px 56px rgba(0,94,99,.14), 0 0 32px rgba(0,94,99,.08);border-color:transparent;}
.fc:hover::before{opacity:1;}
.fc:hover::after{left:140%;}

/* icon box glow on feature card hover */
.fc:hover .fic{box-shadow:0 0 22px var(--fcc,#005E63), 0 0 8px var(--fcc,#005E63) !important;}

.bc{background:#EDE0D0;border:1px solid rgba(0,94,99,.12);border-radius:14px;padding:20px;transition:all .32s cubic-bezier(.34,1.56,.64,1);position:relative;overflow:hidden;}
.bc:hover{transform:translateY(-6px) scale(1.02);box-shadow:0 0 0 1.5px rgba(0,94,99,.3), 0 14px 36px rgba(0,94,99,.12);background:#fff;}

.tc{background:#fff;border:1.5px solid rgba(0,94,99,.12);border-radius:18px;padding:24px;width:310px;flex-shrink:0;transition:all .3s;cursor:pointer;position:relative;overflow:hidden;}

/* GALLERY */
.gc{position:relative;border-radius:20px;overflow:hidden;cursor:pointer;flex-shrink:0;}
.gc img{width:100%;height:100%;object-fit:cover;transition:transform .5s ease,filter .4s;}
.gc:hover img{transform:scale(1.07);}
.gc .gl{position:absolute;inset:0;background:linear-gradient(180deg,transparent 40%,rgba(8,22,22,.85) 100%);opacity:0;transition:opacity .35s;}
.gc:hover .gl{opacity:1;}
.gc .gt{position:absolute;bottom:14px;left:16px;color:#fff;font-size:13px;font-weight:700;opacity:0;transform:translateY(8px);transition:all .35s;}
.gc:hover .gt{opacity:1;transform:translateY(0);}

@keyframes fadeIn  {from{opacity:0}to{opacity:1}}
@keyframes fadeUp  {from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:translateY(0)}}
@keyframes scaleIn {from{opacity:0;transform:scale(.94) translateY(12px)}to{opacity:1;transform:scale(1) translateY(0)}}
@keyframes floatA  {0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
@keyframes floatB  {0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
@keyframes marquee {from{transform:translateX(0)}to{transform:translateX(-50%)}}
@keyframes progFill{from{width:0}to{width:100%}}
@keyframes pulse   {0%,100%{opacity:.45;transform:scale(1)}50%{opacity:.9;transform:scale(1.25)}}
@keyframes slideL  {from{transform:translateX(0)}to{transform:translateX(-50%)}}
@keyframes neonPulse{0%,100%{box-shadow:0 0 10px rgba(0,200,200,.3),0 0 30px rgba(0,200,200,.1)}50%{box-shadow:0 0 20px rgba(0,200,200,.6),0 0 50px rgba(0,200,200,.25)}}
@keyframes shimmer {0%{transform:translateX(-100%) skewX(-15deg)}100%{transform:translateX(250%) skewX(-15deg)}}
@keyframes evtSlide{from{opacity:0;transform:translateX(18px)}to{opacity:1;transform:translateX(0)}}
@keyframes spin    {from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
@keyframes bounce  {0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}

.rv {opacity:0;transform:translateY(26px);transition:opacity .65s ease,transform .65s ease;}
.rv.in{opacity:1;transform:translateY(0);}
.rv-l{opacity:0;transform:translateX(-26px);transition:opacity .68s ease,transform .68s ease;}
.rv-l.in{opacity:1;transform:translateX(0);}
.rv-r{opacity:0;transform:translateX(26px);transition:opacity .68s ease,transform .68s ease;}
.rv-r.in{opacity:1;transform:translateX(0);}
`;

/* ── HOOKS ── */
function useReveal(t) {
  var threshold = t || 0.1;
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(function() {
    const o = new IntersectionObserver(function(entries) {
      if (entries[0].isIntersecting) setVis(true);
    }, { threshold: threshold });
    if (ref.current) o.observe(ref.current);
    return function() { o.disconnect(); };
  }, []);
  return [ref, vis];
}

/* ── CURSOR ── */
function Cursor() {
  const dot = useRef(null), ring = useRef(null);
  const m = useRef({x:0,y:0}), rp = useRef({x:0,y:0});
  useEffect(function() {
    function mv(e) { m.current={x:e.clientX,y:e.clientY}; if(dot.current){dot.current.style.left=e.clientX+"px";dot.current.style.top=e.clientY+"px";} }
    document.addEventListener("mousemove",mv);
    function on(){document.body.classList.add("hov");} function off(){document.body.classList.remove("hov");}
    document.querySelectorAll("a,button,.fc,.bc,.tc,.gc").forEach(function(el){el.addEventListener("mouseenter",on);el.addEventListener("mouseleave",off);});
    var af;
    function loop(){rp.current.x+=(m.current.x-rp.current.x)*.1;rp.current.y+=(m.current.y-rp.current.y)*.1;if(ring.current){ring.current.style.left=rp.current.x+"px";ring.current.style.top=rp.current.y+"px";}af=requestAnimationFrame(loop);}
    loop();
    return function(){document.removeEventListener("mousemove",mv);cancelAnimationFrame(af);};
  },[]);
  return (<><div id="CUR_D" ref={dot} style={{position:"fixed",pointerEvents:"none"}}/><div id="CUR_R" ref={ring} style={{position:"fixed",pointerEvents:"none"}}/></>);
}

/* ── AWS OFFICIAL LOGO — blue chip SVG ── */
function AwsLogo({size=36,light=false}) {
  /* AWS SBG REC official logo: blue microchip/processor mark */
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
      <rect width="36" height="36" rx="9" fill={light?"rgba(255,255,255,.14)":"#2BA8E0"}/>
      {/* chip frame — top pins */}
      <rect x="11" y="4" width="4" height="5" rx="1" fill={light?"rgba(255,255,255,.9)":"#fff"}/>
      <rect x="21" y="4" width="4" height="5" rx="1" fill={light?"rgba(255,255,255,.9)":"#fff"}/>
      {/* bottom pins */}
      <rect x="11" y="27" width="4" height="5" rx="1" fill={light?"rgba(255,255,255,.9)":"#fff"}/>
      <rect x="21" y="27" width="4" height="5" rx="1" fill={light?"rgba(255,255,255,.9)":"#fff"}/>
      {/* left pins */}
      <rect x="4" y="11" width="5" height="3" rx="1" fill={light?"rgba(255,255,255,.9)":"#fff"}/>
      <rect x="4" y="17" width="5" height="3" rx="1" fill={light?"rgba(255,255,255,.9)":"#fff"}/>
      <rect x="4" y="23" width="5" height="3" rx="1" fill={light?"rgba(255,255,255,.9)":"#fff"}/>
      {/* right pins */}
      <rect x="27" y="11" width="5" height="3" rx="1" fill={light?"rgba(255,255,255,.9)":"#fff"}/>
      <rect x="27" y="17" width="5" height="3" rx="1" fill={light?"rgba(255,255,255,.9)":"#fff"}/>
      <rect x="27" y="23" width="5" height="3" rx="1" fill={light?"rgba(255,255,255,.9)":"#fff"}/>
      {/* chip body outline */}
      <rect x="9" y="9" width="18" height="18" rx="2" fill="none" stroke={light?"rgba(255,255,255,.9)":"#fff"} strokeWidth="2"/>
      {/* inner core */}
      <rect x="13" y="13" width="10" height="10" rx="1" fill={light?"rgba(255,255,255,.9)":"#fff"}/>
    </svg>
  );
}

/* ── AUTH MODAL ── */
function AuthModal({mode,onClose}) {
  const [tab,setTab]=useState(mode||"login");
  return (
    <div className="modal-bg" onClick={function(e){if(e.target===e.currentTarget)onClose();}}>
      <div className="modal-box">
        <button onClick={onClose} style={{position:"absolute",top:16,right:18,background:"none",border:"none",fontSize:"1.1rem",color:C.textS}}>✕</button>
        <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:22}}>
          <AwsLogo size={36}/>
          <div><div style={{fontWeight:800,fontSize:15,color:C.teal}}>AWS SBG REC</div><div style={{fontSize:11,color:C.textM}}>Cloud Learning Platform</div></div>
        </div>
        <h2 style={{fontWeight:800,fontSize:22,marginBottom:4,color:C.text}}>{tab==="login"?"Welcome back":"Join the community"}</h2>
        <p style={{color:C.textM,fontSize:13,marginBottom:22}}>{tab==="login"?"Sign in to your account":"Create your free account"}</p>
        <div style={{display:"flex",background:C.cream,borderRadius:10,padding:3,marginBottom:20,gap:3}}>
          {["login","signup"].map(function(t){return(<button key={t} onClick={function(){setTab(t);}} style={{flex:1,padding:"8px",borderRadius:8,border:"none",fontFamily:"'Plus Jakarta Sans',sans-serif",fontWeight:700,fontSize:12,transition:"all .2s",background:tab===t?C.teal:"none",color:tab===t?"#fff":C.textM}}>{t==="login"?"Sign In":"Sign Up"}</button>);})}
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:13}}>
          {tab==="signup"&&<div><label>Full Name</label><input className="inp" placeholder="Your name"/></div>}
          <div><label>Email</label><input className="inp" type="email" placeholder="you@rec.edu.in"/></div>
          <div><label>Password</label><input className="inp" type="password" placeholder="••••••••"/></div>
          <button className="btn" style={{width:"100%",justifyContent:"center",borderRadius:11,marginTop:4}}>{tab==="login"?"Sign In →":"Create Account →"}</button>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:10,margin:"16px 0"}}>
          <div style={{flex:1,height:1,background:C.border}}/><span style={{color:C.textS,fontSize:11}}>or</span><div style={{flex:1,height:1,background:C.border}}/>
        </div>
        <button style={{width:"100%",padding:10,background:C.cream,border:"1.5px solid rgba(0,94,99,.12)",borderRadius:11,color:C.text,fontSize:13,fontFamily:"'Plus Jakarta Sans',sans-serif",fontWeight:600,display:"flex",alignItems:"center",justifyContent:"center",gap:9}}>🔵 Continue with Google</button>
      </div>
    </div>
  );
}

/* ── NAVBAR ── */
function Navbar({onAuth}) {
  const [scrolled,setScrolled]=useState(false);
  useEffect(function(){function fn(){setScrolled(window.scrollY>44);}window.addEventListener("scroll",fn);return function(){window.removeEventListener("scroll",fn);};},[]);
  return (
    <nav style={{position:"fixed",top:14,left:"50%",transform:"translateX(-50%)",zIndex:700,width:"calc(100% - 36px)",maxWidth:1180,display:"flex",alignItems:"center",justifyContent:"space-between",padding:"11px 22px",borderRadius:16,border:scrolled?"1px solid rgba(0,94,99,.22)":"1px solid rgba(0,94,99,.12)",transition:"all .28s",background:scrolled?"rgba(255,255,255,.97)":"rgba(255,255,255,.78)",backdropFilter:"blur(22px)",boxShadow:scrolled?"0 6px 26px rgba(0,94,99,.09)":"none"}}>
      <div style={{display:"flex",alignItems:"center",gap:10}}>
        <AwsLogo size={34}/>
        <div>
          <div style={{fontWeight:800,fontSize:14,color:C.teal,lineHeight:1.15}}>AWS Student Builders Group REC</div>
          <div style={{fontSize:10,color:C.textM,lineHeight:1}}>Cloud Learning Community</div>
        </div>
      </div>
      <div style={{display:"flex",gap:2}}>
        {["Home","Features","Gallery","Community","Contact"].map(function(l){return(<a key={l} href={"#"+l.toLowerCase()} style={{color:C.textM,fontSize:13,fontWeight:600,textDecoration:"none",padding:"7px 12px",borderRadius:8,transition:"all .2s"}} onMouseEnter={function(e){e.target.style.color=C.teal;e.target.style.background=C.tealXL;}} onMouseLeave={function(e){e.target.style.color=C.textM;e.target.style.background="transparent";}}>{l}</a>);})}
      </div>
      <div style={{display:"flex",gap:9}}>
        <button onClick={function(){onAuth("login");}} style={{padding:"8px 18px",borderRadius:100,border:"1.5px solid rgba(0,94,99,.12)",background:"transparent",color:C.textM,fontSize:13,fontFamily:"'Plus Jakarta Sans',sans-serif",fontWeight:700,transition:"all .2s"}} onMouseEnter={function(e){e.currentTarget.style.borderColor=C.teal;e.currentTarget.style.color=C.teal;}} onMouseLeave={function(e){e.currentTarget.style.borderColor="rgba(0,94,99,.12)";e.currentTarget.style.color=C.textM;}}>Log In</button>
        <button className="btn" onClick={function(){onAuth("signup");}} style={{padding:"8px 20px",borderRadius:100,fontSize:13}}>Join Community</button>
      </div>
    </nav>
  );
}

/* ── JOURNEY VISUAL ── */
function JourneyVisual() {
  var stages=[
    {icon:"🌱",label:"Beginner", sub:"Cloud Basics",    color:"#2E9E4F",light:"#E8F7ED",glow:"rgba(46,158,79,.22)"},
    {icon:"📚",label:"Learner",  sub:"AWS Services",    color:"#0D8A8A",light:"#E0F5F5",glow:"rgba(13,138,138,.22)"},
    {icon:"🛠", label:"Builder",  sub:"Real Projects",   color:"#C07030",light:"#FDF0E6",glow:"rgba(192,112,48,.22)"},
    {icon:"🏅", label:"Certified",sub:"AWS Credentials", color:"#6B3FA0",light:"#F0EAF9",glow:"rgba(107,63,160,.22)"},
    {icon:"🚀", label:"Expert",   sub:"Cloud Leader",    color:"#005E63",light:"#E0F2F3",glow:"rgba(0,94,99,.22)"},
  ];
  var descs=["Join AWS SBG REC, explore cloud fundamentals and set up your first AWS services with community support.","Follow structured courses and roadmaps, learn by doing alongside driven peers.","Ship real AWS projects, join hackathons and build a portfolio that stands out to employers.","Prep with Quiz Arena and mock exams, then earn your globally recognised AWS certifications.","Mentor others, lead projects and launch your cloud career with confidence."];
  const [active,setActive]=useState(0);
  const [hov,setHov]=useState(null);
  useEffect(function(){var t=setInterval(function(){setActive(function(a){return(a+1)%stages.length;});},2400);return function(){clearInterval(t);};},[]);
  var cur=stages[active];
  return (
    <div style={{width:"100%",maxWidth:500,background:"#FFFFFF",border:"1.5px solid rgba(0,94,99,.14)",borderRadius:26,overflow:"hidden",boxShadow:"0 16px 56px rgba(0,94,99,.14)"}}>
      <div style={{height:5,background:"linear-gradient(90deg,#2E9E4F,#0D8A8A,#C07030,#6B3FA0,#005E63)"}}/>
      <div style={{padding:"32px 30px 28px"}}>
        <div style={{textAlign:"center",marginBottom:30}}>
          <div style={{fontSize:16,fontWeight:800,color:"#005E63",letterSpacing:".03em",marginBottom:6}}>Your Journey with AWS SBG REC</div>
          <div style={{fontSize:12,color:"#4A6868",fontWeight:500}}>From beginner to cloud professional</div>
        </div>
        <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:24}}>
          {stages.map(function(st,i){
            var isA=i===active,isP=i<active,isH=hov===i;
            return (
              <div key={i} style={{display:"flex",alignItems:"center",flex:i<stages.length-1?1:"none"}}>
                <div onClick={function(){setActive(i);}} onMouseEnter={function(){setHov(i);}} onMouseLeave={function(){setHov(null);}} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:9,flexShrink:0,cursor:"pointer"}}>
                  <div style={{width:isA?68:52,height:isA?68:52,borderRadius:"50%",background:isA?st.color:isP?st.light:isH?st.light:"#F5EDE3",border:"2.5px solid "+(isA||isP||isH?st.color:"rgba(0,94,99,.16)"),display:"flex",alignItems:"center",justifyContent:"center",fontSize:isA?"1.75rem":"1.2rem",transition:"all .35s cubic-bezier(.34,1.56,.64,1)",boxShadow:isA?"0 0 0 8px "+st.glow+", 0 6px 22px "+st.glow:isH?"0 4px 14px "+st.glow:"none",transform:isH&&!isA?"scale(1.09)":"scale(1)"}}>
                    {st.icon}
                  </div>
                  <div style={{textAlign:"center",lineHeight:1}}>
                    <div style={{fontSize:isA?12:10,fontWeight:isA?800:700,color:isA?st.color:isP?st.color:"#9AABAC",transition:"color .3s",whiteSpace:"nowrap",marginBottom:2}}>{st.label}</div>
                    <div style={{fontSize:9,color:isA?st.color+"BB":"#AABCBC",whiteSpace:"nowrap",fontWeight:500}}>{st.sub}</div>
                  </div>
                </div>
                {i<stages.length-1&&(<div style={{flex:1,height:2,margin:"0 5px 44px",borderRadius:2,background:i<active?"linear-gradient(90deg,"+stages[i].color+","+stages[i+1].color+")":"rgba(0,94,99,.1)",transition:"background .5s ease"}}/>)}
              </div>
            );
          })}
        </div>
        <div style={{background:cur.light,border:"1.5px solid "+cur.color+"33",borderRadius:16,padding:"18px 20px",marginBottom:20,transition:"all .4s ease",minHeight:62,display:"flex",alignItems:"center",gap:14}}>
          <div style={{width:38,height:38,borderRadius:11,flexShrink:0,background:cur.color+"22",border:"1px solid "+cur.color+"35",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.2rem",transition:"all .4s ease"}}>{cur.icon}</div>
          <span style={{fontSize:13,color:"#1A2E2E",fontWeight:600,lineHeight:1.65}}>{descs[active]}</span>
        </div>
        <div style={{display:"flex",justifyContent:"center",alignItems:"center",gap:7}}>
          {stages.map(function(st,i){return(<div key={i} onClick={function(){setActive(i);}} style={{width:i===active?24:8,height:8,borderRadius:100,background:i<=active?st.color:"rgba(0,94,99,.14)",transition:"all .35s ease",cursor:"pointer"}}/>);})}
        </div>
      </div>
    </div>
  );
}

/* ── HERO ── */
function Hero({onAuth}) {
  const [mouse,setMouse]=useState({x:.5,y:.5});
  useEffect(function(){function fn(e){setMouse({x:e.clientX/window.innerWidth,y:e.clientY/window.innerHeight});}window.addEventListener("mousemove",fn);return function(){window.removeEventListener("mousemove",fn);};},[]);
  return (
    <section id="home" style={{minHeight:"100vh",display:"flex",alignItems:"center",padding:"120px 44px 100px",background:C.cream,position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",width:540,height:540,borderRadius:"50%",background:"radial-gradient(circle,rgba(0,94,99,.07) 0%,transparent 70%)",top:"calc("+(mouse.y*100)+"% - 270px)",left:"calc("+(mouse.x*100)+"% - 270px)",transition:"top .5s ease,left .5s ease",pointerEvents:"none"}}/>
      <div style={{position:"absolute",top:-80,right:-80,width:400,height:400,borderRadius:"50%",border:"1px dashed rgba(0,94,99,.22)",opacity:.45,pointerEvents:"none"}}/>
      <div style={{position:"absolute",bottom:-60,left:-60,width:270,height:270,borderRadius:"50%",border:"1px dashed rgba(200,150,58,.2)",pointerEvents:"none"}}/>
      <div className="wrap" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:60,alignItems:"center",position:"relative",zIndex:1,width:"100%"}}>
        <div style={{display:"flex",flexDirection:"column",alignItems:"flex-start"}}>
          <div className="ey" style={{animation:"fadeUp .6s ease both"}}>☁ AWS Student Builders Group · REC</div>
          <h1 style={{fontWeight:900,fontSize:"clamp(2.6rem,4.5vw,3.8rem)",lineHeight:1.08,marginBottom:22,color:C.teal,animation:"fadeUp .65s .07s ease both"}}>
            Learn Today.<br/>Build Tomorrow.<br/>Lead the Future.
          </h1>
          <p style={{color:C.textM,fontSize:14,lineHeight:1.88,marginBottom:34,maxWidth:470,animation:"fadeUp .65s .15s ease both"}}>
            Join a community of passionate learners, innovators, and future tech leaders. Through workshops, cloud projects, certification preparation, industry-focused events, and peer-to-peer learning, AWS SBG REC provides the platform, resources, and support needed to grow your skills.
          </p>
          <div style={{display:"flex",gap:12,flexWrap:"wrap",marginBottom:0,animation:"fadeUp .65s .23s ease both"}}>
            <button className="btn" onClick={function(){onAuth("signup");}}>Join Community</button>
            <a href="#features" className="btn-o">Explore Features ↓</a>
          </div>
        </div>
        <div style={{display:"flex",justifyContent:"center",alignItems:"center",animation:"fadeUp .7s .2s ease both"}}>
          <JourneyVisual/>
        </div>
      </div>
    </section>
  );
}

/* ── FEATURES — SVG icons, neon glow ── */
function Features() {
  const [ref,vis]=useReveal(.07);
  const [hov,setHov]=useState(null);
  return (
    <section id="features" ref={ref} style={{padding:"90px 0",background:"#fff"}}>
      <div className="wrap">
        <div style={{marginBottom:50,opacity:vis?1:0,transform:vis?"none":"translateY(22px)",transition:"all .65s"}}>
          <div className="ey">Platform Features</div>
          <h2 style={{fontWeight:900,fontSize:"clamp(2rem,3.2vw,2.6rem)",color:C.text,maxWidth:480,marginBottom:10}}>
            Everything you need to <span style={{color:C.teal}}>grow in the cloud</span>
          </h2>
          <p style={{color:C.textM,fontSize:14,maxWidth:460,lineHeight:1.75}}>Eight powerful features — one platform built for the next generation of cloud professionals.</p>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:16}}>
          {FEATURES.map(function(f,i){
            var isH=hov===i;
            return (
              <div key={i} className="fc" style={{"--fcc":f.color,opacity:vis?1:0,transition:"all .6s ease",transitionDelay:(i*.06)+"s",transform:vis?"none":"translateY(28px)"}} onMouseEnter={function(){setHov(i);}} onMouseLeave={function(){setHov(null);}}>
                {/* SVG icon box */}
                <div className="fic" style={{width:52,height:52,borderRadius:14,background:isH?"linear-gradient(135deg,"+f.color+","+f.color+"CC)":"linear-gradient(135deg,"+f.color+"18,"+f.color+"08)",border:"1.5px solid "+f.color+(isH?"66":"22"),display:"flex",alignItems:"center",justifyContent:"center",marginBottom:16,transition:"all .32s cubic-bezier(.34,1.56,.64,1)",transform:isH?"scale(1.12) rotate(-6deg)":"scale(1)",position:"relative",overflow:"hidden"}}>
                  <div style={{position:"absolute",inset:0,background:isH?"linear-gradient(135deg,rgba(255,255,255,.28) 0%,transparent 60%)":"none",borderRadius:14}}/>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={isH?"#fff":f.color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{position:"relative",zIndex:1,filter:isH?"drop-shadow(0 0 6px rgba(255,255,255,.8))":"none",transition:"all .3s"}}>
                    <path d={f.svg}/>
                  </svg>
                </div>
                <h3 style={{fontWeight:800,fontSize:15,color:C.text,marginBottom:6}}>{f.title}</h3>
                <p style={{color:C.textM,fontSize:13,lineHeight:1.65}}>{f.desc}</p>
                <div style={{marginTop:14,display:"flex",alignItems:"center",gap:5,fontSize:12,fontWeight:700,color:f.color,opacity:isH?1:0,transform:isH?"translateX(4px)":"none",transition:"all .28s"}}>
                  Explore <span>→</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ── EVENTS ── */
function EventsSection({onAuth}) {
  const [ref,vis]=useReveal(.1);
  const [hov,setHov]=useState(null);
  return (
    <section id="events" ref={ref} style={{padding:"90px 0",background:C.cream}}>
      <div className="wrap">
        <div style={{display:"grid",gridTemplateColumns:"1fr 1.1fr",gap:64,alignItems:"center"}}>
          <div className="rv-l" style={{opacity:vis?1:0,transform:vis?"none":"translateX(-26px)",transition:"all .68s"}}>
            <div className="ey">Upcoming Events</div>
            <h2 style={{fontWeight:900,fontSize:"clamp(1.9rem,3vw,2.6rem)",color:C.text,marginBottom:14}}>
              Never stop <span style={{color:C.teal}}>building</span>
            </h2>
            <p style={{color:C.textM,fontSize:14,lineHeight:1.8,marginBottom:32,maxWidth:400}}>From virtual workshops to in-person bootcamps, every event accelerates your cloud journey.</p>
            {/* Big animated register button */}
            <button onClick={function(){onAuth("signup");}} className="btn"
              style={{fontSize:15,padding:"15px 36px",borderRadius:100,display:"inline-flex",alignItems:"center",gap:10,animation:"bounce 2.5s ease-in-out infinite",boxShadow:"0 8px 28px rgba(0,94,99,.32)"}}>
              <span style={{width:24,height:24,borderRadius:"50%",background:"rgba(255,255,255,.22)",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,fontSize:18,lineHeight:1,flexShrink:0}}>+</span>
              Register for Events
            </button>
          </div>
          <div className="rv-r" style={{opacity:vis?1:0,transform:vis?"none":"translateX(26px)",transition:"all .68s .08s"}}>
            {EVENTS.map(function(ev,i){
              var isH=hov===i;
              var bBg=ev.status==="Few Spots"?"rgba(200,150,58,.12)":ev.status==="Upcoming"?"rgba(27,128,128,.1)":"rgba(0,94,99,.08)";
              var bCol=ev.status==="Few Spots"?C.gold:ev.status==="Upcoming"?C.tealL:C.teal;
              return (
                <div key={i} style={{display:"flex",alignItems:"center",gap:14,padding:"15px 18px",background:isH?"#fff":C.sand,border:isH?"1px solid rgba(0,94,99,.28)":"1px solid rgba(0,94,99,.12)",borderRadius:14,marginBottom:10,transition:"all .28s cubic-bezier(.34,1.56,.64,1)",transform:isH?"translateX(6px) scale(1.01)":"none",boxShadow:isH?"0 8px 28px rgba(0,94,99,.12)":"none",animation:"evtSlide .5s "+(i*.08)+"s ease both"}} onMouseEnter={function(){setHov(i);}} onMouseLeave={function(){setHov(null);}}>
                  <div style={{width:44,height:44,borderRadius:12,background:isH?"linear-gradient(135deg,"+C.teal+","+C.tealL+")":C.tealXL,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0,transition:"all .28s",boxShadow:isH?"0 4px 14px rgba(0,94,99,.28)":"none"}}>{ev.icon}</div>
                  <div style={{flex:1}}>
                    <div style={{fontWeight:700,fontSize:13,color:C.text,marginBottom:3}}>{ev.title}</div>
                    <div style={{fontSize:11,color:C.textM}}>{ev.date}</div>
                  </div>
                  <span style={{fontSize:11,fontWeight:700,padding:"4px 12px",borderRadius:100,flexShrink:0,background:bBg,color:bCol,border:"1px solid "+bCol+"28"}}>{ev.status}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── GALLERY — auto-scrolling with uploaded images ── */
function Gallery() {
  const [ref,vis]=useReveal(.08);
  const [active,setActive]=useState(0);
  const total=GALLERY.length;
  useEffect(function(){var t=setInterval(function(){setActive(function(a){return(a+1)%total;});},3200);return function(){clearInterval(t);};},[]);
  return (
    <section id="gallery" ref={ref} style={{padding:"90px 0",background:"#fff",overflow:"hidden"}}>
      <div className="wrap" style={{marginBottom:40}}>
        <div style={{display:"flex",alignItems:"flex-end",justifyContent:"space-between",flexWrap:"wrap",gap:14}}>
          <div>
            <div className="ey">Gallery</div>
            <h2 style={{fontWeight:900,fontSize:"clamp(1.9rem,3vw,2.5rem)",color:C.text}}>
              Moments that <span style={{color:C.teal}}>define us</span>
            </h2>
          </div>
          {/* navigation dots */}
          <div style={{display:"flex",gap:8,alignItems:"center"}}>
            {GALLERY.map(function(_,i){return(<button key={i} onClick={function(){setActive(i);}} style={{width:i===active?26:8,height:8,borderRadius:100,border:"none",background:i===active?C.teal:"rgba(0,94,99,.18)",transition:"all .35s ease",cursor:"pointer"}}/>);})}
          </div>
        </div>
      </div>
      {/* featured big image */}
      <div className="wrap" style={{marginBottom:16}}>
        <div style={{borderRadius:22,overflow:"hidden",position:"relative",height:380,boxShadow:"0 18px 56px rgba(0,94,99,.15)",opacity:vis?1:0,transform:vis?"none":"translateY(24px)",transition:"all .7s"}}>
          <img src={GALLERY[active].src} alt={GALLERY[active].label} style={{width:"100%",height:"100%",objectFit:"cover",filter:"brightness(.85) saturate(1.1)",transition:"all .6s ease"}}/>
          <div style={{position:"absolute",inset:0,background:"linear-gradient(180deg,transparent 40%,rgba(8,22,22,.82) 100%)"}}/>
          <div style={{position:"absolute",top:0,left:0,right:0,height:4,background:"linear-gradient(90deg,#2E9E4F,#0D8A8A,#C07030,#6B3FA0,#005E63)"}}/>
          <div style={{position:"absolute",bottom:24,left:28}}>
            <div style={{fontSize:11,fontWeight:700,color:"rgba(255,255,255,.6)",textTransform:"uppercase",letterSpacing:".12em",marginBottom:6}}>{(active+1)+" / "+total}</div>
            <div style={{fontWeight:800,fontSize:20,color:"#fff"}}>{GALLERY[active].label}</div>
          </div>
          {/* prev/next arrows */}
          <button onClick={function(){setActive(function(a){return(a-1+total)%total;});}} style={{position:"absolute",left:16,top:"50%",transform:"translateY(-50%)",width:40,height:40,borderRadius:"50%",background:"rgba(255,255,255,.18)",backdropFilter:"blur(8px)",border:"1px solid rgba(255,255,255,.28)",color:"#fff",fontSize:18,display:"flex",alignItems:"center",justifyContent:"center",transition:"all .24s"}} onMouseEnter={function(e){e.currentTarget.style.background="rgba(255,255,255,.32)";}} onMouseLeave={function(e){e.currentTarget.style.background="rgba(255,255,255,.18);";}}>‹</button>
          <button onClick={function(){setActive(function(a){return(a+1)%total;});}} style={{position:"absolute",right:16,top:"50%",transform:"translateY(-50%)",width:40,height:40,borderRadius:"50%",background:"rgba(255,255,255,.18)",backdropFilter:"blur(8px)",border:"1px solid rgba(255,255,255,.28)",color:"#fff",fontSize:18,display:"flex",alignItems:"center",justifyContent:"center",transition:"all .24s"}} onMouseEnter={function(e){e.currentTarget.style.background="rgba(255,255,255,.32)";}} onMouseLeave={function(e){e.currentTarget.style.background="rgba(255,255,255,.18);";}}>›</button>
        </div>
      </div>
      {/* thumbnail strip */}
      <div className="wrap">
        <div style={{display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:10,opacity:vis?1:0,transition:"opacity .7s .15s"}}>
          {GALLERY.map(function(g,i){
            return (
              <div key={i} className="gc" onClick={function(){setActive(i);}} style={{height:80,border:i===active?"2.5px solid "+C.teal:"2px solid transparent",borderRadius:12,transition:"border-color .3s",boxShadow:i===active?"0 0 16px rgba(0,94,99,.28)":"none"}}>
                <img src={g.src} alt={g.label} style={{width:"100%",height:"100%",objectFit:"cover",borderRadius:10,filter:i===active?"brightness(.9)":"brightness(.7)",transition:"filter .3s"}}/>
                <div className="gl"/>
                <div className="gt" style={{fontSize:10}}>{g.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ── DOMAINS ── */
function Domains() {
  var items=DOMAINS.concat(DOMAINS).concat(DOMAINS);
  return (
    <section style={{padding:"66px 0",background:C.cream,overflow:"hidden"}}>
      <div className="wrap" style={{marginBottom:30}}>
        <div className="ey">Learning Domains</div>
        <h2 style={{fontWeight:900,fontSize:"clamp(1.8rem,2.8vw,2.4rem)",color:C.text}}>Every cloud discipline, <span style={{color:C.teal}}>one community</span></h2>
      </div>
      <div style={{overflow:"hidden"}}>
        <div style={{display:"flex",gap:11,animation:"marquee 30s linear infinite",width:"max-content",padding:"4px 0"}}>
          {items.map(function(d,i){return(<div key={i} style={{background:C.cream,border:"1.5px solid rgba(0,94,99,.12)",borderRadius:100,padding:"10px 22px",fontSize:13,fontWeight:600,color:C.text,whiteSpace:"nowrap",flexShrink:0,transition:"all .22s"}} onMouseEnter={function(e){e.currentTarget.style.background=C.teal;e.currentTarget.style.color="#fff";e.currentTarget.style.borderColor=C.teal;e.currentTarget.style.boxShadow="0 0 18px rgba(0,94,99,.35)";}} onMouseLeave={function(e){e.currentTarget.style.background=C.cream;e.currentTarget.style.color=C.text;e.currentTarget.style.borderColor="rgba(0,94,99,.12)";e.currentTarget.style.boxShadow="none";}}>{d}</div>);})}
        </div>
      </div>
    </section>
  );
}

/* ── WHY JOIN ── */
function WhyJoin({onAuth}) {
  const [ref,vis]=useReveal(.1);
  return (
    <section id="community" ref={ref} style={{padding:"90px 0",background:"#fff"}}>
      <div className="wrap">
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:64,alignItems:"center"}}>
          <div style={{position:"relative",height:430,opacity:vis?1:0,transform:vis?"none":"translateX(-26px)",transition:"all .72s"}}>
            <div style={{position:"absolute",top:0,left:0,right:"14%",height:275,borderRadius:18,overflow:"hidden",border:"1px solid rgba(0,94,99,.12)",boxShadow:"0 16px 44px rgba(0,94,99,.12)"}}>
              <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=700&q=75" alt="Students collaborating" style={{width:"100%",height:"100%",objectFit:"cover",filter:"brightness(.82) saturate(1.05)"}}/>
              <div style={{position:"absolute",inset:0,background:"linear-gradient(180deg,transparent 50%,rgba(8,22,22,.68) 100%)"}}/>
              <div style={{position:"absolute",bottom:13,left:14,fontWeight:700,fontSize:12,color:"#fff"}}>Community Collaboration</div>
            </div>
            <div style={{position:"absolute",bottom:0,right:0,left:"24%",height:200,borderRadius:16,overflow:"hidden",border:"1px solid rgba(0,94,99,.12)",boxShadow:"0 12px 36px rgba(0,94,99,.1)"}}>
              <img src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=500&q=75" alt="Workshop" style={{width:"100%",height:"100%",objectFit:"cover",filter:"brightness(.82) saturate(1.05)"}}/>
              <div style={{position:"absolute",inset:0,background:"linear-gradient(180deg,transparent 40%,rgba(8,22,22,.7) 100%)"}}/>
              <div style={{position:"absolute",bottom:11,left:13,fontWeight:700,fontSize:12,color:"#fff"}}>Hands-on Workshop</div>
            </div>
            <div style={{position:"absolute",top:"50%",left:"44%",transform:"translate(-50%,-50%)",background:"#fff",border:"1px solid rgba(0,94,99,.22)",borderRadius:13,padding:"12px 17px",textAlign:"center",zIndex:5,boxShadow:"0 10px 28px rgba(0,94,99,.12)",animation:"floatA 4s ease-in-out infinite",whiteSpace:"nowrap"}}>
              <div style={{fontWeight:900,fontSize:22,color:C.teal,lineHeight:1}}>500+</div>
              <div style={{fontSize:10,color:C.textM,textTransform:"uppercase",letterSpacing:".07em",marginTop:3,fontWeight:700}}>Active Members</div>
            </div>
          </div>
          <div style={{opacity:vis?1:0,transform:vis?"none":"translateX(26px)",transition:"all .72s .1s"}}>
            <div className="ey">Why Join</div>
            <h2 style={{fontWeight:900,fontSize:"clamp(1.9rem,3vw,2.5rem)",color:C.text,lineHeight:1.12,marginBottom:14}}>Built for builders <span style={{color:C.teal}}>just like you</span></h2>
            <p style={{color:C.textM,fontSize:14,lineHeight:1.8,marginBottom:24,maxWidth:420}}>More than a club — a launchpad connecting students with tools, community and mentorship to lead in the cloud era.</p>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:11,marginBottom:28}}>
              {BENEFITS.map(function(b,i){return(
                <div key={i} className="bc" style={{opacity:vis?1:0,transform:vis?"none":"translateY(14px)",transition:"all .6s ease",transitionDelay:(.18+i*.06)+"s",borderTop:"2.5px solid "+b.c}}>
                  <div style={{width:40,height:40,borderRadius:11,background:"linear-gradient(135deg,"+b.c+"18,"+b.c+"08)",border:"1.5px solid "+b.c+"28",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.2rem",marginBottom:9,marginTop:3,position:"relative",overflow:"hidden"}}>
                    <div style={{position:"absolute",inset:0,background:"linear-gradient(135deg,rgba(255,255,255,.18) 0%,transparent 60%)"}}/>
                    <span style={{position:"relative",zIndex:1}}>{b.icon}</span>
                  </div>
                  <div style={{fontWeight:800,fontSize:13,color:C.text,marginBottom:3}}>{b.t}</div>
                  <div style={{fontSize:12,color:C.textM,lineHeight:1.55}}>{b.d}</div>
                </div>
              );})}
            </div>
            <button className="btn" onClick={function(){onAuth("signup");}}>Join Free →</button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── TESTIMONIALS ── */
function Testimonials() {
  const [active,setActive]=useState(0);
  const [ref,vis]=useReveal(.1);
  var n=TESTIMONIALS.length;
  useEffect(function(){var t=setInterval(function(){setActive(function(a){return(a+1)%n;});},4500);return function(){clearInterval(t);};},[]);
  return (
    <section ref={ref} style={{padding:"90px 0",background:C.cream}}>
      <div className="wrap" style={{marginBottom:44}}>
        <div className="ey">Testimonials</div>
        <h2 style={{fontWeight:900,fontSize:"clamp(1.9rem,3vw,2.5rem)",color:C.text,opacity:vis?1:0,transform:vis?"none":"translateY(20px)",transition:"all .65s"}}>
          Our builders speak <span style={{color:C.teal}}>for themselves</span>
        </h2>
      </div>
      <div style={{overflow:"hidden",paddingBottom:6}}>
        <div style={{display:"flex",gap:16,padding:"4px 44px",width:"max-content"}}>
          {TESTIMONIALS.map(function(t,i){return(
            <div key={i} className="tc" onClick={function(){setActive(i);}} style={{border:"1.5px solid "+(active===i?C.teal:"rgba(0,94,99,.12)"),background:active===i?"rgba(0,94,99,.04)":"#fff",transform:active===i?"translateY(-6px)":"none",boxShadow:active===i?"0 16px 42px rgba(0,94,99,.11)":"none"}}>
              {active===i&&<div style={{position:"absolute",top:0,left:0,right:0,height:3,background:C.teal,animation:"progFill .5s ease",borderRadius:"18px 18px 0 0"}}/>}
              <div style={{color:C.gold,fontSize:13,marginBottom:11}}>★★★★★</div>
              <p style={{color:C.textM,fontSize:13,lineHeight:1.78,fontStyle:"italic",marginBottom:17}}>"{t.q}"</p>
              <div style={{display:"flex",alignItems:"center",gap:10}}>
                <div style={{width:34,height:34,borderRadius:"50%",background:C.teal,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,color:"#fff",fontSize:13}}>{t.init}</div>
                <div><div style={{fontWeight:700,fontSize:13,color:C.text}}>{t.n}</div><div style={{fontSize:11,color:C.textM}}>{t.r}</div></div>
              </div>
            </div>
          );})}
        </div>
      </div>
      <div style={{display:"flex",justifyContent:"center",gap:7,marginTop:24}}>
        {TESTIMONIALS.map(function(_,i){return(<button key={i} onClick={function(){setActive(i);}} style={{width:active===i?22:7,height:7,borderRadius:100,border:"none",background:active===i?C.teal:"rgba(0,94,99,.2)",transition:"all .3s"}}/>);})}
      </div>
    </section>
  );
}

/* ── CTA ── */
function CTA({onAuth}) {
  return (
    <section style={{padding:"100px 44px",background:C.teal,position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",top:-90,right:-90,width:420,height:420,borderRadius:"50%",background:"rgba(255,255,255,.04)",pointerEvents:"none"}}/>
      <div style={{position:"absolute",bottom:-60,left:-60,width:270,height:270,borderRadius:"50%",background:"rgba(255,255,255,.03)",pointerEvents:"none"}}/>
      <div style={{maxWidth:640,margin:"0 auto",textAlign:"center",position:"relative",zIndex:1}}>
        <div className="ey" style={{color:C.goldL,justifyContent:"center",display:"flex",marginBottom:18}}>Get Started</div>
        <h2 style={{fontWeight:900,fontSize:"clamp(2.2rem,4.5vw,3.4rem)",color:"#fff",lineHeight:1.1,marginBottom:14}}>
          Ready to start your <span style={{color:C.goldL}}>cloud journey?</span>
        </h2>
        <p style={{color:"rgba(255,255,255,.64)",fontSize:14,maxWidth:420,margin:"0 auto 38px",lineHeight:1.82}}>Become part of a growing community of builders, innovators, and future cloud leaders.</p>
        <div style={{display:"flex",gap:13,justifyContent:"center",flexWrap:"wrap"}}>
          <button onClick={function(){onAuth("signup");}} style={{padding:"13px 32px",borderRadius:100,border:"none",background:"#fff",color:C.teal,fontFamily:"'Plus Jakarta Sans',sans-serif",fontWeight:800,fontSize:14,transition:"all .26s",boxShadow:"0 4px 18px rgba(0,0,0,.15)"}} onMouseEnter={function(e){e.currentTarget.style.transform="translateY(-3px)";e.currentTarget.style.boxShadow="0 12px 32px rgba(0,0,0,.22)";}} onMouseLeave={function(e){e.currentTarget.style.transform="none";e.currentTarget.style.boxShadow="0 4px 18px rgba(0,0,0,.15)";}}>Join AWS SGB REC →</button>
          <a href="#features" style={{padding:"13px 32px",borderRadius:100,border:"1.5px solid rgba(255,255,255,.32)",color:"#fff",textDecoration:"none",fontFamily:"'Plus Jakarta Sans',sans-serif",fontWeight:600,fontSize:14,display:"inline-flex",alignItems:"center",transition:"all .26s"}} onMouseEnter={function(e){e.currentTarget.style.background="rgba(255,255,255,.09)";e.currentTarget.style.transform="translateY(-3px)";}} onMouseLeave={function(e){e.currentTarget.style.background="transparent";e.currentTarget.style.transform="none";}}>Explore Features ↓</a>
        </div>
      </div>
    </section>
  );
}

/* ── FOOTER — only Instagram + LinkedIn ── */
function Footer() {
  var cols=[
    {h:"Platform",  links:["About Us","Events","Gallery","Courses"]},
    {h:"Resources", links:["Certifications","Roadmaps","Quiz Arena","Channels"]},
    {h:"Connect",   links:["Instagram","LinkedIn"]},
  ];
  /* SVG social icons */
  var socials=[
    {
      label:"Instagram",
      href:"https://instagram.com",
      svg:"M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z",
    },
    {
      label:"LinkedIn",
      href:"https://linkedin.com",
      svg:"M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
    },
  ];
  return (
    <footer style={{background:"#0F3A3A",padding:"50px 44px 26px"}}>
      <div className="wrap">
        <div style={{display:"grid",gridTemplateColumns:"2fr 1fr 1fr 1fr",gap:40,marginBottom:38}}>
          <div>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:12}}>
              <AwsLogo size={32} light/>
              <div>
                <div style={{fontWeight:800,fontSize:13,color:C.goldL}}>AWS SBG REC</div>
                <div style={{fontSize:10,color:"rgba(255,255,255,.38)"}}>Student Builders Group · REC</div>
              </div>
            </div>
            <p style={{color:"rgba(255,255,255,.42)",fontSize:12,lineHeight:1.72,maxWidth:230}}>Empowering the next generation of cloud professionals through community, learning, and innovation.</p>
          </div>
          {cols.map(function(col){return(
            <div key={col.h}>
              <h4 style={{fontWeight:800,fontSize:13,color:"rgba(255,255,255,.72)",marginBottom:13}}>{col.h}</h4>
              {col.links.map(function(l){return(
                <a key={l} href="#" style={{display:"block",color:"rgba(255,255,255,.36)",fontSize:12,textDecoration:"none",marginBottom:9,transition:"color .2s",fontWeight:500}} onMouseEnter={function(e){e.target.style.color=C.goldL;}} onMouseLeave={function(e){e.target.style.color="rgba(255,255,255,.36)";}}>
                  {l}
                </a>
              );})}
            </div>
          );})}
        </div>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",paddingTop:20,borderTop:"1px solid rgba(255,255,255,.07)"}}>
          <div style={{color:"rgba(255,255,255,.22)",fontSize:11}}>© 2024 AWS Student Builders Group REC. All rights reserved.</div>
          {/* Only Instagram + LinkedIn */}
          <div style={{display:"flex",gap:10}}>
            {socials.map(function(s){return(
              <a key={s.label} href={s.href} title={s.label} style={{width:36,height:36,background:"rgba(255,255,255,.06)",border:"1px solid rgba(255,255,255,.12)",borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",textDecoration:"none",transition:"all .26s"}} onMouseEnter={function(e){e.currentTarget.style.background="rgba(0,200,200,.18)";e.currentTarget.style.borderColor="rgba(0,200,200,.4)";e.currentTarget.style.boxShadow="0 0 18px rgba(0,200,200,.3)";e.currentTarget.style.transform="translateY(-3px)";}} onMouseLeave={function(e){e.currentTarget.style.background="rgba(255,255,255,.06)";e.currentTarget.style.borderColor="rgba(255,255,255,.12)";e.currentTarget.style.boxShadow="none";e.currentTarget.style.transform="none";}}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="rgba(255,255,255,.7)"><path d={s.svg}/></svg>
              </a>
            );})}
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ── APP ── */
export default function LandingPage() {
  const [auth,setAuth]=useState(null);
  const open=useCallback(function(m){setAuth(m);},[]);
  const close=useCallback(function(){setAuth(null);},[]);
  return (
    <div>
      <style>{CSS}</style>
      <Cursor/>
      {auth&&<AuthModal mode={auth} onClose={close}/>}
      <Navbar onAuth={open}/>
      <Hero onAuth={open}/>
      <Features/>
      <EventsSection onAuth={open}/>
      <Gallery/>
      <Domains/>
      <WhyJoin onAuth={open}/>
      <Testimonials/>
      <CTA onAuth={open}/>
      <Footer/>
    </div>
  );
}
