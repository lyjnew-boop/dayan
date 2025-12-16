
import React from 'react';
import { DayanData } from '../types';
import { Scroll, Calculator } from 'lucide-react';

interface Props {
  data: DayanData['algorithm'];
}

const AlgorithmCard: React.FC<Props> = ({ data }) => {
  return (
    <div className="bg-stone-50 rounded-xl shadow-sm border border-stone-200 p-6">
       <div className="flex items-center space-x-2 text-stone-500 mb-4">
        <Calculator className="w-5 h-5" />
        <span className="font-serif tracking-widest text-sm uppercase">大衍历核心常数</span>
      </div>
      
      <div className="grid grid-cols-2 gap-4 text-center">
        <div className="p-3 bg-white rounded border border-stone-100 shadow-sm">
            <div className="text-xs text-stone-400 uppercase tracking-widest mb-1">通法</div>
            <div className="font-mono text-cinnabar text-lg font-bold">{data.tongFa}</div>
            <div className="text-[10px] text-stone-300">基准除数</div>
        </div>
        <div className="p-3 bg-white rounded border border-stone-100 shadow-sm">
            <div className="text-xs text-stone-400 uppercase tracking-widest mb-1">策实 (回归年)</div>
            <div className="font-mono text-ink text-sm font-bold">{data.ceShi}</div>
            <div className="text-[10px] text-stone-300">约 365.2444 日</div>
        </div>
        <div className="p-3 bg-white rounded border border-stone-100 shadow-sm">
             <div className="text-xs text-stone-400 uppercase tracking-widest mb-1">朔实 (朔望月)</div>
            <div className="font-mono text-ink text-sm font-bold">{data.shuoShi}</div>
            <div className="text-[10px] text-stone-300">约 29.5305 日</div>
        </div>
        <div className="p-3 bg-white rounded border border-stone-100 shadow-sm">
             <div className="text-xs text-stone-400 uppercase tracking-widest mb-1">气策 (节气长)</div>
            <div className="font-mono text-ink text-sm font-bold">{data.qiCe}</div>
            <div className="text-[10px] text-stone-300">平均 15.218 日</div>
        </div>
      </div>

      <div className="mt-4 flex items-start space-x-3 bg-amber-50/50 p-3 rounded text-xs text-stone-500 italic border border-amber-100">
        <Scroll className="w-4 h-4 mt-0.5 shrink-0 text-amber-600/50"/>
        <p>
            “以三千四十为法，积日为岁，积月为朔。” <br/>
            —— 唐·僧一行《大衍历议》
        </p>
      </div>
    </div>
  );
};

export default AlgorithmCard;