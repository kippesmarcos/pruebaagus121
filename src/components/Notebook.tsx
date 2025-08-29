import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaHeart } from 'react-icons/fa';
import { IoChevronBack, IoChevronForward } from 'react-icons/io5';
import PasswordLock from './PasswordLock';
import HeartPuzzle from './HeartPuzzle';
import './Notebook.css';

import CoverPage from './pages/CoverPage';
import IndexPage from './pages/IndexPage';
import Page1 from './pages/Page1';
import Page2 from './pages/Page2';
import Page3 from './pages/Page3';
import Page4 from './pages/Page4';
import Page5 from './pages/Page5';
import Page6 from './pages/Page6';

const Notebook: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [isPuzzleLocked, setIsPuzzleLocked] = useState(false);
  const [textAnimationComplete, setTextAnimationComplete] = useState(true);

  const pages = [
    { component: CoverPage, title: 'Portada' },
    { component: IndexPage, title: 'Índice' },
    { component: Page1, title: 'Gracias' },
    { component: Page2, title: '¿Cómo te conocí?' },
    { component: Page3, title: 'Por qué me quedo con vos' },
    { component: Page4, title: 'Perdón' },
    { component: Page5, title: 'Problemas' },
    { component: Page6, title: 'Mi Corazón es Tuyo' }
  ];

  const nextPage = () => {
    const targetPage = currentPage + 1;
    if (targetPage < pages.length && !isAnimating) {
      if (targetPage === 3) {
        setIsLocked(true);
        return;
      }
      if (targetPage === pages.length - 1) {
        setIsPuzzleLocked(true);
        return;
      }
      setIsAnimating(true);
      setCurrentPage(targetPage);
    }
  };

  const prevPage = () => {
    if (currentPage > 0 && !isAnimating) {
      setIsAnimating(true);
      setCurrentPage(prev => prev - 1);
    }
  };

  const handleUnlock = () => {
    setIsLocked(false);
    setIsAnimating(true);
    setCurrentPage(3);
  };

  const handlePuzzleComplete = () => {
    setIsPuzzleLocked(false);
    setIsAnimating(true);
    setCurrentPage(pages.length - 1);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAnimating(false);
      if (currentPage === pages.length - 1 && !isPuzzleLocked) {
        setTextAnimationComplete(true);
      }
    }, 600);

    return () => clearTimeout(timer);
  }, [currentPage, isPuzzleLocked]);

  const CurrentPageComponent = pages[currentPage].component;

  return (
    <div className="notebook-container">
      {currentPage === pages.length - 1 && textAnimationComplete && !isPuzzleLocked && (
        <div className="external-floating-photos">
          <motion.img 
            src="/photo1.png" 
            alt="Recuerdo 1" 
            className="external-photo external-photo-1"
            loading="lazy"
            decoding="async"
            initial={{ opacity: 0, scale: 0.5, rotate: -15 }}
            animate={{ opacity: 0.8, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
          />
          <motion.img 
            src="/photo2.png" 
            alt="Recuerdo 2" 
            className="external-photo external-photo-2"
            loading="lazy"
            decoding="async"
            initial={{ opacity: 0, scale: 0.5, rotate: 15 }}
            animate={{ opacity: 0.8, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.7, ease: "easeOut" }}
          />
          <motion.img 
            src="/photo3.png" 
            alt="Recuerdo 3" 
            className="external-photo external-photo-3"
            loading="lazy"
            decoding="async"
            initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
            animate={{ opacity: 0.8, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.9, ease: "easeOut" }}
          />
          <motion.img 
            src="/photo4.png" 
            alt="Recuerdo 4" 
            className="external-photo external-photo-4"
            loading="lazy"
            decoding="async"
            initial={{ opacity: 0, scale: 0.5, rotate: 10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 1.1, ease: "easeOut" }}
          />
        </div>
      )}
      
      <button
        className={`nav-button prev-button ${currentPage === 0 ? 'disabled' : ''}`}
        onClick={prevPage}
        disabled={currentPage === 0 || isAnimating}
      >
        <div className="heart-container">
          <FaHeart className="heart-icon" />
          <IoChevronBack className="arrow-icon" />
        </div>
      </button>

      <div className={`notebook ${isLocked || isPuzzleLocked ? 'blurred' : ''}`}>
        <div className="notebook-spine"></div>
        
        <div className="page-container">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              className="page-wrapper"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              <CurrentPageComponent />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      
      <button
        className={`nav-button next-button ${currentPage === pages.length - 1 ? 'disabled' : ''}`}
        onClick={nextPage}
        disabled={currentPage === pages.length - 1 || isAnimating}
      >
        <div className="heart-container">
          <FaHeart className="heart-icon" />
          <IoChevronForward className="arrow-icon" />
        </div>
      </button>

      {isLocked && (
        <PasswordLock 
          onUnlock={handleUnlock}
          correctPassword="marzo"
        />
      )}

      {isPuzzleLocked && (
        <HeartPuzzle onComplete={handlePuzzleComplete} />
      )}
    </div>
  );
};

export default Notebook;