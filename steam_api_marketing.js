const ANTHROPIC_KEY = process.env.ANTHROPIC_API_KEY;

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (req.method === 'OPTIONS') return res.status(200).end();

  const { name, developer, publisher, release, tags, reviews, score, sales } = req.body || req.query;

  const prompt = `You are a game marketing analyst. For the game "${name}" by ${developer}, published by ${publisher} (released ${release}), analyze:

1. MARKETING STRATEGY: How was this game marketed? What was the positioning angle?
2. SOCIAL MEDIA: Which platforms did they use? (Twitter/X, TikTok, YouTube, Instagram, Discord, Reddit). Describe the approach on each.
3. CONTENT & COMMUNITY: Trailers, press coverage, influencer/streamer outreach, demo strategy.
4. WHAT WORKED / WHAT DIDN'T: Based on the outcome (${reviews} reviews, ${score}% positive, est. ~${sales} copies sold).
5. TAKEAWAYS: 2-3 actionable lessons for indie devs.

Game tags: ${tags}

Write in flowing paragraphs per section, with a clear header for each. Be specific and direct. English only.`;

  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': ANTHROPIC_KEY,
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1200,
      messages: [{ role: 'user', content: prompt }]
    })
  });

  const data = await r.json();
  const text = data.content?.find(b => b.type === 'text')?.text || '';
  res.json({ analysis: text });
}
