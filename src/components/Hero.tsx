import { Sparkles, ArrowRight } from 'lucide-react';
import styles from './Hero.module.css';

type HeroProps = {
  onTryCta: () => void;
};

export default function Hero({ onTryCta }: HeroProps) {
  return (
    <section className={styles.hero}>
      <div className={styles.glow} />
      <div className={styles.grid} />

      <div className={styles.content}>
        <div className={styles.badge}>
          <Sparkles size={14} />
          <span>Powered by Open-Source AI</span>
        </div>

        <h1 className={styles.title}>
          Intelligence,
          <br />
          <span className={styles.highlight}>Unleashed.</span>
        </h1>

        <p className={styles.subtitle}>
          NexusAI brings cutting-edge large language model technology directly
          to you — completely free, no sign-up required. Ask anything, create
          anything.
        </p>

        <div className={styles.actions}>
          <button className={styles.primaryBtn} onClick={onTryCta}>
            Start Chatting
            <ArrowRight size={18} />
          </button>
          <a href="#features" className={styles.secondaryBtn}>
            Explore Features
          </a>
        </div>

        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statNum}>7B+</span>
            <span className={styles.statLabel}>Parameters</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>Free</span>
            <span className={styles.statLabel}>No Credit Card</span>
          </div>
          <div className={styles.divider} />
          <div className={styles.stat}>
            <span className={styles.statNum}>Fast</span>
            <span className={styles.statLabel}>Real-Time Answers</span>
          </div>
        </div>
      </div>

      <div className={styles.visual}>
        <div className={styles.orb} />
        <div className={styles.orbInner} />
        <div className={styles.orbCore} />
        <div className={styles.ring1} />
        <div className={styles.ring2} />
      </div>
    </section>
  );
}
