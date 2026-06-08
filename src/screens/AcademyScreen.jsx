import React from 'react';
import { C, ACADEMY_COURSES } from '../data/constants';
import { Tag } from '../components/Shared';

export default function AcademyScreen({ gs, onCoinEarned, onXPEarned }) {
  return (
    <div style={{ paddingTop: 56, paddingBottom: 100, minHeight: "100vh", background: `linear-gradient(180deg,#F5F3FF,#EDE9FE)` }}>
      <div style={{ background: "linear-gradient(135deg,#7C3AED,#A78BFA)", padding: "24px 18px", borderRadius: "0 0 28px 28px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 50, height: 50, borderRadius: 18, background: "rgba(255,255,255,.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>📚</div>
          <div>
            <div style={{ fontFamily: "Exo 2", fontWeight: 900, fontSize: 21, color: "#fff" }}>AI ACADEMY</div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,.9)" }}>Belajar Fundamental AI & Bisnis</div>
          </div>
        </div>
      </div>
      <div style={{ padding: "16px" }}>
        {ACADEMY_COURSES.map((c, i) => (
          <div key={c.id} style={{ background: "#fff", borderRadius: 22, marginBottom: 12, overflow: "hidden", boxShadow: C.shadowCard }}>
            <div style={{ padding: "16px 18px", display: "flex", gap: 14 }}>
              <div style={{ width: 50, height: 50, borderRadius: 16, background: `${C.purple}15`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>{c.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "Exo 2", fontWeight: 800, fontSize: 15, color: C.text }}>{c.title}</div>
                <div style={{ fontSize: 11, color: C.textMute, marginBottom: 8 }}>{c.desc}</div>
                <div style={{ display: "flex", gap: 8 }}>
                  <Tag label={`${c.modules} Modul`} color={C.purple} bg="#F5F3FF" />
                  <Tag label={`+${c.reward} XP`} color={C.blue} bg="#EFF6FF" />
                </div>
              </div>
            </div>
            <button style={{ width: "100%", padding: 12, background: "#F5F3FF", border: "none", borderTop: "1px solid #EDE9FE", color: C.purple, fontWeight: 800, fontSize: 13, cursor: "pointer" }}>
              Mulai Belajar →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
