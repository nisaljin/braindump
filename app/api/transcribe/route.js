import { NextResponse } from 'next/server';
import { groq } from '@/lib/groq';

export async function POST(req) {
    try {
        const formData = await req.formData();
        const file = formData.get('file');

        if (!file) {
            return NextResponse.json({ error: 'No audio file provided' }, { status: 400 });
        }

        if (!groq) {
            console.error('Groq client not initialized - check GROQ_API_KEY');
            return NextResponse.json({ error: 'Transcription service unavailable ' }, { status: 503 });
        }

        const transcription = await groq.audio.transcriptions.create({
            file: file,
            model: 'whisper-large-v3-turbo',
            response_format: 'json',
        });

        return NextResponse.json({ text: transcription.text });
    } catch (error) {
        console.error('Transcription error:', error);
        return NextResponse.json({ error: 'Transcription failed' }, { status: 500 });
    }
}
