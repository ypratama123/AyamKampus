'use client';

import { useEffect } from 'react';
import styles from './SuccessModal.module.css';

/**
 * SuccessModal Component
 * Displays success message when order is complete
 * 
 * @param {Object} props
 * @param {Array} props.log - Order log to extract choices
 * @param {Function} props.onClose - Callback to close modal
 */
export default function SuccessModal({ log, onClose }) {
  // Extract order details from log
  const getOrderSummary = () => {
    const summary = {
      ayam: null,
      sambal: null,
      minuman: null,
    };

    log.forEach((entry) => {
      if (entry.symbol === 'b') summary.ayam = 'Ayam Goreng';
      if (entry.symbol === 'c') summary.ayam = 'Ayam Bakar';
      if (entry.symbol === 'd') summary.sambal = 'Sambal Merah';
      if (entry.symbol === 'e') summary.sambal = 'Sambal Hijau';
      if (entry.symbol === 'f') summary.sambal = 'Sambal Rawit';
      if (entry.symbol === 'g') summary.minuman = 'Es Teh';
      if (entry.symbol === 'h') summary.minuman = 'Air Mineral';
      if (entry.symbol === 'i') summary.minuman = 'Es Jeruk';
    });

    return summary;
  };

  const order = getOrderSummary();

  // Close on Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <div className={styles.iconContainer}>
            <span className={styles.successIcon}>🎉</span>
          </div>
          <h2 className={styles.title}>Pesanan Berhasil!</h2>
          <p className={styles.subtitle}>
            Terima kasih telah memesan Nasi Ayam Kampus
          </p>
        </div>

        <div className={styles.orderSummary}>
          <h3 className={styles.summaryTitle}>Ringkasan Pesanan Anda:</h3>
          
          <div className={styles.orderItems}>
            <div className={styles.orderItem}>
              <span className={styles.itemIcon}>🍗</span>
              <div className={styles.itemDetails}>
                <span className={styles.itemLabel}>Ayam</span>
                <span className={styles.itemValue}>{order.ayam}</span>
              </div>
            </div>

            <div className={styles.orderItem}>
              <span className={styles.itemIcon}>🌶️</span>
              <div className={styles.itemDetails}>
                <span className={styles.itemLabel}>Sambal</span>
                <span className={styles.itemValue}>{order.sambal}</span>
              </div>
            </div>

            <div className={styles.orderItem}>
              <span className={styles.itemIcon}>🥤</span>
              <div className={styles.itemDetails}>
                <span className={styles.itemLabel}>Minuman</span>
                <span className={styles.itemValue}>{order.minuman}</span>
              </div>
            </div>
          </div>

          <div className={styles.totalSteps}>
            <span className={styles.stepsLabel}>Total Langkah:</span>
            <span className={styles.stepsValue}>{log.length} transisi</span>
          </div>
        </div>

        <div className={styles.actions}>
          <button className={styles.newOrderButton} onClick={onClose}>
            <span>🔄</span>
            <span>Pesan Lagi</span>
          </button>
        </div>

        <p className={styles.hint}>
          Tekan ESC atau klik di luar untuk menutup
        </p>
      </div>
    </div>
  );
}
