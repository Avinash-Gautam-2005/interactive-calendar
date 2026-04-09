import { motion, AnimatePresence } from 'framer-motion';
import { format } from 'date-fns';

// Map of months to beautiful Unsplash images matching a nature/art aesthetic
const monthImages = [
  "https://images.unsplash.com/photo-1478719059408-592965723cbc?q=80&w=800&auto=format&fit=crop", // Jan - Winter
  "https://images.unsplash.com/photo-1445543949571-ffc3e0e2f55e?q=80&w=800&auto=format&fit=crop", // Feb - Snow
  "https://images.unsplash.com/photo-1490750967868-88cb4ecb07cb?q=80&w=800&auto=format&fit=crop", // Mar - Spring
  "https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?q=80&w=800&auto=format&fit=crop", // Apr - Blossoms
  "https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?q=80&w=800&auto=format&fit=crop", // May - Greenery
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop", // Jun - Beach
  "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?q=80&w=800&auto=format&fit=crop", // Jul - Summer
  "https://images.unsplash.com/photo-1473496169904-658ba37448eb?q=80&w=800&auto=format&fit=crop", // Aug - Golden hour
  "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=800&auto=format&fit=crop", // Sep - Forest
  "https://images.unsplash.com/photo-1476820865390-c52aeebb9891?q=80&w=800&auto=format&fit=crop", // Oct - Autumn
  "https://images.unsplash.com/photo-1510798831971-661eb04b3739?q=80&w=800&auto=format&fit=crop", // Nov - Cozy
  "https://images.unsplash.com/photo-1483921020237-41fe38006cdb?q=80&w=800&auto=format&fit=crop"  // Dec - Ice
];

export default function HeroPanel({ currentMonth }) {
  const monthIndex = currentMonth.getMonth();
  const currentImageUrl = monthImages[monthIndex];

  return (
    <div className="h-48 md:h-full w-full relative overflow-hidden bg-slate-900 rounded-t-3xl md:rounded-l-3xl md:rounded-tr-none">
      <AnimatePresence mode="wait">
        <motion.img
          key={currentImageUrl}
          src={currentImageUrl}
          alt={format(currentMonth, 'MMMM')}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      
      {/* Decorative Geometry matching reference image */}
      <div className="absolute bottom-0 inset-x-0 h-32 overflow-hidden pointer-events-none">
        <svg 
           viewBox="0 0 500 150" 
           preserveAspectRatio="none" 
           className="absolute bottom-0 w-full h-full text-white"
        >
          <path d="M0,150 L500,150 L500,80 Q250,-20 0,80 Z" fill="currentColor"></path>
        </svg>
      </div>

      <div className="absolute bottom-24 left-10 right-10 z-10 text-white">
        <motion.div
          key={`year-${currentMonth.getFullYear()}`}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-white/80 font-light text-2xl tracking-widest drop-shadow-md"
        >
          {format(currentMonth, 'yyyy')}
        </motion.div>
        <motion.div
          key={`month-${currentMonth.getMonth()}`}
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-4xl md:text-5xl font-bold uppercase tracking-tighter drop-shadow-lg"
        >
          {format(currentMonth, 'MMMM')}
        </motion.div>
      </div>
    </div>
  );
}
