'use client';

import React, { useEffect, useState } from 'react';
import { useTopicStore } from '../store/useTopicStore';
import styles from './RewardNotification.module.css';

const RewardNotification = () => {
  const { lastReward } = useTopicStore();
  const [visible, setVisible] = useState(false);
  const [reward, setReward] = useState<{ amount: number; label: string } | null>(null);

  useEffect(() => {
    if (lastReward) {
      setReward(lastReward);
      setVisible(true);
      
      const timer = setTimeout(() => {
        setVisible(false);
      }, 2000); // Hide after 2 seconds

      return () => clearTimeout(timer);
    }
  }, [lastReward]);

  if (!visible || !reward) return null;

  return (
    <div className={styles.container}>
      <span style={{fontSize: '1.5rem'}}>💎</span>
      <span className={styles.xpAmount}>+{reward.amount}</span>
      <span className={styles.label}>{reward.label}</span>
      <span style={{fontSize: '1.5rem'}}>🎉</span>
    </div>
  );
};

export default RewardNotification;
