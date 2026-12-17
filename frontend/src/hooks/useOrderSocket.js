import { useEffect, useRef } from 'react';
import { io } from 'socket.io-client';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

export default function useOrderSocket({ onNew, onStatusChanged }) {
  const handlers = useRef({ onNew, onStatusChanged });

  useEffect(() => {
    handlers.current = { onNew, onStatusChanged };
  }, [onNew, onStatusChanged]);

  useEffect(() => {
    const socket = io(SOCKET_URL);

    socket.on('order:new', (order) => {
      handlers.current.onNew?.(order);
    });

    socket.on('order:statusChanged', (order) => {
      handlers.current.onStatusChanged?.(order);
    });

    return () => socket.disconnect();
  }, []);
}