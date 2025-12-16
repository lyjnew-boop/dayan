
import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { DayanData } from '../types';

interface Props {
  data: DayanData['wuXingStats'];
}

const WuXingChart: React.FC<Props> = ({ data }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-6 h-full flex flex-col">
       <div className="flex items-center space-x-2 text-stone-500 mb-2">
        <span className="font-serif tracking-widest text-sm uppercase">五行平衡</span>
      </div>
      <div className="flex-1 w-full min-h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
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
      <div className="flex justify-center space-x-3 mt-4 text-xs font-serif text-stone-600">
        {data.map(d => (
            <div key={d.name} className="flex items-center">
                <span className="w-2 h-2 rounded-full mr-1" style={{backgroundColor: d.color}}></span>
                {d.name}: {d.value}
            </div>
        ))}
      </div>
    </div>
  );
};

export default WuXingChart;