'use client';

import React from 'react';
import styles from './Sidebar.module.css';
import { topics } from '../data/topics';
import { useTopicStore } from '../store/useTopicStore';

const Sidebar = () => {
  const { selectedSubtopicId, setSelectedTopic } = useTopicStore();

  return (
    <aside className={styles.sidebar}>
      <h1 className={styles.title}>Physics Explorer</h1>
      <nav>
        {topics.map((topic) => (
          <div key={topic.id} className={styles.topicGroup}>
            <div className={styles.topicTitle}>{topic.title}</div>
            <ul className={styles.subtopicList}>
              {topic.subtopics.map((subtopic) => (
                <li
                  key={subtopic.id}
                  className={`${styles.subtopicItem} ${
                    selectedSubtopicId === subtopic.id ? styles.active : ''
                  }`}
                  onClick={() => setSelectedTopic(topic.id, subtopic.id)}
                >
                  {subtopic.title}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
