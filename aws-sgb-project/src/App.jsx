import { useState, useEffect, useRef } from "react";

const C = {
  teal:"#005E63", tealD:"#004A4F", tealL:"#1B8080",
  cream:"#F5EDE3", sand:"#EDE0D0",
  gold:"#C8963A", goldL:"#E8B840",
  purple:"#7D6A8F", green:"#2E9E4F",
  text:"#1A2E2E", textM:"#4A6868", textS:"#8AABAC",
  border:"rgba(0,94,99,.12)",
};

const NAV = [
  { id:"dashboard", label:"Dashboard",     svg:"M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" },
  { id:"courses",   label:"Courses",        svg:"M12 3L1 9l11 6 9-4.91V17h2V9L12 3zm-7 9.74V16l7 3.83 7-3.83v-3.26L12 16.5 5 12.74z" },
  { id:"events",    label:"Events",         svg:"M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V6a2 2 0 00-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2zM7 12h5v5H7z" },
  { id:"roadmap",   label:"Roadmap",        svg:"M20.5 3l-.16.03L15 5.1 9 3 3.36 4.9c-.21.07-.36.25-.36.48V20.5c0 .28.22.5.5.5l.16-.03L9 18.9l6 2.1 5.64-1.9c.21-.07.36-.25.36-.48V3.5c0-.28-.22-.5-.5-.5zM10 5.47l4 1.4v11.66l-4-1.4V5.47zm-5 .99l3-1.01v11.7l-3 1.16V6.46zm14 11.08l-3 1.01V6.86l3-1.16v11.84z" },
  { id:"quiz",      label:"Quiz Arena",     svg:"M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8zm-1-5h2V7h-2v8zm0 4h2v-2h-2v2z" },
  { id:"certs",     label:"Certifications", svg:"M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" },
  { id:"channels",  label:"Channels",       svg:"M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z" },
  { id:"gallery",   label:"Gallery",        svg:"M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z" },
];

const BOT_NAV = [
  { id:"settings", label:"Settings", svg:"M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.19-.15.24-.42.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.19.15-.24.42-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z" },
  { id:"profile",  label:"Profile",  svg:"M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 3a3 3 0 110 6 3 3 0 010-6zm0 14.2a7.2 7.2 0 01-6-3.22c.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08a7.2 7.2 0 01-6 3.22z" },
];

const COURSES = [
  { title:"AWS Cloud Practitioner",  progress:72,  color:C.teal,   tag:"In Progress"  },
  { title:"Solutions Architect SAA", progress:34,  color:C.gold,   tag:"In Progress"  },
  { title:"DevOps on AWS",           progress:100, color:C.green,  tag:"Completed"    },
  { title:"Security Specialty",      progress:18,  color:C.purple, tag:"Just Started" },
];

const EVENTS = [
  { icon:"🎙", title:"Cloud Practitioner Workshop", date:"Dec 15", time:"10:00 AM", type:"Virtual",   status:"Open",     color:C.teal  },
  { icon:"💻", title:"Solutions Architect Bootcamp",date:"Dec 20", time:"2:00 PM",  type:"Hybrid",    status:"Few Spots",color:C.gold  },
  { icon:"🔒", title:"Security Deep Dive",          date:"Jan 5",  time:"9:00 AM",  type:"In-Person", status:"Open",     color:C.tealL },
];

const LEADERBOARD = [
  { rank:1, name:"Arjun M.", pts:2840, badge:"🏆", color:C.gold             },
  { rank:2, name:"Priya K.", pts:2650, badge:"🥈", color:"#8AABAC"          },
  { rank:3, name:"Sneha R.", pts:2410, badge:"🥉", color:C.gold             },
  { rank:4, name:"You",      pts:1920, badge:"⭐", color:C.teal, isYou:true },
  { rank:5, name:"Rahul S.", pts:1740, badge:"",   color:C.textS            },
];

const ANNOUNCEMENTS = [
  { icon:"📢", text:"AWS re:Invent 2024 recap — join us this Friday!",    time:"2h ago", color:C.tealL  },
  { icon:"🏆", text:"Quiz Arena Season 3 live. Top 10 win AWS vouchers!", time:"1d ago", color:C.gold   },
  { icon:"🎓", text:"New: MLOps on AWS course — enroll now for free.",    time:"2d ago", color:C.purple },
];

