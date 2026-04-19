// app/api/optimize/route.ts
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    console.log("Next.js received:", body);

    const fastApiUrl = process.env.FASTAPI_URL || 'http://127.0.0.1:8000/api/enhance';
    
    const fastApiResponse = await fetch(fastApiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      // 👇 CHANGE THIS LINE: Just forward the 'body' directly
      body: JSON.stringify(body), 
    });
    
    if (!fastApiResponse.ok) {
        // This helps us see the exact error if it fails again
        const errorText = await fastApiResponse.text();
        console.error("FastAPI Error:", errorText);
        throw new Error("FastAPI failed");
    }
    
    const optimizedData = await fastApiResponse.json();

    return NextResponse.json({ 
      success: true, 
      optimized_text: optimizedData.optimized_text 
    });

  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json({ error: "Failed to process request" }, { status: 500 });
  }
}