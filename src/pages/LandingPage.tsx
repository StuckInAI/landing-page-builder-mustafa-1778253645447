import { useRef } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import ChatSection from '@/components/ChatSection';
import Footer from '@/components/Footer';
import styles from './LandingPage.module.css';

export default function LandingPage() {
  const chatRef = useRef<HTMLDivElement>(null);

  function scrollToChat() {
    chatRef.current?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <div className={styles.page}>
      <Navbar onTryCta={scrollToChat} />
      <Hero onTryCta={scrollToChat} />
      <Features />
      <div ref={chatRef}>
        <ChatSection />
      </div>
      <Footer />
    </div>
  );
}