const CERTS = [
  { name:"Cloud Practitioner",  status:"Achieved",    icon:"☁",  color:C.teal,   date:"Oct 2024"         },
  { name:"Solutions Architect", status:"In Progress", icon:"⚙",  color:C.gold,   date:"Target: Mar 2025" },
  { name:"Developer Associate", status:"Planned",     icon:"💻", color:C.purple, date:"Q2 2025"          },
];

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap');

*,*::before,*::after{margin:0;padding:0;box-sizing:border-box;}
html,body,#root{height:100%;}
body{font-family:'Plus Jakarta Sans',sans-serif;background:#F5EDE3;color:#1A2E2E;overflow:hidden;-webkit-font-smoothing:antialiased;}

::-webkit-scrollbar{width:5px;}
::-webkit-scrollbar-track{background:transparent;}
::-webkit-scrollbar-thumb{background:#1B8080;border-radius:4px;}
::-webkit-scrollbar-thumb:hover{background:#005E63;}

.layout{display:flex;height:100vh;width:100vw;overflow:hidden;}

.sb{width:252px;min-width:252px;background:linear-gradient(180deg,#0A2426 0%,#0D2B2E 60%,#0A2426 100%);display:flex;flex-direction:column;height:100vh;overflow:hidden;position:relative;transition:width .3s cubic-bezier(.4,0,.2,1),min-width .3s cubic-bezier(.4,0,.2,1);flex-shrink:0;z-index:50;border-right:1px solid rgba(255,255,255,.05);}
.sb.col{width:72px;min-width:72px;}
.sb::after{content:'';position:absolute;top:0;left:0;right:0;bottom:0;background:radial-gradient(ellipse 120% 40% at 50% 0%,rgba(0,94,99,.18) 0%,transparent 70%);pointer-events:none;}

.sb-brand{display:flex;align-items:center;gap:12px;padding:18px 16px 14px;border-bottom:1px solid rgba(255,255,255,.06);min-height:70px;flex-shrink:0;position:relative;z-index:1;}

.sb-label{font-size:9px;font-weight:700;color:rgba(255,255,255,.22);text-transform:uppercase;letter-spacing:.15em;padding:14px 18px 4px;white-space:nowrap;overflow:hidden;flex-shrink:0;}
.col .sb-label{opacity:0;pointer-events:none;}

.sn{display:flex;align-items:center;gap:12px;margin:1px 10px;padding:0 8px;height:44px;border-radius:11px;font-size:13px;font-weight:600;color:rgba(255,255,255,.48);cursor:pointer;position:relative;transition:color .2s,background .2s;white-space:nowrap;overflow:hidden;flex-shrink:0;user-select:none;}
.sn:hover{color:rgba(255,255,255,.88);background:rgba(255,255,255,.07);}
.sn.on{color:#fff;background:linear-gradient(90deg,rgba(0,94,99,.55),rgba(27,128,128,.35));}
.sn.on::before{content:'';position:absolute;left:0;top:8px;bottom:8px;width:3px;border-radius:0 3px 3px 0;background:linear-gradient(180deg,#E8B840,#C8963A);}

.sn-ic{width:36px;height:36px;border-radius:9px;display:flex;align-items:center;justify-content:center;flex-shrink:0;background:rgba(255,255,255,.05);transition:background .2s,box-shadow .2s;}
.sn:hover .sn-ic{background:rgba(255,255,255,.1);}
.sn.on .sn-ic{background:rgba(255,255,255,.14);box-shadow:0 0 12px rgba(0,168,180,.3);}

.sn-dot{margin-left:auto;width:6px;height:6px;border-radius:50%;background:#E8B840;flex-shrink:0;opacity:0;transition:opacity .2s;}
.sn.on .sn-dot{opacity:1;}

.sn-txt{flex:1;font-size:13px;font-weight:600;transition:opacity .2s,transform .2s;}
.col .sn-txt{opacity:0;transform:translateX(-6px);pointer-events:none;}
.col .sn-dot{display:none;}

.sb-nav{flex:1;overflow-y:auto;overflow-x:hidden;padding:4px 0;position:relative;z-index:1;}
.sb-nav::-webkit-scrollbar{width:3px;}

.sb-bot{border-top:1px solid rgba(255,255,255,.06);padding:6px 0 10px;flex-shrink:0;position:relative;z-index:1;}

.sb-user{display:flex;align-items:center;gap:10px;margin:8px 10px 2px;padding:10px;border-radius:12px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.07);cursor:pointer;transition:background .2s;overflow:hidden;}
.sb-user:hover{background:rgba(255,255,255,.09);}

.sb-toggle{position:absolute;top:18px;right:-13px;width:26px;height:26px;border-radius:50%;background:#005E63;border:2px solid #0A2426;display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:60;color:#fff;font-size:13px;line-height:1;transition:background .2s,transform .2s;box-shadow:0 2px 8px rgba(0,0,0,.35);}
.sb-toggle:hover{background:#1B8080;transform:scale(1.12);}

.main{flex:1;display:flex;flex-direction:column;overflow:hidden;min-width:0;}

.topbar{height:64px;flex-shrink:0;display:flex;align-items:center;justify-content:space-between;padding:0 28px;background:rgba(245,237,227,.95);backdrop-filter:blur(16px);border-bottom:1px solid rgba(0,94,99,.1);position:relative;z-index:30;}

.search{display:flex;align-items:center;gap:9px;background:#fff;border:1px solid rgba(0,94,99,.14);border-radius:11px;padding:0 14px;height:38px;width:210px;transition:all .22s;}
.search:focus-within{border-color:#005E63;box-shadow:0 0 0 3px rgba(0,94,99,.1);width:240px;}
.search input{border:none;outline:none;font-size:13px;color:#1A2E2E;background:transparent;width:100%;font-family:'Plus Jakarta Sans',sans-serif;}
.search input::placeholder{color:#8AABAC;}

.ib{width:40px;height:40px;border-radius:11px;background:#fff;border:1px solid rgba(0,94,99,.14);display:flex;align-items:center;justify-content:center;cursor:pointer;transition:all .22s;position:relative;}
.ib:hover{border-color:#005E63;box-shadow:0 0 0 3px rgba(0,94,99,.09);}

.nb{position:absolute;top:-4px;right:-4px;width:18px;height:18px;border-radius:50%;background:#E8453A;color:#fff;font-size:9px;font-weight:800;display:flex;align-items:center;justify-content:center;border:2px solid #F5EDE3;}

.av{width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,#005E63,#1B8080);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:14px;color:#fff;border:2px solid #F5EDE3;box-shadow:0 0 0 2px #005E63;flex-shrink:0;cursor:pointer;}

.notif-drop{position:absolute;right:0;top:52px;width:300px;background:#fff;border-radius:16px;border:1px solid rgba(0,94,99,.12);box-shadow:0 16px 48px rgba(0,94,99,.15);z-index:200;animation:dropIn .22s ease;overflow:hidden;}
@keyframes dropIn{from{opacity:0;transform:translateY(-8px) scale(.97)}to{opacity:1;transform:none}}

.content{flex:1;overflow-y:auto;padding:26px 28px 32px;}

.stat{background:#fff;border:1px solid rgba(0,94,99,.1);border-radius:18px;padding:20px;position:relative;overflow:hidden;transition:transform .28s cubic-bezier(.34,1.56,.64,1),box-shadow .28s;}
.stat:hover{transform:translateY(-5px);box-shadow:0 16px 40px rgba(0,94,99,.13);}
.stat-glow{position:absolute;width:88px;height:88px;border-radius:50%;right:-18px;bottom:-18px;opacity:.09;background:var(--sc,#005E63);}

.card{background:#fff;border:1px solid rgba(0,94,99,.1);border-radius:18px;padding:22px;transition:transform .28s cubic-bezier(.34,1.56,.64,1),box-shadow .28s;}
.card:hover{transform:translateY(-3px);box-shadow:0 12px 32px rgba(0,94,99,.1);}

.pb{height:7px;background:rgba(0,94,99,.1);border-radius:100px;overflow:hidden;margin-top:8px;}
.pbf{height:100%;border-radius:100px;}

.row-item{display:flex;align-items:center;gap:13px;padding:13px 14px;background:#F5EDE3;border-radius:13px;border:1px solid rgba(0,94,99,.1);transition:all .22s;cursor:pointer;margin-bottom:9px;}
.row-item:last-child{margin-bottom:0;}
.row-item:hover{background:#fff;border-color:rgba(0,94,99,.25);transform:translateX(5px);box-shadow:0 6px 20px rgba(0,94,99,.1);}

@keyframes fadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
@keyframes countUp{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}
@keyframes progIn{from{width:0}}

.fu {animation:fadeUp .45s ease both;}
.fu1{animation-delay:.05s}
.fu2{animation-delay:.1s}
.fu3{animation-delay:.15s}
.fu4{animation-delay:.2s}
.fu5{animation-delay:.25s}
`;

function Logo({size=34,light=false}){
  return(
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
      <rect width="36" height="36" rx="9" fill={light?"rgba(255,255,255,.13)":"#2BA8E0"}/>
      <rect x="11" y="4"  width="4" height="5" rx="1" fill="#fff"/>
      <rect x="21" y="4"  width="4" height="5" rx="1" fill="#fff"/>
      <rect x="11" y="27" width="4" height="5" rx="1" fill="#fff"/>
      <rect x="21" y="27" width="4" height="5" rx="1" fill="#fff"/>
      <rect x="4"  y="11" width="5" height="3" rx="1" fill="#fff"/>
      <rect x="4"  y="17" width="5" height="3" rx="1" fill="#fff"/>
      <rect x="4"  y="23" width="5" height="3" rx="1" fill="#fff"/>
      <rect x="27" y="11" width="5" height="3" rx="1" fill="#fff"/>
      <rect x="27" y="17" width="5" height="3" rx="1" fill="#fff"/>
      <rect x="27" y="23" width="5" height="3" rx="1" fill="#fff"/>
      <rect x="9"  y="9"  width="18" height="18" rx="2" fill="none" stroke="#fff" strokeWidth="2"/>
      <rect x="13" y="13" width="10" height="10" rx="1" fill="#fff"/>
    </svg>
  );
}

function Icon({d,size=18,color="rgba(255,255,255,.6)"}){
  return(
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} style={{flexShrink:0,display:"block"}}>
      <path d={d}/>
    </svg>
  );
}

function useCount(target,go){
  const [v,setV]=useState(0);
  useEffect(()=>{
    if(!go)return;
    const n=parseInt(target)||0;
    if(!n){setV(target);return;}
    let c=0;const s=n/70;
    const t=setInterval(()=>{c=Math.min(c+s,n);setV(Math.floor(c));if(c>=n)clearInterval(t);},18);
    return()=>clearInterval(t);
  },[target,go]);
  return v;
}

function Sidebar({active,setActive,col,setCol}){
  return(
    <div className={`sb${col?" col":""}`}>
      <button className="sb-toggle" onClick={()=>setCol(!col)} title={col?"Expand":"Collapse"}>
        {col?"›":"‹"}
      </button>
      <div className="sb-brand">
        <Logo size={36} light/>
        {!col&&(
          <div style={{overflow:"hidden",minWidth:0}}>
            <div style={{fontWeight:800,fontSize:13,color:"#fff",lineHeight:1.2,whiteSpace:"nowrap"}}>AWS SBG REC</div>
            <div style={{fontSize:10,color:"rgba(255,255,255,.4)",whiteSpace:"nowrap",marginTop:1}}>Student Builders Group</div>
          </div>
        )}
      </div>
      <div className="sb-nav">
        {!col&&<div className="sb-label">Main Menu</div>}
        {NAV.map(function(n){
          var on=active===n.id;
          return(
            <div key={n.id} className={`sn${on?" on":""}`}
              onClick={()=>setActive(n.id)}
              title={col?n.label:""}
              style={{justifyContent:col?"center":"flex-start",padding:col?"0":"0 8px"}}>
              <div className="sn-ic">
                <Icon d={n.svg} size={18} color={on?"#E8B840":"rgba(255,255,255,.58)"}/>
              </div>
              {!col&&<span className="sn-txt">{n.label}</span>}
              {!col&&<div className="sn-dot"/>}
            </div>
          );
        })}
        {!col&&<div className="sb-label" style={{marginTop:6}}>Account</div>}
        {BOT_NAV.map(function(n){
          var on=active===n.id;
          return(
            <div key={n.id} className={`sn${on?" on":""}`}
              onClick={()=>setActive(n.id)}
              title={col?n.label:""}
              style={{justifyContent:col?"center":"flex-start",padding:col?"0":"0 8px"}}>
              <div className="sn-ic">
                <Icon d={n.svg} size={18} color={on?"#E8B840":"rgba(255,255,255,.58)"}/>
              </div>
              {!col&&<span className="sn-txt">{n.label}</span>}
              {!col&&<div className="sn-dot"/>}
            </div>
          );
        })}
      </div>
      <div className="sb-bot">
        <div className="sb-user" title={col?"John Doe":""}>
          <div style={{width:30,height:30,borderRadius:"50%",background:"linear-gradient(135deg,#005E63,#1B8080)",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:12,color:"#fff",flexShrink:0}}>J</div>
          {!col&&(
            <div style={{overflow:"hidden",minWidth:0}}>
              <div style={{fontWeight:700,fontSize:12,color:"#fff",whiteSpace:"nowrap"}}>John Doe</div>
              <div style={{fontSize:10,color:"rgba(255,255,255,.4)",whiteSpace:"nowrap"}}>Cloud Explorer</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Topbar({active,notifs,setNotifs}){
  const [drop,setDrop]=useState(false);
  var title=(NAV.concat(BOT_NAV)).find(n=>n.id===active)||{label:"Dashboard"};
  return(
    <div className="topbar">
      <div>
        <div style={{fontWeight:800,fontSize:17,color:C.text,lineHeight:1.2}}>{title.label}</div>
        <div style={{fontSize:11,color:C.textS,marginTop:1}}>Welcome back, John 👋</div>
      </div>
      <div style={{display:"flex",alignItems:"center",gap:10}}>
        <div className="search">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.textS} strokeWidth="2.2" strokeLinecap="round">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input placeholder="Search courses, events…"/>
        </div>
        <div style={{position:"relative"}}>
          <div className="ib" onClick={()=>{setDrop(!drop);setNotifs(0);}}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.teal} strokeWidth="2" strokeLinecap="round">
              <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"/>
            </svg>
            {notifs>0&&<div className="nb">{notifs}</div>}
          </div>
          {drop&&(
            <div className="notif-drop">
              <div style={{padding:"13px 16px 9px",borderBottom:`1px solid ${C.border}`,fontWeight:700,fontSize:13,color:C.text}}>Notifications</div>
              {ANNOUNCEMENTS.map(function(a,i){
                return(
                  <div key={i} style={{display:"flex",gap:11,padding:"11px 16px",borderBottom:i<2?`1px solid ${C.border}`:"none",cursor:"pointer",transition:"background .18s"}}
                    onMouseEnter={e=>e.currentTarget.style.background="#F5EDE3"}
                    onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                    <div style={{width:32,height:32,borderRadius:9,background:a.color+"18",display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,flexShrink:0}}>{a.icon}</div>
                    <div>
                      <div style={{fontSize:12,color:C.text,fontWeight:600,lineHeight:1.45,marginBottom:2}}>{a.text}</div>
                      <div style={{fontSize:10,color:C.textS}}>{a.time}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
        <div className="av">J</div>
      </div>
    </div>
  );
}

function Stat({icon,label,value,sub,color,delay}){
  const ref=useRef(null);
  const [go,setGo]=useState(false);
  const v=useCount(value,go);
  useEffect(()=>{
    const obs=new IntersectionObserver(([e])=>{if(e.isIntersecting)setGo(true);},{threshold:.4});
    if(ref.current)obs.observe(ref.current);
    return()=>obs.disconnect();
  },[]);
  return(
    <div className="stat fu" ref={ref} style={{"--sc":color,animationDelay:delay+"s"}}>
      <div style={{position:"absolute",top:0,left:0,right:0,height:3,background:color,borderRadius:"18px 18px 0 0"}}/>
      <div className="stat-glow"/>
      <div style={{width:42,height:42,borderRadius:12,background:color+"18",display:"flex",alignItems:"center",justifyContent:"center",marginBottom:13}}>
        <svg width="21" height="21" viewBox="0 0 24 24" fill={color}><path d={icon}/></svg>
      </div>
      <div style={{fontWeight:900,fontSize:28,color:C.text,lineHeight:1,animation:go?"countUp .6s ease both":"none"}}>
        {v}{typeof value==="string"?value.replace(/\d/g,""):""}
      </div>
      <div style={{fontWeight:700,fontSize:13,color:C.text,marginTop:4}}>{label}</div>
      <div style={{fontSize:11,color:C.textS,marginTop:2}}>{sub}</div>
    </div>
  );
}

function DashboardPage(){
  const stats=[
    {icon:"M12 3L1 9l11 6 9-4.91V17h2V9L12 3zm-7 9.74V16l7 3.83 7-3.83v-3.26L12 16.5 5 12.74z",
     label:"Courses Enrolled",value:"4",  sub:"2 in progress",     color:C.teal,  delay:0},
    {icon:"M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
     label:"Certifications",  value:"1",  sub:"2 more planned",    color:C.gold,  delay:.06},
    {icon:"M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V6a2 2 0 00-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2zM7 12h5v5H7z",
     label:"Events Attended", value:"8",  sub:"3 upcoming",        color:C.purple,delay:.12},
    {icon:"M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8zm-1-5h2V7h-2v8zm0 4h2v-2h-2v2z",
     label:"Quiz Score",      value:"87", sub:"Top 15% this month",color:C.tealL, delay:.18},
  ];
  const [hC,setHC]=useState(null);
  const [hE,setHE]=useState(null);
  return(
    <div className="content">
      {/* banner */}
      <div className="fu" style={{background:`linear-gradient(135deg,${C.teal},${C.tealL} 55%,${C.tealD})`,borderRadius:20,padding:"24px 28px",marginBottom:22,position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",top:-44,right:-44,width:200,height:200,borderRadius:"50%",background:"rgba(255,255,255,.05)",pointerEvents:"none"}}/>
        <div style={{position:"relative",zIndex:1}}>
          <div style={{fontSize:10,fontWeight:700,color:"rgba(255,255,255,.6)",textTransform:"uppercase",letterSpacing:".13em",marginBottom:7}}>☁ AWS SBG REC</div>
          <h2 style={{fontWeight:900,fontSize:"clamp(1.3rem,2.2vw,1.75rem)",color:"#fff",marginBottom:7,lineHeight:1.22}}>Good morning, John! 🚀</h2>
          <p style={{color:"rgba(255,255,255,.68)",fontSize:13,maxWidth:480,lineHeight:1.6}}>You're on track. Complete your Solutions Architect course this week and climb the leaderboard.</p>
          <div style={{marginTop:18,display:"flex",gap:10}}>
            <button style={{padding:"9px 22px",borderRadius:100,background:"#fff",color:C.teal,border:"none",fontFamily:"'Plus Jakarta Sans',sans-serif",fontWeight:700,fontSize:13,cursor:"pointer",transition:"all .22s"}}
              onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-2px)";e.currentTarget.style.boxShadow="0 8px 22px rgba(0,0,0,.18)";}}
              onMouseLeave={e=>{e.currentTarget.style.transform="none";e.currentTarget.style.boxShadow="none";}}>
              Continue Learning →
            </button>
            <button style={{padding:"9px 22px",borderRadius:100,background:"rgba(255,255,255,.14)",color:"#fff",border:"1px solid rgba(255,255,255,.28)",fontFamily:"'Plus Jakarta Sans',sans-serif",fontWeight:600,fontSize:13,cursor:"pointer",transition:"background .22s"}}
              onMouseEnter={e=>e.currentTarget.style.background="rgba(255,255,255,.22)"}
              onMouseLeave={e=>e.currentTarget.style.background="rgba(255,255,255,.14)"}>
              View Events
            </button>
          </div>
        </div>
      </div>

      {/* stats */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14,marginBottom:20}}>
        {stats.map((s,i)=><Stat key={i} {...s}/>)}
      </div>

      {/* mid row */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16}}>
        <div className="card fu fu2">
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:16}}>
            <div style={{fontWeight:800,fontSize:15,color:C.text}}>My Courses</div>
            <button style={{fontSize:12,fontWeight:700,color:C.teal,background:"none",border:"none",padding:"4px 10px",borderRadius:8,cursor:"pointer",transition:"background .2s"}}
              onMouseEnter={e=>e.currentTarget.style.background="rgba(0,94,99,.07)"}
              onMouseLeave={e=>e.currentTarget.style.background="none"}>View All →</button>
          </div>
          {COURSES.map(function(c,i){
            return(
              <div key={i} className="row-item" onMouseEnter={()=>setHC(i)} onMouseLeave={()=>setHC(null)}>
                <div style={{width:10,height:10,borderRadius:"50%",background:c.color,flexShrink:0,boxShadow:hC===i?`0 0 8px ${c.color}88`:"none",transition:"box-shadow .22s"}}/>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
                    <div style={{fontWeight:700,fontSize:13,color:C.text,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",marginRight:8}}>{c.title}</div>
                    <span style={{fontSize:10,fontWeight:700,padding:"2px 9px",borderRadius:100,background:c.color+"16",color:c.color,border:`1px solid ${c.color}28`,flexShrink:0}}>{c.tag}</span>
                  </div>
                  <div style={{display:"flex",alignItems:"center",gap:9}}>
                    <div className="pb" style={{flex:1}}>
                      <div className="pbf" style={{width:c.progress+"%",background:`linear-gradient(90deg,${c.color},${c.color}BB)`,animation:"progIn 1.1s ease"}}/>
                    </div>
                    <span style={{fontSize:11,fontWeight:800,color:c.color,width:30,textAlign:"right"}}>{c.progress}%</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="card fu fu3">
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:16}}>
            <div style={{fontWeight:800,fontSize:15,color:C.text}}>Upcoming Events</div>
            <button style={{padding:"6px 14px",borderRadius:100,background:C.teal,color:"#fff",border:"none",fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:12,fontWeight:700,display:"flex",alignItems:"center",gap:6,cursor:"pointer",transition:"all .22s"}}
              onMouseEnter={e=>{e.currentTarget.style.background=C.tealD;e.currentTarget.style.transform="translateY(-1px)";}}
              onMouseLeave={e=>{e.currentTarget.style.background=C.teal;e.currentTarget.style.transform="none";}}>
              <span style={{fontSize:17,lineHeight:1,marginTop:-1}}>+</span> Register
            </button>
          </div>
          {EVENTS.map(function(ev,i){
            return(
              <div key={i} className="row-item" onMouseEnter={()=>setHE(i)} onMouseLeave={()=>setHE(null)}>
                <div style={{width:42,height:42,borderRadius:12,display:"flex",alignItems:"center",justifyContent:"center",fontSize:19,flexShrink:0,transition:"background .22s",background:hE===i?ev.color+"26":ev.color+"16"}}>{ev.icon}</div>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontWeight:700,fontSize:13,color:C.text,marginBottom:3,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{ev.title}</div>
                  <div style={{display:"flex",gap:7,alignItems:"center"}}>
                    <span style={{fontSize:11,color:C.textM}}>{ev.date} · {ev.time}</span>
                    <span style={{fontSize:10,fontWeight:600,padding:"1px 7px",borderRadius:100,background:ev.color+"14",color:ev.color}}>{ev.type}</span>
                  </div>
                </div>
                <span style={{fontSize:10,fontWeight:700,padding:"4px 10px",borderRadius:100,flexShrink:0,background:ev.status==="Few Spots"?"rgba(200,150,58,.12)":"rgba(0,94,99,.08)",color:ev.status==="Few Spots"?C.gold:C.teal,border:`1px solid ${ev.status==="Few Spots"?C.gold+"28":C.teal+"22"}`}}>
                  {ev.status}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* bottom row */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:16}}>
        <div className="card fu fu3">
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14}}>
            <div style={{fontWeight:800,fontSize:15,color:C.text}}>🏆 Leaderboard</div>
            <span style={{fontSize:10,fontWeight:700,color:C.teal,background:"rgba(0,94,99,.08)",padding:"3px 9px",borderRadius:100}}>Quiz Arena</span>
          </div>
          {LEADERBOARD.map(function(l,i){
            return(
              <div key={i} style={{display:"flex",alignItems:"center",gap:11,padding:"8px 10px",borderRadius:11,marginBottom:4,background:l.isYou?C.teal+"0F":"transparent",border:l.isYou?`1.5px solid ${C.teal}28`:"1.5px solid transparent",transition:"background .2s"}}
                onMouseEnter={e=>{if(!l.isYou)e.currentTarget.style.background="#F5EDE3";}}
                onMouseLeave={e=>{if(!l.isYou)e.currentTarget.style.background="transparent";}}>
                <div style={{fontWeight:800,fontSize:14,color:l.isYou?C.teal:C.textS,width:22,textAlign:"center",flexShrink:0}}>{l.badge||"#"+l.rank}</div>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontWeight:700,fontSize:13,color:l.isYou?C.teal:C.text,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{l.name}{l.isYou?" ← You":""}</div>
                </div>
                <div style={{fontWeight:800,fontSize:13,color:l.color,flexShrink:0}}>{l.pts.toLocaleString()} pts</div>
              </div>
            );
          })}
        </div>

        <div className="card fu fu4">
          <div style={{fontWeight:800,fontSize:15,color:C.text,marginBottom:14}}>My Certifications</div>
          {CERTS.map(function(cert,i){
            return(
              <div key={i} className="row-item">
                <div style={{width:36,height:36,borderRadius:10,background:cert.color+"16",display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,flexShrink:0}}>{cert.icon}</div>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontWeight:700,fontSize:12,color:C.text,marginBottom:4,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{cert.name}</div>
                  <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                    <span style={{fontSize:10,fontWeight:700,padding:"2px 8px",borderRadius:100,background:cert.status==="Achieved"?C.green+"18":cert.status==="In Progress"?C.gold+"14":"rgba(0,94,99,.08)",color:cert.status==="Achieved"?C.green:cert.status==="In Progress"?C.gold:C.textM}}>{cert.status}</span>
                    <span style={{fontSize:10,color:C.textS}}>{cert.date}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="card fu fu5">
          <div style={{fontWeight:800,fontSize:15,color:C.text,marginBottom:14}}>📢 Announcements</div>
          {ANNOUNCEMENTS.map(function(a,i){
            return(
              <div key={i} className="row-item">
                <div style={{width:34,height:34,borderRadius:9,background:a.color+"18",display:"flex",alignItems:"center",justifyContent:"center",fontSize:15,flexShrink:0}}>{a.icon}</div>
                <div style={{minWidth:0}}>
                  <div style={{fontSize:12,color:C.text,fontWeight:600,lineHeight:1.5,marginBottom:3}}>{a.text}</div>
                  <div style={{fontSize:10,color:C.textS}}>{a.time}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function Placeholder({id}){
  var item=(NAV.concat(BOT_NAV)).find(n=>n.id===id)||{label:id,svg:""};
  return(
    <div style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:40}}>
      <div style={{width:72,height:72,borderRadius:20,background:C.teal+"14",display:"flex",alignItems:"center",justifyContent:"center",marginBottom:20}}>
        <svg width="32" height="32" viewBox="0 0 24 24" fill={C.teal}><path d={item.svg}/></svg>
      </div>
      <h2 style={{fontWeight:900,fontSize:"1.6rem",color:C.text,marginBottom:8}}>{item.label}</h2>
      <p style={{color:C.textM,fontSize:14}}>This section is coming soon. Stay tuned!</p>
    </div>
  );
}

export default function App(){
  const [active,setActive]=useState("dashboard");
  const [col,setCol]=useState(false);
  const [notifs,setNotifs]=useState(3);
  return(
    <div>
      <style>{CSS}</style>
      <div className="layout">
        <Sidebar active={active} setActive={setActive} col={col} setCol={setCol}/>
        <div className="main">
          <Topbar active={active} notifs={notifs} setNotifs={setNotifs}/>
          {active==="dashboard"?<DashboardPage/>:<Placeholder id={active}/>}
        </div>
      </div>
    </div>
  );
}