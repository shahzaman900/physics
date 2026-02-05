'use client';

import React, { useState } from 'react';
import styles from './LessonFlashcard.module.css';
import { useTopicStore } from '../store/useTopicStore';

type LessonFlashcardProps = {
  term: string;
  definition: string;
  icon?: string;
};

const LessonFlashcard = ({ term, definition, icon = "🃏" }: LessonFlashcardProps) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [hasViewedBack, setHasViewedBack] = useState(false);
  const { addXp } = useTopicStore();

  const handleFlip = () => {
    if (!isFlipped && !hasViewedBack) {
        addXp(5, "Learned!"); // 5 XP for flipping to learn
        setHasViewedBack(true);
    }
    setIsFlipped(!isFlipped);
  };

  return (
    <div className={styles.container}>
      <div 
        className={`${styles.card} ${isFlipped ? styles.flipped : ''}`} 
        onClick={handleFlip}
      >
        {/* Front */}
        <div className={`${styles.face} ${styles.front}`}>
            <div className={styles.icon}>{icon}</div>
            <div className={styles.term}>{term}</div>
            <div className={styles.hint}>Tap to flip 👆</div>
        </div>

        {/* Back */}
        <div className={`${styles.face} ${styles.back}`}>
            <div className={styles.definition}>{definition}</div>
            <div className={styles.hint}>Tap to close 🔄</div>
        </div>
      </div>
    </div>
  );
};

export default LessonFlashcard;
