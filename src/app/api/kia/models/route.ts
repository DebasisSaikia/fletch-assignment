import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const response = await fetch('https://api-kia.com/models', {
      method: 'GET',
      headers: {
        'X-API-Key': process.env.KIA_API_KEY || '',
        'X-API-Version': process.env.KIA_API_VERSION || 'v1',
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }

    const data = await response.json();
    
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error fetching Kia models:', error);
    
    return NextResponse.json(
      { 
        models: ['Seltos', 'Carens', 'Sonet'],
        error: 'Using fallback data'
      },
      { status: 200 }
    );
  }
}