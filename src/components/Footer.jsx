import { motion } from 'framer-motion';
import { Calendar, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5 }}
      className="mt-auto py-6 px-4"
    >
      <div className="max-w-7xl mx-auto glass dark:glass-dark rounded-xl p-4 border border-border dark:border-white">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>Calendar App</span>
          </div>
          
          <div className="flex items-center gap-1">
            <span>Made with</span>
            <Heart className="h-3 w-3 text-red-500 animate-pulse" />
            <span>© {currentYear}</span>
          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
