
import React from 'react';
import { DayanData } from '../types';
import { Moon, Star } from 'lucide-react';

interface Props {
  data: DayanData;
}

const LunarDetail: React.FC<Props> = ({ data }) => {
  return (
    <div className="bg-ink text-parchment rounded-xl shadow-lg p-6 relative overflow-hidden">
      {/* Decorative Circle */}
      <div className="absolute -right-20 -top-20 w-64 h-64 rounded-full border-4 border-white/5 opacity-20"></div>
      <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full border-2 border-white/10 opacity-20"></div>

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Left: Main Lunar Date */}
        <div className="flex flex-col justify-center">
          <div className="flex items-center space-x-2 text-gold/80 mb-2">
            <Moon className="w-4 h-4" />
            <span className="text-xs font-serif uppercase tracking-widest">农历日期</span>
          </div>
          <div className="text-5xl font-calligraphy mb-2 text-white">
            {data.lunar.monthStr}{data.lunar.dayStr}
          </div>
          <div className="text-xl font-serif text-white/60 mb-4">
             {data.lunar.yearStr} ({data.lunar.zodiac}年)
          </div>
           <div className="inline-flex items-center space-x-2 bg-white/10 rounded-full px-4 py-1 w-fit">
            <span className="w-2 h-2 rounded-full bg-gold animate-pulse"></span>
            <span className="text-xs text-gold/90">{data.lunar.isLeap ? '闰月' : '平月'} - {data.lunar.phase}</span>
          </div>
        </div>

        {/* Right: Astro Details */}
        <div className="flex flex-col justify-center space-y-4 font-serif text-sm">
             <div className="border-l-2 border-gold/30 pl-4">
                <div className="text-white/40 text-xs uppercase mb-1 flex items-center gap-1">
                    <Star className="w-3 h-3"/> 值日星宿
                </div>
                <div className="text-xl text-white font-calligraphy">{data.astro.constellation}</div>
                <div className="text-white/60 text-xs mt-1">大衍历天象观测</div>
             </div>

             <div className="border-l-2 border-gold/30 pl-4">
                <div className="text-white/40 text-xs uppercase mb-1">儒略日 (Julian Day)</div>
                <div className="text-lg text-white font-mono">{data.astro.julianDay.toFixed(4)}</div>
             </div>
             
             <div className="border-l-2 border-gold/30 pl-4">
                <div className="text-white/40 text-xs uppercase mb-1">大衍数</div>
                <div className="text-white/80">
                    大衍之数五十，其用四十有九。
                </div>
             </div>
        </div>
      </div>
    </div>
  );
};

export default LunarDetail;