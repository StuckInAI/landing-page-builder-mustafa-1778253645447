import { useState } from 'react';
import { Zap, Menu, X } from 'lucide-react';
import styles from './Navbar.module.css';

type NavbarProps = {
  onTryCta: () => void;
};

export default function Navbar({ onTryCta }: NavbarProps) {
  const [open, setOpen] = useState(false);

  return (
    <nav className={styles.nav}>
      <div className={styles.inner}>
        <div className={styles.logo}>
          <Zap size={22} className={styles.logoIcon} />
          <span>NexusAI</span>
        </div>

        <ul className={styles.links}>
          <li><a href="#features">Features</a></li>
          <li><a href="#chat">Chat</a></li>
          <li><a href="#about">About</a></li>
        </ul>

        <button className={styles.ctaBtn} onClick={onTryCta}>
          Try Free
        </button>

        <button className={styles.menuBtn} onClick={() => setOpen(o => !o)} aria-label="Toggle menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className={styles.mobileMenu}>
          <a href="#features" onClick={() => setOpen(false)}>Features</a>
          <a href="#chat" onClick={() => setOpen(false)}>Chat</a>
          <a href="#about" onClick={() => setOpen(false)}>About</a>
          <button className={styles.ctaBtn} onClick={() => { setOpen(false); onTryCta(); }}>Try Free</button>
        </div>
      )}
    </nav>
  );
}
