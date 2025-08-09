import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, MapPin, FileText, Trash2 } from 'lucide-react';
import { format } from 'date-fns';
import { Button } from './ui/Button';
import { useEvents } from '../contexts/EventsContext';

const EventModal = ({ isOpen, onClose, selectedDate, selectedEvent }) => {
  const { addEvent, updateEvent, deleteEvent, getEventsByDate } = useEvents();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    time: '09:00',
    location: '',
    color: '#3B82F6'
  });

  const [showEventsList, setShowEventsList] = useState(false);
  const dateStr = selectedDate ? format(selectedDate, 'yyyy-MM-dd') : '';
  const existingEvents = getEventsByDate(dateStr);

  useEffect(() => {
    if (selectedEvent) {
      setFormData({
        title: selectedEvent.title || '',
        description: selectedEvent.description || '',
        time: selectedEvent.time || '09:00',
        location: selectedEvent.location || '',
        color: selectedEvent.color || '#3B82F6'
      });
      setShowEventsList(false);
    } else {
      setFormData({
        title: '',
        description: '',
        time: '09:00',
        location: '',
        color: '#3B82F6'
      });
      setShowEventsList(existingEvents.length > 0);
    }
  }, [selectedEvent, existingEvents.length]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    const eventData = {
      ...formData,
      date: dateStr
    };

    if (selectedEvent) {
      updateEvent(selectedEvent.id, eventData);
    } else {
      addEvent(eventData);
    }

    onClose();
  };

  const handleDelete = () => {
    if (selectedEvent && window.confirm('Are you sure you want to delete this event?')) {
      deleteEvent(selectedEvent.id);
      onClose();
    }
  };

  const handleEditEvent = (event) => {
    setFormData({
      title: event.title,
      description: event.description || '',
      time: event.time,
      location: event.location || '',
      color: event.color || '#3B82F6'
    });
    setShowEventsList(false);
  };

  if (!isOpen || !selectedDate) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: 'spring', damping: 20 }}
          className="w-full max-w-md glass dark:glass-dark rounded-2xl p-6 shadow-2xl border border-border dark:border-white"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">
              {showEventsList ? 'Events' : (selectedEvent ? 'Edit Event' : 'New Event')}
            </h2>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="hover:bg-white/20 dark:hover:bg-black/30"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            {format(selectedDate, 'EEEE, MMMM d, yyyy')}
          </div>

          {showEventsList && existingEvents.length > 0 ? (
            <div className="space-y-2">
              {existingEvents.map((event) => (
                <div
                  key={event.id}
                  className="p-3 bg-white/5 dark:bg-black/10 rounded-lg cursor-pointer hover:bg-white/10 dark:hover:bg-black/20 transition-colors"
                  onClick={() => handleEditEvent(event)}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-medium">{event.title}</h4>
                      <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        {event.time}
                        {event.location && (
                          <>
                            <MapPin className="h-3 w-3 ml-2" />
                            {event.location}
                          </>
                        )}
                      </div>
                    </div>
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: event.color }}
                    />
                  </div>
                </div>
              ))}
              <Button
                variant="glass"
                className="w-full mt-4"
                onClick={() => setShowEventsList(false)}
              >
                Add New Event
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-1 block">Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 bg-white/10 dark:bg-black/20 rounded-lg border border-white/20 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Event title"
                  required
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-1 block">Time</label>
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="time"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full pl-10 pr-3 py-2 bg-white/10 dark:bg-black/20 rounded-lg border border-white/20 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-primary"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-1 block">Location (optional)</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full pl-10 pr-3 py-2 bg-white/10 dark:bg-black/20 rounded-lg border border-white/20 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Event location"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-1 block">Description (optional)</label>
                <div className="relative">
                  <FileText className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full pl-10 pr-3 py-2 bg-white/10 dark:bg-black/20 rounded-lg border border-white/20 dark:border-white/10 focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                    placeholder="Event description"
                    rows={3}
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-1 block">Color</label>
                <div className="flex gap-2">
                  {['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'].map(color => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setFormData({ ...formData, color })}
                      className={`w-8 h-8 rounded-full transition-all ${
                        formData.color === color ? 'ring-2 ring-offset-2 ring-offset-background' : ''
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                {selectedEvent && (
                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    onClick={handleDelete}
                    className="gap-2"
                  >
                    <Trash2 className="h-4 w-4" />
                    Delete
                  </Button>
                )}
                <div className="flex-1" />
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => showEventsList ? onClose() : setShowEventsList(existingEvents.length > 0)}
                >
                  {showEventsList ? 'Cancel' : 'Back'}
                </Button>
                <Button type="submit" variant="glass">
                  {selectedEvent ? 'Update' : 'Create'} Event
                </Button>
              </div>
            </form>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default EventModal;
