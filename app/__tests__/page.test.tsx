import { render, screen } from '@testing-library/react';
import Home from '../page';

// Mock the necessary hooks and components
jest.mock('wagmi', () => ({
  useAccount: jest.fn(() => ({
    address: undefined,
    isConnected: false,
  })),
}));

jest.mock('@coinbase/onchainkit/wallet', () => ({
  ConnectWallet: () => <button>Connect Wallet</button>,
}));

jest.mock('@tanstack/react-query', () => ({
  useQuery: jest.fn(() => ({
    data: null,
    isLoading: false,
    refetch: jest.fn(),
  })),
}));

describe('Home Page', () => {
  it('renders welcome message when not connected', () => {
    render(<Home />);
    
    // Check for welcome message
    expect(screen.getByText('Welcome to Test Nextjs Mini App')).toBeInTheDocument();
    expect(screen.getByText('Connect your wallet to start sharing on Farcaster')).toBeInTheDocument();
    
    // Check for connect wallet button
    expect(screen.getByText('Connect Wallet')).toBeInTheDocument();
  });
});

