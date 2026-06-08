import React, { useState } from 'react';
import { C, UMKM_PRODUCTS } from '../data/constants';
import { Tag, CoinPopup } from '../components/Shared';

export default function MarketScreen({ gs, onRedeem }) {
  const [trig, setTrig] = useState(0);

  const buy = (price) => {
    if (gs.coins >= price) {
      onRedeem(price);
      setTrig(t => t + 1);
    }
  };

  return (
    <div style={{ paddingTop: 56, paddingBottom: 100, minHeight: "100vh", background: `linear-gradient(180deg,#FFFBEB,#FEF3C7)` }}>
      <CoinPopup coins={0} trigger={trig} />
      <div style={{ background: "linear-gradient(135deg,#D97706,#FCD34D)", padding: "24px 18px", borderRadius: "0 0 28px 28px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 50, height: 50, borderRadius: 18, background: "rgba(255,255,255,.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>🛍️</div>
          <div>
            <div style={{ fontFamily: "Exo 2", fontWeight: 900, fontSize: 21, color: "#fff" }}>UMKM MARKET</div>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,.9)" }}>Tukar SmartCoin dengan produk nyata!</div>
          </div>
        </div>
      </div>
      <div style={{ padding: "16px" }}>
        {UMKM_PRODUCTS.map((p) => (
          <div key={p.id} style={{ background: "#fff", borderRadius: 22, marginBottom: 12, overflow: "hidden", boxShadow: C.shadowCard, display: "flex" }}>
            <div style={{ width: 100, background: "#FEF3C7", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40 }}>{p.image}</div>
            <div style={{ padding: "14px 16px", flex: 1 }}>
              <div style={{ fontFamily: "Exo 2", fontWeight: 800, fontSize: 15, marginTop: 6, marginBottom: 10 }}>{p.name}</div>
              <button 
                onClick={() => buy(p.price)}
                disabled={gs.coins < p.price}
                style={{ width: "100%", padding: 10, background: gs.coins >= p.price ? "linear-gradient(135deg,#D97706,#FCD34D)" : "#FEF3C7", border: "none", borderRadius: 12, fontWeight: 800, color: gs.coins >= p.price ? "#fff" : C.orange, cursor: gs.coins < p.price ? "default" : "pointer" }}
              >
                {`TUKAR ${p.price} 🪙`}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
