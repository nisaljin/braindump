import { NextResponse } from 'next/server';
import { generateObject } from 'ai';
import { createOpenAI } from '@ai-sdk/openai';
import { taskSchema } from '@/lib/schema';

const groq = createOpenAI({
    baseURL: 'https://api.groq.com/openai/v1',
    apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req) {
    try {
        const { text } = await req.json();

        if (!text) {
            return NextResponse.json({ error: 'No text provided' }, { status: 400 });
        }

        const { object } = await generateObject({
            model: groq('meta-llama/llama-4-maverick-17b-128e-instruct'),
            schema: taskSchema,
            prompt: `You are an expert executive assistant. Analyze the following rambling voice note and extract structured tasks. 
      Be concise with titles. Categorize into Work, Personal, Health, or Finance. 
      Assign priority (High, Medium, Low) based on urgency.
      
      User transcript: "${text}"`,
        });

        return NextResponse.json(object);
    } catch (error) {
        console.error('Generation error:', error);
        return NextResponse.json({ error: 'Failed to generate tasks' }, { status: 500 });
    }
}
