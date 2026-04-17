import { useEffect, useRef } from 'react';

function formatTime(iso) {
  return new Date(iso).toLocaleTimeString('en-US', {
    hour: '2-digit', minute: '2-digit'
  });
}

function getColor(username) {
  const colors = ['#7F77DD','#5DCAA5','#E8B84B','#F0997B','#ED93B1','#85B7EB'];
  let hash = 0;
  for (let i = 0; i < username.length; i++) {
    hash = username.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
}

export default function MessageList({ messages, typingUsers, currentUsername }) {
  const bottomRef = useRef(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typingUsers]);

  return (
    <div style={{
      flex: 1, overflowY: 'auto',
      padding: '1rem', display: 'flex',
      flexDirection: 'column', gap: 2
    }}>
      {messages.map((msg, i) => {
        const isSystem = msg.type === 'system';
        const isMine   = msg.username === currentUsername;
        const prevMsg  = messages[i - 1];
        const showName = !isSystem && (!prevMsg ||
          prevMsg.username !== msg.username || prevMsg.type === 'system');

        if (isSystem) {
          return (
            <div key={msg.id} style={{
              textAlign: 'center', padding: '4px 0', margin: '4px 0'
            }}>
              <span style={{
                fontSize: 11, color: 'var(--system)',
                background: 'rgba(93,202,165,0.1)',
                padding: '2px 10px', borderRadius: 20
              }}>
                {msg.text}
              </span>
            </div>
          );
        }

        return (
          <div key={msg.id} style={{
            marginTop: showName ? 12 : 2
          }}>
            {showName && (
              <div style={{
                display: 'flex', alignItems: 'baseline',
                gap: 8, marginBottom: 2
              }}>
                <span style={{
                  fontSize: 13, fontWeight: 600,
                  color: isMine ? 'var(--accent)' : getColor(msg.username)
                }}>
                  {isMine ? 'You' : msg.username}
                </span>
                <span style={{ fontSize: 10, color: 'var(--text2)' }}>
                  {formatTime(msg.timestamp)}
                </span>
              </div>
            )}
            <p style={{
              fontSize: 14, color: 'var(--text)',
              lineHeight: 1.5, wordBreak: 'break-word',
              paddingLeft: 0
            }}>
              {msg.text}
            </p>
          </div>
        );
      })}

      {/* Typing indicator */}
      {typingUsers.length > 0 && (
        <div style={{ padding: '4px 0', marginTop: 4 }}>
          <p style={{ fontSize: 12, color: 'var(--text2)', fontStyle: 'italic' }}>
            {typingUsers.join(', ')}
            {typingUsers.length === 1 ? ' is' : ' are'} typing...
          </p>
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  );
}