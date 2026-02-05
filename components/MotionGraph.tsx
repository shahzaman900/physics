'use client';

import React, { useState, useEffect } from 'react';
import styles from './MotionGraph.module.css';

const MotionGraph = () => {
  const [speedType, setSpeedType] = useState<'stopped' | 'slow' | 'fast'>('slow');
  const [points, setPoints] = useState<{x: number, y: number}[]>([]);

  useEffect(() => {
    // Animate the drawing of the line
    let animationFrame: number;
    let startTime: number;
    
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = (timestamp - startTime) / 2000; // 2 seconds duration

      if (progress <= 1) {
        const x = progress * 100;
        let y = 0;
        
        switch (speedType) {
            case 'stopped': y = 20; break; // Horizontal line
            case 'slow': y = x * 0.5; break; // Shallow slope
            case 'fast': y = x * 1.5; break; // Steep slope
        }
        
        // Ensure y fits in view (mock scaling)
        if (y > 90) y = 90;
        
        setPoints(prev => [...prev, {x, y}]);
        animationFrame = requestAnimationFrame(animate);
      }
    };

    setPoints([{x: 0, y: speedType === 'stopped' ? 20 : 0}]);
    startTime = 0;
    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [speedType]);

  const PolylinePoints = points.map(p => `${p.x * 3},${250 - (p.y * 2.5)}`).join(' ');

  return (
    <div className={styles.container}>
      <div className={styles.title}>
        <span>📈</span> Distance-Time Graph Explorer
      </div>

      <div className={styles.graphArea}>
        <div className={styles.labelY}>Distance (m)</div>
        <div className={styles.labelX}>Time (s)</div>
        
        <svg width="100%" height="100%" viewBox="0 0 300 250" style={{overflow: 'visible'}}>
            {/* Grid Lines */}
            <line x1="0" y1="250" x2="300" y2="250" stroke="#e5e7eb" strokeWidth="2" />
            <line x1="0" y1="0" x2="0" y2="250" stroke="#e5e7eb" strokeWidth="2" />
            
            {/* The Graph Line */}
            <polyline 
                points={PolylinePoints} 
                fill="none" 
                stroke="var(--color-primary)" 
                strokeWidth="4" 
                strokeLinecap="round"
            />
        </svg>
      </div>

      <div className={styles.controls}>
        <button 
            className={`${styles.controlBtn} ${speedType === 'stopped' ? styles.active : ''}`}
            onClick={() => setSpeedType('stopped')}
        >
            🛑 Stopped
        </button>
        <button 
            className={`${styles.controlBtn} ${speedType === 'slow' ? styles.active : ''}`}
            onClick={() => setSpeedType('slow')}
        >
            🚶 Slow
        </button>
        <button 
            className={`${styles.controlBtn} ${speedType === 'fast' ? styles.active : ''}`}
            onClick={() => setSpeedType('fast')}
        >
            🏃 Fast
        </button>
      </div>
    </div>
  );
};

export default MotionGraph;
