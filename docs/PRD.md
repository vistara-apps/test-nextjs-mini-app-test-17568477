# Product Requirements Document (PRD)

## Test Nextjs Mini App with Farcaster Frames

### Overview
Test Nextjs Mini App is a Next.js-based application that integrates with Farcaster frames for social media sharing. The application allows users to connect their wallets and share content on Farcaster, leveraging the Farcaster frames protocol for enhanced social interactions.

### Target Audience
- Web3 users familiar with Farcaster
- Developers building on Base
- Social media enthusiasts interested in decentralized platforms

### Business Requirements
1. Create a seamless user experience for sharing content on Farcaster
2. Demonstrate the integration capabilities of Next.js with Farcaster frames
3. Provide a template for future Base mini apps with social sharing features
4. Increase user engagement through social sharing mechanisms
5. Support wallet connection for authenticated interactions

### Technical Specifications

#### Frontend Architecture
- **Framework**: Next.js 15.3.3
- **UI Library**: React 18
- **Styling**: Tailwind CSS
- **State Management**: React Query (TanStack Query)
- **Wallet Integration**: Wagmi, OnchainKit
- **Blockchain**: Base (Ethereum L2)

#### Backend/API Architecture
- **API Routes**: Next.js API routes for frame handling
- **Data Storage**: Upstash Redis for caching and state management
- **Authentication**: Wallet-based authentication
- **External APIs**: Farcaster Frame SDK for frame generation and handling

#### Farcaster Integration
- **Frame SDK**: @farcaster/frame-sdk for creating and handling frames
- **Frame Versions**: Support for Farcaster Frame Protocol v1.2
- **Frame Actions**: Share, Like, Recast
- **Frame Metadata**: Customizable metadata for shared content

### UI/UX Requirements

#### Core Screens
1. **Home Page**
   - Welcome message and app description
   - Wallet connection button
   - Share options (when connected)
   - Recent activity display

2. **Share Creation Screen**
   - Content input (text, media)
   - Preview of the frame
   - Customization options
   - Share button

3. **Profile View**
   - User wallet information
   - Sharing history
   - Connected accounts
   - Settings

#### Design Guidelines
- **Color Scheme**: Dark mode primary, with accent colors from Base branding
- **Typography**: Inter font family for clean, readable text
- **Responsive Design**: Mobile-first approach with responsive layouts
- **Accessibility**: WCAG 2.1 AA compliance for all interactive elements

### Feature Requirements

#### Core Features
1. **Wallet Connection**
   - Support for multiple wallet providers
   - Display of connected wallet address
   - Transaction signing for authenticated actions

2. **Farcaster Frame Creation**
   - Dynamic frame generation based on user content
   - Custom frame metadata
   - Image generation for frame content

3. **Social Sharing**
   - Direct sharing to Farcaster
   - Share analytics and tracking
   - Engagement metrics

4. **User Profile**
   - Wallet-based profile
   - Activity history
   - Settings management

#### Advanced Features
1. **Frame Interactions**
   - Support for interactive frames with buttons
   - Multi-step frame flows
   - Frame action handling

2. **Content Persistence**
   - Storage of user-generated content
   - Retrieval of historical shares
   - Content editing capabilities

3. **Analytics Dashboard**
   - Share performance metrics
   - User engagement statistics
   - Growth tracking

### API Documentation

#### Frame API Endpoints

1. **GET /api/frame**
   - **Purpose**: Generate a Farcaster frame for sharing
   - **Response**: JSON object with frame metadata
   - **Example Response**:
     ```json
     {
       "version": "1.2",
       "image": "https://example.com/share-image.png",
       "buttons": [
         { "label": "Share on Farcaster" }
       ],
       "post_url": "https://your-app.com/api/frame"
     }
     ```

2. **POST /api/frame**
   - **Purpose**: Handle frame action submissions
   - **Request Body**: Frame action data from Farcaster
   - **Response**: Confirmation of action processing
   - **Example Request**:
     ```json
     {
       "untrustedData": {
         "fid": 123,
         "url": "https://example.com/frame",
         "messageHash": "0x...",
         "timestamp": 1234567890,
         "network": 1,
         "buttonIndex": 1,
         "inputText": ""
       },
       "trustedData": {
         "messageBytes": "0x..."
       }
     }
     ```

3. **GET /api/user/profile**
   - **Purpose**: Retrieve user profile information
   - **Query Parameters**: `address` - User's wallet address
   - **Response**: User profile data
   - **Authentication**: Required

4. **POST /api/share/create**
   - **Purpose**: Create a new share
   - **Request Body**: Share content and options
   - **Response**: Share ID and frame URL
   - **Authentication**: Required

### Integration Requirements

1. **Wallet Providers**
   - Coinbase Wallet
   - MetaMask
   - WalletConnect
   - Rainbow

2. **Blockchain Networks**
   - Base (primary)
   - Ethereum Mainnet (optional)
   - Optimism (optional)

3. **External Services**
   - Farcaster API
   - Upstash Redis
   - Vercel deployment

### Performance Requirements
- Page load time < 2 seconds
- API response time < 500ms
- Support for 1000+ concurrent users
- 99.9% uptime

### Security Requirements
- Secure wallet connections
- Message signing for authenticated actions
- Rate limiting for API endpoints
- Input validation and sanitization
- HTTPS enforcement

### Testing Requirements
- Unit tests for core components
- Integration tests for API endpoints
- End-to-end tests for user flows
- Performance testing under load
- Security vulnerability scanning

### Deployment and Infrastructure
- Vercel for hosting and deployment
- Automated CI/CD pipeline
- Environment-based configuration
- Monitoring and alerting setup

### Analytics and Tracking
- User engagement metrics
- Share performance tracking
- Conversion funnel analysis
- Error and exception monitoring

### Compliance and Legal
- Terms of Service
- Privacy Policy
- GDPR compliance
- Cookie consent management

### Future Enhancements
- Multi-chain support
- Enhanced frame interactions
- AI-generated content for frames
- Community features and leaderboards
- Monetization options

### Success Metrics
- Number of active users
- Shares created per user
- Engagement rate on shares
- User retention rate
- Conversion from visitor to connected user

