'use client';

import React, { useState, useEffect } from 'react';

/**
 * HydrationGuard: Prevents hydration mismatch by deferring children render
 * until after the client has mounted and Zustand's persisted state has loaded.
 * 
 * Without this, Next.js SSR renders with Zustand default values (e.g. currentNodeId="S"),
 * but the client immediately hydrates with localStorage values (e.g. currentNodeId="C1"),
 * causing a React hydration error that breaks the entire page including CSS.
 */
export const HydrationGuard: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  if (!hasMounted) {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100vh',
          width: '100vw',
          backgroundColor: '#0a0b10',
          color: '#c77dff',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
        className="flex items-center justify-center h-screen w-screen bg-[#0a0b10]"
      >
        <div
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}
          className="flex flex-col items-center gap-4 animate-pulse"
        >
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '16px',
              background: 'linear-gradient(135deg, #9d4edd, #5a189a)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 30px rgba(157,78,221,0.6)',
            }}
            className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#9d4edd] to-[#5a189a] flex items-center justify-center shadow-[0_0_30px_rgba(157,78,221,0.6)]"
          >
            <span style={{ color: '#ffd166', fontSize: '20px' }} className="text-[#ffd166] text-xl">✦</span>
          </div>
          <span
            style={{
              color: '#c77dff',
              fontWeight: 700,
              fontSize: '14px',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}
            className="text-[#c77dff] font-serif font-bold text-sm tracking-widest uppercase"
          >
            Carregando Painel do Mestre...
          </span>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
