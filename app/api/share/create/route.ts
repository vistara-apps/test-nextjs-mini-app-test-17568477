import { NextRequest } from 'next/server';
import { Redis } from '@upstash/redis';
import crypto from 'crypto';

// Initialize Redis client
const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL || '',
  token: process.env.UPSTASH_REDIS_REST_TOKEN || '',
});

// Base URL for the application
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';

export async function POST(request: NextRequest) {
  try {
    // Parse request body
    const body = await request.json();
    const { address, content, options = {} } = body;
    
    // Validate required fields
    if (!address || !content) {
      return Response.json(
        { error: 'Address and content are required' },
        { status: 400 }
      );
    }
    
    // Generate a unique share ID
    const shareId = crypto.randomUUID();
    
    // Create share data
    const shareData = {
      id: shareId,
      address: address.toLowerCase(),
      content,
      options,
      created_at: new Date().toISOString(),
    };
    
    // Save share to Redis
    await redis.set(`share:${shareId}`, JSON.stringify(shareData));
    
    // Add to user's shares list
    await redis.lpush(`wallet:${address.toLowerCase()}:shares`, shareId);
    
    // Update user's share count
    const userData = await redis.hgetall(`wallet:${address.toLowerCase()}`) || {};
    await redis.hset(`wallet:${address.toLowerCase()}`, {
      ...userData,
      shares: parseInt(userData.shares || '0') + 1,
      last_share: new Date().toISOString(),
    });
    
    // Generate frame URL
    const frameUrl = `${BASE_URL}/api/frame?shareId=${shareId}`;
    
    // Return share data with frame URL
    return Response.json({
      ...shareData,
      frame_url: frameUrl,
    });
  } catch (error) {
    console.error('Error creating share:', error);
    return Response.json(
      { error: 'Failed to create share' },
      { status: 500 }
    );
  }
}

