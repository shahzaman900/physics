'use client';

import React, { useState, useEffect } from 'react';
import styles from './RelativeMotion.module.css';

const RelativeMotion = () => {
  const [speedA, setSpeedA] = useState(50);
  const [posA, setPosA] = useState(0);
  
  const [speedB, setSpeedB] = useState(60);
  const [posB, setPosB] = useState(0);

  const [isOpposite, setIsOpposite] = useState(false);

  useEffect(() => {
    let animationFrame: number;
    let lastTime: number;

    const animate = (timestamp: number) => {
        if (!lastTime) lastTime = timestamp;
        const dt = (timestamp - lastTime) / 1000;
        lastTime = timestamp;

        // Car A always moves Left -> Right
        setPosA(prev => (prev + speedA * dt) % 90); 

        // Car B logic
        if (isOpposite) {
            // Move Right -> Left
            setPosB(prev => {
                let next = prev - (speedB * dt);
                if (next < 0) next = 90;
                return next;
            });
        } else {
            // Move Left -> Right
            setPosB(prev => (prev + speedB * dt) % 90);
        }

        animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [speedA, speedB, isOpposite]);

  const relativeSpeed = isOpposite ? (speedA + speedB) : Math.abs(speedA - speedB);

  return (
    <div className={styles.container}>
      <div className={styles.title}>
        <span>🏎️</span> Relative Motion Race
      </div>

      <div className={styles.track}>
        <div className={styles.trackLine}></div>
        <div className={styles.car} style={{ left: `${posA}%` }}>🚗</div>
        <div className={styles.labelOverlay}>Car A (You)</div>
      </div>

      <div className={styles.track}>
        <div className={styles.trackLine}></div>
        <div 
            className={styles.car} 
            style={{ 
                left: `${posB}%`,
                transform: isOpposite ? 'scaleX(-1)' : 'none' // Flip car if opposite
            }}
        >
            🚙
        </div>
        <div className={styles.labelOverlay}>Car B</div>
      </div>

      <div className={styles.resultBox}>
        <div>Relative Speed: <strong style={{fontSize: '1.5rem'}}>{relativeSpeed} km/h</strong></div>
        <small>{isOpposite ? "(Opposite directions: Add speeds)" : "(Same direction: Subtract speeds)"}</small>
      </div>

      <div className={styles.controls}>
        {/* Toggle Switch */}
        <div className={styles.toggleRow}>
            <span className={!isOpposite ? styles.activeOption : ''}>Same Direction ➡️➡️</span>
            <label className={styles.switch}>
                <input 
                    type="checkbox" 
                    checked={isOpposite}
                    onChange={(e) => setIsOpposite(e.target.checked)} 
                />
                <span className={styles.sliderRound}></span>
            </label>
            <span className={isOpposite ? styles.activeOption : ''}>Opposite ➡️⬅️</span>
        </div>

        <div className={styles.controlGroup}>
          <label className={styles.label}>Red Car Speed: <span className={styles.speedValue}>{speedA} km/h</span></label>
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={speedA} 
            onChange={(e) => setSpeedA(Number(e.target.value))}
            className={styles.slider}
          />
        </div>

        <div className={styles.controlGroup}>
          <label className={styles.label}>Blue Car Speed: <span className={styles.speedValue}>{speedB} km/h</span></label>
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={speedB} 
            onChange={(e) => setSpeedB(Number(e.target.value))}
            className={styles.slider}
          />
        </div>
      </div>
    </div>
  );
};

export default RelativeMotion;
