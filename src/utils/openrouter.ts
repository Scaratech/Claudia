import { generateSystemPrompt, type User } from './systemPrompt.js';
import { OpenRouter } from '@openrouter/sdk';
import { config } from 'dotenv';

interface Message {
    role: 'system' | 'user' | 'assistant';
    content: string;
}

config();

const TOKEN = process.env.API_KEY;
const MODEL = process.env.MODEL || 'deepseek/deepseek-chat-v3-0324';

if (!TOKEN) {
    throw new Error('API_KEY not found in .env');
}

const client = new OpenRouter({
    apiKey: TOKEN,
});

const conversation: Message[] = [];
const users = new Map<string, User>();

export function clearConversation(): void {
    conversation.length = 0;
    users.clear();
}

export async function chat(message: string, currentUser: User): Promise<string> {
    users.set(currentUser.uid, currentUser);

    const allUsers = Array.from(users.values());
    const systemPrompt = generateSystemPrompt(currentUser, allUsers);
    
    if (conversation.length > 0 && conversation[0].role === 'system') {
        conversation[0].content = systemPrompt;
    } else {
        conversation.unshift({
            role: 'system',
            content: systemPrompt
        });
    }

    conversation.push({
        role: 'user',
        content: message
    });

    const response = await client.chat.send({
        model: MODEL,
        messages: conversation,
        stream: false
    });

    const assistantMessage = (response.choices[0].message?.content || '') as string;
    
    conversation.push({
        role: 'assistant',
        content: assistantMessage
    });

    return assistantMessage;
}

export type { User };
