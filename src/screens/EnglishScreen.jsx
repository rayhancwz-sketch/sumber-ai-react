import React, { useState } from 'react';
import { C, SPEAKING_CHALLENGES, INTERVIEW_QS } from '../data/constants';
import { Tag, CoinPopup, Spinner, CoinBadge } from '../components/Shared';

export default function EnglishScreen({ gs, onCoinEarned, onXPEarned }) {
  const [mode, setMode] = useState(null); // null|vocab|interview|chat
  const [trig, setTrig] = useState(0);
  const [lastC, setLastC] = useState(0);

  const earn = (c, x = 10) => { onCoinEarned(c); onXPEarned(x); setLastC(c); setTrig(t => t + 1); };

  if (mode === "vocab") return <VocabMode onBack={() => setMode(null)} onEarn={earn} />;
  if (mode === "interview") return <InterviewMode onBack={() => setMode(null)} onEarn={earn} />;
  if (mode === "chat") return <ConvoMode onBack={() => setMode(null)} onEarn={earn} />;

  const modes = [
    { id: "vocab", icon: "📖", title: "Vocabulary Quiz", sub: "Flashcard + MCQ dari 3 topik", tag: "+15–25 🪙", grad: "linear-gradient(135deg,#2563EB,#60A5FA)", desc: "Pelajari kosakata Bahasa Inggris!" },
    { id: "chat", icon: "💬", title: "AI Conversation", sub: "Chat bebas (Mock)", tag: "+5 🪙/pesan", grad: "linear-gradient(135deg,#7C3AED,#A78BFA)", desc: "Latihan chat Bahasa Inggris simulasi." },
    { id: "interview", icon: "🎙️", title: "Interview Practice", sub: "Simulasi wawancara kerja (Mock)", tag: "+15–20 🪙", grad: "linear-gradient(135deg,#059669,#34D399)", desc: "Latih jawaban interview dengan feedback simulasi." }
  ];

  return (
    <div style={{ paddingTop: 56, paddingBottom: 100, minHeight: "100vh", background: `linear-gradient(180deg,#EFF6FF,#EEF4FF)` }}>
      <CoinPopup coins={lastC} trigger={trig} />
      <div style={{ background: "linear-gradient(135deg,#1D4ED8,#3B82F6)", padding: "24px 18px", borderRadius: "0 0 28px 28px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 50, height: 50, borderRadius: 18, background: "rgba(255,255,255,.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>🗣️</div>
          <div>
            <div style={{ fontFamily: "Exo 2", fontWeight: 900, fontSize: 21, color: "#fff" }}>ENGLISH LAB</div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,.8)" }}>Belajar + Cari SmartCoin</div>
          </div>
        </div>
      </div>
      <div style={{ padding: "16px" }}>
        {modes.map((m, i) => (
          <div key={m.id} onClick={() => setMode(m.id)} style={{ background: "#fff", borderRadius: 22, marginBottom: 12, padding: "16px 18px", boxShadow: C.shadowCard, display: "flex", gap: 14, cursor: "pointer" }}>
            <div style={{ width: 52, height: 52, borderRadius: 18, background: m.grad, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, flexShrink: 0 }}>{m.icon}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: "Exo 2", fontWeight: 900, fontSize: 15, color: C.text }}>{m.title}</div>
              <div style={{ fontSize: 12, color: C.textMute, marginBottom: 6 }}>{m.desc}</div>
              <div style={{ display: "flex", justifyContent: "space-between", background: "#F8FAFF", padding: "6px 10px", borderRadius: 10 }}>
                <span style={{ fontSize: 11, color: C.textSec, fontWeight: 600 }}>{m.sub}</span>
                <Tag label={m.tag} color={C.gold} bg={C.goldLt} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── VOCAB MODE (Static Data) ──────────────────────────────────────────────────
function VocabMode({ onBack, onEarn }) {
  const [lesson, setLesson] = useState(null);
  const [phase, setPhase] = useState("pick");
  const [quizIdx, setQuizIdx] = useState(0);
  const [sel, setSel] = useState(null);
  const [correct, setCorrect] = useState(0);

  const startLesson = (l) => { setLesson(l); setPhase("learn"); };
  const startQuiz = () => { setQuizIdx(0); setSel(null); setCorrect(0); setPhase("quiz"); };

  const handleAns = (opt, ch) => {
    if (sel !== null) return;
    setSel(opt);
    const isRight = opt === ch.q;
    if (isRight) { onEarn(5, 5); setCorrect(c => c + 1); }
    setTimeout(() => {
      if (quizIdx + 1 < lesson.challenges.length) { setQuizIdx(q => q + 1); setSel(null); }
      else setPhase("result");
    }, 1000);
  };

  if (phase === "pick") return (
    <div style={{ padding: "80px 16px", minHeight: "100vh", background: "#EFF6FF" }}>
      <button onClick={onBack} style={{ marginBottom: 16 }}>← Kembali</button>
      {SPEAKING_CHALLENGES.map(l => (
        <div key={l.id} onClick={() => startLesson(l)} style={{ padding: 16, background: "#fff", borderRadius: 16, marginBottom: 12, boxShadow: C.shadowCard, cursor: "pointer" }}>
          <div style={{ fontWeight: 800 }}>{l.icon} {l.title}</div>
        </div>
      ))}
    </div>
  );

  if (phase === "learn") return (
    <div style={{ padding: "80px 16px", minHeight: "100vh", background: "#EFF6FF" }}>
      <button onClick={() => setPhase("pick")} style={{ marginBottom: 16 }}>← Kembali</button>
      <div style={{ padding: 20, background: "#fff", borderRadius: 16, textAlign: "center", marginBottom: 20, boxShadow: C.shadowCard }}>
        <div style={{ fontSize: 40 }}>{lesson.icon}</div>
        <div style={{ fontWeight: 800, marginTop: 10 }}>Pelajari semua modul {lesson.title} ini.</div>
      </div>
      <button onClick={startQuiz} style={{ width: "100%", padding: 14, background: C.blueGrad, color: "#fff", border: "none", borderRadius: 16, fontWeight: 800, cursor: "pointer" }}>Mulai Quiz!</button>
    </div>
  );

  if (phase === "quiz") {
    const ch = lesson.challenges[quizIdx];
    // Generate dummy options for demonstration
    const opts = [ch.q, ch.q + " (salah 1)", ch.q + " (salah 2)", ch.q + " (salah 3)"].sort(() => Math.random() - 0.5);
    return (
      <div style={{ padding: "80px 16px", minHeight: "100vh", background: "#EFF6FF" }}>
        <div style={{ background: "#fff", padding: 16, borderRadius: 16, marginBottom: 16, boxShadow: C.shadowCard }}>
          <div style={{ fontWeight: 800, color: C.blue, marginBottom: 8 }}>Pertanyaan {quizIdx + 1}:</div>
          <div>{ch.q}</div>
        </div>
        {opts.map((opt, i) => {
          let bg = "#fff", border = "#DBEAFE";
          if (sel !== null) {
            if (opt === ch.q) { bg = C.greenPale; border = C.green; }
            else if (opt === sel) { bg = C.redPale; border = C.red; }
          }
          return (
            <button key={i} onClick={() => handleAns(opt, ch)} disabled={sel !== null} style={{ width: "100%", padding: 14, background: bg, border: `2px solid ${border}`, borderRadius: 16, marginBottom: 10, textAlign: "left", cursor: sel !== null ? "default" : "pointer" }}>{opt}</button>
          );
        })}
      </div>
    );
  }

  return (
    <div style={{ padding: "80px 16px", textAlign: "center" }}>
      <h2>Selesai!</h2>
      <p>Benar {correct} / {lesson.challenges.length}</p>
      <button onClick={() => setPhase("pick")} style={{ padding: 14, background: C.blueGrad, color: "#fff", border: "none", borderRadius: 16, width: "100%", marginTop: 20 }}>Topik Lain</button>
    </div>
  );
}

// ── INTERVIEW MODE (Mock AI) ───────────────────────────────────────────────────
function InterviewMode({ onBack, onEarn }) {
  const [qIdx, setQIdx] = useState(0);
  const [ans, setAns] = useState("");
  const [fb, setFb] = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!ans.trim() || loading) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setFb({
      score: "8/10",
      strengths: "Good vocabulary usage.",
      improve: "Try to speak more confidently.",
      modelAns: "I have a strong background in this and look forward to contributing."
    });
    onEarn(INTERVIEW_QS[qIdx].coins, 15);
    setLoading(false);
  };

  const q = INTERVIEW_QS[qIdx];
  return (
    <div style={{ padding: "80px 16px", minHeight: "100vh", background: "#ECFDF5" }}>
      <button onClick={onBack} style={{ marginBottom: 16 }}>← Kembali</button>
      <div style={{ background: "#fff", padding: 16, borderRadius: 16, marginBottom: 16, boxShadow: C.shadowCard }}>
        <div style={{ fontWeight: 800, color: C.green }}>Pertanyaan {qIdx + 1}:</div>
        <p style={{ marginTop: 8 }}>{q.q}</p>
      </div>
      {!fb ? (
        <>
          <textarea value={ans} onChange={e => setAns(e.target.value)} placeholder="Type answer..." style={{ width: "100%", minHeight: 120, padding: 14, borderRadius: 16, border: "2px solid #BBF7D0", marginBottom: 12 }} />
          <button onClick={submit} disabled={!ans.trim() || loading} style={{ width: "100%", padding: 14, background: "#059669", color: "#fff", border: "none", borderRadius: 16 }}>{loading ? <Spinner /> : "Kirim Jawaban"}</button>
        </>
      ) : (
        <div style={{ background: "#fff", padding: 16, borderRadius: 16, border: "2px solid #BBF7D0" }}>
          <h4 style={{ color: C.green }}>AI Coach Feedback (Simulated)</h4>
          <p>Score: {fb.score}</p>
          <p>Strengths: {fb.strengths}</p>
          <p>Model Answer: {fb.modelAns}</p>
          <button onClick={() => { setAns(""); setFb(null); setQIdx(q => Math.min(INTERVIEW_QS.length - 1, q + 1)); }} style={{ width: "100%", padding: 14, background: C.blueGrad, color: "#fff", border: "none", borderRadius: 16, marginTop: 12 }}>Next Question</button>
        </div>
      )}
    </div>
  );
}

// ── CONVO MODE (Mock AI) ───────────────────────────────────────────────────────
function ConvoMode({ onBack, onEarn }) {
  const [msgs, setMsgs] = useState([{ role: "assistant", content: "Hello! Let's practice English. (Mock Mode)" }]);
  const [inp, setInp] = useState("");
  const [loading, setLoading] = useState(false);

  const send = async () => {
    if (!inp.trim() || loading) return;
    setMsgs(m => [...m, { role: "user", content: inp }]);
    setInp("");
    setLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    setMsgs(m => [...m, { role: "assistant", content: "Great sentence! Keep practicing your English. 🌟\n\nGrammar Note: Your structure is looking good!" }]);
    onEarn(5, 8);
    setLoading(false);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh", background: "#EEF4FF" }}>
      <div style={{ padding: "20px 16px", background: "#7C3AED", color: "#fff", display: "flex", alignItems: "center", gap: 10 }}>
        <button onClick={onBack} style={{ background: "rgba(255,255,255,.2)", border: "none", color: "#fff", padding: "6px 12px", borderRadius: 8 }}>←</button>
        <h3 style={{ margin: 0 }}>AI Conversation (Mock)</h3>
      </div>
      <div style={{ flex: 1, padding: 16, overflowY: "auto" }}>
        {msgs.map((m, i) => (
          <div key={i} style={{ textAlign: m.role === "user" ? "right" : "left", marginBottom: 12 }}>
            <div style={{ display: "inline-block", padding: "10px 14px", borderRadius: 16, background: m.role === "user" ? "#7C3AED" : "#fff", color: m.role === "user" ? "#fff" : "#000", maxWidth: "80%", boxShadow: C.shadowCard }}>
              {m.content}
            </div>
          </div>
        ))}
        {loading && <div>Typing...</div>}
      </div>
      <div style={{ padding: 16, background: "#fff", display: "flex", gap: 8 }}>
        <input value={inp} onChange={e => setInp(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} placeholder="Type message..." style={{ flex: 1, padding: 12, borderRadius: 12, border: "2px solid #DBEAFE" }} />
        <button onClick={send} style={{ padding: "0 20px", background: "#7C3AED", color: "#fff", border: "none", borderRadius: 12 }}>Send</button>
      </div>
    </div>
  );
}
