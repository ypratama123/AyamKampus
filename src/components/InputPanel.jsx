'use client';

import { SYMBOLS, SYMBOL_LABELS } from '@/lib/dfaMachine';
import styles from './InputPanel.module.css';

/**
 * InputPanel Component
 * Renders input buttons for DFA symbols and reset button
 * 
 * @param {Object} props
 * @param {string} props.currentState - Current DFA state
 * @param {Function} props.onInput - Callback when input button is clicked
 * @param {Function} props.onReset - Callback when reset button is clicked
 * @param {boolean} props.disabled - Whether input buttons should be disabled
 */
export default function InputPanel({ currentState, onInput, onReset, disabled }) {
  const symbols = Object.values(SYMBOLS);

  const handleInputClick = (symbol) => {
    if (!disabled && onInput) {
      onInput(symbol);
    }
  };

  const handleResetClick = () => {
    if (onReset) {
      onReset();
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>Panel Input</h2>
        <p className={styles.subtitle}>
          Pilih simbol untuk melakukan transisi state
        </p>
      </div>

      <div className={styles.inputGrid}>
        {symbols.map((symbol) => (
          <button
            key={symbol}
            className={`${styles.inputButton} ${disabled ? styles.disabled : ''}`}
            onClick={() => handleInputClick(symbol)}
            disabled={disabled}
            aria-label={`Input ${SYMBOL_LABELS[symbol]}`}
          >
            <span className={styles.symbol}>{symbol.toUpperCase()}</span>
            <span className={styles.label}>{SYMBOL_LABELS[symbol]}</span>
          </button>
        ))}
      </div>

      <div className={styles.resetContainer}>
        <button
          className={styles.resetButton}
          onClick={handleResetClick}
          aria-label="Reset simulasi"
        >
          <span className={styles.resetIcon}>↻</span>
          <span>Reset</span>
        </button>
      </div>

      <div className={styles.info}>
        <p className={styles.currentState}>
          State saat ini: <strong>{currentState}</strong>
        </p>
      </div>
    </div>
  );
}
