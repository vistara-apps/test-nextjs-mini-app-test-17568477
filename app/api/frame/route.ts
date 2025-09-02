import { FrameRequest, getFrameMessage, getFrameHtmlResponse } from '@farcaster/frame-sdk';
import { NextRequest } from 'next/server';
import { Redis } from '@upstash/redis';

// Initialize Redis client for storing frame data
const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL || '',
  token: process.env.UPSTASH_REDIS_REST_TOKEN || '',
});

// Base URL for the application
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';

export async function GET(request: NextRequest) {
  // Get the user's wallet address from the URL query parameters
  const searchParams = request.nextUrl.searchParams;
  const address = searchParams.get('address') || '';
  
  // Generate a unique image for the frame based on the address
  const imageUrl = `${BASE_URL}/api/image?address=${address}`;
  
  // Create the frame HTML response
  return getFrameHtmlResponse({
    version: '1.2',
    image: imageUrl,
    buttons: [
      { label: 'Share on Farcaster' },
      { label: 'View Profile', action: 'post' },
    ],
    post_url: `${BASE_URL}/api/frame`,
    og: {
      title: 'Test Nextjs Mini App',
      description: 'Share your wallet address on Farcaster',
      image: imageUrl,
    },
  });
}

export async function POST(request: NextRequest) {
  // Parse the incoming frame request
  const body: FrameRequest = await request.json();
  
  // Validate the frame message
  const { isValid, message } = await getFrameMessage(body, {
    hubHttpUrl: process.env.FARCASTER_HUB_URL || 'https://hub.farcaster.xyz',
  });
  
  if (!isValid || !message) {
    return new Response(
      getFrameHtmlResponse({
        version: '1.2',
        image: `${BASE_URL}/api/image?error=true`,
        buttons: [{ label: 'Try Again' }],
        post_url: `${BASE_URL}/api/frame`,
      }),
      { status: 400 }
    );
  }
  
  // Extract user information from the message
  const { fid, buttonIndex } = message;
  
  // Store interaction in Redis
  await redis.hset(`user:${fid}`, {
    lastInteraction: new Date().toISOString(),
    buttonPressed: buttonIndex,
  });
  
  // Handle different button actions
  if (buttonIndex === 1) {
    // Share button was pressed
    return new Response(
      getFrameHtmlResponse({
        version: '1.2',
        image: `${BASE_URL}/api/image?shared=true`,
        buttons: [{ label: 'Done' }],
        post_url: `${BASE_URL}/api/frame`,
      })
    );
  } else if (buttonIndex === 2) {
    // View Profile button was pressed
    return new Response(
      getFrameHtmlResponse({
        version: '1.2',
        image: `${BASE_URL}/api/image?profile=true&fid=${fid}`,
        buttons: [{ label: 'Back to Home' }],
        post_url: `${BASE_URL}/api/frame`,
      })
    );
  }
  
  // Default response
  return new Response(
    getFrameHtmlResponse({
      version: '1.2',
      image: `${BASE_URL}/api/image?default=true`,
      buttons: [{ label: 'Share Again' }],
      post_url: `${BASE_URL}/api/frame`,
    })
  );
}
