
import React from 'react';
import { GuaData } from '../types';
import { Wind, Anchor, Sparkles } from 'lucide-react';

interface Props {
  data: GuaData;
}

const GuaCard: React.FC<Props> = ({ data }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-5 flex flex-col">
      <div className="flex items-center space-x-2 text-stone-500 mb-4 pb-2 border-b border-stone-100 shrink-0">
        <Wind className="w-5 h-5" />
        <span className="font-serif tracking-widest text-sm uppercase">卦气推演 (六日七分)</span>
      </div>

      <div className="flex-1">
        <ul className="space-y-3 font-serif text-ink">
            
            {/* 0. ZHEN NIAN (Year Guardian) */}
            <li className="flex items-center bg-stone-50 rounded px-2 py-1 mb-2 border border-stone-100">
                <Anchor className="w-3 h-3 text-stone-400 mr-2" />
                <span className="text-[10px] text-stone-500 uppercase mr-2">镇年之卦</span>
                <span className="font-bold text-ink text-xs">{data.zhenNian.direction} · {data.zhenNian.name} ({data.zhenNian.symbol})</span>
                <span className="text-[10px] text-stone-400 ml-auto">{data.zhenNian.season}</span>
            </li>

            {/* 1. GUA */}
            <li className="flex items-start">
                <span className="font-bold text-stone-400 min-w-[3rem] text-xs mt-1">【卦】</span>
                <div>
                    <span className="font-calligraphy text-2xl text-cinnabar mr-2">{data.daily.name}</span>
                    <span className="text-stone-600 text-xs">({data.daily.intro})</span>
                    <div className="text-5xl leading-none my-1 text-ink/90">{data.daily.symbol}</div>
                </div>
            </li>

            {/* 2. YAO */}
            <li className="flex items-start">
                <span className="font-bold text-stone-400 min-w-[3rem] text-xs">【爻】</span>
                <div className="flex items-center">
                    <span className={`font-bold ${data.daily.isYong ? 'text-purple-600' : 'text-ink'}`}>
                        {data.daily.yaoText}
                    </span>
                    {data.daily.isYong && (
                         <span className="ml-2 px-1.5 py-0.5 bg-purple-100 text-purple-700 text-[10px] rounded border border-purple-200 flex items-center">
                            <Sparkles className="w-2 h-2 mr-1" /> 积余虚日
                         </span>
                    )}
                    <span className="text-xs text-stone-500 ml-2">({data.daily.description})</span>
                </div>
            </li>

            {/* 3. XIANG */}
            <li className="flex items-start">
                <span className="font-bold text-stone-400 min-w-[3rem] text-xs">【象】</span>
                <span className="text-ink text-sm">{data.daily.xiang}</span>
            </li>

            {/* 4. HOU */}
            <li className="flex items-start">
                <span className="font-bold text-stone-400 min-w-[3rem] text-xs">【候】</span>
                <div>
                     <span className="text-ink font-bold text-sm">“{data.daily.hou}”</span>
                </div>
            </li>

            {/* 5. JIE (Interpretation) */}
            <li className={`flex items-start p-2.5 rounded-lg border ${data.daily.isYong ? 'bg-purple-50 border-purple-100' : 'bg-stone-50 border-stone-100'}`}>
                <span className={`font-bold min-w-[3rem] text-xs ${data.daily.isYong ? 'text-purple-600' : 'text-cinnabar'}`}>【解】</span>
                <p className="text-xs leading-relaxed text-stone-700 text-justify">
                    {data.daily.interpretation}
                </p>
            </li>

        </ul>
      </div>

      <div className="mt-3 pt-2 border-t border-stone-100 flex justify-between items-center text-[10px] text-stone-400 shrink-0">
         <span>辟卦：{data.sovereign.name} ({data.sovereign.symbol})</span>
         <span className="italic">大衍历法</span>
      </div>
    </div>
  );
};

export default GuaCard;