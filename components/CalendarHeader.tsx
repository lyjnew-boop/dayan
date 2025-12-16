import React from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import { DayanData } from '../types';

interface Props {
  currentDate: Date;
  onChangeDate: (date: Date) => void;
  data: DayanData;
}

const CalendarHeader: React.FC<Props> = ({ currentDate, onChangeDate, data }) => {
  const handlePrevDay = (e: React.MouseEvent) => {
    e.stopPropagation();
    const newDate = new Date(currentDate);
    newDate.setDate(currentDate.getDate() - 1);
    onChangeDate(newDate);
  };

  const handleNextDay = (e: React.MouseEvent) => {
    e.stopPropagation();
    const newDate = new Date(currentDate);
    newDate.setDate(currentDate.getDate() + 1);
    onChangeDate(newDate);
  };

  const handleDateInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if(e.target.value) {
        // Parse YYYY-MM-DD in local time to prevent timezone shifts
        // Constructing new Date(y, m-1, d) ensures we get local midnight
        const [y, m, d] = e.target.value.split('-').map(Number);
        const newDate = new Date(y, m - 1, d);
        onChangeDate(newDate);
    }
  };

  // Generate YYYY-MM-DD string based on local time for the input value
  const year = currentDate.getFullYear();
  const month = String(currentDate.getMonth() + 1).padStart(2, '0');
  const day = String(currentDate.getDate()).padStart(2, '0');
  const dateString = `${year}-${month}-${day}`;

  return (
    <header className="mb-8 relative z-20">
      <div className="flex flex-col md:flex-row justify-between items-end md:items-center border-b-2 border-cinnabar pb-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-calligraphy text-ink mb-2">大衍历</h1>
          <p className="text-stone-500 font-serif text-sm max-w-md">
            唐开元大衍历（公元729年）。中国古代历法巅峰之作，本应用旨在复原并可视化其核心算法。
          </p>
        </div>
        
        <div className="flex items-center space-x-4 mt-4 md:mt-0 bg-white p-2 rounded-lg shadow-sm border border-stone-200">
          <button onClick={handlePrevDay} className="relative z-30 p-2 hover:bg-stone-100 rounded-full text-stone-600 transition-colors" title="上一天">
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <div 
            className="flex flex-col items-center px-4 relative group min-w-[160px]"
            title="点击选择日期"
          >
            <div className="flex items-center space-x-2 group-hover:text-cinnabar transition-colors relative z-10 pointer-events-none">
                <CalendarIcon className="w-4 h-4 text-cinnabar" />
                <span className="font-serif font-bold text-xl text-ink group-hover:text-cinnabar transition-colors">
                    {data.gregorian.year}年 {data.gregorian.month}月 {data.gregorian.day}日
                </span>
            </div>
            <span className="text-xs text-stone-400 uppercase tracking-widest relative z-10 pointer-events-none">{data.gregorian.weekday}</span>
            
            {/* 
              Native Date Input Overlay
              - absolute inset-0 covers entire parent
              - opacity-0 makes it invisible
              - cursor-pointer shows hand
              - z-20 ensures it is ON TOP of the text
            */}
            <input 
                type="date" 
                value={dateString}
                onChange={handleDateInput}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
            />
          </div>

          <button onClick={handleNextDay} className="relative z-30 p-2 hover:bg-stone-100 rounded-full text-stone-600 transition-colors" title="下一天">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default CalendarHeader;