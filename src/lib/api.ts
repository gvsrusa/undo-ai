
export interface HumanizeOptions {
    text: string;
    language: string;
    tone: string;
    mode: 'standard' | 'ultra';
    modelId?: string;
}

export interface Model {
    id: string;
    name: string;
    provider: 'groq' | 'openrouter';
}

export async function fetchModels(): Promise<Model[]> {
    const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;
    const OPENROUTER_API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY;

    let models: Model[] = [];

    // Default fallback models
    const defaultModels: Model[] = [
        { id: 'llama3-70b-8192', name: 'Llama 3 70B (Groq)', provider: 'groq' },
        { id: 'llama-3.1-70b-versatile', name: 'Llama 3.1 70B (Groq)', provider: 'groq' },
        { id: 'mixtral-8x7b-32768', name: 'Mixtral 8x7B (Groq)', provider: 'groq' },
        { id: 'meta-llama/llama-3-70b-instruct', name: 'Llama 3 70B (OpenRouter)', provider: 'openrouter' },
        { id: 'anthropic/claude-3.5-sonnet', name: 'Claude 3.5 Sonnet (OpenRouter)', provider: 'openrouter' },
        { id: 'openai/gpt-4o', name: 'GPT-4o (OpenRouter)', provider: 'openrouter' },
    ];

    if (GROQ_API_KEY) {
        try {
            const response = await fetch('https://api.groq.com/openai/v1/models', {
                headers: { 'Authorization': `Bearer ${GROQ_API_KEY}` }
            });
            if (response.ok) {
                const data = await response.json();
                const groqModels = data.data.map((m: any) => ({
                    id: m.id,
                    name: `${m.id} (Groq)`,
                    provider: 'groq'
                }));
                models = [...models, ...groqModels];
            }
        } catch (e) {
            console.error("Failed to fetch Groq models", e);
        }
    }

    if (OPENROUTER_API_KEY) {
        try {
            // OpenRouter models endpoint often doesn't require Auth for public list, but using key if available is safer
            const headers: Record<string, string> = {};
            if (OPENROUTER_API_KEY) headers['Authorization'] = `Bearer ${OPENROUTER_API_KEY}`;

            const response = await fetch('https://openrouter.ai/api/v1/models', { headers });
            if (response.ok) {
                const data = await response.json();
                // Limit to top popular/relevant models to avoid flooding the list with 100s of models
                const interestingIds = ['meta-llama/llama-3-70b-instruct', 'anthropic/claude-3.5-sonnet', 'openai/gpt-4o', 'mistralai/mixtral-8x7b-instruct', 'google/gemini-pro'];
                const openRouterModels = data.data
                    .filter((m: any) => interestingIds.some(id => m.id.includes(id) || m.id.includes('llama-3')))
                    .slice(0, 20) // Cap at 20 to keep it manageable
                    .map((m: any) => ({
                        id: m.id,
                        name: `${m.name} (OpenRouter)`,
                        provider: 'openrouter'
                    }));
                models = [...models, ...openRouterModels];
            }
        } catch (e) {
            console.error("Failed to fetch OpenRouter models", e);
        }
    }

    return models.length > 0 ? models : defaultModels;
}

export async function humanizeText(options: HumanizeOptions): Promise<string> {
    const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;
    const OPENROUTER_API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY;

    // Use selected model ID, or fallback relying on available keys
    const targetModel = options.modelId;

    // Logic: If targetModel is selected, try to find which provider it belongs to (this logic assumes unique IDs mostly, or we check options.modelId against known patterns)
    // For simplicity, if modelId starts with 'llama' (Groq style) or others, we can guess, BUT better is to check the keys.

    const isGroqModel = !targetModel?.includes('/') && !targetModel?.includes('gpt') && !targetModel?.includes('claude'); // Rough heuristic for Groq vs OpenRouter namespaced IDs

    if (GROQ_API_KEY && (!targetModel || isGroqModel)) {
        try {
            const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${GROQ_API_KEY}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    model: targetModel || 'llama3-70b-8192',
                    messages: [
                        {
                            role: 'system',
                            content: `You are an expert text humanizer. Your goal is to rewrite AI-generated text to make it undetectable by AI detectors while preserving the original meaning.
              Use the following settings:
              - Language: ${options.language}
              - Tone: ${options.tone}
              - Mode: ${options.mode} (If 'ultra', significantly increase sentence structure variety and vocabulary richness to maximize undetectability).

              Do not add any conversational filler. Just output the rewritten text.`
                        },
                        {
                            role: 'user',
                            content: `Original text: ${options.text}`
                        }
                    ]
                })
            });
            const data = await response.json();
            return data.choices?.[0]?.message?.content || "Error: No response from AI";
        } catch (e) {
            console.error("Groq API error:", e);
            return "Error connecting to AI service.";
        }
    }

    if (OPENROUTER_API_KEY) {
        try {
            const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
                    'Content-Type': 'application/json',
                    // 'HTTP-Referer': 'http://localhost:5173', // Optional
                },
                body: JSON.stringify({
                    model: targetModel || 'meta-llama/llama-3-70b-instruct',
                    messages: [
                        {
                            role: 'system',
                            content: `You are an expert text humanizer. Rewrite the text to be undetectable by AI detectors. Language: ${options.language}, Tone: ${options.tone}.`
                        },
                        {
                            role: 'user',
                            content: options.text
                        }
                    ]
                })
            });
            const data = await response.json();
            return data.choices?.[0]?.message?.content || "Error: No response from AI";
        } catch (e) {
            console.error("OpenRouter API error:", e);
            return "Error connecting to AI service.";
        }
    }

    // Fallback / Mock
    console.log("Mock Humanizing with options:", options);
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(`[Humanized Mock Result using ${options.modelId || 'default'}] ${options.text}\n\n(To use real AI, add VITE_GROQ_API_KEY or VITE_OPENROUTER_API_KEY to .env)`);
        }, 1000);
    });
}
