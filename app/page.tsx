'use client';

import { useAccount } from 'wagmi';
import { ConnectWallet } from '@coinbase/onchainkit/wallet';

export default function Home() {
  const { address } = useAccount();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gray-900 text-white">
      <h1 className="text-4xl font-bold mb-8">Farcaster Sharing Mini App</h1>
      <ConnectWallet className="mb-4" />
      {address ? (
        <div className="text-center">
          <p>Connected: {address}</p>
          <p className="mt-4">Share this on Farcaster:</p>
          <p className="mt-2">Post a frame with your address!</p>
          <a
            href="/api/frame"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block px-4 py-2 bg-blue-600 rounded hover:bg-blue-700"
          >
            View Share Frame
          </a>
        </div>
      ) : (
        <p>Connect your wallet to share.</p>
      )}
    </main>
  );
}
