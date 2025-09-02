import { NextRequest } from 'next/server';
import { Redis } from '@upstash/redis';

// Initialize Redis client
const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL || '',
  token: process.env.UPSTASH_REDIS_REST_TOKEN || '',
});

export async function POST(request: NextRequest) {
  try {
    // Verify webhook signature
    const signature = request.headers.get('x-farcaster-signature');
    if (!signature) {
      return Response.json(
        { error: 'Missing signature' },
        { status: 401 }
      );
    }
    
    // TODO: Implement proper signature verification
    // This would require the webhook secret from Farcaster
    
    // Parse webhook payload
    const payload = await request.json();
    
    // Log webhook event
    console.log('Received webhook:', payload);
    
    // Process different event types
    const { event, data } = payload;
    
    if (event === 'frame.action') {
      // Handle frame action
      const { fid, frameUrl, buttonIndex } = data;
      
      // Store event in Redis
      await redis.lpush('webhook:events', JSON.stringify({
        event,
        fid,
        frameUrl,
        buttonIndex,
        timestamp: new Date().toISOString(),
      }));
      
      // Update analytics
      await redis.hincrby('analytics:frames', 'total_interactions', 1);
      await redis.hincrby('analytics:frames', `button_${buttonIndex}`, 1);
    }
    
    // Return success response
    return Response.json({ success: true });
  } catch (error) {
    console.error('Error processing webhook:', error);
    return Response.json(
      { error: 'Failed to process webhook' },
      { status: 500 }
    );
  }
}

