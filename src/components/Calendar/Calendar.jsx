import { useEffect, useState } from 'react';
import { parseISO } from 'date-fns';
import { motion } from 'framer-motion';
import { navigateMonth } from '../../utils/dateUtils';
import CalendarHeader from './CalendarHeader';
import CalendarGrid from './CalendarGrid';
import ListView from './ListView';
import EventModal from '../EventModal';
import DayDrawer from './DayDrawer';

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [viewMode, setViewMode] = useState('grid');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const handleNavigate = (direction) => {
    setCurrentDate(navigateMonth(currentDate, direction));
  };

  const handleDateSelect = (date) => {
    setSelectedDate(date);
    setSelectedEvent(null);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedEvent(null);
  };

  const handleToday = () => setCurrentDate(new Date());

  // Keyboard shortcuts: T (today), N (new), left/right arrows for month nav
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 't' || e.key === 'T') handleToday();
      if (e.key === 'n' || e.key === 'N') {
        setSelectedDate(selectedDate || new Date());
        setIsModalOpen(true);
      }
      if (e.key === 'ArrowLeft') setCurrentDate((d) => navigateMonth(d, 'prev'));
      if (e.key === 'ArrowRight') setCurrentDate((d) => navigateMonth(d, 'next'));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedDate]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full max-w-7xl mx-auto p-4"
    >
      <CalendarHeader
        currentDate={currentDate}
        onNavigate={handleNavigate}
        onToday={handleToday}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
      />

      <motion.div
        key={viewMode}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
        className="glass dark:glass-dark rounded-2xl p-6 border border-border dark:border-white"
      >
        {viewMode === 'grid' ? (
          <CalendarGrid
            currentDate={currentDate}
            selectedDate={selectedDate}
            onDateSelect={handleDateSelect}
            onEventDropped={(date) => setSelectedDate(date)}
          />
        ) : (
          <ListView
            currentDate={currentDate}
            selectedDate={selectedDate}
            onDateSelect={handleDateSelect}
            onEditEvent={(ev) => { setSelectedEvent(ev); setSelectedDate(parseISO(ev.date)); setIsModalOpen(true); }}
          />
        )}
      </motion.div>

      <EventModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        selectedDate={selectedDate}
        selectedEvent={selectedEvent}
      />

      {/* Side drawer for the selected day, mirrors @calendar functionality */}
      <DayDrawer
        date={selectedDate}
        onClose={() => setSelectedDate(null)}
        onEditEvent={(e) => { setSelectedEvent(e); setIsModalOpen(true); }}
        onNewEvent={(d) => { setSelectedDate(d); setSelectedEvent(null); setIsModalOpen(true); }}
      />
    </motion.div>
  );
};

export default Calendar;
