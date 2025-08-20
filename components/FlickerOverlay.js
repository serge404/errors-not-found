'use client';

import { useEffect, useState } from 'react';

export default function FlickerOverlay() {
  const [opacity, setOpacity] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setOpacity(Math.random() < 0.1 ? Math.random() * 0.5 : 0);
    }, 100); // every 100ms, decide if we flicker

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        backgroundColor: 'white',
        opacity: opacity,
        mixBlendMode: 'difference',
        pointerEvents: 'none',
        zIndex: 10,
      }}
    />
  );
}