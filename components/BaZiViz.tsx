
import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { BaZi, Pillar, DayanData } from '../types';
import { Sparkles } from 'lucide-react';

interface Props {
  bazi: BaZi;
  wuXingStats: DayanData['wuXingStats'];
}

const PillarCard: React.FC<{ title: string; pillar: Pillar }> = ({ title, pillar }) => (
  <div className="flex flex-col items-center bg-stone-50 p-4 rounded-lg border border-stone-100 relative overflow-hidden group hover:shadow-md transition-all">
    {/* Xun Kong Badge */}
    {pillar.xunKong && (
        <div className="absolute top-0 right-0 bg-stone-200 text-[10px] px-1.5 py-0.5 rounded-bl text-stone-500" title={`空亡：${pillar.xunKong}`}>
            空：{pillar.xunKong}
        </div>
    )}

    <span className="text-xs text-stone-400 mb-3 uppercase tracking-widest font-serif">{title}</span>
    
    <div className="flex flex-col space-y-2 mb-3">
      <div className="w-12 h-12 flex items-center justify-center rounded-full bg-white border border-stone-200 shadow-sm text-2xl font-calligraphy text-ink group-hover:text-cinnabar transition-colors">
        {pillar.gan}
      </div>
      <div className="w-12 h-12 flex items-center justify-center rounded-full bg-white border border-stone-200 shadow-sm text-2xl font-calligraphy text-ink group-hover:text-cinnabar transition-colors">
        {pillar.zhi}
      </div>
    </div>
    
    <div className="w-full text-center space-y-1.5">
         {/* Wu Xing */}
        <div className="text-[10px] flex justify-center space-x-1 opacity-80">
            <span className="px-1.5 py-0.5 bg-stone-200 rounded text-stone-600">{pillar.ganWuXing}</span>
            <span className="px-1.5 py-0.5 bg-stone-200 rounded text-stone-600">{pillar.zhiWuXing}</span>
        </div>
        
        {/* Na Yin */}
        <div className="text-xs font-serif text-stone-600 border-t border-stone-200 pt-1.5 mt-1.5">
            {pillar.naYin}
        </div>

        {/* Sheng Xiao */}
        <div className="text-xs font-bold text-stone-400">
            [{pillar.shengXiao}]
        </div>
    </div>
  </div>
);

const BaZiViz: React.FC<Props> = ({ bazi, wuXingStats }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-6">
      <div className="flex items-center justify-between text-stone-500 mb-6 border-b border-stone-100 pb-4">
        <div className="flex items-center space-x-2">
            <span className="font-serif tracking-widest text-sm uppercase">四柱八字 · 命理资讯</span>
        </div>
        <div className="flex items-center space-x-2 text-xs font-serif">
            <Sparkles className="w-3 h-3 text-gold" />
            <span className="text-ink font-bold">{bazi.xingZuo}</span>
        </div>
      </div>
      
      <div className="flex flex-col xl:flex-row gap-8">
          {/* Pillars */}
          <div className="flex-1 grid grid-cols-4 gap-2 md:gap-4">
            <PillarCard title="年柱" pillar={bazi.year} />
            <PillarCard title="月柱" pillar={bazi.month} />
            <PillarCard title="日柱" pillar={bazi.day} />
            <PillarCard title="时柱" pillar={bazi.hour} />
          </div>
          
          {/* Chart Divider */}
          <div className="hidden xl:block w-px bg-stone-100 mx-2"></div>
          <div className="xl:hidden h-px w-full bg-stone-100 my-2"></div>

          {/* Chart */}
          <div className="w-full xl:w-64 flex flex-col items-center justify-center">
             <div className="w-full h-[180px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={wuXingStats}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={70}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {wuXingStats.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                      ))}
                    </Pie>
                    <Tooltip 
                        contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #e5e7eb', fontFamily: 'serif' }}
                        itemStyle={{ color: '#2c3e50' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
             </div>
             <div className="flex flex-wrap justify-center gap-2 mt-2 text-[10px] font-serif text-stone-500">
                {wuXingStats.map(d => (
                    <div key={d.name} className="flex items-center">
                        <span className="w-1.5 h-1.5 rounded-full mr-1" style={{backgroundColor: d.color}}></span>
                        {d.name}:{d.value}
                    </div>
                ))}
            </div>
            <div className="mt-2 text-[10px] text-stone-400 text-center">
                五行平衡统计
            </div>
          </div>
      </div>
    </div>
  );
};

export default BaZiViz;
