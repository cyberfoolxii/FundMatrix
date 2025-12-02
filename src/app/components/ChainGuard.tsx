'use client';

import { useEffect } from 'react';
import { useSwitchChain } from '@thirdweb-dev/react';
import { Sepolia } from '@thirdweb-dev/chains';

export default function ChainGuard() {
  const switchChain = useSwitchChain();

  useEffect(() => {
    const ensureSepoliaChain = async () => {
      try {
        // Automatically switch to Sepolia network if not already on it
        await switchChain(Sepolia.chainId); // Use Sepolia's chainId (11155111)
      } catch (error) {
        console.error('Unable to switch to Sepolia network:', error);
      }
    };

    ensureSepoliaChain();
  }, [switchChain]);

  return null;
}