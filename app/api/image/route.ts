import { NextRequest } from 'next/server';
import { createCanvas, loadImage, registerFont } from 'canvas';

// Base URL for the application
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';

// Function to truncate Ethereum addresses
function truncateAddress(address: string): string {
  if (!address) return '';
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export async function GET(request: NextRequest) {
  // Get query parameters
  const searchParams = request.nextUrl.searchParams;
  const address = searchParams.get('address') || '';
  const shared = searchParams.has('shared');
  const profile = searchParams.has('profile');
  const error = searchParams.has('error');
  const fid = searchParams.get('fid') || '';
  
  // Create canvas
  const width = 1200;
  const height = 630;
  const canvas = createCanvas(width, height);
  const ctx = canvas.getContext('2d');
  
  // Set background
  ctx.fillStyle = '#0a0b0d';
  ctx.fillRect(0, 0, width, height);
  
  // Add gradient overlay
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, 'rgba(0, 122, 255, 0.1)');
  gradient.addColorStop(1, 'rgba(0, 122, 255, 0.3)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);
  
  // Set text styles
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 48px Inter, sans-serif';
  ctx.textAlign = 'center';
  
  // Draw app name
  ctx.fillText('Test Nextjs Mini App', width / 2, 120);
  
  // Draw different content based on parameters
  if (error) {
    // Error state
    ctx.fillStyle = '#ff3b30';
    ctx.font = 'bold 36px Inter, sans-serif';
    ctx.fillText('An error occurred. Please try again.', width / 2, height / 2);
  } else if (shared) {
    // Shared state
    ctx.fillStyle = '#34c759';
    ctx.font = 'bold 36px Inter, sans-serif';
    ctx.fillText('Successfully shared on Farcaster!', width / 2, height / 2);
  } else if (profile && fid) {
    // Profile view
    ctx.font = 'bold 36px Inter, sans-serif';
    ctx.fillText(`Farcaster User Profile - FID: ${fid}`, width / 2, height / 2 - 50);
    
    ctx.font = '24px Inter, sans-serif';
    ctx.fillText('View more details on Farcaster', width / 2, height / 2 + 50);
  } else {
    // Default state with address
    ctx.font = 'bold 36px Inter, sans-serif';
    ctx.fillText('Share your wallet on Farcaster', width / 2, height / 2 - 50);
    
    if (address) {
      ctx.font = '32px monospace';
      ctx.fillText(truncateAddress(address), width / 2, height / 2 + 50);
    }
  }
  
  // Draw app URL at bottom
  ctx.font = '24px Inter, sans-serif';
  ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
  ctx.fillText('test-nextjs-mini-app.vistara.dev', width / 2, height - 50);
  
  // Convert canvas to buffer
  const buffer = canvas.toBuffer('image/png');
  
  // Return the image
  return new Response(buffer, {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=60',
    },
  });
}

