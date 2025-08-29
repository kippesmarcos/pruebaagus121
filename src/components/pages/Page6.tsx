import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Star, Sparkles } from 'lucide-react';

const Page6: React.FC = () => {
  return (
    <div className="page">
      <motion.div
        className="page-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <Heart className="header-icon" />
        <h2 className="page-title">Mi Corazón es Tuyo</h2>
      </motion.div>

      <motion.div
        className="page-content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
      >
        <div className="text-content">
          <motion.h3
            className="main-text"
            style={{
              fontFamily: 'Dancing Script, cursive',
              fontSize: 'clamp(1.5rem, 4vw, 1.8rem)',
              color: '#DC143C',
              marginBottom: '15px',
              textShadow: '0 0 15px rgba(220, 20, 60, 0.8)',
              fontWeight: 600
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            Agustina, mi china
          </motion.h3>
          
          <motion.p
            className="main-text"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            No seré la persona más demostrativa, pero cada que puedo te lo demuestro, y te amo muchísimo. Agradezco tenerte a mi lado, y como te dije, hiciste que mi vida brille un poco más.
          </motion.p>
          
          <motion.div
            className="special-box"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
              <Star className="special-icon" style={{ marginBottom: 0 }} />
              <Sparkles className="special-icon" style={{ marginBottom: 0 }} />
              <Star className="special-icon" style={{ marginBottom: 0 }} />
            </div>
            <p className="special-text">
              Gracias ❤️
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default Page6;