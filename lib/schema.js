import { z } from 'zod';

export const taskSchema = z.object({
    tasks: z.array(
        z.object({
            title: z.string().describe("A concise, action-oriented title (e.g., 'Email John')"),
            category: z.enum(['Work', 'Personal', 'Health', 'Finance']).describe("The domain of the task"),
            priority: z.enum(['High', 'Medium', 'Low']).describe("Inferred urgency"),
            due_date: z.string().describe("ISO date string if mentioned (e.g., '2024-05-15'). Use empty string if not mentioned."),
            notes: z.string().describe("Any extra context from the voice note. Use empty string if none."),
        })
    )
});
