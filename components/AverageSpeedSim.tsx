'use client';

import React, { useState, useEffect, useRef } from 'react';
import styles from './AverageSpeedSim.module.css';

const TRACK_LENGTH_METERS = 100;

const AverageSpeedSim = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [distance, setDistance] = useState(0); // in meters
  const [instantSpeed, setInstantSpeed] = useState(0);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [userTargetSpeed, setUserTargetSpeed] = useState(5); // Default target 5 m/s

  const reqRef = useRef(0);
  const lastTimeRef = useRef(0);

  const startRun = () => {
    if (isRunning) return;
    setIsRunning(true);
    setDistance(0);
    setElapsedTime(0);
    setInstantSpeed(0);
    lastTimeRef.current = performance.now();
    reqRef.current = requestAnimationFrame(animate);
  };

  const stopRun = () => {
    setIsRunning(false);
    setInstantSpeed(0);
    cancelAnimationFrame(reqRef.current);
  };

  const animate = (time: number) => {
    const dt = (time - lastTimeRef.current) / 1000; // Delta time in seconds
    lastTimeRef.current = time;

    // Safety check for huge dt (tab switching)
    if (dt > 0.1) {
        reqRef.current = requestAnimationFrame(animate);
        return;
    }

    // Smoothly interpolate current speed towards user target speed
    // "Physics" feel: acceleration
    setInstantSpeed(prev => {
        const diff = userTargetSpeed - prev;
        const accel = 2.0; // max acceleration m/s^2
        const change = diff * dt * accel;
        return prev + change;
    });

    // Update state based on NEW speed
    setInstantSpeed(currentSpeed => {
        const moveDist = currentSpeed * dt;

        setDistance(prevDist => {
            const newDist = prevDist + moveDist;
            if (newDist >= TRACK_LENGTH_METERS) {
                setIsRunning(false);
                return TRACK_LENGTH_METERS;
            }
            return newDist;
        });
        
        return currentSpeed;
    });

    setElapsedTime(prev => prev + dt);

    if (distance < TRACK_LENGTH_METERS) {
        reqRef.current = requestAnimationFrame(animate);
    }
  };

  // Reset/Cleanup
  useEffect(() => {
    return () => cancelAnimationFrame(reqRef.current);
  }, []);

  const averageSpeed = elapsedTime > 0 ? (distance / elapsedTime) : 0.0;

  return (
    <div className={styles.container}>
      <div className={styles.title}>
        <span>⏱️</span> Instantaneous vs Average
      </div>

      <div className={styles.dashboard}>
        <div className={styles.meter}>
            <span className={styles.meterLabel}>Instantaneous Speed</span>
            <span className={styles.meterValue} style={{color: 'var(--color-primary)'}}>
                {instantSpeed.toFixed(1)} m/s
            </span>
            <small>(Current Speed)</small>
        </div>
        
        <div className={styles.meter}>
            <span className={styles.meterLabel}>Average Speed</span>
            <span className={styles.meterValue} style={{color: 'var(--color-text-title)'}}>
                {averageSpeed.toFixed(1)} m/s
            </span>
            <small>(Total Dist / Total Time)</small>
        </div>
      </div>

      <div className={styles.track}>
        {/* Render runner based on % of 100m */}
        <div className={styles.runner} style={{ left: `${Math.min((distance / TRACK_LENGTH_METERS) * 100, 90)}%` }}>🏃</div>
      </div>

      <div className={styles.controlsColumn}>
        <div className={styles.sliderGroup}>
             <label className={styles.sliderLabel}>Control Runner Speed: <strong>{userTargetSpeed} m/s</strong></label>
             <input 
                type="range" 
                min="0" 
                max="15" 
                step="1"
                value={userTargetSpeed}
                onChange={(e) => setUserTargetSpeed(Number(e.target.value))}
                className={styles.slider}
                disabled={!isRunning && distance >= TRACK_LENGTH_METERS} 
             />
             <small className={styles.hint}>Move the slider while running!</small>
        </div>

        <button 
            className={styles.runBtn} 
            onClick={distance >= TRACK_LENGTH_METERS ? startRun : (isRunning ? stopRun : startRun)}
        >
            {distance >= TRACK_LENGTH_METERS ? "Restart Run 🔄" : (isRunning ? "Stop 🛑" : "Start Run 🏁")}
        </button>
      </div>
    </div>
  );
};

export default AverageSpeedSim;
