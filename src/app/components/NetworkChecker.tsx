'use client';

import { useActiveChain } from '@thirdweb-dev/react';

export default function NetworkChecker() {
  const chain = useActiveChain();

  return (
    <div
      style={{
        position: 'fixed',
        top: 20,
        right: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.85)',
        backdropFilter: 'blur(6px)',
        color: '#1e94a0',
        padding: '15px',
        borderRadius: '16px',
        fontFamily: 'monospace',
        fontSize: '14px',
        zIndex: 9999,
        boxShadow: '0 4px 12px rgba(30, 148, 160, 0.2)',
        minWidth: '220px',
        border: '1px solid rgba(255, 255, 255, 0.6)',
      }}
    >
      <div style={{ fontWeight: 'bold', marginBottom: '8px' }}>Thông tin mạng:</div>
      <div>Mạng: {chain?.name || 'Chưa kết nối'}</div>
      <div>Chain ID: {chain?.chainId || 'Không xác định'}</div>
    </div>
  );
}