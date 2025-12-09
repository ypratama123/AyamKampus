import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <h1 className={styles.title}>
          DFA Nasi Ayam Kampus Simulator
        </h1>
        
        <p className={styles.description}>
          Selamat datang di simulator Deterministic Finite Automata (DFA) 
          untuk proses pemesanan Nasi Ayam Kampus. Aplikasi ini membantu 
          Anda memahami konsep DFA melalui simulasi interaktif.
        </p>
        
        <div className={styles.features}>
          <div className={styles.feature}>
            <h3>🎯 Interaktif</h3>
            <p>Masukkan simbol satu per satu dan lihat perubahan state secara real-time</p>
          </div>
          
          <div className={styles.feature}>
            <h3>📊 Visual</h3>
            <p>Diagram DFA yang jelas dengan highlight state aktif</p>
          </div>
          
          <div className={styles.feature}>
            <h3>📝 Log Lengkap</h3>
            <p>Lacak setiap transisi dan input yang Anda masukkan</p>
          </div>
        </div>
        
        <Link href="/dfa" className={styles.button}>
          Mulai Simulasi
        </Link>
      </div>
    </main>
  );
}
