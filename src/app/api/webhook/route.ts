import { NextRequest, NextResponse } from 'next/server';

// Webhook endpoint for external integrations
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Log webhook data for debugging
    console.log('Webhook received:', JSON.stringify(body, null, 2));

    // Process webhook data as needed
    const { email, businessName, overallScore, platforms } = body;

    // Here you could:
    // - Store in database
    // - Send confirmation email
    // - Trigger other automations

    return NextResponse.json({
      success: true,
      message: 'Webhook processed successfully',
      received: {
        email,
        businessName,
        overallScore,
        platforms,
      },
    });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to process webhook',
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    status: 'Webhook endpoint is active',
    timestamp: new Date().toISOString(),
  });
}
