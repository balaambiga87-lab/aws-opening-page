import { useState, useEffect, useRef } from "react";

/* ══════════════════════════════════════════════
   AWS SBG REC — POST-LOGIN DASHBOARD
   Design: Premium SaaS · Dark sidebar + cream main
   Font: Plus Jakarta Sans
══════════════════════════════════════════════ */

const C = {
  teal:    "#005E63",
  tealD:   "#004A4F",
  tealL:   "#1B8080",
  tealGlow:"rgba(0,94,99,.35)",
  cream:   "#F5EDE3",
  sand:    "#EDE0D0",
  white:   "#FFFFFF",
  gold:    "#C8963A",
  goldL:   "#E8B840",
  purple:  "#7D6A8F",
  green:   "#2E9E4F",
  text:    "#1A2E2E",
  textM:   "#4A6868",
  textS:   "#8AABAC",
  border:  "rgba(0,94,99,.12)",
  sb:      "#0D2B2E",   // sidebar bg
  sbL:     "#112E31",   // sidebar lighter
  sbBor:   "rgba(255,255,255,.07)",
};

/* ── NAV ITEMS ── */
const NAV = [
  { id:"dashboard", svg:"M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z",        label:"Dashboard"  },
  { id:"courses",   svg:"M12 3L1 9l11 6 9-4.91V17h2V9L12 3zm-7 9.74V16l7 3.83 7-3.83v-3.26L12 16.5 5 12.74z", label:"Courses"    },
  { id:"events",    svg:"M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V6a2 2 0 00-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2zM7 12h5v5H7z", label:"Events"     },
  { id:"roadmap",   svg:"M20.5 3l-.16.03L15 5.1 9 3 3.36 4.9c-.21.07-.36.25-.36.48V20.5c0 .28.22.5.5.5l.16-.03L9 18.9l6 2.1 5.64-1.9c.21-.07.36-.25.36-.48V3.5c0-.28-.22-.5-.5-.5zM10 5.47l4 1.4v11.66l-4-1.4V5.47zm-5 .99l3-1.01v11.7l-3 1.16V6.46zm14 11.08l-3 1.01V6.86l3-1.16v11.84z", label:"Roadmap"    },
  { id:"quiz",      svg:"M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8zm-1-5h2V7h-2v8zm0 4h2v-2h-2v2z", label:"Quiz Arena" },
  { id:"certs",     svg:"M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z", label:"Certifications"},
  { id:"channels",  svg:"M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-2 12H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z", label:"Channels"   },
  { id:"gallery",   svg:"M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z", label:"Gallery"    },
];

const BOTTOM_NAV = [
  { id:"settings",  svg:"M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 00.12-.61l-1.92-3.32a.488.488 0 00-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 00-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 00-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z", label:"Settings"   },
  { id:"profile",   svg:"M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 3a3 3 0 110 6 3 3 0 010-6zm0 14.2a7.2 7.2 0 01-6-3.22c.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08a7.2 7.2 0 01-6 3.22z", label:"Profile"    },
];

/* ── MOCK DATA ── */
const RECENT_COURSES = [
  { title:"AWS Cloud Practitioner",   progress:72, color:C.teal,   tag:"In Progress" },
  { title:"Solutions Architect SAA",  progress:34, color:C.gold,   tag:"In Progress" },
  { title:"DevOps on AWS",            progress:100,color:C.green,  tag:"Completed"   },
  { title:"Security Specialty",       progress:18, color:C.purple, tag:"Just Started" },
];

const UPCOMING_EVENTS = [
  { icon:"🎙", title:"Cloud Practitioner Workshop", date:"Dec 15",  time:"10:00 AM", type:"Virtual",    status:"Open",      color:C.teal   },
  { icon:"💻", title:"Solutions Architect Bootcamp",date:"Dec 20",  time:"2:00 PM",  type:"Hybrid",     status:"Few Spots", color:C.gold   },
  { icon:"🔒", title:"Security Deep Dive",          date:"Jan 5",   time:"9:00 AM",  type:"In-Person",  status:"Open",      color:C.tealL  },
];

