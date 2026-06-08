$lines = Get-Content "C:\Users\ASUS\.gemini\antigravity\scratch\source.html"

$comp = $lines[1462..1607]
$compStr = "import React, { useState } from 'react';`nimport { C, ACADEMY_COURSES } from '../data/constants';`nimport { Tag } from '../components/Shared';`n`n" + ($comp -join "`n")
$compStr += "`n`nexport default AcademyScreen;"
Set-Content "C:\Users\ASUS\.gemini\antigravity\scratch\sumber-ai-react\src\screens\AcademyScreen.jsx" -Value $compStr

$comp2 = $lines[1610..2106]
$compStr2 = "import React, { useState, useEffect } from 'react';`nimport { C } from '../data/constants';`nimport { CoinPopup, TopBar, BottomNav } from '../components/Shared';`nimport HomeScreen from './screens/HomeScreen';`nimport ArenaScreen from './screens/ArenaScreen';`nimport EnglishScreen from './screens/EnglishScreen';`nimport BisnisScreen from './screens/BisnisScreen';`nimport MarketScreen from './screens/MarketScreen';`nimport AcademyScreen from './screens/AcademyScreen';`n`n" + ($comp2 -join "`n")
$compStr2 += "`n`nexport default MainApp;"
Set-Content "C:\Users\ASUS\.gemini\antigravity\scratch\sumber-ai-react\src\App.jsx" -Value $compStr2
