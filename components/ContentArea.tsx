'use client';

import React from 'react';
import styles from './ContentArea.module.css';
import { useTopicStore } from '../store/useTopicStore';
import { topics } from '../data/topics';
import { Button } from './Button';

const ContentArea = () => {
  const { selectedTopicId, selectedSubtopicId } = useTopicStore();

  const selectedTopic = topics.find((t) => t.id === selectedTopicId);
  const selectedSubtopic = selectedTopic?.subtopics.find(
    (s) => s.id === selectedSubtopicId
  );

  if (!selectedSubtopic) {
    return (
      <main className={styles.container}>
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>🦉</div>
          <h2>Select a unit to start!</h2>
          <p>Choose a lesson from the menu on the left.</p>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.container}>
      {/* Top Bar with Progress */}
      <div className={styles.topBar}>
        <div className={styles.progressBarContainer}>
          <div className={styles.progressBarFill} style={{ width: '0%' }}></div>
        </div>
      </div>

      <div className={styles.contentCard}>
        <header className={styles.header}>
          <h1 className={styles.title}>{selectedSubtopic.title}</h1>
          <p className={styles.subtitle}>{selectedTopic?.title}</p>
        </header>

        <div className={styles.content}>
          <div className={styles.infoBox}>
            <p>
              Welcome to the lesson on <strong>{selectedSubtopic.title}</strong>. 
              This is where the extracted textbook content will "speak" to the learner.
            </p>
          </div>
          
          <div className={styles.actions}>
            <Button variant="success" onClick={() => alert('Starting Lesson!')}>
              Start Lesson
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ContentArea;
