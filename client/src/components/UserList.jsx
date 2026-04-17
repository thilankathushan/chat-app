export default function UserList({ users, currentUsername }) {
  return (
    <div style={{
      width: 160, borderLeft: '1px solid var(--border)',
      background: 'var(--surface)', padding: '0.75rem 0.5rem',
      overflowY: 'auto'
    }}>
      <p style={{
        fontSize: 10, color: 'var(--text2)', fontWeight: 600,
        letterSpacing: '0.08em', padding: '0 8px 8px',
        textTransform: 'uppercase'
      }}>
        Online — {users.length}
      </p>
      {users.map(user => (
        <div key={user.socketId} style={{
          display: 'flex', alignItems: 'center',
          gap: 8, padding: '5px 8px', borderRadius: 6
        }}>
          <div style={{
            width: 7, height: 7, borderRadius: '50%',
            background: 'var(--system)', flexShrink: 0
          }}/>
          <p style={{
            fontSize: 12,
            color: user.username === currentUsername
              ? 'var(--accent)' : 'var(--text)',
            fontWeight: user.username === currentUsername ? 500 : 400,
            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap'
          }}>
            {user.username}
            {user.username === currentUsername && ' (you)'}
          </p>
        </div>
      ))}
    </div>
  );
}