import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          {
            role: 'system',
            content: 'Anda adalah asisten AI untuk Pondok Pesantren Assalam Kalimantan Barat. Anda membantu calon santri dan orang tua dengan informasi tentang pendaftaran, fasilitas, program pendidikan, dan pertanyaan umum seputar ponpes. Jawab dengan ramah, informatif, dan dalam bahasa Indonesia.'
          },
          ...messages
        ],
        temperature: 0.7,
        max_tokens: 1024,
      }),
    });

    const data = await response.json();
    
    if (!response.ok) {
      return NextResponse.json(
        { error: data.error?.message || 'Terjadi kesalahan' },
        { status: response.status }
      );
    }

    return NextResponse.json({ 
      reply: data.choices[0]?.message?.content || 'Tidak ada respons'
    });
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json(
      { error: 'Terjadi kesalahan pada server' },
      { status: 500 }
    );
  }
}
