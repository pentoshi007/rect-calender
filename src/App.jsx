import { motion } from 'framer-motion';
import { ThemeProvider } from './contexts/ThemeContext';
import { EventsProvider } from './contexts/EventsContext';
import Calendar from './components/Calendar/Calendar';
import ThemeToggle from './components/ThemeToggle';
import Footer from './components/Footer';

function App() {
  return (
    <ThemeProvider>
      <EventsProvider>
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-blue-900 dark:to-purple-900 transition-colors duration-300">
          <div className="fixed inset-0 bg-gradient-to-br from-transparent via-white/10 to-transparent pointer-events-none" />
          
          <ThemeToggle />
          
          <main className="flex flex-col min-h-screen">
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="pt-20 pb-8 px-4"
            >
              <h1 className="text-4xl md:text-5xl font-bold text-center mb-2 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
                Calendar App
              </h1>
              <p className="text-center text-muted-foreground">
                Organize your schedule with style
              </p>
            </motion.div>

            <Calendar />
            
            <Footer />
          </main>
        </div>
      </EventsProvider>
    </ThemeProvider>
  );
}

export default App;