import { motion } from 'framer-motion';
import { Icon } from '../Icon';
import styles from './Header.module.css';

const Header = () => {
  const floatingIcons = [
    { icon: 'coffee', delay: 1.5, x: 100, y: 50 },
    { icon: 'sparkles', delay: 2, x: -80, y: 30 },
    { icon: 'gamepad-2', delay: 2.5, x: 120, y: -20 },
    { icon: 'heart', delay: 3, x: -60, y: -40 },
  ];

  return (
    <motion.header 
      className={styles.header}
      initial={{ opacity: 0, y: -100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
    >
      {/* Floating Background Icons */}
      <div className={styles.floatingIcons}>
        {floatingIcons.map((item, index) => (
          <motion.div
            key={index}
            className={styles.floatingIcon}
            initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
            animate={{ 
              opacity: [0, 0.6, 0],
              scale: [0, 1.2, 0],
              x: item.x,
              y: item.y,
              rotate: [0, 180, 360]
            }}
            transition={{
              delay: item.delay,
              duration: 4,
              repeat: Infinity,
              repeatDelay: 2,
              ease: "easeInOut"
            }}
          >
            <Icon name={item.icon as 'coffee' | 'sparkles' | 'gamepad-2' | 'heart'} size={24} />
          </motion.div>
        ))}
      </div>

      <div className="container">
        <div className={styles.headerContent}>
          <motion.div 
            className={styles.logo}
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ 
              delay: 0.3, 
              duration: 0.8, 
              type: "spring", 
              stiffness: 200,
              damping: 10 
            }}
          >
            <motion.div 
              className={styles.logoIconContainer}
              whileHover={{ 
                rotate: 360,
                scale: 1.1,
                transition: { duration: 0.5 }
              }}
            >
              <span className={styles.logoIcon}>☕</span>
              <motion.div 
                className={styles.logoGlow}
                animate={{ 
                  opacity: [0.5, 1, 0.5],
                  scale: [1, 1.2, 1]
                }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </motion.div>
            
            <div className={styles.logoTextContainer}>
              <motion.h1 
                className={styles.logoText}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              >
                4 Seasons
              </motion.h1>
              <motion.span 
                className={styles.logoSubtext}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
              >
                Cafe & PlayStation
              </motion.span>
            </div>
          </motion.div>
          
          <motion.div 
            className={styles.tagline}
            initial={{ opacity: 0, x: 50, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            <motion.p 
              className={styles.mainTagline}
              whileHover={{ scale: 1.05 }}
            >
              كافيه الفصول الأربعة
            </motion.p>
            <motion.div 
              className={styles.subtitleContainer}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.6 }}
            >
              <Icon name="sparkles" size={16} animated />
              <span className={styles.subtitle}>تجربة قهوة استثنائية مع ألعاب ممتعة</span>
              <Icon name="sparkles" size={16} animated />
            </motion.div>
          </motion.div>
        </div>
        
        <motion.div 
          className={styles.decorativeElements}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <motion.div 
            className={styles.decorativeLine}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1.3, duration: 1.2, ease: "easeInOut" }}
          />
          <div className={styles.decorativeOrbs}>
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className={styles.orb}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ 
                  delay: 1.5 + i * 0.1,
                  duration: 0.5,
                  type: "spring"
                }}
                style={{ 
                  left: `${20 + i * 15}%`,
                  animationDelay: `${i * 0.5}s`
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </motion.header>
  );
};

export default Header;