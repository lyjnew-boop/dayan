
import React, { useState, useEffect } from 'react';
import { getDayanData } from './services/calendarService';
import { DayanData } from './types';
import CalendarHeader from './components/CalendarHeader';
import SolarTermCard from './components/SolarTermCard';
import LunarDetail from './components/LunarDetail';
import BaZiViz from './components/BaZiViz';
import AlgorithmCard from './components/AlgorithmCard';
import GuaCard from './components/GuaCard';
import AstroReport from './components/AstroReport';

const App: React.FC = () => {
  const [currentDate, setCurrentDate] = useState<Date>(new Date());
  const [data, setData] = useState<DayanData | null>(null);

  useEffect(() => {
    const calendarData = getDayanData(currentDate);
    setData(calendarData);
  }, [currentDate]);

  if (!data) return <div className="min-h-screen flex items-center justify-center bg-parchment text-ink font-serif">大衍历算法演算中，请稍候...</div>;

  return (
    <div className="min-h-screen bg-[#fdfbf7] p-4 md:p-8 font-serif selection:bg-cinnabar/20">
      <div className="max-w-6xl mx-auto">
        
        <CalendarHeader 
            currentDate={currentDate} 
            onChangeDate={setCurrentDate} 
            data={data} 
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left Column (Main Content) - 2/3 Width */}
            <div className="lg:col-span-2 space-y-6">
                <LunarDetail data={data} />
                <BaZiViz bazi={data.baZi} wuXingStats={data.wuXingStats} />
                <AstroReport data={data.astroReport} />
            </div>

            {/* Right Column (Sidebar) - 1/3 Width */}
            <div className="lg:col-span-1 space-y-6">
                <SolarTermCard data={data.solarTerm} phenology={data.phenology} />
                <GuaCard data={data.gua} />
                <AlgorithmCard data={data.algorithm} />
            </div>

        </div>

        <footer className="mt-12 text-center text-stone-400 text-xs border-t border-stone-200 pt-6">
            <p>基于唐代开元大衍历（公元729年）历法体系</p>
            <p className="mt-1 font-mono">算法支持: lunar-javascript | 构建: React & Tailwind</p>
        </footer>

      </div>
    </div>
  );
};

export default App;