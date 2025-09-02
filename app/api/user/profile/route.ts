import { NextRequest } from 'next/server';
import { Redis } from '@upstash/redis';

// Initialize Redis client
const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL || '',
  token: process.env.UPSTASH_REDIS_REST_TOKEN || '',
});

export async function GET(request: NextRequest) {
  // Get the address from query parameters
  const searchParams = request.nextUrl.searchParams;
  const address = searchParams.get('address');
  
  // Validate address
  if (!address || !address.startsWith('0x')) {
    return Response.json(
      { error: 'Invalid wallet address' },
      { status: 400 }
    );
  }
  
  try {
    // Get user data from Redis
    const userData = await redis.hgetall(`wallet:${address.toLowerCase()}`);
    
    // If user doesn't exist, return empty profile
    if (!userData) {
      return Response.json({
        address,
        created_at: new Date().toISOString(),
        shares: 0,
        interactions: 0,
      });
    }
    
    // Return user profile data
    return Response.json({
      address,
      ...userData,
    });
  } catch (error) {
    console.error('Error fetching user profile:', error);
    return Response.json(
      { error: 'Failed to fetch user profile' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    // Parse request body
    const body = await request.json();
    const { address } = body;
    
    // Validate address
    if (!address || !address.startsWith('0x')) {
      return Response.json(
        { error: 'Invalid wallet address' },
        { status: 400 }
      );
    }
    
    // Get existing user data
    const existingData = await redis.hgetall(`wallet:${address.toLowerCase()}`) || {};
    
    // Update user data
    const updatedData = {
      ...existingData,
      last_seen: new Date().toISOString(),
      interactions: parseInt(existingData.interactions || '0') + 1,
    };
    
    // Save to Redis
    await redis.hset(`wallet:${address.toLowerCase()}`, updatedData);
    
    // Return updated profile
    return Response.json({
      address,
      ...updatedData,
    });
  } catch (error) {
    console.error('Error updating user profile:', error);
    return Response.json(
      { error: 'Failed to update user profile' },
      { status: 500 }
    );
  }
}

