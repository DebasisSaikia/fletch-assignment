import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const response = await fetch('https://api-toyota.com/models', {
      method: 'GET',
      headers: {
        'X-API-Key': process.env.TOYOTA_API_KEY || '',
        'X-API-Version': process.env.TOYOTA_API_VERSION || 'v1',
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }

    const data = await response.json();
    
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error fetching Toyota models:', error);
    
    return NextResponse.json(
      { 
        models: ['Landcruiser', 'Innova', 'Fortuner'],
        error: 'Using fallback data'
      },
      { status: 200 }
    );
  }
}
