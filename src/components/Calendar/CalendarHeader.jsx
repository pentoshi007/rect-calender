import { ChevronLeft, ChevronRight, Calendar, List } from 'lucide-react';
import { motion } from 'framer-motion';
import { getMonthYear } from '../../utils/dateUtils';
import { Button } from '../ui/Button';

const CalendarHeader = ({ currentDate, onNavigate, onToday, viewMode, onViewModeChange }) => {
  return (
    <motion.div 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="flex items-center justify-between mb-6 p-4 glass dark:glass-dark rounded-xl border border-border dark:border-white"
    >
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onNavigate('prev')}
          className="hover:bg-white/20 dark:hover:bg-black/30"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        
        <h2 className="text-xl font-semibold min-w-[200px] text-center">
          {getMonthYear(currentDate)}
        </h2>
        
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onNavigate('next')}
          className="hover:bg-white/20 dark:hover:bg-black/30"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={onToday}
          className="ml-2"
        >
          Today
        </Button>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant={viewMode === 'grid' ? 'glass' : 'ghost'}
          size="sm"
          onClick={() => onViewModeChange('grid')}
          className="gap-2"
        >
          <Calendar className="h-4 w-4" />
          Grid
        </Button>
        <Button
          variant={viewMode === 'list' ? 'glass' : 'ghost'}
          size="sm"
          onClick={() => onViewModeChange('list')}
          className="gap-2"
        >
          <List className="h-4 w-4" />
          List
        </Button>
      </div>
    </motion.div>
  );
};

export default CalendarHeader;
