'use client';

import { useEffect, useRef } from 'react';
import styles from './LogViewer.module.css';

/**
 * LogViewer Component
 * Displays chronological log of state transitions
 * 
 * @param {Object} props
 * @param {Array} props.log - Array of log entries
 */
export default function LogViewer({ log = [] }) {
  const logEndRef = useRef(null);
  
  // Ensure log is always an array
  const safeLog = Array.isArray(log) ? log : [];

  // Auto-scroll to latest entry
  useEffect(() => {
    if (logEndRef.current && logEndRef.current.scrollIntoView) {
      logEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [safeLog]);

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('id-ID', { 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit' 
    });
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>Log Transisi</h2>
        <p className={styles.subtitle}>
          Riwayat input dan perubahan state
        </p>
      </div>

      <div className={styles.logContainer}>
        {safeLog.length === 0 ? (
          <div className={styles.emptyState}>
            <span className={styles.emptyIcon}>📝</span>
            <p className={styles.emptyText}>Belum ada input</p>
            <p className={styles.emptySubtext}>
              Mulai dengan memilih simbol input
            </p>
          </div>
        ) : (
          <div className={styles.logList}>
            {safeLog.map((entry) => (
              <div
                key={entry.sequence}
                className={`${styles.logEntry} ${
                  !entry.isValid ? styles.invalid : ''
                }`}
              >
                <div className={styles.logHeader}>
                  <span className={styles.sequence}>#{entry.sequence}</span>
                  <span className={styles.timestamp}>
                    {formatTime(entry.timestamp)}
                  </span>
                </div>
                
                <div className={styles.logContent}>
                  <div className={styles.symbolInfo}>
                    <span className={styles.symbol}>{entry.symbol.toUpperCase()}</span>
                    <span className={styles.symbolLabel}>{entry.symbolLabel}</span>
                  </div>
                  
                  <div className={styles.transition}>
                    <span className={styles.state}>{entry.fromState}</span>
                    <span className={styles.arrow}>→</span>
                    <span className={styles.state}>{entry.toState}</span>
                  </div>
                </div>

                {!entry.isValid && (
                  <div className={styles.errorBadge}>
                    <span className={styles.errorIcon}>⚠</span>
                    <span>Input Tidak Valid</span>
                  </div>
                )}
              </div>
            ))}
            <div ref={logEndRef} />
          </div>
        )}
      </div>

      {safeLog.length > 0 && (
        <div className={styles.footer}>
          <span className={styles.count}>
            Total: {safeLog.length} transisi
          </span>
        </div>
      )}
    </div>
  );
}
