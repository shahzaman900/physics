'use client';

import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';

import styles from './ContentArea.module.css';
import { useTopicStore } from '../store/useTopicStore';
import { topics } from '../data/topics';
import { Button } from './Button';
import SpeedCalculator from './SpeedCalculator';
import FormulaVisual from './FormulaVisual';
import MotionGraph from './MotionGraph';
import RelativeMotion from './RelativeMotion';
import LessonTable from './LessonTable';
import LessonQuiz from './LessonQuiz';
import LessonFillBlank from './LessonFillBlank';
import AverageSpeedSim from './AverageSpeedSim';
import RewardNotification from './RewardNotification';
import LessonFlashcard from './LessonFlashcard';

const ContentArea = () => {
  const { selectedTopicId, selectedSubtopicId } = useTopicStore();
  const [currentCardIndex, setCurrentCardIndex] = useState(0);

  // Reset card index when subtopic changes
  useEffect(() => {
    setCurrentCardIndex(0);
  }, [selectedSubtopicId]);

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

  const lessonContent = selectedSubtopic.lessonContent;
  const hasLessonContent = lessonContent && lessonContent.length > 0;
  
  // Calculate Progress
  const totalSteps = hasLessonContent ? lessonContent.length : 1;
  const progressPercentage = ((currentCardIndex + 1) / totalSteps) * 100;

  const handleNext = () => {
    if (hasLessonContent && currentCardIndex < lessonContent.length - 1) {
      setCurrentCardIndex((prev) => prev + 1);
    } else {
      alert("Lesson Complete! 🎉");
    }
  };

  const handlePrevious = () => {
    if (currentCardIndex > 0) {
      setCurrentCardIndex((prev) => prev - 1);
    }
  };

  const renderCardContent = (card: any) => {
    switch (card.type) {
      case 'formula-visual':
        return <FormulaVisual />;
      case 'calculator':
        return <SpeedCalculator />;
      case 'graph':
        return (
            <>
                <div className={styles.markdownContent}>
                    <ReactMarkdown 
                        remarkPlugins={[remarkMath]} 
                        rehypePlugins={[rehypeKatex]}
                    >
                        {card.content}
                    </ReactMarkdown>
                </div>
                <MotionGraph />
            </>
        );
      case 'animation':
        return (
            <>
                <div className={styles.markdownContent}>
                    <ReactMarkdown 
                        remarkPlugins={[remarkMath]} 
                        rehypePlugins={[rehypeKatex]}
                    >
                        {card.content}
                    </ReactMarkdown>
                </div>
                <RelativeMotion />
            </>
        );
      case 'simulator':
         return (
             <>
                 <div className={styles.markdownContent}>
                    <ReactMarkdown 
                        remarkPlugins={[remarkMath]} 
                        rehypePlugins={[rehypeKatex]}
                    >
                        {card.content}
                    </ReactMarkdown>
                </div>
                <AverageSpeedSim />
             </>
         );
      case 'fill-blank':
          return (
             <LessonFillBlank 
                key={`fill-blank-${currentCardIndex}`}
                textParts={card.fillParts} 
                answers={card.fillAnswers} 
                title={card.title}
             />
          );
      case 'table':
          return (
            <>
                <div className={styles.markdownContent}>
                    <ReactMarkdown 
                        remarkPlugins={[remarkMath]} 
                        rehypePlugins={[rehypeKatex]}
                    >
                        {card.content}
                    </ReactMarkdown>
                </div>
                <LessonTable headers={card.tableHeaders} rows={card.tableRows} />
            </>
          );
      case 'flashcard':
          return (
             <LessonFlashcard 
                term={card.title} 
                definition={card.content} 
                icon={card.image}
             />
          );
      case 'quiz':
          return (
             <LessonQuiz 
                key={`quiz-${currentCardIndex}`}
                question={card.content} 
                options={card.quizOptions} 
                explanation={card.quizExplanation} 
             />
          );
      default:
        const isPath = card.image && card.image.startsWith('/');
        return (
          <div className={styles.markdownContent}>
             {/* If image is a path, render a real <img> tag */}
             {isPath && (
                 <div style={{textAlign: 'center', marginBottom: '1.5rem'}}>
                     <img 
                        src={card.image} 
                        alt={card.title} 
                        style={{maxWidth: '100%', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}} 
                     />
                 </div>
             )}
             
            <ReactMarkdown 
                remarkPlugins={[remarkMath]} 
                rehypePlugins={[rehypeKatex]}
            >
                {card.content}
            </ReactMarkdown>
          </div>
        );
    }
  };

  return (
    <main className={styles.container}>
      {/* Top Bar with Progress */}
      <div className={styles.topBar}>
        <div className={styles.progressBarContainer}>
          <div 
            className={styles.progressBarFill} 
            style={{ width: `${progressPercentage}%` }} 
          />
        </div>
        
        {/* XP Display */}
        <div className={styles.xpHeader}>
            <span>💎</span> {useTopicStore.getState().xp}
        </div>
      </div>
      
      <RewardNotification />

      <div className={styles.contentCard}>
        <header className={styles.header}>
          <h1 className={styles.title}>{selectedSubtopic.title}</h1>
          <p className={styles.subtitle}>{selectedTopic?.title}</p>
        </header>

        <div className={styles.content}>
          <div className={styles.infoBox}>
            {hasLessonContent ? (
                <div>
                  {/* Safety check to ensure card exists */}
                  {lessonContent[currentCardIndex] && (
                    <>
                      {/* Only show emoji/title for standard content types if it's NOT a path-image */}
                      {!['formula-visual', 'calculator', 'graph', 'animation', 'table', 'quiz', 'simulator', 'fill-blank', 'flashcard'].includes(lessonContent[currentCardIndex].type) && (
                  <>
                     {/* Show emoji if it's not a path */}
                    {!lessonContent[currentCardIndex].image?.startsWith('/') && (
                        <div style={{ fontSize: '3rem', marginBottom: '1rem', textAlign: 'center' }}>
                          {lessonContent[currentCardIndex].image}
                        </div>
                    )}
                    
                    <h3 style={{ marginTop: 0, color: 'var(--color-success)', textTransform: 'uppercase' }}>
                      {lessonContent[currentCardIndex].title}
                    </h3>
                  </>
                )}
                
                      {renderCardContent(lessonContent[currentCardIndex])}
                    </>
                  )}
                </div>
            ) : (
              <p>
                Welcome to the lesson on <strong>{selectedSubtopic.title}</strong>. 
                Content is coming soon!
              </p>
            )}
          </div>
          
          <div className={styles.actions} style={{ justifyContent: 'space-between' }}>
            <Button 
              variant="outline" 
              onClick={handlePrevious} 
              disabled={currentCardIndex === 0}
              style={{ visibility: currentCardIndex === 0 ? 'hidden' : 'visible' }}
            >
              Previous
            </Button>
            
            <Button variant="success" onClick={handleNext}>
              {hasLessonContent && currentCardIndex === lessonContent.length - 1 ? 'Finish' : 'Next'}
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ContentArea;
