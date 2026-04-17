import { useState, useRef, useCallback } from 'react';

export default function MessageInput({ onSend, onTypingStart, onTypingStop, disabled }) {
  const [text,     setText]     = useState('');
  const typingRef  = useRef(false);
  const timeoutRef = useRef(null);

  // Debounce typing indicator — stop after 1.5s of no input
  const handleChange = useCallback((e) => {
    setText(e.target.value);

    if (!typingRef.current) {
      typingRef.current = true;
      onTypingStart();
    }

    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      typingRef.current = false;
      onTypingStop();
    }, 1500);
  }, [onTypingStart, onTypingStop]);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    if (!text.trim() || disabled) return;

    onSend(text);
    setText('');

    // Stop typing indicator on send
    clearTimeout(timeoutRef.current);
    if (typingRef.current) {
      typingRef.current = false;
      onTypingStop();
    }
  }, [text, disabled, onSend, onTypingStop]);

  return (
    <div style={{
      padding: '0.75rem 1rem',
      borderTop: '1px solid var(--border)',
      background: 'var(--surface)'
    }}>
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 8 }}>
        <input
          value={text}
          onChange={handleChange}
          placeholder={disabled ? 'Join a room to chat...' : 'Message...'}
          disabled={disabled}
          maxLength={500}
          autoComplete="off"
          style={{
            flex: 1,
            background: 'var(--surface2)',
            border: '1px solid var(--border)',
            borderRadius: 8, padding: '0.65rem 1rem',
            fontSize: 14, color: 'var(--text)',
            outline: 'none', transition: 'border-color 0.15s'
          }}
          onFocus={e => e.target.style.borderColor = 'var(--accent)'}
          onBlur={e => e.target.style.borderColor = 'var(--border)'}
        />
        <button
          type="submit"
          disabled={!text.trim() || disabled}
          style={{
            background: text.trim() && !disabled ? 'var(--accent)' : 'var(--surface3)',
            color: text.trim() && !disabled ? '#fff' : 'var(--text2)',
            border: 'none', borderRadius: 8,
            padding: '0 1.25rem', fontSize: 14,
            fontWeight: 500, transition: 'all 0.15s'
          }}
        >
          Send
        </button>
      </form>
      <p style={{
        fontSize: 10, color: 'var(--text2)',
        marginTop: 4, textAlign: 'right'
      }}>
        {text.length}/500
      </p>
    </div>
  );
}