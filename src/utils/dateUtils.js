import { 
  format, 
  startOfMonth, 
  endOfMonth, 
  eachDayOfInterval, 
  startOfWeek, 
  endOfWeek,
  isSameMonth,
  isSameDay,
  addMonths,
  subMonths,
  parseISO
} from 'date-fns';

export const getCalendarDays = (date) => {
  const start = startOfMonth(date);
  const end = endOfMonth(date);
  const startWeek = startOfWeek(start, { weekStartsOn: 0 });
  const endWeek = endOfWeek(end, { weekStartsOn: 0 });
  
  return eachDayOfInterval({ start: startWeek, end: endWeek });
};

export const formatDate = (date, formatStr = 'PPP') => {
  return format(date, formatStr);
};

export const formatEventDate = (date) => {
  return format(date, 'yyyy-MM-dd');
};

export const formatEventTime = (date) => {
  return format(date, 'HH:mm');
};

export const parseEventDateTime = (dateStr, timeStr) => {
  return parseISO(`${dateStr}T${timeStr}`);
};

export const getMonthYear = (date) => {
  return format(date, 'MMMM yyyy');
};

export const navigateMonth = (date, direction) => {
  return direction === 'next' ? addMonths(date, 1) : subMonths(date, 1);
};

export { isSameMonth, isSameDay };
