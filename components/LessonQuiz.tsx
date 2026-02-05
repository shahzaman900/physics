'use client';

import React, { useState } from 'react';
import styles from './LessonQuiz.module.css';
import { useTopicStore } from '../store/useTopicStore';

type QuizOption = {
  label: string;
  isCorrect: boolean;
};

type LessonQuizProps = {
  question: string;
  options: QuizOption[];
  explanation?: string;
};

const LessonQuiz = ({ question, options, explanation }: LessonQuizProps) => {
  const { addXp } = useTopicStore();
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const handleSelect = (idx: number) => {
    if (isAnswered) return;
    
    const isCorrect = options[idx].isCorrect;
    if (isCorrect) {
        addXp(10, "Correct!"); // Award 10 XP
    }
    
    setSelectedIdx(idx);
    setIsAnswered(true);
  };

  const isCorrect = selectedIdx !== null && options[selectedIdx].isCorrect;

  return (
    <div className={styles.container}>
      <div className={styles.title}>
        <span>🧩</span> Quick Check
      </div>
      
      <div className={styles.question}>{question}</div>
      
      <div className={styles.options}>
        {options.map((opt, idx) => {
            let className = styles.optionBtn;
            if (isAnswered) {
                if (idx === selectedIdx) {
                    className += ` ${opt.isCorrect ? styles.correct : styles.incorrect}`;
                } else if (opt.isCorrect) {
                     className += ` ${styles.correct}`; // Show correct answer
                }
            }
            
            return (
                <button 
                    key={idx} 
                    className={className}
                    onClick={() => handleSelect(idx)}
                    disabled={isAnswered}
                >
                    {opt.label}
                </button>
            );
        })}
      </div>

      {isAnswered && (
        <div className={`${styles.feedback} ${isCorrect ? styles.success : styles.error}`}>
             {isCorrect ? "Correct! 🎉" : "Not quite! 😅"}
             {explanation && <div style={{marginTop: '0.5rem', fontWeight: 500}}>{explanation}</div>}
        </div>
      )}
    </div>
  );
};

export default LessonQuiz;
