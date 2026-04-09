import { useState } from 'react';
import { format } from 'date-fns';
import { PenLine, CheckCircle2, Circle, Trash2, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../lib/utils';

const MARKER_COLORS = {
  blue: 'bg-blue-500',
  red: 'bg-red-500',
  green: 'bg-green-500',
  purple: 'bg-purple-500',
  yellow: 'bg-yellow-500'
};

export default function NotesSidebar({ notes = [], updateNotes, currentMonth }) {
  const [inputValue, setInputValue] = useState('');
  const [selectedTag, setSelectedTag] = useState('blue');

  const safeNotes = Array.isArray(notes) ? notes : [];
  
  const completedCount = safeNotes.filter(n => n.completed).length;
  const progress = safeNotes.length === 0 ? 0 : Math.round((completedCount / safeNotes.length) * 100);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    const newTask = {
      id: Date.now(),
      text: inputValue.trim(),
      completed: false,
      tag: selectedTag
    };
    updateNotes([...safeNotes, newTask]);
    setInputValue('');
  };

  const toggleComplete = (id) => {
    updateNotes(safeNotes.map(n => n.id === id ? { ...n, completed: !n.completed } : n));
  };

  const deleteTask = (id) => {
    updateNotes(safeNotes.filter(n => n.id !== id));
  };

  return (
    <div className="h-full flex flex-col pt-6 bg-slate-50/50 dark:bg-slate-800/50 md:bg-white/40 md:dark:bg-slate-800/40 border-t md:border-t-0 md:border-l border-slate-200 dark:border-slate-700/50 transition-colors relative overflow-hidden">
      
      {/* Header */}
      <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200 font-semibold mb-4 px-6 shrink-0">
        <PenLine className="w-5 h-5 text-sky-600 dark:text-sky-400" />
        <h2 className="text-lg">Tasks for {format(currentMonth, 'MMM yyyy')}</h2>
      </div>

      {/* Progress Bar */}
      <div className="px-6 mb-6 shrink-0">
        <div className="flex justify-between items-end mb-2">
          <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Monthly Progress</span>
          <span className="text-xs font-bold text-sky-600 dark:text-sky-400">{progress}%</span>
        </div>
        <div className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
           <motion.div 
             className="h-full bg-sky-500 shadow-[0_0_10px_rgba(14,165,233,0.5)] rounded-full"
             initial={{ width: 0 }}
             animate={{ width: `${progress}%` }}
             transition={{ duration: 0.5, ease: "easeOut" }}
           />
        </div>
      </div>
      
      {/* Task List */}
      <div className="flex-grow overflow-y-auto w-full no-scrollbar px-6 pb-6">
        {safeNotes.length === 0 ? (
           <div className="mt-10 mb-6 text-center flex flex-col items-center opacity-50">
             <div className="w-16 h-16 mb-4 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center">
               <CheckCircle2 className="w-8 h-8 text-slate-400 dark:text-slate-500" />
             </div>
             <p className="text-sm text-slate-500 dark:text-slate-400">Your task board is clear!</p>
           </div>
        ) : (
          <ul className="flex flex-col gap-3">
             <AnimatePresence>
               {safeNotes.map((note) => (
                 <motion.li 
                    key={note.id}
                    layout
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                    whileHover="hover"
                    className={cn(
                      "group flex items-start gap-3 p-3 rounded-xl border border-slate-200/50 dark:border-slate-700/50 transition-all",
                      note.completed ? "bg-slate-50/50 dark:bg-slate-800/20" : "bg-white dark:bg-slate-800 shadow-sm"
                    )}
                 >
                   <button onClick={() => toggleComplete(note.id)} className="shrink-0 mt-0.5">
                     {note.completed ? (
                       <CheckCircle2 className="w-5 h-5 text-sky-500 drop-shadow-sm transition-transform hover:scale-110" />
                     ) : (
                       <Circle className="w-5 h-5 text-slate-300 dark:text-slate-600 hover:text-sky-400 transition-colors" />
                     )}
                   </button>
                   
                   <div className="flex-grow flex flex-col gap-1 min-w-0">
                     <span className={cn(
                       "text-sm font-medium break-words transition-all duration-300",
                       note.completed ? "text-slate-400 dark:text-slate-500 line-through" : "text-slate-700 dark:text-slate-200"
                     )}>
                       {note.text}
                     </span>
                     <div className="flex items-center gap-1.5">
                        <span className={cn("w-2 h-2 rounded-full shadow-sm", MARKER_COLORS[note.tag] || MARKER_COLORS.blue)} />
                        {note.completed && <span className="text-[10px] text-slate-400 font-bold uppercase">Done</span>}
                     </div>
                   </div>

                   <motion.button 
                     onClick={() => deleteTask(note.id)}
                     variants={{ hover: { opacity: 1, x: 0 } }}
                     initial={{ opacity: 0, x: 10 }}
                     className="shrink-0 p-1.5 text-slate-400 hover:text-red-500 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-md transition-colors"
                   >
                     <Trash2 className="w-4 h-4" />
                   </motion.button>
                 </motion.li>
               ))}
             </AnimatePresence>
          </ul>
        )}

        {/* Input Area */}
        <div className="w-full mt-2">
           <form onSubmit={handleAdd} className="flex flex-col gap-3 p-4 bg-white/50 dark:bg-slate-800/50 backdrop-blur-md border border-slate-200/50 dark:border-slate-700/50 rounded-2xl shadow-sm">
             <div className="flex gap-2">
               {Object.keys(MARKER_COLORS).map(color => (
                 <button
                   key={color}
                   type="button"
                   onClick={() => setSelectedTag(color)}
                   className={cn(
                     "w-4 h-4 rounded-full transition-transform ring-offset-2 dark:ring-offset-slate-800",
                     MARKER_COLORS[color],
                     selectedTag === color ? "scale-125 ring-2 ring-slate-400 dark:ring-slate-500" : "hover:scale-110 opacity-60"
                   )}
                 />
               ))}
             </div>
             <div className="flex items-center relative">
               <input 
                 type="text" 
                 value={inputValue}
                 onChange={(e) => setInputValue(e.target.value)}
                 placeholder="Add a new task..."
                 className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-full py-2.5 pl-4 pr-12 text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/50"
               />
               <button 
                 type="submit"
                 disabled={!inputValue.trim()}
                 className="absolute right-1.5 p-1.5 rounded-full bg-sky-500 text-white disabled:opacity-50 disabled:bg-slate-300 dark:disabled:bg-slate-700 transition-colors shadow-sm disabled:shadow-none"
               >
                 <Plus className="w-4 h-4" />
               </button>
             </div>
           </form>
        </div>
      </div>

    </div>
  );
}