const LEADERBOARD = [
  { rank:1, name:"Arjun M.",   pts:2840, badge:"🏆", color:C.gold  },
  { rank:2, name:"Priya K.",   pts:2650, badge:"🥈", color:"#8AABAC"},
  { rank:3, name:"Sneha R.",   pts:2410, badge:"🥉", color:C.gold  },
  { rank:4, name:"You",        pts:1920, badge:"⭐", color:C.teal, isYou:true },
  { rank:5, name:"Rahul S.",   pts:1740, badge:"",   color:C.textS },
];

const ANNOUNCEMENTS = [
  { icon:"📢", text:"AWS re:Invent 2024 recap session — join us this Friday!", time:"2h ago",  color:C.tealL },
  { icon:"🏆", text:"Quiz Arena Season 3 is now live. Top 10 win AWS vouchers!", time:"1d ago", color:C.gold  },
  { icon:"🎓", text:"New course added: MLOps on AWS — enroll now for free.",    time:"2d ago", color:C.purple},
];

const CERTIFICATIONS = [
  { name:"Cloud Practitioner",   status:"Achieved",    icon:"☁",  color:C.teal,   date:"Oct 2024" },
  { name:"Solutions Architect",  status:"In Progress", icon:"⚙",  color:C.gold,   date:"Target: Mar 2025" },
  { name:"Developer Associate",  status:"Planned",     icon:"💻", color:C.purple, date:"Q2 2025" },
];

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800;900&display=swap');

*,*::before,*::after{margin:0;padding:0;box-sizing:border-box;}
html{scroll-behavior:smooth;height:100%;}
body{
  background:#F5EDE3;
  color:#1A2E2E;
  font-family:'Plus Jakarta Sans',sans-serif;
  overflow-x:hidden;
  height:100%;
  -webkit-font-smoothing:antialiased;
}

