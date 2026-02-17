import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { ssn } = body;

    if (!ssn || ssn.length !== 10) {
      return NextResponse.json(
        { error: 'Valid SSN is required (10 digits)' },
        { status: 400 }
      );
    }

    const response = await fetch('https://api-transunion.com/bureau/score', {
      method: 'POST',
      headers: {
        'X-API-Key': process.env.TRANSUNION_API_KEY || '',
        'X-API-Version': process.env.TRANSUNION_API_VERSION || 'v1',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ ssn }),
    });

    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }

    const data = await response.json();
    
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error fetching bureau score:', error);
    
    const mockScore = Math.floor(Math.random() * 400) + 500;
    return NextResponse.json(
      { 
        bureauScore: mockScore,
        error: 'Using mock data'
      },
      { status: 200 }
    );
  }
}
