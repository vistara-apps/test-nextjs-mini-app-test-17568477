'use client';

import { useState, useEffect } from 'react';
import { useAccount } from 'wagmi';
import { ConnectWallet } from '@coinbase/onchainkit/wallet';
import { useQuery } from '@tanstack/react-query';

// Define types for user profile and share data
interface UserProfile {
  address: string;
  created_at: string;
  shares: number;
  interactions: number;
  last_seen?: string;
  last_share?: string;
}

interface ShareData {
  id: string;
  address: string;
  content: string;
  options: Record<string, any>;
  created_at: string;
  frame_url: string;
}

export default function Home() {
  const { address, isConnected } = useAccount();
  const [shareContent, setShareContent] = useState('');
  const [isCreatingShare, setIsCreatingShare] = useState(false);
  const [shareResult, setShareResult] = useState<ShareData | null>(null);
  const [activeTab, setActiveTab] = useState('share');

  // Fetch user profile when connected
  const { data: userProfile, isLoading: isLoadingProfile, refetch: refetchProfile } = useQuery<UserProfile>({
    queryKey: ['userProfile', address],
    queryFn: async () => {
      if (!address) return null;
      const response = await fetch(`/api/user/profile?address=${address}`);
      if (!response.ok) throw new Error('Failed to fetch profile');
      return response.json();
    },
    enabled: !!address,
  });

  // Update profile when connected
  useEffect(() => {
    if (address) {
      const updateProfile = async () => {
        try {
          await fetch('/api/user/profile', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ address }),
          });
          refetchProfile();
        } catch (error) {
          console.error('Error updating profile:', error);
        }
      };
      
      updateProfile();
    }
  }, [address, refetchProfile]);

  // Handle share creation
  const handleCreateShare = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!address || !shareContent) return;
    
    setIsCreatingShare(true);
    
    try {
      const response = await fetch('/api/share/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          address,
          content: shareContent,
          options: {
            includeAddress: true,
          },
        }),
      });
      
      if (!response.ok) throw new Error('Failed to create share');
      
      const data = await response.json();
      setShareResult(data);
      setShareContent('');
      refetchProfile();
    } catch (error) {
      console.error('Error creating share:', error);
    } finally {
      setIsCreatingShare(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="border-b border-gray-800 p-4">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">Test Nextjs Mini App</h1>
          <ConnectWallet />
        </div>
      </header>
      
      {/* Main Content */}
      <div className="container mx-auto p-6">
        {isConnected ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Left Sidebar - User Profile */}
            <div className="bg-gray-800 rounded-lg p-6">
              <h2 className="text-xl font-bold mb-4">Your Profile</h2>
              {isLoadingProfile ? (
                <p>Loading profile...</p>
              ) : (
                <div>
                  <div className="mb-4">
                    <p className="text-gray-400">Wallet Address</p>
                    <p className="font-mono text-sm break-all">{address}</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="bg-gray-700 p-3 rounded">
                      <p className="text-gray-400 text-sm">Shares</p>
                      <p className="text-xl font-bold">{userProfile?.shares || 0}</p>
                    </div>
                    <div className="bg-gray-700 p-3 rounded">
                      <p className="text-gray-400 text-sm">Interactions</p>
                      <p className="text-xl font-bold">{userProfile?.interactions || 0}</p>
                    </div>
                  </div>
                  
                  <div className="text-sm text-gray-400">
                    <p>Joined: {userProfile?.created_at ? new Date(userProfile.created_at).toLocaleDateString() : 'N/A'}</p>
                    {userProfile?.last_share && (
                      <p>Last Share: {new Date(userProfile.last_share).toLocaleDateString()}</p>
                    )}
                  </div>
                </div>
              )}
            </div>
            
            {/* Main Content Area */}
            <div className="md:col-span-2">
              {/* Tabs */}
              <div className="flex border-b border-gray-800 mb-6">
                <button
                  className={`px-4 py-2 ${activeTab === 'share' ? 'border-b-2 border-blue-500 font-bold' : 'text-gray-400'}`}
                  onClick={() => setActiveTab('share')}
                >
                  Create Share
                </button>
                <button
                  className={`px-4 py-2 ${activeTab === 'frames' ? 'border-b-2 border-blue-500 font-bold' : 'text-gray-400'}`}
                  onClick={() => setActiveTab('frames')}
                >
                  My Frames
                </button>
                <button
                  className={`px-4 py-2 ${activeTab === 'docs' ? 'border-b-2 border-blue-500 font-bold' : 'text-gray-400'}`}
                  onClick={() => setActiveTab('docs')}
                >
                  Documentation
                </button>
              </div>
              
              {/* Tab Content */}
              {activeTab === 'share' && (
                <div className="bg-gray-800 rounded-lg p-6">
                  <h2 className="text-xl font-bold mb-4">Create a Farcaster Share</h2>
                  
                  <form onSubmit={handleCreateShare}>
                    <div className="mb-4">
                      <label htmlFor="content" className="block text-gray-400 mb-2">
                        Share Content
                      </label>
                      <textarea
                        id="content"
                        className="w-full bg-gray-700 border border-gray-600 rounded p-3 text-white"
                        rows={4}
                        value={shareContent}
                        onChange={(e) => setShareContent(e.target.value)}
                        placeholder="What would you like to share on Farcaster?"
                        required
                      />
                    </div>
                    
                    <button
                      type="submit"
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded"
                      disabled={isCreatingShare || !shareContent}
                    >
                      {isCreatingShare ? 'Creating...' : 'Create Share'}
                    </button>
                  </form>
                  
                  {shareResult && (
                    <div className="mt-6 bg-gray-700 p-4 rounded">
                      <h3 className="font-bold text-green-400 mb-2">Share Created!</h3>
                      <p className="mb-2">Your share has been created successfully.</p>
                      <a
                        href={shareResult.frame_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block w-full text-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                      >
                        View Frame
                      </a>
                    </div>
                  )}
                </div>
              )}
              
              {activeTab === 'frames' && (
                <div className="bg-gray-800 rounded-lg p-6">
                  <h2 className="text-xl font-bold mb-4">My Farcaster Frames</h2>
                  
                  {userProfile?.shares > 0 ? (
                    <p>You have created {userProfile.shares} shares.</p>
                    // TODO: Implement fetching and displaying user's frames
                  ) : (
                    <div className="text-center py-8">
                      <p className="text-gray-400 mb-4">You haven't created any shares yet.</p>
                      <button
                        onClick={() => setActiveTab('share')}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
                      >
                        Create Your First Share
                      </button>
                    </div>
                  )}
                </div>
              )}
              
              {activeTab === 'docs' && (
                <div className="bg-gray-800 rounded-lg p-6">
                  <h2 className="text-xl font-bold mb-4">Documentation</h2>
                  
                  <div className="prose prose-invert max-w-none">
                    <h3>About Farcaster Frames</h3>
                    <p>
                      Farcaster Frames allow you to create interactive, embeddable content that can be shared on the Farcaster network.
                      This app demonstrates how to create and share Farcaster Frames using Next.js.
                    </p>
                    
                    <h3 className="mt-4">How to Use</h3>
                    <ol className="list-decimal pl-5 space-y-2">
                      <li>Connect your wallet using the button in the top right</li>
                      <li>Create a share with your content</li>
                      <li>View the generated frame</li>
                      <li>Share the frame URL on Farcaster</li>
                    </ol>
                    
                    <h3 className="mt-4">API Documentation</h3>
                    <p>
                      This app provides several API endpoints for working with Farcaster Frames:
                    </p>
                    <ul className="list-disc pl-5 space-y-2">
                      <li><code>/api/frame</code> - Generate and handle Farcaster frames</li>
                      <li><code>/api/image</code> - Generate dynamic images for frames</li>
                      <li><code>/api/user/profile</code> - Manage user profiles</li>
                      <li><code>/api/share/create</code> - Create new shares</li>
                    </ul>
                    
                    <p className="mt-4">
                      For more information, check out the{' '}
                      <a
                        href="https://docs.farcaster.xyz/learn/what-is-farcaster"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-400 hover:underline"
                      >
                        Farcaster documentation
                      </a>.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="text-center py-20">
            <h2 className="text-3xl font-bold mb-6">Welcome to Test Nextjs Mini App</h2>
            <p className="text-xl text-gray-400 mb-8">Connect your wallet to start sharing on Farcaster</p>
            <div className="inline-block">
              <ConnectWallet />
            </div>
          </div>
        )}
      </div>
      
      {/* Footer */}
      <footer className="border-t border-gray-800 p-6 mt-12">
        <div className="container mx-auto text-center text-gray-400">
          <p>Test Nextjs Mini App with Farcaster Frames</p>
          <p className="text-sm mt-2">Built with Next.js, Tailwind CSS, and Farcaster Frame SDK</p>
        </div>
      </footer>
    </main>
  );
}
