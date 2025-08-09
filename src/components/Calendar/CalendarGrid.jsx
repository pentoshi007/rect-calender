import { AnimatePresence, motion } from 'framer-motion';
import { 
  getCalendarDays, 
  isSameMonth, 
  isSameDay, 
  formatEventDate 
} from '../../utils/dateUtils';
import { useEvents } from '../../contexts/EventsContext';
import { cn } from '../../utils/cn';
import { useMemo, useState } from 'react';

const CalendarGrid = ({ currentDate, selectedDate, onDateSelect, onEventDropped, onHoverChange }) => {
  // Ensure bundler retains motion reference for linter
  const __motionRef = motion?.div ? null : null;
  const { events, getEventsByDate, updateEvent } = useEvents();
  const days = getCalendarDays(currentDate);
  const today = new Date();
  const [hoveredDateIso, setHoveredDateIso] = useState('');
  const [dragOverIso, setDragOverIso] = useState('');

  const dateToEvents = useMemo(() => {
    const map = new Map();
    for (const e of events) {
      const arr = map.get(e.date) || [];
      arr.push(e);
      map.set(e.date, arr);
    }
    return map;
  }, [events]);

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="w-full">
      <div className="grid grid-cols-7 gap-1 mb-2">
        {weekDays.map(day => (
          <div 
            key={day} 
            className="text-center text-sm font-medium text-muted-foreground py-2"
          >
            {day}
          </div>
        ))}
      </div>
      
      <div className="grid grid-cols-7 gap-1">
        {days.map((day, index) => {
          const dateStr = formatEventDate(day);
          const dayEvents = dateToEvents.get(dateStr) || getEventsByDate(dateStr);
          const isCurrentMonth = isSameMonth(day, currentDate);
          const isToday = isSameDay(day, today);
          const isSelected = selectedDate && isSameDay(day, selectedDate);
          
          return (
            <motion.button
              key={day.toISOString()}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.01 }}
              onClick={() => onDateSelect(day)}
              onMouseEnter={() => {
                setHoveredDateIso(dateStr);
                onHoverChange?.({ date: day, position: { x: 0, y: 0 } });
              }}
              onMouseLeave={() => {
                setHoveredDateIso('');
                onHoverChange?.({ date: null, position: { x: 0, y: 0 } });
              }}
              onDragOver={(e) => { e.preventDefault(); setDragOverIso(dateStr); }}
              onDragEnter={(e) => { e.preventDefault(); setDragOverIso(dateStr); }}
              onDragLeave={() => { if (dragOverIso === dateStr) setDragOverIso(''); }}
              onDrop={(e) => {
                e.preventDefault();
                const eventId = e.dataTransfer.getData('text/plain');
                if (eventId) updateEvent(eventId, { date: dateStr });
                setDragOverIso('');
                onEventDropped?.(day);
              }}
              className={cn(
                'relative h-20 p-2 rounded-lg transition-all duration-200',
                'hover:scale-105 hover:shadow-lg',
                'glass dark:glass-dark glass-hover dark:glass-dark-hover',
                'border-2 border-border dark:border-white',
                isCurrentMonth ? 'opacity-100' : 'opacity-40',
                isToday && 'ring-2 ring-primary ring-offset-2',
                isSelected && 'bg-primary/20 dark:bg-primary/30',
                dragOverIso === dateStr && 'ring-2 ring-emerald-400'
              )}
            >
              <span className={cn(
                'text-sm font-medium text-foreground',
                isToday && 'text-primary font-bold'
              )}>
                {day.getDate()}
              </span>
              
              {dayEvents.length > 0 && (
                <div className="absolute bottom-1 left-1 right-1">
                  <div className="flex gap-1 justify-center">
                    {dayEvents.slice(0, 3).map((e, i) => (
                      <div
                        key={i}
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: e.color || 'hsl(var(--primary))' }}
                        draggable
                        onDragStart={(ev) => { ev.dataTransfer.setData('text/plain', e.id) }}
                      />
                    ))}
                  </div>
                  {dayEvents.length > 3 && (
                    <span className="text-xs text-muted-foreground">
                      +{dayEvents.length - 3}
                    </span>
                  )}
                </div>
              )}

              <AnimatePresence>
                {hoveredDateIso === dateStr && dayEvents.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.15 }}
                    className="absolute z-50 left-0 top-full mt-2 min-w-[220px] max-w-[280px] rounded-lg p-3 shadow-2xl border bg-white/90 dark:bg-black/80 border-border dark:border-white"
                  >
                    <div className="text-xs text-muted-foreground">{day.toDateString()}</div>
                    <div className="mt-2 space-y-1.5">
                      {dayEvents.map((e) => (
                        <div
                          key={e.id}
                          className="rounded-md p-2 border bg-white/90 dark:bg-white/5 border-border dark:border-white/20"
                          draggable
                          onDragStart={(ev) => { ev.dataTransfer.setData('text/plain', e.id) }}
                        >
                          <div className="flex items-center gap-2">
                            <span className="size-2 rounded-full" style={{ backgroundColor: e.color || '#9ca3af' }} />
                            <div className="text-[12px] font-medium truncate">{e.title}</div>
                          </div>
                          <div className="mt-1 text-[11px] opacity-70">
                            {e.time ? e.time : 'All day'}
                          </div>
                          {e.description && (
                            <div className="mt-1 text-[11px] opacity-80 line-clamp-2">{e.description}</div>
                          )}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default CalendarGrid;
