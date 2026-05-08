// Uses Hugging Face Inference API (free tier) — no credit card required
// Model: mistralai/Mistral-7B-Instruct-v0.2
// Set VITE_HF_API_TOKEN in your .env.local to use your token
// Without a token, the API still works but rate-limited

const HF_API_TOKEN = import.meta.env.VITE_HF_API_TOKEN as string | undefined;
const MODEL_ID = 'HuggingFaceH4/zephyr-7b-beta';
const API_URL = `https://api-inference.huggingface.co/models/${MODEL_ID}`;

function buildPrompt(messages: Array<{ role: string; content: string }>): string {
  let prompt = '<|system|>\nYou are NexusAI, a helpful, concise, and friendly AI assistant. You help users with their questions, ideas, and creative tasks. Keep responses clear and useful.\n';
  for (const msg of messages) {
    if (msg.role === 'user') {
      prompt += `<|user|>\n${msg.content}\n`;
    } else if (msg.role === 'assistant') {
      prompt += `<|assistant|>\n${msg.content}\n`;
    }
  }
  prompt += '<|assistant|>\n';
  return prompt;
}

export async function sendMessage(
  messages: Array<{ role: string; content: string }>
): Promise<string> {
  const prompt = buildPrompt(messages);

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (HF_API_TOKEN) {
    headers['Authorization'] = `Bearer ${HF_API_TOKEN}`;
  }

  const response = await fetch(API_URL, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      inputs: prompt,
      parameters: {
        max_new_tokens: 512,
        temperature: 0.7,
        top_p: 0.95,
        do_sample: true,
        return_full_text: false,
        stop: ['<|user|>', '<|system|>'],
      },
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    if (response.status === 503) {
      throw new Error('Model is loading, please wait a moment and try again.');
    }
    throw new Error(`API error ${response.status}: ${errText}`);
  }

  const data = await response.json() as Array<{ generated_text: string }>;

  if (!Array.isArray(data) || data.length === 0) {
    throw new Error('Unexpected response from API.');
  }

  const text = data[0].generated_text || '';
  // Clean up any trailing stop tokens
  return text.replace(/<\|user\|>.*$/s, '').replace(/<\|system\|>.*$/s, '').trim();
}
