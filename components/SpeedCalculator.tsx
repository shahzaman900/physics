'use client';

import React, { useState } from 'react';
import styles from './SpeedCalculator.module.css';
import { Button } from './Button';

const SpeedCalculator = () => {
  const [distance, setDistance] = useState('');
  const [time, setTime] = useState('');
  const [result, setResult] = useState<number | null>(null);

  const handleCalculate = () => {
    const d = parseFloat(distance);
    const t = parseFloat(time);

    if (!isNaN(d) && !isNaN(t) && t !== 0) {
      // Result to 2 decimal places
      setResult(Math.round((d / t) * 100) / 100);
    } else {
      setResult(null);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.title}>
        <span className={styles.icon}>🧮</span>
        Speed Calculator
      </div>

      <div className={styles.inputGroup}>
        <div className={styles.field}>
          <label className={styles.label}>Distance (m)</label>
          <input
            type="number"
            className={styles.input}
            placeholder="Enter d"
            value={distance}
            onChange={(e) => setDistance(e.target.value)}
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Time (s)</label>
          <input
            type="number"
            className={styles.input}
            placeholder="Enter t"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />
        </div>
      </div>

      <Button className={styles.calculateBtn} onClick={handleCalculate}>
        Calculate Result
      </Button>

      {result !== null && (
        <div className={styles.resultArea}>
          <span className={styles.resultLabel}>Calculated Speed</span>
          <div className={styles.resultValue}>{result} m/s</div>
        </div>
      )}
    </div>
  );
};

export default SpeedCalculator;
