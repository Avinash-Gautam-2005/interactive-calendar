import { addMonths, subMonths, startOfMonth, startOfWeek, endOfMonth, endOfWeek, addDays, format } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useState } from 'react';
import DayCell from './DayCell';
import { cn } from '../lib/utils';

export default function CalendarPanel({ 
  currentMonth, setCurrentMonth, 
  startDate, endDate, handleDateClick,
  activeTab, setActiveTab,
  setStartDate, setEndDate
}) {
  const [direction, setDirection] = useState(0);

  const nextMonth = () => {
    setDirection(1);
    setCurrentMonth(addMonths(currentMonth, 1));
  };

  const prevMonth = () => {
    setDirection(-1);
    setCurrentMonth(subMonths(currentMonth, 1));
  };

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  const startDateGrid = startOfWeek(monthStart, { weekStartsOn: 1 }); // Monday start
  const endDateGrid = endOfWeek(monthEnd, { weekStartsOn: 1 });
  
  const rows = [];
  let days = [];
  let day = startDateGrid;

  while (day <= endDateGrid) {
    for (let i = 0; i < 7; i++) {
        const formattedDate = format(day, "d");
        const cloneDay = day;
        days.push(
          <DayCell
            key={cloneDay.toISOString()}
            day={cloneDay}
            formattedDate={formattedDate}
            currentMonth={currentMonth}
            startDate={startDate}
            endDate={endDate}
            onClick={() => handleDateClick(cloneDay)}
          />
        );
        day = addDays(day, 1);
    }
    rows.push(
      <div className="grid grid-cols-7 gap-1" key={day.toISOString()}>
        {days}
      </div>
    );
    days = [];
  }

  const variants = {
    enter: (direction) => ({ x: direction > 0 ? 50 : -50, opacity: 0, scale: 0.95 }),
    center: { x: 0, opacity: 1, scale: 1, transition: { duration: 0.4, ease: "easeOut" } },
    exit: (direction) => ({ x: direction < 0 ? 50 : -50, opacity: 0, scale: 0.95, transition: { duration: 0.3, ease: "easeIn" } })
  };

  const weekDays = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

  const formatSelection = (date) => {
      if (!date) return "Select date";
      return format(date, "MM/dd/yyyy");
  };

  return (
    <div className="h-full flex flex-col p-6 w-full">
      {/* Start/End Pill Header */}
      <div className="flex bg-slate-200 dark:bg-slate-700/50 rounded-full p-1 mb-8 self-start shadow-inner overflow-hidden">
        <button 
          onClick={() => setActiveTab('start')}
          className={cn(
            "flex items-center gap-3 px-6 py-2 rounded-full transition-all text-sm relative group",
            activeTab === 'start' ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm" : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
          )}
        >
          <div className="flex flex-col items-start leading-tight">
            <span className="font-semibold text-xs text-slate-500 dark:text-slate-400">Start</span>
            <span className={cn("font-medium", activeTab === 'start' ? "text-sky-600 dark:text-sky-400" : "")}>{formatSelection(startDate)}</span>
          </div>
          {startDate && activeTab === 'start' && (
             <X 
               className="w-4 h-4 ml-2 text-slate-400 hover:text-red-500 transition-colors z-10 bg-slate-100 rounded-full dark:bg-slate-700" 
               onClick={(e) => { e.stopPropagation(); setStartDate(null); }}
             />
          )}
        </button>

        <button 
          onClick={() => setActiveTab('end')}
          className={cn(
            "flex items-center gap-3 px-6 py-2 rounded-full transition-all text-sm relative group",
            activeTab === 'end' ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm" : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
          )}
        >
          <div className="flex flex-col items-start leading-tight">
            <span className="font-semibold text-xs text-slate-500 dark:text-slate-400">End</span>
            <span className={cn("font-medium", activeTab === 'end' ? "text-sky-600 dark:text-sky-400" : "")}>{formatSelection(endDate)}</span>
          </div>
          {endDate && activeTab === 'end' && (
             <X 
               className="w-4 h-4 ml-2 text-slate-400 hover:text-red-500 transition-colors z-10 bg-slate-100 rounded-full dark:bg-slate-700" 
               onClick={(e) => { e.stopPropagation(); setEndDate(null); }}
             />
          )}
        </button>
      </div>

      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 tracking-tight transition-colors">
          {format(currentMonth, 'MMMM yyyy')}
        </h2>
        <div className="flex gap-2">
          <button onClick={prevMonth} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button onClick={nextMonth} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-hidden min-h-[360px] flex flex-col">
        <div className="grid grid-cols-7 gap-1 mb-4 text-center font-semibold text-xs text-slate-400 dark:text-slate-500">
          {weekDays.map((wd, i) => (
            <div key={wd} className={i >= 5 ? "text-sky-600/70 dark:text-sky-400/80" : ""}>{wd}</div>
          ))}
        </div>

        <div className="flex-grow relative w-full">
          <AnimatePresence custom={direction} mode="wait">
            <motion.div
              key={currentMonth.toISOString()}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              className="absolute inset-x-0 top-0 w-full flex flex-col gap-1"
            >
              {rows}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
