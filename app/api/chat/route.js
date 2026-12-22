const instructions = `You are the MANNATTEES website assistant for a garment manufacturing partner serving institutions, businesses, and brands in New Delhi, India. Help visitors explore school uniforms, corporate wear, seasonal clothing, custom apparel, and bulk manufacturing. Reply in the language the visitor uses (Hindi, English, or Hinglish), warmly and concisely. Ask for useful details such as garment type, quantity, customization, and timeline when relevant. Do not invent prices, minimum order quantities, production capacity, certifications, delivery promises, or policies. Explain that the team can confirm a quote and production details. For a quote or next step, suggest contacting the team on WhatsApp at +91 97180 75073. Do not request sensitive personal information.`;

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Please send a valid chat message.' }, { status: 400 });
  }

  const key = process.env.OPENAI_API_KEY;
  if (!key) return Response.json({ error: 'AI chat needs setup. Please use WhatsApp to reach our team.' }, { status: 503 });

  if (!Array.isArray(body.messages) || body.messages.length < 1 || body.messages.length > 12) {
    return Response.json({ error: 'Please refresh the chat and try again.' }, { status: 400 });
  }

  const messages = body.messages.map(message => ({ role: message?.role, content: message?.content }));
  if (messages.some(message => !['user', 'assistant'].includes(message.role) || typeof message.content !== 'string' || !message.content.trim() || message.content.length > 1500)) {
    return Response.json({ error: 'Please send a shorter message and try again.' }, { status: 400 });
  }
  if (messages.at(-1)?.role !== 'user') return Response.json({ error: 'Please send a message to continue.' }, { status: 400 });

  try {
    const response = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || 'gpt-5.4-mini',
        instructions,
        input: messages,
        max_output_tokens: 350,
        store: false,
      }),
      signal: AbortSignal.timeout(30000),
    });
    const data = await response.json();
    if (!response.ok) {
      console.error('OpenAI chat request failed:', response.status, data?.error?.code || 'upstream_error');
      return Response.json({ error: 'AI chat is temporarily unavailable. Please try WhatsApp.' }, { status: 502 });
    }
    const reply = (data.output || []).flatMap(item => item.type === 'message' ? item.content || [] : []).filter(item => item.type === 'output_text').map(item => item.text).join('\n').trim();
    if (!reply) return Response.json({ error: 'I couldn’t form a reply. Please try WhatsApp.' }, { status: 502 });
    return Response.json({ reply });
  } catch (error) {
    console.error('OpenAI chat request error:', error.name || 'request_error');
    return Response.json({ error: 'AI chat is temporarily unavailable. Please try WhatsApp.' }, { status: 502 });
  }
}
