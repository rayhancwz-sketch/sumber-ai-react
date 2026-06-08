import React from 'react';
import { C } from '../data/constants';
import { Logo, CoinBadge, XPBar, Tag } from "../components/Shared";

function HomeScreen({ gs, onNav }) {
  const hr = new Date().getHours();
  const greet = hr<12?"Selamat Pagi ☀️":hr<17?"Selamat Siang 🌤️":"Selamat Malam 🌙";

  const levels = [
    {id:"arena",num:1,icon:"⚔️",name:"JAMBI HEROES ARCADE",sub:"MOBA 1v1 vs Bot • Pahlawan Lokal",tag:"FREE • XP",
     grad:"linear-gradient(135deg,#DC2626,#F87171,#FBBF24)",glow:"rgba(220,38,38,.2)"},
    {id:"english",num:2,icon:"🗣️",name:"ENGLISH LAB",sub:"Vocab • Interview • AI Conversation",tag:"+SmartCoin",
     grad:"linear-gradient(135deg,#2563EB,#60A5FA,#06B6D4)",glow:"rgba(37,99,235,.2)"},
    {id:"bisnis",num:3,icon:"💼",name:"GLOBAL NEGOTIATOR",sub:"Simulasi Bisnis Ekspor Jambi",tag:"PRO • Heavy Coins",
     grad:"linear-gradient(135deg,#D97706,#F59E0B,#FCD34D)",glow:"rgba(217,119,6,.2)"},
  ];

  return (
    <div style={{paddingTop:56,paddingBottom:100,minHeight:"100vh",background:`linear-gradient(180deg,#EEF4FF 0%,#F8FAFF 100%)`}}>
      {/* Hero banner */}
      <div style={{padding:"20px 16px 0"}}>
        <div style={{borderRadius:26,overflow:"hidden",boxShadow:"0 8px 40px rgba(37,99,235,.18)",marginBottom:16,animation:"fadeUp .4s ease"}}>
          <div style={{background:C.heroGrad,padding:"24px 22px 22px",position:"relative",overflow:"hidden"}}>
            {/* Decorative circles */}
            <div style={{position:"absolute",top:-40,right:-40,width:150,height:150,borderRadius:"50%",background:"rgba(255,255,255,.07)"}}/>
            <div style={{position:"absolute",bottom:-30,left:60,width:90,height:90,borderRadius:"50%",background:"rgba(255,255,255,.05)"}}/>
            <div style={{position:"absolute",top:20,right:20,width:60,height:60,borderRadius:"50%",background:"rgba(255,255,255,.06)"}}/>
            <div style={{position:"relative"}}>
              <p style={{color:"rgba(255,255,255,.8)",fontSize:13,marginBottom:4}}>{greet}</p>
              <h1 style={{fontFamily:"Exo 2",fontWeight:900,fontSize:26,color:"#fff",marginBottom:2}}>{gs.name} 🎮</h1>
              <p style={{color:"rgba(255,255,255,.7)",fontSize:12,marginBottom:18}}>Digital Business · Universitas Jambi</p>
              <XPBar xp={gs.xp} max={gs.xpNext} level={gs.level}/>
            </div>
          </div>
          {/* Stats strip */}
          <div style={{background:"#fff",display:"grid",gridTemplateColumns:"1fr 1fr 1fr 1fr",borderTop:"none"}}>
            {[
              {l:"Coins",v:gs.coins,i:"🪙",c:"#D97706",bg:"#FFFBEB"},
              {l:"Streak",v:`${gs.streak}d`,i:"🔥",c:C.orange,bg:"#FFF7ED"},
              {l:"Battles",v:gs.battlesWon,i:"⚔️",c:C.red,bg:"#FEF2F2"},
              {l:"Ditukar",v:gs.redeemed,i:"🎁",c:C.green,bg:C.greenLt},
            ].map((s,i)=>(
              <div key={i} style={{padding:"12px 8px",textAlign:"center",background:s.bg,borderRight:i<3?"1px solid #F1F5F9":"none"}}>
                <div style={{fontSize:16,marginBottom:3}}>{s.i}</div>
                <div style={{fontFamily:"Exo 2",fontWeight:900,fontSize:15,color:s.c}}>{s.v}</div>
                <div style={{fontSize:10,color:C.textMute,fontWeight:700}}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* SmartCoin info banner */}
        <div style={{background:"linear-gradient(135deg,#FFFBEB,#FEF3C7)",border:"1.5px solid #FCD34D",borderRadius:18,padding:"12px 16px",marginBottom:18,display:"flex",gap:12,alignItems:"center",animation:"fadeUp .45s ease"}}>
          <span style={{fontSize:26}}>🪙</span>
          <div>
            <div style={{fontFamily:"Exo 2",fontWeight:800,fontSize:13,color:C.gold}}>Ekosistem SmartCoin</div>
            <div style={{fontSize:11,color:C.textSec,lineHeight:1.6}}>Dapatkan koin dari <strong>English Lab</strong> & <strong>Negosiasi Bisnis</strong> → tukar ke produk <strong>UMKM Jambi</strong>!</div>
          </div>
        </div>

        {/* 3 Level progression */}
        <div style={{fontFamily:"Exo 2",fontWeight:900,fontSize:13,color:C.textMute,letterSpacing:1,marginBottom:12}}>MULAI PETUALANGAN</div>
        {levels.map((lv,i)=>(
          <div key={lv.id} style={{display:"flex",flexDirection:"column",alignItems:"center",marginBottom: i<2?0:14}}>
            <div className="tap" onClick={()=>onNav(lv.id)} style={{width:"100%",borderRadius:22,overflow:"hidden",boxShadow:`0 6px 24px ${lv.glow}`,animation:`fadeUp ${.35+i*.12}s ease both`,background:"#fff"}}>
              <div style={{background:lv.grad,padding:"2px 0"}}/>
              <div style={{padding:"16px 18px",display:"flex",gap:14,alignItems:"center"}}>
                <div style={{width:56,height:56,borderRadius:18,background:lv.grad,display:"flex",alignItems:"center",justifyContent:"center",fontSize:26,flexShrink:0,boxShadow:`0 4px 16px ${lv.glow}`}}>
                  {lv.icon}
                </div>
                <div style={{flex:1}}>
                  <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:3}}>
                    <span style={{fontFamily:"Exo 2",fontWeight:900,fontSize:10,backgroundImage:lv.grad,WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>LEVEL {lv.num}</span>
                    <Tag label={lv.tag} color={C.blue} bg={C.blueLt}/>
                  </div>
                  <div style={{fontFamily:"Exo 2",fontWeight:900,fontSize:15,color:C.text,marginBottom:2}}>{lv.name}</div>
                  <div style={{fontSize:11,color:C.textMute}}>{lv.sub}</div>
                </div>
                <div style={{fontSize:22,color:C.textMute}}>›</div>
              </div>
            </div>
            {i<2&&<div style={{width:3,height:18,background:`linear-gradient(${levels[i].grad.match(/#[A-Fa-f0-9]{6}/g)?.[0]||C.blue},${levels[i+1].grad.match(/#[A-Fa-f0-9]{6}/g)?.[0]||C.purple})`,borderRadius:99,opacity:.5}}/>}
          </div>
        ))}

        {/* Quick access row */}
        {/* Petualangan Jambi - Full width banner */}
        <div className="tap" onClick={()=>window.openPetualanganGame&&window.openPetualanganGame()} style={{background:"linear-gradient(135deg,#0a1628 0%,#1D4ED8 40%,#1565c0 70%,#42a5f5 100%)",borderRadius:22,padding:"18px 18px",boxShadow:"0 8px 28px rgba(13,71,161,.35)",marginTop:4,animation:"fadeUp .55s ease",overflow:"hidden",position:"relative"}}>
          <div style={{position:"absolute",top:-20,right:-20,width:100,height:100,borderRadius:"50%",background:"rgba(255,255,255,.06)"}}/>
          <div style={{position:"absolute",bottom:-15,left:40,width:70,height:70,borderRadius:"50%",background:"rgba(255,255,255,.04)"}}/>
          <div style={{display:"flex",gap:14,alignItems:"center",position:"relative"}}>
            <div style={{width:60,height:60,borderRadius:20,background:"rgba(255,255,255,.15)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:30,flexShrink:0,border:"2px solid rgba(255,255,255,.2)"}}>🏝️</div>
            <div style={{flex:1}}>
              <div style={{display:"flex",gap:6,alignItems:"center",marginBottom:4}}>
                <span style={{background:"rgba(251,191,36,.25)",border:"1px solid rgba(251,191,36,.5)",color:"#FCD34D",fontSize:10,fontWeight:800,padding:"2px 9px",borderRadius:99,letterSpacing:.3}}>PLATFORMER GAME</span>
                <span style={{background:"rgba(52,211,153,.2)",border:"1px solid rgba(52,211,153,.4)",color:"#6EE7B7",fontSize:10,fontWeight:800,padding:"2px 9px",borderRadius:99}}>9 LEVEL</span>
              </div>
              <div style={{fontFamily:"Exo 2",fontWeight:900,fontSize:17,color:"#fff",marginBottom:2}}>Petualangan Jambi</div>
              <div style={{fontSize:11,color:"rgba(255,255,255,.75)"}}>Jelajahi 9 Kab/Kota · Quiz Bahasa Inggris · Kumpulkan Pinang!</div>
            </div>
            <div style={{background:"rgba(255,255,255,.2)",borderRadius:14,padding:"10px 14px",color:"#fff",fontSize:14,fontWeight:800,flexShrink:0}}>▶ MAIN</div>
          </div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginTop:12}}>
          <div className="tap" onClick={()=>onNav("academy")} style={{background:"linear-gradient(135deg,#7C3AED,#A78BFA)",borderRadius:20,padding:"16px 14px",boxShadow:"0 6px 20px rgba(124,58,237,.2)",color:"#fff",animation:"fadeUp .6s ease"}}>
            <div style={{fontSize:26,marginBottom:6}}>📚</div>
            <div style={{fontFamily:"Exo 2",fontWeight:900,fontSize:14}}>AI Academy</div>
            <div style={{fontSize:11,opacity:.8}}>Kursus AI interaktif</div>
          </div>
          <div className="tap" onClick={()=>onNav("market")} style={{background:C.goldGrad,borderRadius:20,padding:"16px 14px",boxShadow:"0 6px 20px rgba(217,119,6,.2)",color:"#fff",animation:"fadeUp .65s ease"}}>
            <div style={{fontSize:26,marginBottom:6}}>🛍️</div>
            <div style={{fontFamily:"Exo 2",fontWeight:900,fontSize:14}}>UMKM Market</div>
            <div style={{fontSize:11,opacity:.9}}>Tukar SmartCoin</div>
          </div>
        </div>
        {/* SAIGAMI Game Banner */}
        <div className="tap" onClick={()=>window.openSaigamiGame&&window.openSaigamiGame()} style={{background:"linear-gradient(135deg,#020d1f 0%,#001a4d 40%,#003fa3 80%,#00aaff 100%)",borderRadius:22,padding:"16px 18px",boxShadow:"0 8px 28px rgba(0,100,255,.3)",marginTop:0,animation:"fadeUp .7s ease",overflow:"hidden",position:"relative"}}>
          <div style={{position:"absolute",top:-20,right:-20,width:90,height:90,borderRadius:"50%",background:"rgba(0,200,255,.08)"}}/>
          <div style={{position:"absolute",bottom:-15,left:60,width:60,height:60,borderRadius:"50%",background:"rgba(0,150,255,.06)"}}/>
          <div style={{display:"flex",gap:14,alignItems:"center",position:"relative"}}>
            <div style={{width:56,height:56,borderRadius:20,background:"rgba(0,200,255,.15)",border:"2px solid rgba(0,200,255,.3)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:28,flexShrink:0}}>💙</div>
            <div style={{flex:1}}>
              <div style={{display:"flex",gap:6,alignItems:"center",marginBottom:4}}>
                <span style={{background:"rgba(0,229,255,.2)",border:"1px solid rgba(0,229,255,.4)",color:"#00e5ff",fontSize:10,fontWeight:800,padding:"2px 9px",borderRadius:99,letterSpacing:.3}}>JUMP GAME</span>
                <span style={{background:"rgba(123,47,255,.25)",border:"1px solid rgba(123,47,255,.4)",color:"#a78bfa",fontSize:10,fontWeight:800,padding:"2px 9px",borderRadius:99}}>HIGH SCORE</span>
              </div>
              <div style={{fontFamily:"Exo 2",fontWeight:900,fontSize:17,color:"#fff",marginBottom:2}}>SAIGAMI</div>
              <div style={{fontSize:11,color:"rgba(0,200,255,.75)"}}>Lompat setinggi mungkin! ⚡ Platform super · ✦ Kristal bonus</div>
            </div>
            <div style={{background:"rgba(0,229,255,.2)",border:"1px solid rgba(0,229,255,.4)",borderRadius:14,padding:"10px 14px",color:"#00e5ff",fontSize:14,fontWeight:900,fontFamily:"Exo 2",flexShrink:0}}>▶ MAIN</div>
          </div>
        </div>

        {/* Progress */}
        <div style={{marginTop:16,background:"#fff",borderRadius:22,padding:18,boxShadow:C.shadowCard,animation:"fadeUp .7s ease"}}>
          <div style={{fontFamily:"Exo 2",fontWeight:900,fontSize:13,color:C.text,marginBottom:14}}>📊 PROGRESS BELAJAR</div>
          {[
            {label:"English Lab",val:gs.engDone,max:30,grad:"linear-gradient(90deg,#2563EB,#06B6D4)"},
            {label:"Interview Selesai",val:gs.interviewDone,max:20,grad:"linear-gradient(90deg,#7C3AED,#A78BFA)"},
            {label:"Negosiasi Bisnis",val:gs.negsDone,max:10,grad:"linear-gradient(90deg,#D97706,#FCD34D)"},
          ].map((p,i)=>(
            <div key={i} style={{marginBottom:i<2?14:0}}>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:12,fontWeight:700,color:C.textSec,marginBottom:6}}>
                <span>{p.label}</span><span style={{color:C.blue,fontFamily:"Exo 2"}}>{p.val}/{p.max}</span>
              </div>
              <div style={{background:"#EFF6FF",borderRadius:99,height:8,overflow:"hidden"}}>
                <div style={{width:`${Math.min((p.val/p.max)*100,100)}%`,height:"100%",background:p.grad,borderRadius:99,transition:"width .6s"}}/>
              </div>
            </div>
          ))}
        </div>

        {/* Web link */}
        <div className="tap" style={{marginTop:14,background:C.blueGrad,borderRadius:20,padding:"14px 18px",display:"flex",alignItems:"center",gap:12,boxShadow:C.shadowBlue,animation:"fadeUp .75s ease"}}>
          <span style={{fontSize:28}}>🌐</span>
          <div style={{flex:1}}>
            <div style={{fontFamily:"Exo 2",fontWeight:900,fontSize:14,color:"#fff"}}>Kunjungi sumberai.com</div>
            <div style={{fontSize:11,color:"rgba(255,255,255,.8)"}}>Akses semua fitur AI platform di web</div>
          </div>
          <div style={{background:"rgba(255,255,255,.2)",borderRadius:12,padding:"6px 12px",color:"#fff",fontSize:12,fontWeight:800}}>Buka →</div>
        </div>
      </div>
    </div>
  );
}


export default HomeScreen;
