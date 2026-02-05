'use client';

import React, { useState } from 'react';
import styles from './FormulaVisual.module.css';

const FormulaVisual = () => {
  const [selected, setSelected] = useState<'d' | 's' | 't' | null>(null);

  const getFormula = () => {
      switch (selected) {
          case 'd': return "Speed × Time";
          case 's': return "Distance ÷ Time";
          case 't': return "Distance ÷ Speed";
          default: return null;
      }
  };

  const getLabel = () => {
        switch (selected) {
            case 'd': return "To find Distance:";
            case 's': return "To find Speed:";
            case 't': return "To find Time:";
            default: return "Click a letter to see the formula!";
        }
  };

  return (
    <div className={styles.container}>
      <div className={styles.title}>
        <span>📐</span> The Magic Triangle
      </div>

      <div className={styles.triangleContainer}>
        <svg 
            width="200" 
            height="180" 
            viewBox="0 0 200 180" 
            className={styles.triangleSvg}
        >
            {/* Top Sector (Distance) */}
            <g className={`${styles.sector} ${selected === 'd' ? styles.active : ''}`} onClick={() => setSelected('d')}>
                <path d="M100 5 L180 170 L20 170 Z" fill="transparent" /> {/* Hit area helper? No, lets draw real shapes */}
                <path d="M100 10 L150 90 L50 90 Z" fill="#ef4444" stroke="white" strokeWidth="2" />
                <text x="100" y="70" textAnchor="middle" className={styles.sectorText}>d</text>
            </g>

            {/* Bottom Left (Speed) */}
            <g className={`${styles.sector} ${selected === 's' ? styles.active : ''}`} onClick={() => setSelected('s')}>
                <path d="M50 95 L100 95 L100 175 L15 175 Z" fill="#3b82f6" stroke="white" strokeWidth="2" />
                 {/* Re-drawing for cleaner triangle sectors */}
                 <path d="M45 100 L95 100 L95 170 L5 170 Z" fill="transparent" /> 
                 <path d="M50 90 L100 90 L100 170 L20 170 Z" fill="#3b82f6" stroke="white" strokeWidth="2" />
                 <text x="60" y="145" textAnchor="middle" className={styles.sectorText}>s</text>
            </g>

             {/* Actually simpler to just draw 3 separate paths that form a triangle */}
             
             {/* Top Pyramid */}
             <path 
                d="M100 5 L155 90 L45 90 Z" 
                fill="#ef4444" 
                stroke="white" 
                strokeWidth="3"
                className={`${styles.sector} ${selected === 'd' ? styles.active : ''}`}
                onClick={() => setSelected('d')} 
             />
             <text x="100" y="70" textAnchor="middle" className={styles.sectorText} pointerEvents="none">d</text>

             {/* Left Corner */}
             <path 
                d="M42 93 L97 93 L97 175 L0 175 Z" 
                fill="#3b82f6" 
                stroke="white" 
                strokeWidth="2"
             />
             
             {/* Top D */}
             <path 
                d="M100 5 L150 90 L50 90 Z" 
                fill="var(--color-primary)" 
                stroke="white" 
                strokeWidth="2"
                className={styles.sector}
                style={{fill: selected === 'd' ? '#2563eb' : '#93c5fd'}}
                onClick={() => setSelected('d')} 
             />
             <text x="100" y="65" textAnchor="middle" className={styles.sectorText}>D</text>

             {/* Bottom Left S - Interactive Area */}
             <path 
                d="M50 90 L100 90 L100 173 L2 173 Z"
                fill="var(--color-primary)" 
                stroke="white" 
                strokeWidth="2"
                className={styles.sector}
                style={{fill: selected === 's' ? '#2563eb' : '#93c5fd'}}
                onClick={() => setSelected('s')} 
             />
             <text x="50" y="145" textAnchor="middle" className={styles.sectorText}>S</text>

              {/* Bottom Right T */}
             <path 
                d="M102 90 L152 90 L198 173 L102 173 Z"
                fill="var(--color-primary)" 
                stroke="white" 
                strokeWidth="2"
                className={styles.sector}
                style={{fill: selected === 't' ? '#2563eb' : '#93c5fd'}}
                onClick={() => setSelected('t')} 
             />
             <text x="150" y="145" textAnchor="middle" className={styles.sectorText}>T</text>
             
             {/* Multiplication X */}
             <text x="100" y="160" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">×</text>
             {/* Division lines are the white borders */}
        </svg>
      </div>

      <div className={styles.output}>
        {selected ? (
            <>
                <div className={styles.formulaLabel}>{getLabel()}</div>
                <div className={styles.formulaMath}>{getFormula()}</div>
            </>
        ) : (
            <div className={styles.instruction}>Tap a letter to reveal the formula!</div>
        )}
      </div>
    </div>
  );
};

export default FormulaVisual;
