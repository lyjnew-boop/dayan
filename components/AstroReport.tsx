
import React from 'react';
import { AstroReportData } from '../types';
import { Scroll, Compass, Eye } from 'lucide-react';

interface Props {
  data: AstroReportData;
}

const AstroReport: React.FC<Props> = ({ data }) => {
  return (
    <div className="bg-stone-800 text-stone-200 rounded-xl shadow-lg border border-stone-700 p-6 relative overflow-hidden">
       {/* Background decoration */}
       <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
            <Compass className="w-32 h-32" />
       </div>

      <div className="flex items-center space-x-2 text-gold mb-6 border-b border-stone-600 pb-4">
        <Scroll className="w-5 h-5" />
        <span className="font-serif tracking-widest text-sm uppercase">太史监 · 天象奏单</span>
      </div>

      <div className="space-y-8 font-serif">
        {/* Row 1: Moon Path and Sun */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* LUNAR PATH */}
            <div>
                <div className="text-xs text-stone-500 uppercase tracking-widest mb-1 flex items-baseline justify-between">
                    <span>九道术 · 月行</span>
                    <span className="text-[10px] opacity-50">LUNAR PATH</span>
                </div>
                <div className="flex items-center space-x-2">
                    <span className="w-3 h-3 rounded-full shadow-[0_0_8px_rgba(255,255,255,0.3)]" style={{backgroundColor: data.moonPath.color}}></span>
                    <span className="text-2xl text-stone-100 font-bold">{data.moonPath.name}</span>
                </div>
                 <div className="flex items-center space-x-2 mt-2">
                    <div className="bg-stone-700/50 px-2 py-0.5 rounded text-xs text-gold border border-gold/20">
                        {data.moonPath.degree}
                    </div>
                </div>
                <div className="text-sm text-stone-400 mt-2 italic border-l-2 border-stone-600 pl-2">
                    {data.moonPath.description}
                </div>
            </div>

            {/* SUN POSITION */}
            <div>
                <div className="text-xs text-stone-500 uppercase tracking-widest mb-1 flex items-baseline justify-between">
                     <span>日躔 (太阳位置)</span>
                     <span className="text-[10px] opacity-50">SOLAR ECLIPTIC</span>
                </div>
                <div className="flex items-baseline space-x-2">
                    <span className="text-2xl text-stone-100 font-bold">{data.sunPosition.xiu}</span>
                    <span className="text-xl text-cinnabar font-mono">{data.sunPosition.degree}</span>
                </div>
                <div className="text-sm text-stone-400 mt-2 italic border-l-2 border-stone-600 pl-2">
                    {data.sunPosition.description}
                </div>
            </div>
        </div>

        {/* Row 2: Eclipse Prediction */}
        <div className="bg-stone-900/50 rounded p-4 border border-stone-700">
             <div className="flex items-center justify-between mb-3">
                 <div className="flex items-center space-x-2">
                    <Eye className="w-4 h-4 text-cinnabar" />
                    <span className="text-sm font-bold text-stone-300">步交会 · 食限预报</span>
                 </div>
                 <span className="text-[10px] text-stone-600 uppercase tracking-widest">ECLIPSE FORECAST</span>
             </div>
             
             <div className="space-y-2">
                <div className="text-lg text-gold font-calligraphy">{data.eclipseForecast.status}</div>
                <ul className="text-xs text-stone-400 space-y-1 font-mono">
                    {data.eclipseForecast.details.map((detail, idx) => (
                        <li key={idx} className="flex space-x-2">
                            <span className="text-stone-600">[{idx+1}]</span>
                            <span>{detail}</span>
                        </li>
                    ))}
                </ul>
             </div>
        </div>
      </div>
    </div>
  );
};

export default AstroReport;