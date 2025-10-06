import { 
  Coffee, 
  CupSoda, 
  GlassWater, 
  IceCreamCone, 
  Grape, 
  Martini, 
  CakeSlice, 
  Wind, 
  Gamepad2,
  CheckCircle,
  XCircle,
  Clock,
  Phone,
  MapPin,
  Calendar,
  Star,
  Heart,
  Sparkles,
  ChefHat,
  Utensils
} from 'lucide-react';
import { motion } from 'framer-motion';
import type { IconName } from '../types/menu';

interface IconProps {
  name: IconName | 'check-circle' | 'x-circle' | 'clock' | 'phone' | 'map-pin' | 'calendar' | 'star' | 'heart' | 'sparkles' | 'chef-hat' | 'utensils';
  size?: number;
  className?: string;
  animated?: boolean;
  color?: string;
}

const iconMap = {
  'coffee': Coffee,
  'cup-soda': CupSoda,
  'glass-water': GlassWater,
  'ice-cream-cone': IceCreamCone,
  'grape': Grape,
  'martini': Martini,
  'cake-slice': CakeSlice,
  'wind': Wind,
  'gamepad-2': Gamepad2,
  'check-circle': CheckCircle,
  'x-circle': XCircle,
  'clock': Clock,
  'phone': Phone,
  'map-pin': MapPin,
  'calendar': Calendar,
  'star': Star,
  'heart': Heart,
  'sparkles': Sparkles,
  'chef-hat': ChefHat,
  'utensils': Utensils,
};

export const Icon = ({ name, size = 24, className = '', animated = false, color }: IconProps) => {
  const IconComponent = iconMap[name];
  
  if (!IconComponent) {
    return null;
  }
  
  const iconElement = (
    <IconComponent 
      size={size} 
      className={className}
      style={{ color }}
    />
  );
  
  if (animated) {
    return (
      <motion.div
        whileHover={{ 
          scale: 1.2, 
          rotate: [0, -5, 5, 0],
          transition: { duration: 0.3 }
        }}
        whileTap={{ scale: 0.9 }}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ 
          type: "spring", 
          stiffness: 260, 
          damping: 20 
        }}
      >
        {iconElement}
      </motion.div>
    );
  }
  
  return iconElement;
};