'use client';

import { useEffect, useState } from 'react';

export default function TearingOverlay() {
  const [tears, setTears] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const newTears = Array.from({ length: Math.floor(Math.random() * 5) + 1 }, () => ({
        top: Math.random() * window.innerHeight,
        height: Math.random() * 10 + 2, // between 2px and 12px tall
        shift: (Math.random() - 0.5) * 40, // shift -20px to +20px
      }));
      setTears(newTears);

      // Clear after short time
      setTimeout(() => setTears([]), 100);
    }, 800); // every 800ms trigger

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {tears.map((tear, index) => (
        <div
          key={index}
          style={{
            position: 'fixed',
            top: tear.top,
            left: tear.shift,
            width: '100%',
            height: tear.height,
            background: 'rgba(255,255,255,0.05)',
            mixBlendMode: 'difference',
            pointerEvents: 'none',
            zIndex: 15,
            transition: 'left 0.1s ease',
          }}
        />
      ))}
    </>
  );
}