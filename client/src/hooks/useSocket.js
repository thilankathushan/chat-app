import { useEffect, useRef, useState, useCallback } from 'react';
import { io } from 'socket.io-client';

const SERVER_URL = 'http://localhost:4000';

export function useSocket() {
  const socketRef    = useRef(null);
  const [connected,  setConnected]  = useState(false);
  const [messages,   setMessages]   = useState([]);
  const [users,      setUsers]      = useState([]);
  const [typingUsers,setTypingUsers]= useState([]);
  const [currentRoom,setCurrentRoom]= useState(null);
  const [joined,     setJoined]     = useState(false);

  // ─────────────────────────────────────────
  // CONNECT — create the socket connection
  // This runs once when the hook first mounts
  // ─────────────────────────────────────────
  useEffect(() => {
    const socket = io(SERVER_URL, {
      transports: ['websocket', 'polling']
    });

    socketRef.current = socket;

    socket.on('connect', () => {
      console.log('Connected to server:', socket.id);
      setConnected(true);
    });

    socket.on('disconnect', () => {
      console.log('Disconnected from server');
      setConnected(false);
      setJoined(false);
    });

    // Server sends last 50 messages when joining
    socket.on('room_history', (history) => {
      setMessages(history);
    });

    // A new message arrives
    socket.on('new_message', (message) => {
      setMessages(prev => [...prev, message]);
    });

    // Updated list of users in the room
    socket.on('room_users', (roomUsers) => {
      setUsers(roomUsers);
    });

    // Confirmed we've joined a room
    socket.on('joined_room', ({ room }) => {
      setCurrentRoom(room);
      setJoined(true);
    });

    // Typing indicators
    socket.on('user_typing', ({ username }) => {
      setTypingUsers(prev =>
        prev.includes(username) ? prev : [...prev, username]
      );
    });

    socket.on('user_stopped_typing', ({ username }) => {
      setTypingUsers(prev => prev.filter(u => u !== username));
    });

    // Cleanup on unmount
    return () => {
      socket.disconnect();
    };
  }, []);

  // ─────────────────────────────────────────
  // ACTIONS — these are the functions
  // components call to interact with the server
  // ─────────────────────────────────────────
  const joinRoom = useCallback((username, room) => {
    if (!socketRef.current) return;
    setMessages([]); // clear messages when switching rooms
    socketRef.current.emit('join_room', { username, room });
  }, []);

  const sendMessage = useCallback((text) => {
    if (!socketRef.current || !text.trim()) return;
    socketRef.current.emit('send_message', { text });
  }, []);

  const startTyping = useCallback(() => {
    socketRef.current?.emit('typing_start');
  }, []);

  const stopTyping = useCallback(() => {
    socketRef.current?.emit('typing_stop');
  }, []);

  return {
    connected,
    joined,
    currentRoom,
    messages,
    users,
    typingUsers,
    joinRoom,
    sendMessage,
    startTyping,
    stopTyping
  };
}