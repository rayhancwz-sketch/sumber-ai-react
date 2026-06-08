import React, { useState } from 'react';
import { C, NEG_SCENARIOS } from '../data/constants';
import { Tag, CoinPopup, Spinner } from '../components/Shared';

export default function BisnisScreen({ gs, onCoinEarned, onXPEarned }) {
  const [scenario, setScenario] = useState(null);
  const [phase, setPhase] = useState("list"); // list|play|result
  const [inp, setInp] = useState("");
  const [fb, setFb] = useState(null);
  const [loading, setLoading] = useState(false);
  const [trig, setTrig] = useState(0);
  const [lastC, setLastC] = useState(0);

  const start = (s) => { setScenario(s); setPhase("play"); setFb(null); setInp(""); };

  const submit = async () => {
    if (!inp.trim() || loading) return;
    setLoading(true);
    try {
      await new Promise(r => setTimeout(r, 1200));
      setFb({
        score: "8/10",
        feedback: "Argumen yang sangat baik! Penjelasan tentang win-win solution tersampaikan dengan logis dan profesional.",
        win: true
      });
      const c = scenario.reward;
      onCoinEarned(c, 25);
      setLastC(c);
      setTrig(t => t + 1);
    } catch {
      setFb({ score: "0/10", feedback: "Koneksi terputus. Silakan coba lagi.", win: false });
    }
    setLoading(false);
  };

  if (phase === "list") return (
    <div style={{ paddingTop: 56, paddingBottom: 100, minHeight: "100vh", background: `linear-gradient(180deg,#F8FAFF,#EEF4FF)` }}>
      <div style={{ background: "linear-gradient(135deg,#7C3AED,#A78BFA)", padding: "24px 18px", borderRadius: "0 0 28px 28px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 50, height: 50, borderRadius: 18, background: "rgba(255,255,255,.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>💼</div>
          <div>
            <div style={{ fontFamily: "Exo 2", fontWeight: 900, fontSize: 21, color: "#fff" }}>NEGOSIASI BISNIS</div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,.9)" }}>Latih skill B2B & dapatkan SmartCoin</div>
          </div>
        </div>
      </div>
      <div style={{ padding: "16px" }}>
        {NEG_SCENARIOS.map((s, i) => (
          <div key={s.id} onClick={() => start(s)} style={{ background: "#fff", borderRadius: 22, marginBottom: 12, overflow: "hidden", boxShadow: C.shadowCard, cursor: "pointer" }}>
            <div style={{ padding: "16px 18px" }}>
              <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 8 }}>
                <div style={{ width: 44, height: 44, borderRadius: 14, background: "#F5F3FF", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>🤝</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: "Exo 2", fontWeight: 800, fontSize: 15 }}>{s.title}</div>
                </div>
                <Tag label={`+${s.reward} 🪙`} color={C.gold} bg={C.goldLt} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div style={{ paddingTop: 56, paddingBottom: 100, minHeight: "100vh", background: `linear-gradient(180deg,#F5F3FF,#EDE9FE)` }}>
      <CoinPopup coins={lastC} trigger={trig} />
      <div style={{ background: "linear-gradient(135deg,#7C3AED,#A78BFA)", padding: "20px 18px", borderRadius: "0 0 24px 24px" }}>
        <button onClick={() => setPhase("list")} style={{ background: "rgba(255,255,255,.2)", border: "none", color: "#fff", borderRadius: 12, padding: "6px 14px", fontSize: 13, cursor: "pointer", fontWeight: 700, marginBottom: 10 }}>← Kembali</button>
        <div style={{ fontFamily: "Exo 2", fontWeight: 800, fontSize: 16, color: "#fff" }}>{scenario.title}</div>
      </div>
      <div style={{ padding: "16px" }}>
        <div style={{ background: "#fff", borderRadius: 20, padding: 16, marginBottom: 14, boxShadow: C.shadowCard }}>
          <div style={{ fontSize: 11, fontWeight: 800, color: C.purple, marginBottom: 6 }}>SCENARIO:</div>
          <p style={{ fontSize: 14, lineHeight: 1.5, color: C.text }}>Negosiasikan tawaran terbaik untuk {scenario.title}.</p>
        </div>
        {!fb ? (
          <>
            <textarea 
              value={inp} 
              onChange={e => setInp(e.target.value)} 
              placeholder="Tulis argumen negosiasimu..."
              style={{ width: "100%", minHeight: 120, padding: 14, border: "2px solid #EDE9FE", borderRadius: 16, fontFamily: "Nunito", fontSize: 13, resize: "none", outline: "none", marginBottom: 12 }}
            />
            <button 
              onClick={submit} 
              disabled={!inp.trim() || loading} 
              style={{ width: "100%", padding: 15, background: inp.trim() && !loading ? "linear-gradient(135deg,#7C3AED,#A78BFA)" : "#E2E8F0", border: "none", borderRadius: 16, fontWeight: 800, color: inp.trim() && !loading ? "#fff" : C.textMute, cursor: inp.trim() && !loading ? "pointer" : "default" }}
            >
              {loading ? <Spinner /> : "Kirim Tawaran 🤝"}
            </button>
          </>
        ) : (
          <div style={{ animation: "fadeUp .3s ease" }}>
            <div style={{ background: "#fff", borderRadius: 20, padding: 16, marginBottom: 12, border: "2px solid #BBF7D0", boxShadow: C.shadowCard }}>
              <div style={{ fontSize: 18, marginBottom: 6 }}>{fb.win ? "✅ DEAL!" : "❌ NO DEAL"}</div>
              <div style={{ fontSize: 12, fontWeight: 800, color: C.green, marginBottom: 8 }}>Skor: {fb.score}</div>
              <p style={{ fontSize: 13, lineHeight: 1.6, color: C.text }}>{fb.feedback}</p>
            </div>
            <button 
              onClick={() => setPhase("list")} 
              style={{ width: "100%", padding: 15, background: C.blueGrad, border: "none", borderRadius: 16, fontWeight: 800, color: "#fff", cursor: "pointer" }}
            >
              Kembali ke Menu
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
