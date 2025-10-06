import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CategoryCard from '../CategoryCard/CategoryCard';
import MenuItemComponent from '../MenuItem/MenuItem';
import menuData from '../../data/menu.json';
import type { MenuData } from '../../types/menu';
import styles from './Menu.module.css';

const Menu = () => {
  const data = menuData as MenuData;
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>(data.categories[0]?.id || '');
  
  const selectedCategory = data.categories.find(cat => cat.id === selectedCategoryId);
  
  return (
    <div className={styles.menuContainer}>
      <div className="container">
        <motion.div 
          className={styles.menuHeader}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className={styles.menuTitle}>قائمة المشروبات</h2>
          <p className={styles.menuSubtitle}>اختر من تشكيلتنا المميزة من المشروبات والأطعمة</p>
        </motion.div>
        
        <div className={styles.menuContent}>
          {/* Categories Sidebar */}
          <motion.aside 
            className={styles.categoriesSidebar}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className={styles.categoriesTitle}>التصنيفات</h3>
            <div className={styles.categoriesList}>
              {data.categories.map((category, index) => (
                <CategoryCard
                  key={category.id}
                  category={category}
                  isSelected={selectedCategoryId === category.id}
                  onClick={() => setSelectedCategoryId(category.id)}
                  index={index}
                />
              ))}
            </div>
          </motion.aside>
          
          {/* Menu Items */}
          <main className={styles.menuItemsContainer}>
            <AnimatePresence mode="wait">
              {selectedCategory && (
                <motion.div
                  key={selectedCategory.id}
                  className={styles.menuSection}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className={styles.sectionHeader}>
                    <h3 className={styles.sectionTitle}>{selectedCategory.name}</h3>
                    <span className={styles.itemsCount}>
                      {selectedCategory.items.length} عنصر
                    </span>
                  </div>
                  
                  <div className={styles.menuItemsGrid}>
                    {selectedCategory.items.map((item, index) => (
                      <MenuItemComponent
                        key={item.id}
                        item={item}
                        index={index}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Menu;