/* scrollbar */
::-webkit-scrollbar{width:4px;}
::-webkit-scrollbar-track{background:transparent;}
::-webkit-scrollbar-thumb{background:#1B8080;border-radius:4px;}

/* layout */
.dash{display:flex;height:100vh;overflow:hidden;}

/* SIDEBAR */
.sb{
  width:240px;flex-shrink:0;
  background:#0D2B2E;
  display:flex;flex-direction:column;
  overflow:hidden;
  position:relative;
  transition:width .32s cubic-bezier(.4,0,.2,1);
  z-index:50;
}
.sb.collapsed{width:68px;}
.sb::before{
  content:'';position:absolute;inset:0;
  background:linear-gradient(180deg,rgba(0,94,99,.12) 0%,transparent 40%,rgba(200,150,58,.05) 100%);
  pointer-events:none;
}

/* sidebar nav item */
.sn{
  display:flex;align-items:center;gap:12px;
  padding:11px 18px;
  border-radius:12px;margin:2px 10px;
  font-size:13px;font-weight:600;
  color:rgba(255,255,255,.5);
  transition:all .22s ease;
  cursor:pointer;position:relative;overflow:hidden;
  white-space:nowrap;
}
.sn::before{
  content:'';position:absolute;inset:0;border-radius:12px;
  background:linear-gradient(135deg,rgba(0,94,99,.6),rgba(27,128,128,.4));
  opacity:0;transition:opacity .22s;
}
.sn:hover{color:rgba(255,255,255,.85);}
.sn:hover::before{opacity:.6;}
.sn.active{color:#fff;background:linear-gradient(135deg,rgba(0,94,99,.7),rgba(27,128,128,.5));}
.sn.active::after{
  content:'';position:absolute;left:0;top:20%;bottom:20%;
  width:3px;border-radius:0 3px 3px 0;
  background:linear-gradient(180deg,#E8B840,#C8963A);
}

.sn-icon{
  width:36px;height:36px;border-radius:10px;
  display:flex;align-items:center;justify-content:center;
  flex-shrink:0;transition:all .22s;
  background:rgba(255,255,255,.06);
}
.sn.active .sn-icon{background:rgba(255,255,255,.14);}
.sn:hover .sn-icon{background:rgba(255,255,255,.1);}

/* MAIN AREA */
.main{
  flex:1;overflow-y:auto;
  background:#F5EDE3;
  position:relative;
}

/* TOPBAR */
.topbar{
  position:sticky;top:0;z-index:40;
  background:rgba(245,237,227,.92);
  backdrop-filter:blur(18px);
  border-bottom:1px solid rgba(0,94,99,.1);
  padding:0 32px;height:62px;
  display:flex;align-items:center;justify-content:space-between;
}

/* CARDS */
.card{
  background:#fff;border:1px solid rgba(0,94,99,.1);
  border-radius:18px;padding:22px;
  transition:all .28s cubic-bezier(.34,1.56,.64,1);
}
.card:hover{transform:translateY(-3px);box-shadow:0 12px 36px rgba(0,94,99,.1);}

/* STAT CARD */
.stat{
  background:#fff;border:1px solid rgba(0,94,99,.1);
  border-radius:18px;padding:20px 22px;
  position:relative;overflow:hidden;
  transition:all .28s cubic-bezier(.34,1.56,.64,1);
}
.stat:hover{transform:translateY(-4px);box-shadow:0 14px 38px rgba(0,94,99,.12);}
.stat::after{
  content:'';position:absolute;
  width:80px;height:80px;border-radius:50%;
  right:-16px;bottom:-16px;
  opacity:.08;
  background:var(--sc,#005E63);
}

/* PROGRESS BAR */
.pbar{height:7px;background:rgba(0,94,99,.1);border-radius:100px;overflow:hidden;margin-top:8px;}
.pfill{height:100%;border-radius:100px;transition:width 1.2s cubic-bezier(.4,0,.2,1);}

/* BADGE */
.badge{display:inline-flex;align-items:center;gap:5px;padding:3px 10px;border-radius:100px;font-size:10px;font-weight:700;}

/* ANIMATIONS */
@keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes shimmer{0%{transform:translateX(-100%)}100%{transform:translateX(200%)}}
@keyframes pulse{0%,100%{opacity:.5}50%{opacity:1}}
@keyframes spin{from{transform:rotate(0)}to{transform:rotate(360deg)}}
@keyframes glowPulse{0%,100%{box-shadow:0 0 0 0 rgba(0,94,99,.25)}50%{box-shadow:0 0 0 8px rgba(0,94,99,0)}}
@keyframes slideIn{from{opacity:0;transform:translateX(-12px)}to{opacity:1;transform:translateX(0)}}
@keyframes countUp{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}
@keyframes notifPop{0%{opacity:0;transform:scale(.85) translateY(-6px)}100%{opacity:1;transform:scale(1) translateY(0)}}
@keyframes progressFill{from{width:0%}}

.fade-up{animation:fadeUp .5s ease both;}
.slide-in{animation:slideIn .4s ease both;}
`;

/* ── AWS LOGO SVG ── */
function AwsLogo({ size = 32, light = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none">
      <rect width="36" height="36" rx="9" fill={light ? "rgba(255,255,255,.14)" : "#2BA8E0"} />
      <rect x="11" y="4" width="4" height="5" rx="1" fill="#fff" />
      <rect x="21" y="4" width="4" height="5" rx="1" fill="#fff" />
      <rect x="11" y="27" width="4" height="5" rx="1" fill="#fff" />
      <rect x="21" y="27" width="4" height="5" rx="1" fill="#fff" />
      <rect x="4" y="11" width="5" height="3" rx="1" fill="#fff" />
      <rect x="4" y="17" width="5" height="3" rx="1" fill="#fff" />
      <rect x="4" y="23" width="5" height="3" rx="1" fill="#fff" />
      <rect x="27" y="11" width="5" height="3" rx="1" fill="#fff" />
      <rect x="27" y="17" width="5" height="3" rx="1" fill="#fff" />
      <rect x="27" y="23" width="5" height="3" rx="1" fill="#fff" />
      <rect x="9" y="9" width="18" height="18" rx="2" fill="none" stroke="#fff" strokeWidth="2" />
      <rect x="13" y="13" width="10" height="10" rx="1" fill="#fff" />
    </svg>
  );
}

/* ── SIDEBAR ── */
function Sidebar({ active, setActive, collapsed, setCollapsed }) {
  return (
    <div className={`sb${collapsed ? " collapsed" : ""}`}>

      {/* Brand */}
      <div style={{ padding: "20px 18px 16px", borderBottom: `1px solid ${C.sbBor}`, display: "flex", alignItems: "center", gap: 12, minHeight: 68 }}>
        <AwsLogo size={36} light />
        {!collapsed && (
          <div style={{ overflow: "hidden" }}>
            <div style={{ fontWeight: 800, fontSize: 13, color: "#fff", lineHeight: 1.2, whiteSpace: "nowrap" }}>AWS SBG REC</div>
            <div style={{ fontSize: 10, color: "rgba(255,255,255,.45)", whiteSpace: "nowrap" }}>Student Builders Group</div>
          </div>
        )}
      </div>

      {/* Toggle collapse button */}
      <button onClick={function () { setCollapsed(!collapsed); }}
        style={{ position: "absolute", top: 22, right: -12, width: 24, height: 24, borderRadius: "50%", background: C.teal, border: "2px solid #0D2B2E", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 12, zIndex: 60, transition: "all .28s" }}>
        {collapsed ? "›" : "‹"}
      </button>

      {/* Nav label */}
      {!collapsed && <div style={{ padding: "16px 18px 6px", fontSize: 9, fontWeight: 700, color: "rgba(255,255,255,.28)", textTransform: "uppercase", letterSpacing: ".14em" }}>MAIN MENU</div>}

      {/* Nav items */}
      <div style={{ flex: 1, overflowY: "auto", padding: "4px 0" }}>
        {NAV.map(function (n) {
          var isA = active === n.id;
          return (
            <div key={n.id} className={`sn${isA ? " active" : ""}`} onClick={function () { setActive(n.id); }}
              title={collapsed ? n.label : ""}>
              <div className="sn-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill={isA ? C.goldL : "rgba(255,255,255,.6)"} style={{ transition: "fill .22s", position: "relative", zIndex: 1 }}>
                  <path d={n.svg} />
                </svg>
              </div>
              {!collapsed && <span style={{ position: "relative", zIndex: 1 }}>{n.label}</span>}
              {!collapsed && isA && <div style={{ marginLeft: "auto", width: 6, height: 6, borderRadius: "50%", background: C.goldL, position: "relative", zIndex: 1 }} />}
            </div>
          );
        })}
      </div>

      {/* Bottom nav */}
      {!collapsed && <div style={{ padding: "4px 0 8px", borderTop: `1px solid ${C.sbBor}` }}>
        <div style={{ padding: "8px 18px 4px", fontSize: 9, fontWeight: 700, color: "rgba(255,255,255,.28)", textTransform: "uppercase", letterSpacing: ".14em" }}>ACCOUNT</div>
        {BOTTOM_NAV.map(function (n) {
          return (
            <div key={n.id} className="sn" onClick={function () { setActive(n.id); }}>
              <div className="sn-icon">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="rgba(255,255,255,.5)"><path d={n.svg} /></svg>
              </div>
              <span style={{ position: "relative", zIndex: 1 }}>{n.label}</span>
            </div>
          );
        })}
        {/* User chip */}
        <div style={{ margin: "10px 10px 4px", background: "rgba(255,255,255,.06)", borderRadius: 12, padding: "10px 12px", display: "flex", alignItems: "center", gap: 10, border: `1px solid ${C.sbBor}` }}>
          <div style={{ width: 30, height: 30, borderRadius: "50%", background: `linear-gradient(135deg,${C.teal},${C.tealL})`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 12, color: "#fff", flexShrink: 0 }}>J</div>
          <div style={{ overflow: "hidden" }}>
            <div style={{ fontWeight: 700, fontSize: 12, color: "#fff", whiteSpace: "nowrap" }}>John Doe</div>
            <div style={{ fontSize: 10, color: "rgba(255,255,255,.4)", whiteSpace: "nowrap" }}>Cloud Explorer</div>
          </div>
        </div>
      </div>}
    </div>
  );
}

/* ── TOPBAR ── */
function Topbar({ active, notifs, setNotifs }) {
  const [showNotif, setShowNotif] = useState(false);
  var title = NAV.find(function (n) { return n.id === active; }) || { label: "Dashboard" };
  return (
    <div className="topbar">
      <div>
        <div style={{ fontWeight: 800, fontSize: 18, color: C.text }}>{title.label}</div>
        <div style={{ fontSize: 11, color: C.textS }}>Welcome back, John 👋</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        {/* Search */}
        <div style={{ display: "flex", alignItems: "center", gap: 9, background: "#fff", border: `1px solid ${C.border}`, borderRadius: 12, padding: "8px 14px", width: 200, transition: "all .22s" }}
          onMouseEnter={function (e) { e.currentTarget.style.borderColor = C.teal; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(0,94,99,.08)"; }}
          onMouseLeave={function (e) { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.boxShadow = "none"; }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.textS} strokeWidth="2.2" strokeLinecap="round">
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input placeholder="Search..." style={{ border: "none", outline: "none", fontSize: 13, color: C.text, background: "transparent", width: "100%", fontFamily: "'Plus Jakarta Sans',sans-serif" }} />
        </div>

        {/* Notification bell */}
        <div style={{ position: "relative" }}>
          <button onClick={function () { setShowNotif(!showNotif); setNotifs(0); }}
            style={{ width: 40, height: 40, borderRadius: 12, background: "#fff", border: `1px solid ${C.border}`, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", transition: "all .22s" }}
            onMouseEnter={function (e) { e.currentTarget.style.borderColor = C.teal; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(0,94,99,.08)"; }}
            onMouseLeave={function (e) { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.boxShadow = "none"; }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.teal} strokeWidth="2" strokeLinecap="round">
              <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" />
            </svg>
            {notifs > 0 && <div style={{ position: "absolute", top: -4, right: -4, width: 18, height: 18, borderRadius: "50%", background: "#E8453A", color: "#fff", fontSize: 9, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", border: "2px solid " + C.cream }}>{notifs}</div>}
          </button>
          {showNotif && (
            <div style={{ position: "absolute", right: 0, top: 48, width: 300, background: "#fff", borderRadius: 16, border: `1px solid ${C.border}`, boxShadow: "0 16px 48px rgba(0,94,99,.14)", zIndex: 100, animation: "notifPop .25s ease" }}>
              <div style={{ padding: "14px 18px 10px", borderBottom: `1px solid ${C.border}`, fontWeight: 700, fontSize: 13, color: C.text }}>Notifications</div>
              {ANNOUNCEMENTS.map(function (a, i) {
                return (
                  <div key={i} style={{ display: "flex", gap: 12, padding: "12px 18px", borderBottom: i < 2 ? `1px solid ${C.border}` : "none", transition: "background .2s" }}
                    onMouseEnter={function (e) { e.currentTarget.style.background = C.cream; }}
                    onMouseLeave={function (e) { e.currentTarget.style.background = "transparent"; }}>
                    <div style={{ width: 32, height: 32, borderRadius: 9, background: a.color + "16", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, flexShrink: 0 }}>{a.icon}</div>
                    <div>
                      <div style={{ fontSize: 12, color: C.text, fontWeight: 600, lineHeight: 1.45, marginBottom: 2 }}>{a.text}</div>
                      <div style={{ fontSize: 10, color: C.textS }}>{a.time}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Avatar */}
        <div style={{ width: 38, height: 38, borderRadius: "50%", background: `linear-gradient(135deg,${C.teal},${C.tealL})`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 14, color: "#fff", border: `2px solid ${C.cream}`, boxShadow: "0 0 0 2px " + C.teal }}>J</div>
      </div>
    </div>
  );
}

/* ── STAT CARD ── */
function StatCard({ icon, label, value, sub, color, delay }) {
  const [v, setV] = useState(0);
  const [ref, setRef] = useState(null);
  useEffect(function () {
    if (!ref) return;
    var obs = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) {
        var target = parseInt(value);
        var c = 0; var s = target / 60;
        var t = setInterval(function () { c = Math.min(c + s, target); setV(Math.floor(c)); if (c >= target) clearInterval(t); }, 20);
      }
    }, { threshold: .5 });
    obs.observe(ref);
    return function () { obs.disconnect(); };
  }, [ref, value]);

  return (
    <div className="stat" ref={setRef} style={{ "--sc": color, animationDelay: delay + "s" }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: color, borderRadius: "18px 18px 0 0" }} />
      <div style={{ width: 40, height: 40, borderRadius: 12, background: color + "16", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12 }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill={color}><path d={icon} /></svg>
      </div>
      <div style={{ fontWeight: 900, fontSize: 28, color: C.text, lineHeight: 1, animation: "countUp .6s ease both" }}>{v}{value.replace(/[0-9]/g, "")}</div>
      <div style={{ fontWeight: 700, fontSize: 13, color: C.text, marginTop: 4 }}>{label}</div>
      <div style={{ fontSize: 11, color: C.textS, marginTop: 2 }}>{sub}</div>
    </div>
  );
}

/* ── DASHBOARD PAGE ── */
function DashboardPage() {
  var stats = [
    { icon: "M12 3L1 9l11 6 9-4.91V17h2V9L12 3zm-7 9.74V16l7 3.83 7-3.83v-3.26L12 16.5 5 12.74z", label: "Courses Enrolled",   value: "4",    sub: "2 in progress",        color: C.teal,   delay: 0    },
    { icon: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",                        label: "Certifications",      value: "1",    sub: "2 more planned",       color: C.gold,   delay: .07  },
    { icon: "M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V6a2 2 0 00-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2zM7 12h5v5H7z", label: "Events Attended",     value: "8",    sub: "3 upcoming",           color: C.purple, delay: .14  },
    { icon: "M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8zm-1-5h2V7h-2v8zm0 4h2v-2h-2v2z", label: "Quiz Score",          value: "87%",  sub: "Top 15% this month",   color: C.tealL,  delay: .21  },
  ];

  return (
    <div style={{ padding: "28px 32px" }}>
      {/* Welcome banner */}
      <div style={{ background: `linear-gradient(135deg,${C.teal},${C.tealL} 60%,${C.tealD})`, borderRadius: 20, padding: "24px 28px", marginBottom: 24, position: "relative", overflow: "hidden", animation: "fadeUp .5s ease" }}>
        <div style={{ position: "absolute", top: -40, right: -40, width: 180, height: 180, borderRadius: "50%", background: "rgba(255,255,255,.06)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: -20, right: 120, width: 100, height: 100, borderRadius: "50%", background: "rgba(255,255,255,.04)", pointerEvents: "none" }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,.65)", textTransform: "uppercase", letterSpacing: ".12em", marginBottom: 6 }}>☁ AWS SBG REC</div>
          <h2 style={{ fontWeight: 900, fontSize: "clamp(1.4rem,2.5vw,1.9rem)", color: "#fff", marginBottom: 6, lineHeight: 1.2 }}>Good morning, John! 🚀</h2>
          <p style={{ color: "rgba(255,255,255,.7)", fontSize: 13, maxWidth: 520 }}>You're on track. Complete your Solutions Architect course this week and climb the leaderboard.</p>
          <div style={{ marginTop: 16, display: "flex", gap: 10 }}>
            <button style={{ padding: "9px 22px", borderRadius: 100, background: "#fff", color: C.teal, border: "none", fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 700, fontSize: 13, transition: "all .24s" }}
              onMouseEnter={function (e) { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,.18)"; }}
              onMouseLeave={function (e) { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}>
              Continue Learning →
            </button>
            <button style={{ padding: "9px 22px", borderRadius: 100, background: "rgba(255,255,255,.14)", color: "#fff", border: "1px solid rgba(255,255,255,.28)", fontFamily: "'Plus Jakarta Sans',sans-serif", fontWeight: 600, fontSize: 13, transition: "all .24s" }}
              onMouseEnter={function (e) { e.currentTarget.style.background = "rgba(255,255,255,.22)"; }}
              onMouseLeave={function (e) { e.currentTarget.style.background = "rgba(255,255,255,.14)"; }}>
              View Events
            </button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 24 }}>
        {stats.map(function (s, i) { return <StatCard key={i} {...s} />; })}
      </div>

      {/* Main grid: courses + events + leaderboard */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>

        {/* My Courses */}
        <div className="card" style={{ animation: "fadeUp .5s .1s ease both" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
            <div style={{ fontWeight: 800, fontSize: 15, color: C.text }}>My Courses</div>
            <button style={{ fontSize: 12, fontWeight: 700, color: C.teal, background: "none", border: "none", padding: "4px 10px", borderRadius: 8, transition: "background .2s" }}
              onMouseEnter={function (e) { e.currentTarget.style.background = C.tealXL; }}
              onMouseLeave={function (e) { e.currentTarget.style.background = "none"; }}>View All →</button>
          </div>
          {RECENT_COURSES.map(function (c, i) {
            return (
              <div key={i} style={{ marginBottom: 16, padding: "14px", background: C.cream, borderRadius: 13, border: `1px solid ${C.border}`, transition: "all .22s" }}
                onMouseEnter={function (e) { e.currentTarget.style.background = "#fff"; e.currentTarget.style.borderColor = c.color + "44"; e.currentTarget.style.transform = "translateX(4px)"; }}
                onMouseLeave={function (e) { e.currentTarget.style.background = C.cream; e.currentTarget.style.borderColor = C.border; e.currentTarget.style.transform = "none"; }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <div style={{ fontWeight: 700, fontSize: 13, color: C.text }}>{c.title}</div>
                  <span style={{ fontSize: 10, fontWeight: 700, padding: "3px 9px", borderRadius: 100, background: c.color + "16", color: c.color, border: `1px solid ${c.color}28` }}>{c.tag}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div className="pbar" style={{ flex: 1 }}>
                    <div className="pfill" style={{ width: c.progress + "%", background: `linear-gradient(90deg,${c.color},${c.color}CC)`, animationName: "progressFill", animationDuration: "1.2s", animationDelay: i * .1 + "s" }} />
                  </div>
                  <span style={{ fontSize: 11, fontWeight: 800, color: c.color, width: 32, textAlign: "right" }}>{c.progress}%</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Upcoming events */}
        <div className="card" style={{ animation: "fadeUp .5s .15s ease both" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
            <div style={{ fontWeight: 800, fontSize: 15, color: C.text }}>Upcoming Events</div>
            <button style={{ padding: "6px 14px", borderRadius: 100, background: C.teal, color: "#fff", border: "none", fontFamily: "'Plus Jakarta Sans',sans-serif", fontSize: 12, fontWeight: 700, display: "flex", alignItems: "center", gap: 5, transition: "all .22s" }}
              onMouseEnter={function (e) { e.currentTarget.style.background = C.tealD; e.currentTarget.style.transform = "translateY(-1px)"; }}
              onMouseLeave={function (e) { e.currentTarget.style.background = C.teal; e.currentTarget.style.transform = "none"; }}>
              <span style={{ fontSize: 16, lineHeight: 1 }}>+</span> Register
            </button>
          </div>
          {UPCOMING_EVENTS.map(function (ev, i) {
            return (
              <div key={i} style={{ display: "flex", gap: 13, padding: "14px", background: C.cream, borderRadius: 13, marginBottom: 10, border: `1px solid ${C.border}`, transition: "all .22s", cursor: "pointer" }}
                onMouseEnter={function (e) { e.currentTarget.style.background = "#fff"; e.currentTarget.style.borderColor = ev.color + "44"; e.currentTarget.style.transform = "translateX(4px)"; }}
                onMouseLeave={function (e) { e.currentTarget.style.background = C.cream; e.currentTarget.style.borderColor = C.border; e.currentTarget.style.transform = "none"; }}>
                <div style={{ width: 42, height: 42, borderRadius: 12, background: ev.color + "16", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>{ev.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 13, color: C.text, marginBottom: 3 }}>{ev.title}</div>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <span style={{ fontSize: 11, color: C.textM }}>{ev.date} · {ev.time}</span>
                    <span style={{ fontSize: 10, fontWeight: 600, padding: "2px 8px", borderRadius: 100, background: ev.color + "14", color: ev.color }}>{ev.type}</span>
                  </div>
                </div>
                <span style={{ fontSize: 10, fontWeight: 700, padding: "4px 10px", borderRadius: 100, height: "fit-content", background: ev.status === "Few Spots" ? "rgba(200,150,58,.12)" : "rgba(0,94,99,.08)", color: ev.status === "Few Spots" ? C.gold : C.teal, border: `1px solid ${ev.status === "Few Spots" ? C.gold + "28" : C.teal + "28"}`, whiteSpace: "nowrap" }}>{ev.status}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom row: leaderboard + certs + announcements */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>

        {/* Leaderboard */}
        <div className="card" style={{ animation: "fadeUp .5s .2s ease both" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
            <div style={{ fontWeight: 800, fontSize: 15, color: C.text }}>🏆 Leaderboard</div>
            <span style={{ fontSize: 10, fontWeight: 700, color: C.teal, background: "rgba(0,94,99,.08)", padding: "3px 9px", borderRadius: 100 }}>Quiz Arena</span>
          </div>
          {LEADERBOARD.map(function (l, i) {
            return (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 11, padding: "9px 11px", borderRadius: 11, marginBottom: 6, background: l.isYou ? C.teal + "10" : "transparent", border: l.isYou ? `1.5px solid ${C.teal}30` : "1px solid transparent", transition: "all .22s" }}
                onMouseEnter={function (e) { if (!l.isYou) e.currentTarget.style.background = C.cream; }}
                onMouseLeave={function (e) { if (!l.isYou) e.currentTarget.style.background = "transparent"; }}>
                <div style={{ fontWeight: 800, fontSize: 14, color: l.isYou ? C.teal : C.textS, width: 20, textAlign: "center" }}>{l.badge || "#" + l.rank}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 13, color: l.isYou ? C.teal : C.text }}>{l.name} {l.isYou && "← You"}</div>
                </div>
                <div style={{ fontWeight: 800, fontSize: 13, color: l.color }}>{l.pts.toLocaleString()} pts</div>
              </div>
            );
          })}
        </div>

        {/* Certifications */}
        <div className="card" style={{ animation: "fadeUp .5s .25s ease both" }}>
          <div style={{ fontWeight: 800, fontSize: 15, color: C.text, marginBottom: 16 }}>My Certifications</div>
          {CERTIFICATIONS.map(function (cert, i) {
            return (
              <div key={i} style={{ display: "flex", gap: 12, padding: "12px", background: C.cream, borderRadius: 12, marginBottom: 10, border: `1px solid ${C.border}`, transition: "all .22s" }}
                onMouseEnter={function (e) { e.currentTarget.style.background = "#fff"; e.currentTarget.style.borderColor = cert.color + "44"; }}
                onMouseLeave={function (e) { e.currentTarget.style.background = C.cream; e.currentTarget.style.borderColor = C.border; }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: cert.color + "16", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>{cert.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: 12, color: C.text, marginBottom: 3 }}>{cert.name}</div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 100, background: cert.status === "Achieved" ? C.green + "18" : cert.status === "In Progress" ? C.gold + "14" : "rgba(0,94,99,.08)", color: cert.status === "Achieved" ? C.green : cert.status === "In Progress" ? C.gold : C.textM }}>{cert.status}</span>
                    <span style={{ fontSize: 10, color: C.textS }}>{cert.date}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Announcements */}
        <div className="card" style={{ animation: "fadeUp .5s .3s ease both" }}>
          <div style={{ fontWeight: 800, fontSize: 15, color: C.text, marginBottom: 16 }}>📢 Announcements</div>
          {ANNOUNCEMENTS.map(function (a, i) {
            return (
              <div key={i} style={{ display: "flex", gap: 12, padding: "12px", background: C.cream, borderRadius: 12, marginBottom: 10, border: `1px solid ${C.border}`, transition: "all .22s", cursor: "pointer" }}
                onMouseEnter={function (e) { e.currentTarget.style.background = "#fff"; e.currentTarget.style.borderColor = a.color + "44"; }}
                onMouseLeave={function (e) { e.currentTarget.style.background = C.cream; e.currentTarget.style.borderColor = C.border; }}>
                <div style={{ width: 34, height: 34, borderRadius: 9, background: a.color + "16", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0 }}>{a.icon}</div>
                <div>
                  <div style={{ fontSize: 12, color: C.text, fontWeight: 600, lineHeight: 1.5, marginBottom: 4 }}>{a.text}</div>
                  <div style={{ fontSize: 10, color: C.textS }}>{a.time}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ── PLACEHOLDER PAGE ── */
function PlaceholderPage({ id }) {
  var item = NAV.find(function (n) { return n.id === id; }) || { label: id, svg: "" };
  return (
    <div style={{ padding: "60px 32px", textAlign: "center" }}>
      <div style={{ width: 72, height: 72, borderRadius: 20, background: C.teal + "14", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
        <svg width="32" height="32" viewBox="0 0 24 24" fill={C.teal}><path d={item.svg} /></svg>
      </div>
      <h2 style={{ fontWeight: 900, fontSize: "1.6rem", color: C.text, marginBottom: 10 }}>{item.label}</h2>
      <p style={{ color: C.textM, fontSize: 14 }}>This section is coming soon. Stay tuned!</p>
    </div>
  );
}

/* ── APP ── */
export default function Dashboard() {
  const [active, setActive] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const [notifs, setNotifs] = useState(3);

  return (
    <div>
      <style>{CSS}</style>
      <div className="dash">
        <Sidebar active={active} setActive={setActive} collapsed={collapsed} setCollapsed={setCollapsed} />
        <div className="main">
          <Topbar active={active} notifs={notifs} setNotifs={setNotifs} />
          {active === "dashboard" ? <DashboardPage /> : <PlaceholderPage id={active} />}
        </div>
      </div>
    </div>
  );
}
