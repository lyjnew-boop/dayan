
import React from 'react';
import { DayanData } from '../types';
import { CloudSun, ArrowRight, ArrowLeft, Clock } from 'lucide-react';

interface Props {
  data: DayanData['solarTerm'];
  phenology: DayanData['phenology'];
}

const SolarTermCard: React.FC<Props> = ({ data, phenology }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-6 relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-32 h-32 bg-stone-100 rounded-bl-full -mr-16 -mt-16 z-0 transition-transform group-hover:scale-110"></div>
      
      <div className="relative z-10">
        <div className="flex items-center space-x-2 text-stone-500 mb-4">
          <CloudSun className="w-5 h-5" />
          <span className="font-serif tracking-widest text-sm uppercase">二十四节气与七十二候</span>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
          <div className="mb-4 md:mb-0">
             <h3 className="text-3xl lg:text-4xl font-calligraphy text-cinnabar mb-1">
              {data.current === '非节气交接日' ? phenology.currentName : data.current}
            </h3>
            <p className="text-stone-600 font-serif italic text-lg">{phenology.description}</p>
          </div>
          
          {/* Timeline */}
          <div className="w-full md:w-auto flex items-center justify-between md:justify-end space-x-2 md:space-x-6 text-sm text-stone-600 font-serif bg-stone-50 md:bg-transparent p-3 md:p-0 rounded-lg">
            
            {/* Prev */}
            <div className="flex flex-col items-end min-w-[90px]">
                <span className="flex items-center text-[10px] text-stone-400 uppercase tracking-wider mb-1">
                    <ArrowLeft className="w-3 h-3 mr-1"/> 上一节气
                </span>
                <span className="font-bold text-ink text-lg leading-none">{data.prev.name}</span>
                <div className="flex items-center text-xs text-stone-500 mt-1 font-mono bg-white md:bg-stone-50 px-1 rounded">
                    <Clock className="w-3 h-3 mr-1 opacity-70"/>
                    {data.prev.timeInfo}
                </div>
                <span className="text-[10px] text-stone-400 mt-0.5">{data.prev.daysAway}天前</span>
            </div>

            <div className="w-px h-12 bg-stone-200"></div>

            {/* Next */}
            <div className="flex flex-col items-start min-w-[90px]">
                <span className="flex items-center text-[10px] text-stone-400 uppercase tracking-wider mb-1">
                    下一节气 <ArrowRight className="w-3 h-3 ml-1"/>
                </span>
                <span className="font-bold text-cinnabar text-lg leading-none">{data.next.name}</span>
                <div className="flex items-center text-xs text-cinnabar mt-1 font-mono bg-white md:bg-stone-50 px-1 rounded">
                     <Clock className="w-3 h-3 mr-1 opacity-70"/>
                    {data.next.timeInfo}
                </div>
                <span className="text-[10px] text-stone-400 mt-0.5">{data.next.daysAway}天后</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SolarTermCard;