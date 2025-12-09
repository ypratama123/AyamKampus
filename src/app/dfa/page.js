'use client';

import { useState, useEffect } from 'react';
import InputPanel from '@/components/InputPanel';
import StateVisualizer from '@/components/StateVisualizer';
import LogViewer from '@/components/LogViewer';
import SuccessModal from '@/components/SuccessModal';
import { 
  transition, 
  getInitialState, 
  isAcceptState, 
  isRejectState,
  SYMBOL_LABELS 
} from '@/lib/dfaMachine';
import styles from './dfa.module.css';

export default function DFAPage() {
  const [currentState, setCurrentState] = useState(getInitialState());
  const [log, setLog] = useState([]);
  const [sequenceNumber, setSequenceNumber] = useState(0);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleInput = (symbol) => {
    const result = transition(currentState, symbol);
    
    // Add log entry
    const newEntry = {
      sequence: sequenceNumber + 1,
      symbol: symbol,
      symbolLabel: SYMBOL_LABELS[symbol] || symbol,
      fromState: currentState,
      toState: result.nextState,
      timestamp: new Date().toISOString(),
      isValid: result.isValid,
    };
    
    const newLog = [...log, newEntry];
    setLog(newLog);
    setSequenceNumber(sequenceNumber + 1);
    setCurrentState(result.nextState);
    
    // Show success modal when reaching accept state
    if (isAcceptState(result.nextState)) {
      setTimeout(() => setShowSuccessModal(true), 500);
    }
  };

  const handleReset = () => {
    setCurrentState(getInitialState());
    setLog([]);
    setSequenceNumber(0);
    setShowSuccessModal(false);
  };

  const handleCloseModal = () => {
    setShowSuccessModal(false);
    handleReset();
  };

  const isTerminalState = isAcceptState(currentState) || isRejectState(currentState);

  // Keyboard navigation support
  useEffect(() => {
    const handleKeyPress = (event) => {
      const key = event.key.toLowerCase();
      
      // Handle a-j keys for input
      if (key >= 'a' && key <= 'j' && !isTerminalState) {
        handleInput(key);
      }
      
      // Handle 'r' key for reset
      if (key === 'r') {
        handleReset();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentState, log, sequenceNumber, isTerminalState]);

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>Simulator DFA Nasi Ayam Kampus</h1>
          <p className={styles.subtitle}>
            Simulasi Deterministic Finite Automata untuk pemesanan makanan
          </p>
          <p className={styles.keyboardHint}>
            💡 Tip: Gunakan keyboard A-J untuk input, R untuk reset
          </p>
        </header>

        <div className={styles.content}>
          <div className={styles.leftColumn}>
            <InputPanel
              currentState={currentState}
              onInput={handleInput}
              onReset={handleReset}
              disabled={isTerminalState}
            />
          </div>

          <div className={styles.middleColumn}>
            <StateVisualizer currentState={currentState} />
          </div>

          <div className={styles.rightColumn}>
            <LogViewer log={log} />
          </div>
        </div>

        {isAcceptState(currentState) && (
          <div className={styles.successMessage}>
            <span className={styles.successIcon}>✅</span>
            <span>Pesanan berhasil! Selamat menikmati Nasi Ayam Kampus Anda!</span>
          </div>
        )}

        {isRejectState(currentState) && (
          <div className={styles.errorMessage}>
            <span className={styles.errorIcon}>❌</span>
            <span>Input tidak valid. Silakan reset untuk memulai lagi.</span>
          </div>
        )}
      </div>

      {showSuccessModal && (
        <SuccessModal log={log} onClose={handleCloseModal} />
      )}
    </main>
  );
}
