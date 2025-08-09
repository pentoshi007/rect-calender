import { motion } from 'framer-motion';
import { format, parseISO, startOfMonth, endOfMonth, eachDayOfInterval } from 'date-fns';
import { Calendar, Clock, MapPin } from 'lucide-react';
import { useEvents } from '../../contexts/EventsContext';
import { cn } from '../../utils/cn';

const ListView = ({ currentDate, onDateSelect, selectedDate, onEditEvent }) => {
  const { getEventsByDate } = useEvents();
  
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.03
      }
    }
  };

  const item = {
    hidden: { x: -20, opacity: 0 },
    show: { x: 0, opacity: 1 }
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-2"
    >
      {daysInMonth.map((day) => {
        const dateStr = format(day, 'yyyy-MM-dd');
        const events = getEventsByDate(dateStr);
        const isToday = format(new Date(), 'yyyy-MM-dd') === dateStr;
        const isSelected = selectedDate && format(selectedDate, 'yyyy-MM-dd') === dateStr;

        return (
          <motion.div
            key={dateStr}
            variants={item}
            onClick={() => onDateSelect(day)}
            className={cn(
              'p-4 rounded-xl glass dark:glass-dark glass-hover dark:glass-dark-hover cursor-pointer',
              'border border-border dark:border-white',
              'transition-all duration-200 hover:scale-[1.02] hover:shadow-lg',
              isToday && 'ring-2 ring-primary ring-offset-2',
              isSelected && 'bg-primary/10 dark:bg-primary/20'
            )}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className={cn(
                    'font-medium',
                    isToday && 'text-primary'
                  )}>
                    {format(day, 'EEEE, MMMM d')}
                  </span>
                  {isToday && (
                    <span className="text-xs bg-primary/20 text-primary px-2 py-0.5 rounded-full">
                      Today
                    </span>
                  )}
                </div>

                {events.length > 0 ? (
                  <div className="space-y-2 ml-6">
                    {events.map((event) => (
                      <div 
                        key={event.id}
                        className="p-2 bg-white/5 dark:bg-black/10 rounded-lg cursor-pointer"
                        onClick={() => onEditEvent?.(event)}
                      >
                        <h4 className="font-medium text-sm">{event.title}</h4>
                        <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {event.time}
                          </span>
                          {event.location && (
                            <span className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {event.location}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground ml-6">No events scheduled</p>
                )}
              </div>

              <div className="text-2xl font-light text-muted-foreground">
                {format(day, 'd')}
              </div>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
};

export default ListView;
