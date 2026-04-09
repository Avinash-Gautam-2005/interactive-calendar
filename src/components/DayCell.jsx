import { isSameMonth, isSameDay, isWithinInterval, isWeekend } from 'date-fns';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';

export default function DayCell({ day, formattedDate, currentMonth, startDate, endDate, onClick }) {
  const isCurrentMonthDay = isSameMonth(day, currentMonth);
  const isToday = isSameDay(day, new Date());
  const isStart = startDate && isSameDay(day, startDate);
  const isEnd = endDate && isSameDay(day, endDate);
  
  let inRange = false;
  if (startDate && endDate) {
    try {
       inRange = isWithinInterval(day, { start: startDate, end: endDate });
    } catch(e) {}
  }

  const WeekendInfo = isWeekend(day);

  // Styling logic using simple tailwind class definitions based on states
  const baseClasses = "relative h-12 w-full flex items-center justify-center text-sm font-medium transition-colors cursor-pointer z-10 selection:bg-transparent";
  
  const textClasses = cn(
    !isCurrentMonthDay ? "text-slate-300 dark:text-slate-600" : (WeekendInfo ? "text-sky-600 dark:text-sky-400" : "text-slate-700 dark:text-slate-200"),
    (isStart || isEnd) && "text-white font-bold",
    (isToday && !isStart && !isEnd) && "text-sky-600 dark:text-sky-400 font-bold"
  );

  return (
    <div className="relative group w-full h-12" onClick={onClick}>
      {/* Interaction Background (Hover) */}
      <motion.div
        className="absolute inset-1 rounded-full bg-slate-200 dark:bg-slate-700 opacity-0 group-hover:opacity-100 z-0 transition-opacity"
        whileHover={{ scale: 1.1 }}
      />
      
      {/* Range Background */}
      {inRange && !isStart && !isEnd && (
        <div className="absolute inset-y-1 left-0 right-0 bg-sky-600/10 dark:bg-sky-500/20 z-0" />
      )}

      {/* Start/End Soft Fill Connectors */}
      {isStart && endDate && day < endDate && (
        <div className="absolute inset-y-1 right-0 left-1/2 bg-sky-600/10 dark:bg-sky-500/20 z-0" />
      )}
      {isEnd && startDate && day > startDate && (
         <div className="absolute inset-y-1 left-0 right-1/2 bg-sky-600/10 dark:bg-sky-500/20 z-0" />
      )}

      {/* Solid Highlight for Start / End */}
      {(isStart || isEnd) && (
        <motion.div 
          layoutId={isStart && !isEnd ? "startHighlight" : (isEnd ? "endHighlight" : undefined)}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="absolute inset-1 rounded-full bg-sky-600 dark:bg-sky-500 z-0 shadow-md shadow-sky-600/40 dark:shadow-sky-900/50 ring-2 ring-white dark:ring-slate-800"
        />
      )}

      {/* Today indicator (outline) */}
      {isToday && !isStart && !isEnd && (
          <div className="absolute inset-1 rounded-full border-2 border-sky-600/30 dark:border-sky-500/50 z-0" />
      )}

      {/* Content */}
      <span className={cn(baseClasses, textClasses)}>
        {formattedDate}
      </span>
    </div>
  );
}
