import { useState, useRef, useEffect } from 'react';
import { Send, Trash2, Bot, User, AlertCircle, Loader2 } from 'lucide-react';
import { useChat } from '@/hooks/useChat';
import styles from './ChatSection.module.css';

export default function ChatSection() {
  const { messages, loading, error, sendUserMessage, clearMessages, dismissError } = useChat();
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim() || loading) return;
    sendUserMessage(input);
    setInput('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e as unknown as React.FormEvent);
    }
  }

  function handleInput(e: React.ChangeEvent<HTMLTextAreaElement>) {
    setInput(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = Math.min(e.target.scrollHeight, 160) + 'px';
  }

  return (
    <section className={styles.section} id="chat">
      <div className={styles.inner}>
        <div className={styles.header}>
          <p className={styles.eyebrow}>Live Demo</p>
          <h2 className={styles.title}>Chat with NexusAI</h2>
          <p className={styles.subtitle}>
            Ask anything — the AI responds in real time using a free open-source LLM.
          </p>
        </div>

        <div className={styles.chatWrapper}>
          {/* Messages area */}
          <div className={styles.messages}>
            {messages.length === 0 && (
              <div className={styles.emptyState}>
                <Bot size={48} className={styles.emptyIcon} />
                <p className={styles.emptyTitle}>Ready to chat</p>
                <p className={styles.emptyDesc}>
                  Start a conversation below. Try asking for a poem, a code snippet, or any question!
                </p>
                <div className={styles.suggestions}>
                  {['Write a haiku about AI', 'Explain quantum computing simply', 'Give me a Python hello world'].map(s => (
                    <button
                      key={s}
                      className={styles.suggestion}
                      onClick={() => { sendUserMessage(s); }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((msg) => (
              <div key={msg.id} className={msg.role === 'user' ? styles.userRow : styles.aiRow}>
                <div className={msg.role === 'user' ? styles.userAvatar : styles.aiAvatar}>
                  {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                </div>
                <div className={msg.role === 'user' ? styles.userBubble : styles.aiBubble}>
                  <pre className={styles.messageText}>{msg.content}</pre>
                </div>
              </div>
            ))}

            {loading && (
              <div className={styles.aiRow}>
                <div className={styles.aiAvatar}>
                  <Bot size={16} />
                </div>
                <div className={styles.aiBubble}>
                  <div className={styles.typing}>
                    <Loader2 size={16} className={styles.spinner} />
                    <span>Thinking…</span>
                  </div>
                </div>
              </div>
            )}

            {error && (
              <div className={styles.errorBanner}>
                <AlertCircle size={16} />
                <span>{error}</span>
                <button onClick={dismissError} className={styles.dismissBtn}>✕</button>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Input area */}
          <form className={styles.inputArea} onSubmit={handleSubmit}>
            <div className={styles.inputRow}>
              <textarea
                ref={textareaRef}
                className={styles.textarea}
                value={input}
                onChange={handleInput}
                onKeyDown={handleKeyDown}
                placeholder="Ask NexusAI anything… (Enter to send, Shift+Enter for new line)"
                rows={1}
                disabled={loading}
              />
              <button
                type="submit"
                className={styles.sendBtn}
                disabled={!input.trim() || loading}
                aria-label="Send message"
              >
                <Send size={18} />
              </button>
            </div>
            <div className={styles.inputFooter}>
              <span className={styles.modelLabel}>Model: Zephyr-7B-Beta (Hugging Face)</span>
              {messages.length > 0 && (
                <button type="button" className={styles.clearBtn} onClick={clearMessages}>
                  <Trash2 size={14} />
                  Clear chat
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
