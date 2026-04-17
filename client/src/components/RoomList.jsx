const ROOMS = [
  { id: 'general', label: 'General',  desc: 'Main chat'     },
  { id: 'tech',    label: 'Tech',     desc: 'Dev talk'      },
  { id: 'random',  label: 'Random',   desc: 'Anything goes' },
];

export default function RoomList({ currentRoom, onJoin, userCount }) {
  return (
    <div style={{
      width: 200, borderRight: '1px solid var(--border)',
      display: 'flex', flexDirection: 'column',
      background: 'var(--surface)'
    }}>
      <div style={{ padding: '1rem', borderBottom: '1px solid var(--border)' }}>
        <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--accent)' }}>
          ChatApp
        </p>
        <p style={{ fontSize: 11, color: 'var(--text2)', marginTop: 2 }}>
          {userCount} online
        </p>
      </div>

      <div style={{ padding: '0.5rem' }}>
        <p style={{
          fontSize: 10, color: 'var(--text2)', fontWeight: 600,
          letterSpacing: '0.08em', padding: '8px 8px 4px',
          textTransform: 'uppercase'
        }}>
          Rooms
        </p>
        {ROOMS.map(room => (
          <button
            key={room.id}
            onClick={() => onJoin(room.id)}
            style={{
              width: '100%', textAlign: 'left',
              background: currentRoom === room.id
                ? 'var(--accent-dim)' : 'transparent',
              border: 'none',
              borderRadius: 8, padding: '8px 10px',
              marginBottom: 2, transition: 'background 0.15s'
            }}
          >
            <p style={{
              fontSize: 13, fontWeight: 500,
              color: currentRoom === room.id ? 'var(--accent)' : 'var(--text)'
            }}>
              # {room.label}
            </p>
            <p style={{ fontSize: 11, color: 'var(--text2)' }}>{room.desc}</p>
          </button>
        ))}
      </div>
    </div>
  );
}