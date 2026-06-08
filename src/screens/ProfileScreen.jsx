import React from 'react';
import { C } from '../data/constants';
import { XPBar, Logo } from '../components/Shared';

export default function ProfileScreen({ gs, onNav }) {
  const achieve = [
    { icon: "🚀", t: "Explorer", d: "Pertama buka app", done: true, col: C.blue },
    { icon: "⚔️", t: "Warrior", d: "Menang 3 battle", done: gs.battlesWon >= 3, col: C.red },
    { icon: "🗣️", t: "Speaker", d: "5 English done", done: gs.engDone >= 5, col: C.purple },
    { icon: "🎙️", t: "Interviewer", d: "3 interview", done: gs.interviewDone >= 3, col: C.green },
    { icon: "💼", t: "Negotiator", d: "2 negosiasi", done: gs.negsDone >= 2, col: C.gold },
    { icon: "🛍️", t: "Shopper", d: "Tukar 1 produk", done: gs.redeemed >= 1, col: C.orange },
  ];

  return (
    <div style={{ paddingTop: 0, paddingBottom: 100, minHeight: "100vh", background: `linear-gradient(180deg,#EEF4FF,#F8FAFF)` }}>
      {/* Hero */}
      <div style={{ background: C.heroGrad, padding: "70px 20px 28px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -40, right: -40, width: 150, height: 150, borderRadius: "50%", background: "rgba(255,255,255,.06)" }} />
        <div style={{ position: "absolute", bottom: -30, left: -20, width: 100, height: 100, borderRadius: "50%", background: "rgba(255,255,255,.08)" }} />
        <div style={{ width: 76, height: 76, borderRadius: 24, background: "rgba(255,255,255,.2)", margin: "0 auto 12px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, border: "3px solid rgba(255,255,255,.3)", backdropFilter: "blur(10px)" }}>🎓</div>
        <h2 style={{ fontFamily: "Exo 2", fontWeight: 900, color: "#fff", fontSize: 22, marginBottom: 4 }}>{gs.name}</h2>
        <div style={{ color: "rgba(255,255,255,.8)", fontSize: 12, marginBottom: 14 }}>Digital Business · Universitas Jambi</div>
        <div style={{ maxWidth: 300, margin: "0 auto" }}>
          <XPBar xp={gs.xp} max={gs.xpNext} level={gs.level} />
        </div>
      </div>

      <div style={{ padding: "16px" }}>
        {/* Stats */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 18 }}>
          {[
            { i: "🪙", l: "SmartCoin", v: gs.coins, grad: "linear-gradient(135deg,#D97706,#FCD34D)", c: "#fff" },
            { i: "🔥", l: "Streak", v: `${gs.streak} hari`, grad: "linear-gradient(135deg,#EA580C,#FB923C)", c: "#fff" },
            { i: "⚔️", l: "Battles Won", v: gs.battlesWon, grad: "linear-gradient(135deg,#DC2626,#F87171)", c: "#fff" },
            { i: "🗣️", l: "English Done", v: gs.engDone, grad: "linear-gradient(135deg,#2563EB,#60A5FA)", c: "#fff" },
            { i: "💼", l: "Negosiasi", v: gs.negsDone, grad: "linear-gradient(135deg,#7C3AED,#A78BFA)", c: "#fff" },
            { i: "🛍️", l: "Ditukar", v: gs.redeemed, grad: "linear-gradient(135deg,#059669,#34D399)", c: "#fff" },
          ].map((s, i) => (
            <div key={i} style={{ borderRadius: 20, padding: "16px 14px", background: s.grad, boxShadow: `0 4px 16px rgba(0,0,0,.1)` }}>
              <div style={{ fontSize: 24, marginBottom: 6 }}>{s.i}</div>
              <div style={{ fontFamily: "Exo 2", fontWeight: 900, fontSize: 20, color: s.c }}>{s.v}</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,.8)", fontWeight: 700, marginTop: 2 }}>{s.l}</div>
            </div>
          ))}
        </div>

        {/* Achievements */}
        <div style={{ background: "#fff", borderRadius: 22, padding: "16px 14px", marginBottom: 16, boxShadow: C.shadowCard, border: "1px solid #DBEAFE" }}>
          <div style={{ fontFamily: "Exo 2", fontWeight: 900, fontSize: 13, color: C.text, marginBottom: 14, letterSpacing: .5 }}>🏅 ACHIEVEMENTS</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
            {achieve.map(a => (
              <div key={a.icon} style={{ background: a.done ? `${a.col}12` : "#F8FAFF", border: `2px solid ${a.done ? a.col + "44" : "#E2E8F0"}`, borderRadius: 16, padding: "14px 8px", textAlign: "center", opacity: a.done ? 1 : .5, boxShadow: a.done ? `0 4px 14px ${a.col}22` : "none", transition: "all .3s" }}>
                <div style={{ fontSize: 24, marginBottom: 5, filter: a.done ? "none" : "grayscale(1)" }}>{a.icon}</div>
                <div style={{ fontSize: 10, fontWeight: 800, color: a.done ? a.col : C.textMute, marginBottom: 2 }}>{a.t}</div>
                <div style={{ fontSize: 9, color: C.textMute }}>{a.d}</div>
                {a.done && <div style={{ marginTop: 4, fontSize: 9, color: a.col, fontWeight: 800 }}>✓ DONE</div>}
              </div>
            ))}
          </div>
        </div>

        {/* App info */}
        <div style={{ borderRadius: 22, overflow: "hidden", boxShadow: C.shadowCard }}>
          <div style={{ height: 4, background: C.rainbowBlue }} />
          <div style={{ background: "#fff", padding: "18px 16px", textAlign: "center" }}>
            <Logo size={28} />
            <div style={{ fontSize: 12, color: C.textMute, marginTop: 14, lineHeight: 2 }}>
              Aplikasi turunan dari <strong style={{ color: C.blue }}>sumberai.com</strong><br />
              Platform AI Terpadu untuk Mahasiswa Indonesia<br />
              <span style={{ opacity: .5, fontSize: 10 }}>P2MW 2025 · Universitas Jambi</span>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 6, marginTop: 12 }}>
              {["⚔️ Arena", "🗣️ English Lab", "💼 Negosiasi", "🛍️ UMKM Market", "📚 AI Academy"].map(f => (
                <span key={f} style={{ fontSize: 10, background: C.blueLt, border: "1px solid #DBEAFE", borderRadius: 99, padding: "3px 10px", color: C.blue, fontWeight: 700 }}>{f}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
