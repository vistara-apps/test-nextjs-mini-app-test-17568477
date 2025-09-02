# Test Nextjs Mini App with Farcaster Frames

A Next.js application that integrates with Farcaster frames for social media sharing. This app allows users to connect their wallets and share content on Farcaster, leveraging the Farcaster frames protocol for enhanced social interactions.

## Features

- **Wallet Connection**: Connect with Coinbase Wallet, MetaMask, and other providers
- **Farcaster Frame Creation**: Generate dynamic frames for sharing on Farcaster
- **User Profiles**: Track user activity and sharing history
- **Interactive UI**: Modern, responsive interface built with Tailwind CSS
- **API Documentation**: Comprehensive documentation for all endpoints

## Tech Stack

- **Frontend**: Next.js 15, React 18, Tailwind CSS
- **State Management**: TanStack Query (React Query)
- **Wallet Integration**: Wagmi, OnchainKit
- **Blockchain**: Base (Ethereum L2)
- **Data Storage**: Upstash Redis
- **Frame Integration**: Farcaster Frame SDK

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn
- Upstash Redis account (for data storage)
- Farcaster account (for testing frames)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/vistara-apps/test-nextjs-mini-app-test-17568477.git
   cd test-nextjs-mini-app-test-17568477
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

3. Create a `.env.local` file with the following variables:
   ```
   NEXT_PUBLIC_BASE_URL=http://localhost:3000
   NEXT_PUBLIC_ONCHAINKIT_API_KEY=your_onchainkit_api_key
   UPSTASH_REDIS_REST_URL=your_upstash_redis_url
   UPSTASH_REDIS_REST_TOKEN=your_upstash_redis_token
   FARCASTER_HUB_URL=https://hub.farcaster.xyz
   FARCASTER_WEBHOOK_SECRET=your_webhook_secret
   ```

4. Run the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Documentation

### Frame API

#### GET /api/frame

Generates a Farcaster frame for sharing.

**Query Parameters:**
- `address` (optional): User's wallet address

**Response:**
HTML response with frame metadata.

#### POST /api/frame

Handles frame action submissions.

**Request Body:**
Frame action data from Farcaster.

**Response:**
HTML response with updated frame content.

### User API

#### GET /api/user/profile

Retrieves user profile information.

**Query Parameters:**
- `address`: User's wallet address

**Response:**
```json
{
  "address": "0x...",
  "created_at": "2023-01-01T00:00:00Z",
  "shares": 5,
  "interactions": 10,
  "last_seen": "2023-01-02T00:00:00Z",
  "last_share": "2023-01-02T00:00:00Z"
}
```

#### POST /api/user/profile

Updates user profile information.

**Request Body:**
```json
{
  "address": "0x..."
}
```

**Response:**
Updated user profile data.

### Share API

#### POST /api/share/create

Creates a new share.

**Request Body:**
```json
{
  "address": "0x...",
  "content": "Share content text",
  "options": {
    "includeAddress": true
  }
}
```

**Response:**
```json
{
  "id": "uuid",
  "address": "0x...",
  "content": "Share content text",
  "options": {
    "includeAddress": true
  },
  "created_at": "2023-01-01T00:00:00Z",
  "frame_url": "https://example.com/api/frame?shareId=uuid"
}
```

## Testing

Run the test suite:

```bash
npm test
# or
yarn test
```

Run tests in watch mode:

```bash
npm run test:watch
# or
yarn test:watch
```

## Deployment

This application can be deployed to Vercel:

1. Push your code to a GitHub repository
2. Import the repository in Vercel
3. Configure the environment variables
4. Deploy

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m 'Add my feature'`
4. Push to the branch: `git push origin feature/my-feature`
5. Open a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgements

- [Farcaster](https://www.farcaster.xyz/) for the frames protocol
- [Next.js](https://nextjs.org/) for the React framework
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Wagmi](https://wagmi.sh/) for wallet integration
- [Upstash](https://upstash.com/) for Redis storage

