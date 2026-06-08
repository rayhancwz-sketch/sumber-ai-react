import React, { useState, useEffect } from 'react';
import { C } from '../data/constants';

function Logo({ size=30 }) {
  return (
    <div style={{display:"flex",alignItems:"center",gap:9}}>
      <div style={{width:size,height:size,borderRadius:size*.3,background:C.blueGrad,display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 4px 14px rgba(37,99,235,.35)",flexShrink:0}}>
        <span style={{color:"#fff",fontFamily:"Exo 2",fontWeight:900,fontSize:size*.55,lineHeight:1}}>S</span>
      </div>
      <div style={{lineHeight:1.1}}>
        <div style={{fontFamily:"Exo 2",fontWeight:900,fontSize:size*.45,backgroundImage:C.blueGrad,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",letterSpacing:-.3}}>SumberAI</div>
        <div style={{fontSize:size*.22,color:C.textMute,fontWeight:700,letterSpacing:.4}}>GAMIFIED LEARNING</div>
      </div>
    </div>
  );
}

function CoinBadge({ amount, size="md" }) {
  const cfg = {lg:{p:"9px 18px",fs:18,is:20},md:{p:"6px 13px",fs:14,is:16},sm:{p:"4px 9px",fs:11,is:13}}[size];
  return (
    <div style={{display:"inline-flex",alignItems:"center",gap:4,background:C.goldLt,border:`1.5px solid ${C.goldPale}`,borderRadius:99,padding:cfg.p,boxShadow:"0 2px 8px rgba(217,119,6,.12)"}}>
      <span style={{fontSize:cfg.is}}>🪙</span>
      <span style={{fontFamily:"Exo 2",fontWeight:900,fontSize:cfg.fs,color:C.gold}}>{amount}</span>
    </div>
  );
}

function CoinPopup({ coins, trigger }) {
  const [show, setShow] = useState(false);
  const [k, setK] = useState(0);
  useEffect(()=>{if(trigger>0){setShow(true);setK(p=>p+1);setTimeout(()=>setShow(false),1500);}}, [trigger]);
  if(!show) return null;
  return (
    <div key={k} style={{position:"fixed",top:"22%",left:"50%",transform:"translateX(-50%)",zIndex:9999,animation:"coinPop 1.5s ease forwards",pointerEvents:"none",background:C.goldGrad,color:"#fff",borderRadius:99,padding:"12px 28px",fontFamily:"Exo 2",fontWeight:900,fontSize:22,boxShadow:"0 8px 32px rgba(217,119,6,.4)",whiteSpace:"nowrap"}}>
      🪙 +{coins} SmartCoin!
    </div>
  );
}

function HPBar({ cur, max, label="" }) {
  const pct = Math.max(0, Math.min((cur/max)*100,100));
  const col = pct>50?C.green:pct>25?C.goldBr:C.red;
  return (
    <div>
      {label&&<div style={{display:"flex",justifyContent:"space-between",fontSize:11,fontWeight:700,color:C.textSec,marginBottom:5}}>
        <span>{label}</span><span style={{color:col,fontFamily:"Exo 2"}}>{cur}/{max}</span>
      </div>}
      <div style={{background:"#E2E8F0",borderRadius:99,height:10,overflow:"hidden"}}>
        <div style={{width:`${pct}%`,height:"100%",background:`linear-gradient(90deg,${col},${col}CC)`,borderRadius:99,transition:"width .5s ease",boxShadow:`0 0 6px ${col}55`}}/>
      </div>
    </div>
  );
}

function XPBar({ xp, max, level }) {
  return (
    <div style={{background:C.bluePale,borderRadius:14,padding:"10px 14px"}}>
      <div style={{display:"flex",justifyContent:"space-between",fontSize:11,fontWeight:800,color:C.blue,marginBottom:6}}>
        <span>LEVEL <span style={{fontFamily:"Exo 2",fontSize:14}}>{level}</span></span>
        <span style={{fontFamily:"Exo 2"}}>{xp}/{max} XP</span>
      </div>
      <div style={{background:"rgba(37,99,235,.15)",borderRadius:99,height:8,overflow:"hidden"}}>
        <div style={{width:`${(xp/max)*100}%`,height:"100%",background:C.blueGrad,borderRadius:99,transition:"width .6s",boxShadow:"0 0 8px rgba(37,99,235,.4)"}}/>
      </div>
    </div>
  );
}

function Spinner() {
  return <div style={{width:36,height:36,border:"4px solid #DBEAFE",borderTopColor:C.blue,borderRadius:"50%",animation:"spin 1s linear infinite",margin:"auto"}}/>;
}

function Tag({ label, color=C.blue, bg=C.blueLt }) {
  return <span style={{background:bg,color,fontSize:10,fontWeight:800,padding:"3px 9px",borderRadius:99,border:`1px solid ${color}22`,letterSpacing:.3}}>{label}</span>;
}

function GradCard({ children, grad, style={} }) {
  return (
    <div style={{background:"#fff",borderRadius:22,overflow:"hidden",boxShadow:C.shadowCard,...style}}>
      <div style={{height:4,background:grad}}/>
      <div style={{padding:16}}>{children}</div>
    </div>
  );
}

// ── TOPBAR ─────────────────────────────────────────────────────────────────────
function TopBar({ gs, onLogo }) {
  return (
    <div style={{position:"fixed",top:0,left:"50%",transform:"translateX(-50%)",width:"100%",maxWidth:430,zIndex:200,background:"rgba(255,255,255,.94)",backdropFilter:"blur(20px)",borderBottom:"1px solid #DBEAFE",padding:"10px 16px",display:"flex",justifyContent:"space-between",alignItems:"center",boxShadow:"0 2px 16px rgba(37,99,235,.07)"}}>
      <div className="tap" onClick={onLogo}><Logo size={26}/></div>
      <div style={{display:"flex",gap:8,alignItems:"center"}}>
        <div style={{background:"#FFF7ED",border:"1.5px solid #FED7AA",borderRadius:12,padding:"5px 11px",display:"flex",alignItems:"center",gap:4}}>
          <span style={{fontSize:13}}>🔥</span>
          <span style={{fontFamily:"Exo 2",fontWeight:800,fontSize:13,color:C.orange}}>{gs.streak}</span>
        </div>
        <CoinBadge amount={gs.coins} size="sm"/>
      </div>
    </div>
  );
}

// ── BOTTOM NAV ─────────────────────────────────────────────────────────────────
function BottomNav({ active, onNav }) {
  const tabs = [
    {id:"home",icon:"🏠",label:"Home"},
    {id:"arena",icon:"⚔️",label:"Arena"},
    {id:"english",icon:"🗣️",label:"English"},
    {id:"bisnis",icon:"💼",label:"Bisnis"},
    {id:"market",icon:"🛍️",label:"Market"},
  ];
  return (
    <div style={{position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",width:"100%",maxWidth:430,background:"rgba(255,255,255,.97)",backdropFilter:"blur(20px)",borderTop:"1px solid #DBEAFE",display:"grid",gridTemplateColumns:"repeat(5,1fr)",padding:"8px 0 22px",zIndex:200,boxShadow:"0 -4px 20px rgba(37,99,235,.08)"}}>
      {tabs.map(t=>{
        const a = active===t.id;
        return (
          <div key={t.id} className="tap" onClick={()=>onNav(t.id)} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:3,padding:"4px 0"}}>
            <div style={{width:46,height:30,borderRadius:14,background:a?C.blueGrad:"transparent",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,transition:"all .22s",boxShadow:a?"0 4px 14px rgba(37,99,235,.3)":"none",transform:a?"scale(1.06)":"scale(1)"}}>
              {t.icon}
            </div>
            <span style={{fontSize:9,fontWeight:a?800:600,color:a?C.blue:C.textMute,letterSpacing:.3,transition:"color .2s"}}>{t.label.toUpperCase()}</span>
          </div>
        );
      })}
    </div>
  );
}


export { Logo, CoinBadge, CoinPopup, HPBar, XPBar, Spinner, Tag, GradCard, TopBar, BottomNav };
