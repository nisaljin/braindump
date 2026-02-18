import { Groq } from 'groq-sdk';

const getGroqClient = () => {
    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
        console.error('CRITICAL: GROQ_API_KEY is missing from process.env');
        // Return a mock or handle this in the route
        return null;
    }

    return new Groq({
        apiKey: apiKey,
    });
};

export const groq = getGroqClient();
