import { useState } from 'react';
import { useSocket } from '../hooks/useSocket';
import RoomList     from './RoomList';
import MessageList  from './MessageList';
import MessageInput from './MessageInput';
import UserList     from './UserList';

export default function Chat({ username }) {
  const {
    connected, joined, currentRoom,
    messages, users, typingUsers,
    joinRoom, sendMessage, startTyping, stopTyping
  } = useSocket();

  const [hasJoined, setHasJoined] = useState(false);

  function handleJoinRoom(room) {
    joinRoom(username, room);
    setHasJoined(true);
  }

  const roomLabel = currentRoom
    ? currentRoom.charAt(0).toUpperCase() + currentRoom.slice(1)
    : '';

  return (
    <div style={{ display: 'flex', height: '100vh' }}>

      <RoomList
        currentRoom={currentRoom}
        onJoin={handleJoinRoom}
        userCount={users.length}
      />

      <div style={{
        flex: 1, display: 'flex',
        flexDirection: 'column', overflow: 'hidden'
      }}>
        {/* Header */}
        <div style={{
          padding: '0.85rem 1rem',
          borderBottom: '1px solid var(--border)',
          background: 'var(--surface)',
          display: 'flex', alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {joined && (
              <p style={{ fontSize: 15, fontWeight: 600 }}>
                # {roomLabel}
              </p>
            )}
            {!joined && (
              <p style={{ fontSize: 14, color: 'var(--text2)' }}>
                Select a room to start chatting
              </p>
            )}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{
              width: 8, height: 8, borderRadius: '50%',
              background: connected ? 'var(--system)' : '#E24B4A'
            }}/>
            <p style={{ fontSize: 12, color: 'var(--text2)' }}>
              {connected ? 'Connected' : 'Disconnected'}
            </p>
            <p style={{
              fontSize: 12, color: 'var(--accent)',
              marginLeft: 8, fontWeight: 500
            }}>
              {username}
            </p>
          </div>
        </div>

        {/* Messages */}
        {!hasJoined ? (
          <div style={{
            flex: 1, display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            flexDirection: 'column', gap: 12
          }}>
            <p style={{ fontSize: 16, color: 'var(--text2)' }}>
              Pick a room from the sidebar to get started
            </p>
          </div>
        ) : (
          <MessageList
            messages={messages}
            typingUsers={typingUsers}
            currentUsername={username}
          />
        )}

        {/* Input */}
        <MessageInput
          onSend={sendMessage}
          onTypingStart={startTyping}
          onTypingStop={stopTyping}
          disabled={!joined}
        />
      </div>

      {joined && (
        <UserList users={users} currentUsername={username} />
      )}
    </div>
  );
}