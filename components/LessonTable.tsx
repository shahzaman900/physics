'use client';

import React from 'react';
import styles from './LessonTable.module.css';

type LessonTableProps = {
  headers: string[];
  rows: (string | number)[][];
  caption?: string;
};

const LessonTable = ({ headers, rows, caption }: LessonTableProps) => {
  return (
    <div className={styles.container}>
      {caption && <div className={styles.caption}>{caption}</div>}
      <table className={styles.table}>
        <thead>
          <tr>
            {headers.map((header, index) => (
              <th key={index}>{header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) => (
                <td key={cellIndex}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LessonTable;
