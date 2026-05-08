import { Zap, Github, Twitter } from 'lucide-react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer} id="about">
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className={styles.logo}>
              <Zap size={20} className={styles.logoIcon} />
              <span>NexusAI</span>
            </div>
            <p className={styles.tagline}>
              Bringing open-source AI to everyone — no barriers, no cost.
            </p>
            <div className={styles.socials}>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github size={18} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          <div className={styles.cols}>
            <div className={styles.col}>
              <h4 className={styles.colTitle}>Product</h4>
              <a href="#features">Features</a>
              <a href="#chat">Chat Demo</a>
              <a href="#">API Docs</a>
            </div>
            <div className={styles.col}>
              <h4 className={styles.colTitle}>Technology</h4>
              <a href="https://huggingface.co" target="_blank" rel="noopener noreferrer">Hugging Face</a>
              <a href="https://huggingface.co/HuggingFaceH4/zephyr-7b-beta" target="_blank" rel="noopener noreferrer">Zephyr-7B</a>
              <a href="https://vitejs.dev" target="_blank" rel="noopener noreferrer">Vite + React</a>
            </div>
            <div className={styles.col}>
              <h4 className={styles.colTitle}>Company</h4>
              <a href="#">About</a>
              <a href="#">Privacy</a>
              <a href="#">Terms</a>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>© {new Date().getFullYear()} NexusAI. Open source and free to use.</p>
          <p className={styles.credit}>
            AI powered by <a href="https://huggingface.co" target="_blank" rel="noopener noreferrer">Hugging Face</a> Inference API
          </p>
        </div>
      </div>
    </footer>
  );
}
