import { format } from 'date-fns'
import { AnimatePresence, motion } from 'framer-motion'
import { useEvents } from '../../contexts/EventsContext'

export default function DayDrawer({ date, onClose, onEditEvent, onNewEvent }) {
  // Ensure bundler retains motion (lint workaround similar to @calendar)
  const __motionRef = motion?.div ? null : null
  const { getEventsByDate, deleteEvent } = useEvents()
  const dateIso = date ? format(date, 'yyyy-MM-dd') : ''
  const events = date ? getEventsByDate(dateIso) : []

  return (
    <AnimatePresence>
      {date && (
        <motion.div
          initial={{ x: 320, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 320, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          className="fixed inset-y-0 right-0 z-40 w-full max-w-md p-4"
        >
          <motion.div layout className="glass dark:glass-dark rounded-xl h-full p-4 overflow-y-auto border border-border dark:border-white">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold">{format(date, 'EEEE, MMM d')}</h3>
                <p className="text-sm opacity-70">{events.length} event{events.length !== 1 ? 's' : ''}</p>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => onNewEvent?.(date)} className="px-3 py-1.5 rounded-lg glass dark:glass-dark border border-border dark:border-white">New Event</button>
                <button onClick={onClose} className="px-3 py-1.5 rounded-lg glass dark:glass-dark border border-border dark:border-white">Close</button>
              </div>
            </div>

            <div className="mt-4 space-y-3">
              {events.map((e) => (
                <div key={e.id} className="rounded-xl p-3 glass dark:glass-dark border border-border dark:border-white">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="font-medium">{e.title}</div>
                      {e.description && (
                        <div className="mt-1 text-sm opacity-80">{e.description}</div>
                      )}
                      <div className="mt-1 text-xs opacity-70">
                        {e.time ? e.time : 'All day'}
                      </div>
                    </div>
                    <div className="shrink-0 flex items-center gap-2">
                      <button onClick={() => onEditEvent?.(e)} className="px-2 py-1 rounded-md glass dark:glass-dark border border-border dark:border-white text-xs">Edit</button>
                      <button onClick={() => deleteEvent(e.id)} className="px-2 py-1 rounded-md glass dark:glass-dark border border-border dark:border-white text-xs">Delete</button>
                    </div>
                  </div>
                </div>
              ))}
              {events.length === 0 && (
                <div className="text-sm opacity-70">No events yet. Create one!</div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}


