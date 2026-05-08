import { Brain, Zap, Lock, Globe, Code2, MessageSquare } from 'lucide-react';
import styles from './Features.module.css';

type Feature = {
  icon: React.ReactNode;
  title: string;
  description: string;
};

const FEATURES: Feature[] = [
  {
    icon: <Brain size={28} />,
    title: 'Large Language Model',
    description: 'Powered by Zephyr-7B, a state-of-the-art open-source model fine-tuned for helpful conversations.',
  },
  {
    icon: <Zap size={28} />,
    title: 'Lightning Fast',
    description: 'Streaming responses powered by Hugging Face Inference API — no setup, no waiting.',
  },
  {
    icon: <Lock size={28} />,
    title: 'Privacy First',
    description: 'Your conversations stay in your browser. No accounts, no tracking, no data stored.',
  },
  {
    icon: <Globe size={28} />,
    title: 'Multilingual',
    description: 'Communicate in dozens of languages. The model understands and responds in your language.',
  },
  {
    icon: <Code2 size={28} />,
    title: 'Code Generation',
    description: 'Ask for code in any programming language. Get clean, working examples explained step-by-step.',
  },
  {
    icon: <MessageSquare size={28} />,
    title: 'Natural Conversations',
    description: 'Multi-turn dialogue with context. The AI remembers your conversation thread.',
  },
];

export default function Features() {
  return (
    <section className={styles.section} id="features">
      <div className={styles.inner}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>Why NexusAI</p>
          <h2 className={styles.title}>Everything you need from AI</h2>
          <p className={styles.subtitle}>
            No subscriptions, no API keys to juggle — just pure AI power accessible to everyone.
          </p>
        </div>

        <div className={styles.grid}>
          {FEATURES.map((feature) => (
            <div key={feature.title} className={styles.card}>
              <div className={styles.iconWrap}>
                {feature.icon}
              </div>
              <h3 className={styles.cardTitle}>{feature.title}</h3>
              <p className={styles.cardDesc}>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
