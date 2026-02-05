'use client';

import React, { useState } from 'react';
import styles from './LessonFillBlank.module.css';
import { useTopicStore } from '../store/useTopicStore';

type LessonFillBlankProps = {
  textParts: string[]; // Segments of text split by blanks
  answers: string[];   // Correct answers corresponding to gaps betwen textParts
  title?: string;
};

const LessonFillBlank = ({ textParts, answers, title = "Complete the Story ✍️" }: LessonFillBlankProps) => {
  const [inputs, setInputs] = useState<string[]>(Array(answers.length).fill(""));
  const [isChecked, setIsChecked] = useState(false);

  const handleInputChange = (index: number, val: string) => {
    if (isChecked) setIsChecked(false); // Reset check state on edit
    const newInputs = [...inputs];
    newInputs[index] = val;
    setInputs(newInputs);
  };

  // Voice Input Logic
  const [listeningIndex, setListeningIndex] = useState<number | null>(null);

  const startListening = (index: number) => {
    if (!('webkitSpeechRecognition' in window)) {
      alert("Browser does not support voice input. Try Chrome!");
      return;
    }

    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    setListeningIndex(index);

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      handleInputChange(index, transcript); // Fill input
      setListeningIndex(null);
    };

    recognition.onerror = (event: any) => {
      console.error("Speech recognition error", event.error);
      setListeningIndex(null);
    };

    recognition.onend = () => {
      setListeningIndex(null);
    };

    recognition.start();
  };

  const { addXp } = useTopicStore();

  const checkAnswers = () => {
    setIsChecked(true);
    
    // Calculate Score
    const score = inputs.filter((_, i) => 
        inputs[i].toLowerCase().trim() === answers[i].toLowerCase().trim()
    ).length;

    if (score === answers.length) {
        addXp(20, "Perfect!"); // 20 XP for perfect fill-in
    } else if (score > 0) {
        addXp(score * 5, "Good Try!"); // 5 XP per word
    }
  };

  const isCorrect = (index: number) => {
      return inputs[index].toLowerCase().trim() === answers[index].toLowerCase().trim();
  };
  
  const allCorrect = inputs.every((_, i) => isCorrect(i));

  // Count correct
  const score = inputs.filter((_, i) => isCorrect(i)).length;

  return (
    <div className={styles.container}>
      <div className={styles.title}>
        <span>✏️</span> {title}
      </div>

      <div className={styles.content}>
        {textParts.map((part, index) => (
            <React.Fragment key={index}>
                {part}
                {index < answers.length && (
                    <div className={styles.inputWrapper}>
                        <input 
                            type="text" 
                            className={`
                                ${styles.input} 
                                ${isChecked && isCorrect(index) ? styles.inputCorrect : ''}
                                ${isChecked && !isCorrect(index) ? styles.inputIncorrect : ''}
                            `}
                            value={inputs[index]}
                            onChange={(e) => handleInputChange(index, e.target.value)}
                            placeholder="?"
                            disabled={isChecked && allCorrect}
                        />
                        <button 
                            className={`${styles.micBtn} ${listeningIndex === index ? styles.micListening : ''}`}
                            onClick={() => startListening(index)}
                            disabled={isChecked && allCorrect}
                            title="Speak answer"
                        >
                            {listeningIndex === index ? '🔴' : '🎤'}
                        </button>
                    </div>
                )}
            </React.Fragment>
        ))}
      </div>

      {!allCorrect && (
          <button className={styles.checkBtn} onClick={checkAnswers}>
            Check Answers
          </button>
      )}

      {isChecked && (
        <div className={`${styles.feedback} ${allCorrect ? styles.success : styles.error}`}>
             {allCorrect ? 
                "Perfect! You're a physics wizard! 🧙‍♂️" : 
                `You got ${score} out of ${answers.length} correct. Keep trying! 💪`
             }
        </div>
      )}
    </div>
  );
};

export default LessonFillBlank;

// Add type definition for Web Speech API
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}
