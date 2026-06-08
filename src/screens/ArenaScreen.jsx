import React, { useState } from 'react';
import { C, HEROES, ENEMIES } from '../data/constants';
import { Tag, HPBar } from '../components/Shared';

function ArenaScreen({ gs, onXPEarned }) {
  const [phase, setPhase] = useState("heroSelect");
  const [hero, setHero] = useState(null);
  const [enemy, setEnemy] = useState(null);
  const [battle, setBattle] = useState(null);
  const [log, setLog] = useState([]);
  const [result, setResult] = useState(null);
  const [animating, setAnimating] = useState(false);
  const [skillCDs, setSkillCDs] = useState({0:0,1:0,2:0});
  const [shakeHero, setShakeHero] = useState(false);
  const [shakeBot, setShakeBot] = useState(false);

  const initBattle = (h, e) => {
    setHero(h); setEnemy(e);
    setBattle({heroHP:h.hp,heroMax:h.hp,botHP:e.hp,botMax:e.hp});
    setLog([`⚔️ Pertempuran dimulai! ${h.name} vs ${e.name}!`,`🎯 Kamu menyerang duluan!`]);
    setSkillCDs({0:0,1:0,2:0}); setResult(null); setPhase("battle");
  };

  const useSkill = (si) => {
    if(animating||result||skillCDs[si]>0) return;
    const sk = hero.skills[si];
    setAnimating(true);
    setSkillCDs(c=>({...c,[si]:sk.cd}));
    setBattle(prev=>{
      if(!prev) return prev;
      let {heroHP,botHP,heroMax}=prev;
      const lg=[...log];
      if(sk.dmg[0]>0){
        const d=Math.floor(Math.random()*(sk.dmg[1]-sk.dmg[0]+1))+sk.dmg[0];
        botHP=Math.max(0,botHP-d);
        lg.push(`✅ [${sk.name}] → -${d} HP ke ${enemy.name}!`);
        setShakeBot(true); setTimeout(()=>setShakeBot(false),400);
      }
      if(sk.heal>0){ heroHP=Math.min(heroMax,heroHP+sk.heal); lg.push(`💚 [${sk.name}] pulihkan ${sk.heal} HP!`); }
      if(sk.heal<0){ heroHP=Math.max(1,heroHP+sk.heal); lg.push(`💔 Serangan nekat! -${Math.abs(sk.heal)} HP sendiri!`); }
      if(botHP<=0){
        setTimeout(()=>{ setResult("win"); onXPEarned(enemy.reward); setAnimating(false); },600);
        lg.push(`🏆 ${enemy.name} dikalahkan! MENANG!`);
        setLog(lg.slice(-5)); return {...prev,heroHP,botHP:0};
      }
      setTimeout(()=>{
        const atk=enemy.attacks[Math.floor(Math.random()*enemy.attacks.length)];
        const bd=Math.floor(Math.random()*(enemy.dmg[1]-enemy.dmg[0]+1))+enemy.dmg[0];
        setBattle(b=>{
          if(!b) return b;
          const afterHP=Math.max(0,b.heroHP-bd);
          const lg2=[...lg.slice(-4),`❌ ${enemy.name} pakai [${atk}] → -${bd} HP!`];
          setShakeHero(true); setTimeout(()=>setShakeHero(false),400);
          if(afterHP<=0){ setTimeout(()=>{setResult("lose");setAnimating(false);},400); lg2.push(`💀 Kamu jatuh... Bangkit lagi!`); }
          setLog(lg2.slice(-5));
          setSkillCDs(c=>({0:Math.max(0,c[0]-1),1:Math.max(0,c[1]-1),2:Math.max(0,c[2]-1)}));
          if(afterHP>0) setAnimating(false);
          return {...b,heroHP:afterHP};
        });
      },900);
      setLog(lg.slice(-5)); return {...prev,heroHP,botHP};
    });
  };

  // Hero Select
  if(phase==="heroSelect") return (
    <div style={{paddingTop:56,paddingBottom:100,minHeight:"100vh",background:`linear-gradient(180deg,#FEF2F2 0%,#EEF4FF 100%)`}}>
      <div style={{padding:"24px 16px 0"}}>
        <div style={{background:"linear-gradient(135deg,#DC2626,#F87171,#FBBF24)",borderRadius:22,padding:"20px 18px",marginBottom:14,boxShadow:"0 8px 32px rgba(220,38,38,.2)"}}>
          <div style={{fontFamily:"Exo 2",fontWeight:900,fontSize:22,color:"#fff",marginBottom:2}}>⚔️ JAMBI HEROES ARCADE</div>
          <div style={{fontSize:12,color:"rgba(255,255,255,.85)"}}>Level 1 · MOBA 1v1 · XP Reward · Free Play</div>
          <div style={{marginTop:10,background:"rgba(255,255,255,.2)",borderRadius:12,padding:"8px 14px",fontSize:12,color:"rgba(255,255,255,.9)",fontWeight:700}}>
            💡 Level 1 murni untuk XP — SmartCoin hanya dari Level 2 & 3!
          </div>
        </div>
        {/* SAIGAMI Jump Game Banner */}
        <div className="tap" onClick={()=>window.openSaigamiGame&&window.openSaigamiGame()} style={{background:"linear-gradient(135deg,#020d1f,#001a4d,#003fa3)",borderRadius:20,padding:"14px 18px",marginBottom:12,display:"flex",gap:12,alignItems:"center",boxShadow:"0 8px 24px rgba(0,100,255,.3)"}}>
          <div style={{width:52,height:52,borderRadius:16,background:"rgba(0,200,255,.15)",border:"2px solid rgba(0,200,255,.3)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:26,flexShrink:0}}>💙</div>
          <div style={{flex:1}}>
            <div style={{fontFamily:"Exo 2",fontWeight:900,fontSize:15,color:"#fff",marginBottom:2}}>SAIGAMI</div>
            <div style={{fontSize:11,color:"rgba(0,200,255,.7)"}}>Jump game · Lompat setinggi mungkin · High Score</div>
          </div>
          <div style={{background:"rgba(0,229,255,.25)",borderRadius:12,padding:"8px 14px",color:"#00e5ff",fontSize:12,fontWeight:900,fontFamily:"Exo 2",flexShrink:0}}>▶ MAIN</div>
        </div>
        {/* Petualangan Jambi Game Banner */}
        <div className="tap" onClick={()=>window.openPetualanganGame&&window.openPetualanganGame()} style={{background:"linear-gradient(135deg,#0a1628,#1D4ED8,#42a5f5)",borderRadius:20,padding:"14px 18px",marginBottom:18,display:"flex",gap:12,alignItems:"center",boxShadow:"0 8px 24px rgba(13,71,161,.3)"}}>
          <div style={{width:52,height:52,borderRadius:16,background:"rgba(255,255,255,.15)",border:"2px solid rgba(255,255,255,.25)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:26,flexShrink:0}}>🏝️</div>
          <div style={{flex:1}}>
            <div style={{fontFamily:"Exo 2",fontWeight:900,fontSize:15,color:"#fff",marginBottom:2}}>Petualangan Jambi</div>
            <div style={{fontSize:11,color:"rgba(255,255,255,.75)"}}>Platform game · 9 Kabupaten · Quiz English</div>
          </div>
          <div style={{background:"rgba(251,191,36,.9)",borderRadius:12,padding:"8px 14px",color:"#1E2A45",fontSize:12,fontWeight:900,fontFamily:"Exo 2",flexShrink:0}}>▶ MAIN</div>
        </div>
        <div style={{fontFamily:"Exo 2",fontWeight:900,fontSize:12,color:C.textMute,letterSpacing:1,marginBottom:12}}>PILIH PAHLAWAN JAMBI</div>
        {HEROES.map((h,i)=>(
          <div key={h.id} className="tap" onClick={()=>{setHero(h);setPhase("enemySelect");}} style={{background:"#fff",borderRadius:22,marginBottom:12,overflow:"hidden",boxShadow:C.shadowCard,animation:`fadeUp ${.3+i*.1}s ease both`}}>
            <div style={{height:4,background:h.grad}}/>
            <div style={{padding:"16px 18px"}}>
              <div style={{display:"flex",gap:14,alignItems:"center",marginBottom:12}}>
                <div style={{width:62,height:62,borderRadius:20,background:h.grad,display:"flex",alignItems:"center",justifyContent:"center",fontSize:28,flexShrink:0,boxShadow:`0 6px 18px ${h.gradColor}44`}}>{h.icon}</div>
                <div style={{flex:1}}>
                  <div style={{display:"flex",gap:6,marginBottom:4}}>
                    <Tag label={h.rarity} color={h.rarity_color} bg={`${h.rarity_color}15`}/>
                    <Tag label={h.role} color={C.blue} bg={C.blueLt}/>
                  </div>
                  <div style={{fontFamily:"Exo 2",fontWeight:900,fontSize:15,color:C.text}}>{h.name}</div>
                  <div style={{fontSize:11,color:h.gradColor,fontWeight:700,marginBottom:4}}>{h.title}</div>
                  <div style={{fontSize:11,color:C.textMute,lineHeight:1.5}}>{h.lore}</div>
                </div>
              </div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}}>
                {h.skills.map(sk=>(
                  <div key={sk.name} style={{background:"#F8FAFF",borderRadius:12,padding:"8px",textAlign:"center",border:"1px solid #DBEAFE"}}>
                    <div style={{fontSize:16,marginBottom:3}}>{sk.icon}</div>
                    <div style={{fontSize:9,fontWeight:800,color:C.blue}}>{sk.name}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // Enemy Select
  if(phase==="enemySelect") return (
    <div style={{paddingTop:56,paddingBottom:100,minHeight:"100vh",background:`linear-gradient(180deg,#FEF2F2,#EEF4FF)`}}>
      <div style={{padding:"20px 16px 0"}}>
        <button className="tap" onClick={()=>setPhase("heroSelect")} style={{background:"#fff",border:"1.5px solid #DBEAFE",color:C.blue,borderRadius:14,padding:"8px 16px",fontSize:13,fontWeight:800,cursor:"pointer",marginBottom:16,fontFamily:"Nunito"}}>← Ganti Hero</button>
        <div style={{background:hero.grad,borderRadius:18,padding:"14px 16px",marginBottom:18,display:"flex",gap:12,alignItems:"center",boxShadow:`0 6px 18px ${hero.gradColor}33`}}>
          <span style={{fontSize:28}}>{hero.icon}</span>
          <div>
            <div style={{fontFamily:"Exo 2",fontWeight:900,fontSize:14,color:"#fff"}}>{hero.name}</div>
            <div style={{fontSize:11,color:"rgba(255,255,255,.8)"}}>{hero.role} · HP {hero.hp}</div>
          </div>
        </div>
        <div style={{fontFamily:"Exo 2",fontWeight:900,fontSize:12,color:C.textMute,letterSpacing:1,marginBottom:12}}>PILIH MUSUH</div>
        {ENEMIES.map((e,i)=>(
          <div key={e.id} className="tap" onClick={()=>initBattle(hero,e)} style={{background:"#fff",borderRadius:20,padding:"16px 18px",marginBottom:12,boxShadow:C.shadowCard,border:"1.5px solid #DBEAFE",animation:`fadeUp ${.3+i*.1}s ease both`,display:"flex",gap:12,alignItems:"center"}}>
            <div style={{width:54,height:54,borderRadius:16,background:`${e.dColor}15`,border:`2px solid ${e.dColor}44`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,flexShrink:0}}>{e.icon}</div>
            <div style={{flex:1}}>
              <div style={{display:"flex",gap:6,marginBottom:4}}>
                <Tag label={e.difficulty} color={e.dColor} bg={`${e.dColor}12`}/>
                <Tag label={`+${e.reward} XP`} color={C.purple} bg={C.purpleLt}/>
              </div>
              <div style={{fontFamily:"Exo 2",fontWeight:800,fontSize:14,color:C.text}}>{e.name}</div>
              <div style={{fontSize:11,color:C.textMute}}>{e.title} · HP {e.hp}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  // Battle
  if(phase==="battle"&&battle) return (
    <div style={{paddingTop:56,paddingBottom:100,minHeight:"100vh",background:`linear-gradient(180deg,#FEF2F2,#EEF4FF)`}}>
      <div style={{padding:"16px 16px 0"}}>
        {/* VS Header */}
        <div style={{display:"grid",gridTemplateColumns:"1fr auto 1fr",gap:8,alignItems:"center",marginBottom:14}}>
          <div style={{background:"#fff",borderRadius:18,padding:"12px 14px",boxShadow:C.shadowCard,animation:shakeHero?"shake .3s ease":"none"}}>
            <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:8}}>
              <span style={{fontSize:20}}>{hero.icon}</span>
              <span style={{fontFamily:"Exo 2",fontWeight:800,fontSize:11,color:C.text}}>{hero.name.split(" ")[0]}</span>
            </div>
            <HPBar cur={battle.heroHP} max={battle.heroMax}/>
            <div style={{fontSize:10,color:C.textSec,marginTop:3,fontFamily:"Exo 2",fontWeight:700}}>{battle.heroHP}/{battle.heroMax}</div>
          </div>
          <div style={{fontFamily:"Exo 2",fontWeight:900,fontSize:20,color:C.red,textAlign:"center"}}>VS</div>
          <div style={{background:"#fff",borderRadius:18,padding:"12px 14px",boxShadow:C.shadowCard,animation:shakeBot?"shake .3s ease":"none"}}>
            <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:8,justifyContent:"flex-end"}}>
              <span style={{fontFamily:"Exo 2",fontWeight:800,fontSize:11,color:C.text}}>{enemy.name.split(" ")[0]}</span>
              <span style={{fontSize:20}}>{enemy.icon}</span>
            </div>
            <HPBar cur={battle.botHP} max={battle.botMax}/>
            <div style={{fontSize:10,color:C.textSec,marginTop:3,fontFamily:"Exo 2",fontWeight:700,textAlign:"right"}}>{battle.botHP}/{battle.botMax}</div>
          </div>
        </div>

        {/* Battle log */}
        <div style={{background:"#fff",borderRadius:18,padding:14,marginBottom:14,minHeight:90,boxShadow:C.shadowCard,border:"1.5px solid #DBEAFE"}}>
          {log.slice(-4).map((l,i)=>(
            <div key={i} style={{fontSize:11,color:i===log.slice(-4).length-1?C.text:C.textMute,marginBottom:4,fontWeight:i===log.slice(-4).length-1?800:500,animation:i===log.slice(-4).length-1?"floatUp .3s ease":"none"}}>{l}</div>
          ))}
          {animating&&<div style={{display:"flex",gap:4,marginTop:6}}>{[0,1,2].map(i=><div key={i} style={{width:7,height:7,borderRadius:"50%",background:C.blue,animation:`bounce 1s ${i*.15}s infinite`}}/>)}</div>}
        </div>

        {/* Skills */}
        <div style={{fontFamily:"Exo 2",fontWeight:900,fontSize:11,color:C.textMute,letterSpacing:1,marginBottom:10}}>PILIH SKILL SERANGAN</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10}}>
          {hero.skills.map((sk,i)=>{
            const onCD=skillCDs[i]>0, isUlt=sk.type==="ultimate";
            return (
              <button key={i} className="tap" onClick={()=>useSkill(i)} disabled={onCD||animating} style={{background:onCD||animating?"#F1F5F9":isUlt?hero.grad:"#fff",border:`2px solid ${onCD?"#E2E8F0":hero.gradColor+"44"}`,borderRadius:18,padding:"14px 8px",cursor:onCD||animating?"not-allowed":"pointer",textAlign:"center",transition:"all .2s",boxShadow:!onCD&&!animating?`0 4px 14px ${hero.gradColor}22`:C.shadowCard}}>
                <div style={{fontSize:22,marginBottom:4,filter:onCD?"grayscale(1)":"none"}}>{sk.icon}</div>
                <div style={{fontSize:10,fontWeight:800,color:onCD?C.textMute:isUlt?"#fff":hero.gradColor,marginBottom:2}}>{sk.name}</div>
                {onCD?<div style={{fontSize:9,color:C.red,fontWeight:700}}>CD:{skillCDs[i]}</div>
                :<div style={{fontSize:9,color:C.textMute}}>{sk.dmg[0]>0?`${sk.dmg[0]}-${sk.dmg[1]} DMG`:sk.heal>0?`+${sk.heal} HP`:"ULTIMATE"}</div>}
              </button>
            );
          })}
        </div>

        {result&&(
          <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,.5)",zIndex:300,display:"flex",alignItems:"center",justifyContent:"center",padding:20,animation:"fadeIn .3s ease"}}>
            <div style={{background:"#fff",borderRadius:28,padding:32,textAlign:"center",maxWidth:320,width:"100%",animation:"scaleIn .3s ease",boxShadow:"0 20px 60px rgba(0,0,0,.2)"}}>
              <div style={{fontSize:60,marginBottom:10}}>{result==="win"?"🏆":"💀"}</div>
              <h2 style={{fontFamily:"Exo 2",fontWeight:900,fontSize:24,backgroundImage:result==="win"?C.goldGrad:"linear-gradient(135deg,#DC2626,#F87171)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",marginBottom:8}}>
                {result==="win"?"KEMENANGAN!":"KEKALAHAN"}
              </h2>
              <p style={{fontSize:13,color:C.textSec,marginBottom:20}}>{result==="win"?`+${enemy.reward} XP didapatkan!`:"Bangkit dan coba lagi!"}</p>
              <div style={{display:"flex",gap:10}}>
                <button className="tap" onClick={()=>{setPhase("heroSelect");setResult(null);setBattle(null);}} style={{flex:1,padding:13,background:"#EFF6FF",border:"none",borderRadius:14,fontWeight:800,fontSize:14,color:C.blue,cursor:"pointer",fontFamily:"Nunito"}}>Kembali</button>
                <button className="tap" onClick={()=>initBattle(hero,enemy)} style={{flex:1,padding:13,background:C.blueGrad,border:"none",borderRadius:14,fontWeight:800,fontSize:14,color:"#fff",cursor:"pointer",fontFamily:"Nunito",boxShadow:"0 6px 16px rgba(37,99,235,.3)"}}>Main Lagi</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
  return null;
}

// ══════════════════════════════════════════════════════════════════════════════

export default ArenaScreen;
