import { motion } from 'framer-motion';
import { Icon } from '../Icon';
import type { Category } from '../../types/menu';
import styles from './CategoryCard.module.css';

interface CategoryCardProps {
  category: Category;
  isSelected: boolean;
  onClick: () => void;
  index: number;
}

const CategoryCard = ({ category, isSelected, onClick, index }: CategoryCardProps) => {
  return (
    <motion.div
      className={`${styles.categoryCard} ${isSelected ? styles.selected : ''}`}
      onClick={onClick}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ 
        scale: 1.05,
        transition: { duration: 0.2 }
      }}
      whileTap={{ scale: 0.95 }}
    >
      <div className={styles.iconContainer}>
        <Icon name={category.icon as 'coffee' | 'cup-soda' | 'glass-water' | 'ice-cream-cone' | 'grape' | 'martini' | 'cake-slice' | 'wind' | 'gamepad-2'} size={32} className={styles.icon} />
      </div>
      
      <div className={styles.content}>
        <h3 className={styles.title}>{category.name}</h3>
        <span className={styles.itemCount}>
          {category.items.length} عنصر
        </span>
      </div>
      
      <div className={styles.arrow}>←</div>
      
      {isSelected && (
        <motion.div
          className={styles.selectedIndicator}
          layoutId="selectedCategory"
          initial={false}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        />
      )}
    </motion.div>
  );
};

export default CategoryCard;