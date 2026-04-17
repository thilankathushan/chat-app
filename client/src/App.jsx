import { useState } from 'react';
import Chat from './components/Chat';

export default function App() {
  const [username,  setUsername]  = useState('');
  const [input,     setInput]     = useState('');
  const [error,     setError]     = useState('');

  function handleJoin(e) {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) {
      setError('Please enter a username');
      return;
    }
    if (trimmed.length < 2) {
      setError('Username must be at least 2 characters');
      return;
    }
    if (trimmed.length > 20) {
      setError('Username must be 20 characters or less');
      return;
    }
    setUsername(trimmed);
  }

  if (username) return <Chat username={username} />;

  return (
    <div style={{
      height: '100vh', display: 'flex',
      alignItems: 'center', justifyContent: 'center',
      background: 'var(--bg)'
    }}>
      <div style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 16, padding: '2.5rem 2rem',
        width: '100%', maxWidth: 380
      }}>
        <h1 style={{
          fontSize: '1.5rem', fontWeight: 700,
          color: 'var(--accent)', marginBottom: 6
        }}>
          ChatApp
        </h1>
        <p style={{
          fontSize: 14, color: 'var(--text2)', marginBottom: '1.75rem'
        }}>
          Real-time chat with rooms and typing indicators
        </p>

        <form onSubmit={handleJoin}>
          <label style={{
            fontSize: 12, color: 'var(--text2)',
            display: 'block', marginBottom: 6,
            textTransform: 'uppercase', letterSpacing: '0.05em'
          }}>
            Your username
          </label>
          <input
            value={input}
            onChange={e => { setInput(e.target.value); setError(''); }}
            placeholder="Enter a username..."
            maxLength={20}
            autoFocus
            style={{
              width: '100%',
              background: 'var(--surface2)',
              border: `1px solid ${error ? '#E24B4A' : 'var(--border)'}`,
              borderRadius: 8, padding: '0.75rem 1rem',
              fontSize: 15, color: 'var(--text)',
              outline: 'none', marginBottom: error ? 6 : 16,
              transition: 'border-color 0.15s'
            }}
            onFocus={e => !error && (e.target.style.borderColor = 'var(--accent)')}
            onBlur={e => !error && (e.target.style.borderColor = 'var(--border)')}
          />
          {error && (
            <p style={{
              fontSize: 12, color: '#E24B4A', marginBottom: 12
            }}>
              {error}
            </p>
          )}
          <button
            type="submit"
            style={{
              width: '100%', background: 'var(--accent)',
              color: '#fff', border: 'none',
              borderRadius: 8, padding: '0.75rem',
              fontSize: 15, fontWeight: 600,
              transition: 'opacity 0.15s'
            }}
            onMouseEnter={e => e.target.style.opacity = '0.85'}
            onMouseLeave={e => e.target.style.opacity = '1'}
          >
            Join chat
          </button>
        </form>

        <div style={{
          marginTop: '1.5rem', padding: '0.85rem',
          background: 'var(--surface2)', borderRadius: 8
        }}>
          <p style={{ fontSize: 12, color: 'var(--text2)', lineHeight: 1.6 }}>
            3 rooms available: General, Tech, Random.
            Open multiple browser tabs to test real-time messaging.
          </p>
        </div>
      </div>
    </div>
  );
}