export const C = {
blue: "#2563EB",
blueGrad: "linear-gradient(135deg,#2563EB,#3B82F6)",
bluePale: "#DBEAFE",
blueLt: "#EFF6FF",

gold: "#D97706",
goldGrad: "linear-gradient(135deg,#F59E0B,#D97706)",
goldLt: "#FEF3C7",
goldPale: "#FCD34D",
goldBr: "#F59E0B",

green: "#10B981",
greenLt: "#D1FAE5",
greenPale: "#D1FAE5",

red: "#EF4444",
redPale: "#FEE2E2",

orange: "#F97316",

purple: "#7C3AED",
purpleLt: "#EDE9FE",

text: "#0F172A",
textMute: "#64748B",
textSec: "#475569",

shadowCard: "0 8px 24px rgba(0,0,0,.08)",
shadowBlue: "0 8px 24px rgba(37,99,235,.25)",

heroGrad: "linear-gradient(135deg,#2563EB,#7C3AED)"
};

export const HEROES = [
{
id:1,
name:"Sultan Thaha",
title:"Pahlawan Jambi",
icon:"⚔️",
hp:120,
role:"Fighter",
rarity:"Epic",
rarity_color:"#7C3AED",
grad:"linear-gradient(135deg,#2563EB,#7C3AED)",
gradColor:"#2563EB",
lore:"Pemimpin pemberani dari tanah Jambi.",
skills:[
{name:"Tebasan",icon:"⚔️",dmg:[15,25],heal:0,cd:0},
{name:"Semangat",icon:"💚",dmg:[0,0],heal:20,cd:2},
{name:"Ultimate",icon:"🔥",dmg:[35,50],heal:0,cd:3,type:"ultimate"}
]
},
{
id:2,
name:"Putri Pinang Masak",
title:"Legenda Jambi",
icon:"👑",
hp:100,
role:"Mage",
rarity:"Rare",
rarity_color:"#F59E0B",
grad:"linear-gradient(135deg,#F59E0B,#FCD34D)",
gradColor:"#F59E0B",
lore:"Penguasa sihir kerajaan kuno.",
skills:[
{name:"Magic Bolt",icon:"✨",dmg:[18,28],heal:0,cd:0},
{name:"Blessing",icon:"💖",dmg:[0,0],heal:25,cd:2},
{name:"Royal Storm",icon:"🌪️",dmg:[40,55],heal:0,cd:3,type:"ultimate"}
]
}
];

export const ENEMIES = [
{
id:1,
name:"Harimau Sumatra",
title:"Penjaga Hutan",
icon:"🐯",
hp:90,
difficulty:"Easy",
dColor:"#10B981",
reward:25,
dmg:[8,15],
attacks:["Cakaran","Gigitan"]
},
{
id:2,
name:"Raksasa Bukit",
title:"Penghuni Gunung",
icon:"👹",
hp:130,
difficulty:"Medium",
dColor:"#F59E0B",
reward:40,
dmg:[12,20],
attacks:["Pukulan","Hentakan"]
},
{
id:3,
name:"Naga Jambi",
title:"Boss Arena",
icon:"🐉",
hp:180,
difficulty:"Hard",
dColor:"#EF4444",
reward:70,
dmg:[15,30],
attacks:["Api Naga","Serangan Ekor"]
}
];

export const SPEAKING_CHALLENGES = [
{
id:1,
title:"Daily Conversation",
icon:"🗣️",
challenges:[
{q:"Good Morning"},
{q:"How are you?"},
{q:"Nice to meet you"}
]
},
{
id:2,
title:"Business English",
icon:"💼",
challenges:[
{q:"Meeting"},
{q:"Presentation"},
{q:"Negotiation"}
]
}
];

export const INTERVIEW_QS = [
{
q:"Tell me about yourself.",
coins:15
},
{
q:"Why do you want to work here?",
coins:20
},
{
q:"What are your strengths?",
coins:15
},
{
q:"What are your weaknesses?",
coins:15
}
];

export const NEG_SCENARIOS = [
{
id:1,
title:"Negosiasi Harga Kopi",
reward:20
},
{
id:2,
title:"Kontrak Ekspor Pinang",
reward:30
}
];

export const UMKM_PRODUCTS = [
{
id:1,
name:"Kopi Jambi",
price:50,
image:"☕"
},
{
id:2,
name:"Keripik Pisang",
price:40,
image:"🍌"
},
{
id:3,
name:"Batik Jambi",
price:100,
image:"👕"
}
];

export const ACADEMY_COURSES = [
{
id:1,
title:"Dasar AI",
xp:20,
coins:10
},
{
id:2,
title:"Prompt Engineering",
xp:30,
coins:15
},
{
id:3,
title:"Digital Marketing",
xp:25,
coins:10
}
];
