import { motion } from 'framer-motion';
import { Icon } from '../Icon';
import type { MenuItem } from '../../types/menu';
import styles from './MenuItem.module.css';

interface MenuItemProps {
  item: MenuItem;
  index: number;
}

const MenuItemComponent = ({ item, index }: MenuItemProps) => {
  return (
    <motion.div
      className={`${styles.menuItem} ${!item.available ? styles.unavailable : ''}`}
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ 
        scale: item.available ? 1.02 : 1,
        transition: { duration: 0.2 }
      }}
    >
      <div className={styles.itemImage}>
        {item.imageUrl ? (
          <img 
            src={item.imageUrl} 
            alt={item.name}
            className={styles.realImage}
            onError={(e) => {
              // إخفاء الصورة وإظهار الإيموجي في حالة فشل تحميل الصورة
              (e.target as HTMLImageElement).style.display = 'none';
              const placeholder = (e.target as HTMLElement).nextElementSibling as HTMLElement;
              if (placeholder) placeholder.style.display = 'flex';
            }}
          />
        ) : null}
        <div className={`${styles.imagePlaceholder} ${item.imageUrl ? styles.hidden : ''}`}>
          <span className={styles.itemEmoji}>
            {getItemEmoji(item.id)}
          </span>
        </div>
        
        <div className={styles.availabilityBadge}>
          <Icon 
            name={item.available ? 'check-circle' : 'x-circle'} 
            size={16} 
            className={item.available ? styles.availableIcon : styles.unavailableIcon}
          />
        </div>
      </div>
      
      <div className={styles.itemContent}>
        <div className={styles.itemHeader}>
          <h4 className={styles.itemName}>{item.name}</h4>
          <span className={styles.itemPrice}>
            {item.price} جنيه
          </span>
        </div>
        
        <p className={styles.itemDescription}>{item.description}</p>
        
        <div className={styles.itemFooter}>
          <div className={styles.availabilityStatus}>
            {item.available ? (
              <span className={styles.available}>متوفر</span>
            ) : (
              <span className={styles.unavailable}>غير متوفر</span>
            )}
          </div>
          
          {item.available && (
            <button className={styles.addButton}>
              <Icon name="clock" size={16} />
              اطلب الآن
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

// Helper function to get emoji for item
const getItemEmoji = (itemId: string): string => {
  const emojiMap: Record<string, string> = {
    // Coffee
    'turkish-coffee': '☕',
    'coffee-mix': '☕',
    'nescafe-black': '☕',
    'french-coffee': '☕',
    'american-coffee': '☕',
    'latte': '🥛',
    'nescafe-milk': '🥛',
    'hazelnut-coffee': '🌰',
    'cappuccino': '☕',
    'caramel-coffee': '🍮',
    'mocha': '🍫',
    'iced-coffee': '🧊',
    'nutella-coffee': '🍫',
    'macchiato': '☕',
    
    // Hot Drinks
    'tea': '🍵',
    'anise': '🌿',
    'mint': '🌿',
    'green-tea': '🍵',
    'cinnamon': '🌰',
    'lemon': '🍋',
    'milk-tea': '🥛',
    'karak-tea': '🍵',
    'hot-cider': '🍎',
    'sahlab': '🥛',
    'cinnamon-milk': '🥛',
    'tea-pot-3': '🫖',
    'tea-pot-large': '🫖',
    'hot-oreo': '🍪',
    'sahlab-nuts': '🥜',
    'sahlab-fruits': '🍓',
    
    // Cold Drinks
    'water-small': '💧',
    'water-large': '💧',
    'pepsi': '🥤',
    'coca-cola': '🥤',
    'seven-up': '🥤',
    'mirinda': '🍊',
    'red-bull': '⚡',
    
    // Milkshakes
    'oreo-shake': '🍪',
    'vanilla-shake': '🍦',
    'chocolate-shake': '🍫',
    'strawberry-shake': '🍓',
    'mango-shake': '🥭',
    'caramel-shake': '🍮',
    'snickers-shake': '🍫',
    'kitkat-shake': '🍫',
    
    // Smoothies
    'mango-smoothie': '🥭',
    'strawberry-smoothie': '🍓',
    'blueberry-smoothie': '🫐',
    'kiwi-smoothie': '🥝',
    'orange-smoothie': '🍊',
    
    // Cocktails
    'mint-mojito': '🌿',
    'strawberry-mojito': '🍓',
    
    // Food
    'indomie-vegetables': '🍜',
    'indomie-meat': '🍜',
    'chocolate-cake': '🍰',
    'fruit-salad': '🥗',
    'cheesecake': '🍰',
    'waffle': '🧇',
    'brownies': '🍫',
    'molten-cake': '🍰',
    
    // Shisha
    'fruit-shisha': '💨',
    'premium-shisha': '💨',
    
    // PlayStation
    'single-hour': '🎮',
    'multi-hour': '🎮',
    'three-hours-offer': '🎮'
  };
  
  return emojiMap[itemId] || '🍽️';
};

export default MenuItemComponent;