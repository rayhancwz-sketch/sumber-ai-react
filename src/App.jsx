import React, { useState, useCallback } from 'react';
import { CoinPopup, TopBar, BottomNav } from './components/Shared';
import HomeScreen from './screens/HomeScreen';
import ArenaScreen from './screens/ArenaScreen';
import EnglishScreen from './screens/EnglishScreen';
import BisnisScreen from './screens/BisnisScreen';
import MarketScreen from './screens/MarketScreen';
import AcademyScreen from './screens/AcademyScreen';
import ProfileScreen from './screens/ProfileScreen';

export default function App() {
  const [tab, setTab] = useState("home");
  const [subTab, setSubTab] = useState(null); // for academy/profile
  const [coinPop, setCoinPop] = useState(0);
  const [lastCoin, setLastCoin] = useState(0);
  const [gs, setGs] = useState({
    name: "Rayhan", level: 3, xp: 140, xpNext: 300, totalXP: 740,
    streak: 5, coins: 120, redeemed: 0,
    battlesWon: 2, engDone: 3, interviewDone: 2, negsDone: 1, academyDone: 1,
  });

  const addCoins = useCallback((amount) => {
    setGs(p => ({ ...p, coins: p.coins + amount }));
    setLastCoin(amount); setCoinPop(t => t + 1);
  }, []);

  const addXP = useCallback((amount) => {
    setGs(p => {
      let { xp, level, xpNext, totalXP, engDone, interviewDone, negsDone, battlesWon, academyDone } = p;
      totalXP += amount; xp += amount;
      if (xp >= xpNext) { xp -= xpNext; level++; xpNext = Math.round(xpNext * 1.3); }
      return {
        ...p, xp, level, xpNext, totalXP,
        battlesWon: tab === "arena" ? battlesWon + 1 : battlesWon,
        engDone: tab === "english" ? engDone + 1 : engDone,
        interviewDone: tab === "english" ? interviewDone + 1 : interviewDone,
        negsDone: tab === "bisnis" ? negsDone + 1 : negsDone,
        academyDone: subTab === "academy" ? academyDone + 1 : academyDone,
      };
    });
  }, [tab, subTab]);

  const doRedeem = useCallback((price) => {
    setGs(p => ({ ...p, coins: p.coins - price, redeemed: p.redeemed + 1 }));
  }, []);

  const handleNav = (id) => {
    if (id === "academy" || id === "profil") { setSubTab(id); }
    else { setTab(id); setSubTab(null); }
  };

  const mainTab = subTab || tab;

  return (
    <div style={{ maxWidth: 430, margin: "0 auto", minHeight: "100vh", background: "#EEF4FF", position: "relative", boxShadow: "0 0 60px rgba(0,0,0,.08)" }}>
      <CoinPopup coins={lastCoin} trigger={coinPop} />
      <TopBar gs={gs} onLogo={() => { setTab("home"); setSubTab(null); }} />
      <div style={{ overflowY: "auto", height: "100vh", WebkitOverflowScrolling: "touch" }}>
        {mainTab === "home" && <HomeScreen gs={gs} onNav={handleNav} />}
        {mainTab === "arena" && <ArenaScreen gs={gs} onXPEarned={addXP} />}
        {mainTab === "english" && <EnglishScreen gs={gs} onCoinEarned={addCoins} onXPEarned={addXP} />}
        {mainTab === "bisnis" && <BisnisScreen gs={gs} onCoinEarned={addCoins} onXPEarned={addXP} />}
        {mainTab === "market" && <MarketScreen gs={gs} onRedeem={doRedeem} />}
        {mainTab === "academy" && <AcademyScreen gs={gs} onCoinEarned={addCoins} onXPEarned={addXP} />}
        {mainTab === "profil" && <ProfileScreen gs={gs} onNav={handleNav} />}
      </div>
      <BottomNav active={tab} onNav={(id) => { setTab(id); setSubTab(null); }} />
    </div>
  );
}
