// A toy, fully client-side stand-in for a per-message enrichment pipeline.
// Heuristics only: it exists to show the *shape* of the real system.

const INTENTS = [
  ['campaign.pause_request', /\b(pause|stop (the|this|that) (campaign|send|blast)|cancel|halt|hold off)\b/i],
  ['optout.request', /\b(unsubscribe|stop texting|opt.?out|remove me)\b/i],
  ['billing.dispute', /\b(refund|charged?|invoice|bill(ing)?|overcharg\w*)\b/i],
  ['scheduling.inquiry', /\b(shift|schedule|reschedul\w*|when (is|are|do)|start time)\b/i],
  ['incident.report', /\b(down|outage|broken|not working|error|failed|bug|twice|duplicate)\b/i],
  ['feedback.positive', /\b(thanks?|thank you|love|great|awesome|amazing|perfect)\b/i],
  ['support.question', /\?|\b(how|help|can you|could you)\b/i],
];

const LEX = {
  great: 2, love: 3, thanks: 2, thank: 2, awesome: 3, amazing: 3, perfect: 3, happy: 2, good: 1, nice: 1, appreciate: 2, smooth: 1,
  bad: -2, terrible: -3, awful: -3, angry: -3, hate: -3, broken: -2, wrong: -2, twice: -1, urgent: -1, asap: -1, frustrated: -3,
  annoyed: -2, ridiculous: -3, failed: -2, error: -2, down: -1, never: -1, worst: -3, unacceptable: -3, late: -1, missing: -2, duplicate: -2,
};

const TOPICS = {
  campaigns: /\b(campaign|blast|send|broadcast|message(s)?)\b/i,
  billing: /\b(refund|charge|invoice|bill|price|plan|\$)\b/i,
  scheduling: /\b(shift|schedule|tomorrow|monday|tuesday|wednesday|thursday|friday|weekend|\d{1,2}\s?(am|pm))\b/i,
  compliance: /\b(opt.?out|unsubscribe|consent|tcpa|gdpr|soc ?2|audit)\b/i,
  deliverability: /\b(sms|rcs|whatsapp|email|slack|deliver\w*|bounce\w*|twice|duplicate)\b/i,
  workforce: /\b(nurses?|drivers?|staff|employees?|workers?|team|associates?|techs?)\b/i,
  reliability: /\b(down|outage|broken|error|failed|bug|slow)\b/i,
  feedback: /\b(love|great|thanks|awesome|terrible|worst|feedback)\b/i,
  onboarding: /\b(onboard\w*|setup|set up|new hire|welcome|training)\b/i,
  payroll: /\b(pay|payroll|paycheck|wage|overtime)\b/i,
};

const ENTITY_RULES = [
  ['MONEY', /\$\s?\d[\d,]*(\.\d+)?k?/gi],
  ['EMAIL', /[\w.+-]+@[\w-]+\.[\w.]+/g],
  ['PHONE', /\(?\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}/g],
  ['TIME', /\b\d{1,2}(:\d{2})?\s?(am|pm)\b/gi],
  ['DATE', /\b(today|tonight|tomorrow|yesterday|monday|tuesday|wednesday|thursday|friday|saturday|sunday|next week)\b/gi],
  ['CHANNEL', /\b(sms|rcs|whatsapp|email|slack|text(s)?)\b/gi],
  ['QUANTITY', /\b\d[\d,]*(?!\s?(am|pm|:))\b/gi],
  ['LOCATION', /\b(ohio|texas|california|new york|florida|chicago|austin|seattle|boston|denver|san jose|atlanta|phoenix|portland|miami)\b/gi],
  ['ROLE', /\b(nurses?|drivers?|cashiers?|techs?|managers?|associates?|recruiters?|engineers?)\b/gi],
  ['ORG', /\b[A-Z][a-z]+(?:\s[A-Z][a-z]+)*\s(?:Inc|Health|Logistics|Labs|Corp|Group|Hospital|Medical)\b/g],
];

export function enrich(text) {
  const t = text.trim();
  const words = t.toLowerCase().match(/[a-z']+/g) || [];
  let score = 0;
  for (const w of words) score += LEX[w] || 0;
  const bangs = (t.match(/!/g) || []).length;
  const capsRatio = (t.match(/[A-Z]/g) || []).length / Math.max(1, (t.match(/[a-z]/gi) || []).length);
  score -= bangs * 0.5;
  const sentiment = Math.max(-1, Math.min(1, score / 6));

  const intent = (INTENTS.find(([, re]) => re.test(t)) || ['general.message'])[0];

  const urgent = /\b(urgent|asap|now|immediately|before|today)\b/i.test(t) || bangs > 1 || capsRatio > 0.3;
  let mood = 'neutral';
  if (sentiment > 0.3) mood = 'delighted';
  else if (sentiment < -0.3 && urgent) mood = 'frustrated';
  else if (urgent) mood = 'urgent';
  else if (sentiment < -0.15) mood = 'concerned';
  else if (sentiment > 0.1) mood = 'content';

  const seen = new Set();
  const entities = [];
  for (const [type, re] of ENTITY_RULES) {
    for (const m of t.matchAll(re)) {
      const value = m[0].trim();
      const key = value.toLowerCase();
      if (seen.has(key)) continue;
      if (type === 'QUANTITY' && [...seen].some((s) => s.includes(key))) continue;
      seen.add(key);
      entities.push({ type, value });
    }
  }

  const topics = Object.entries(TOPICS).filter(([, re]) => re.test(t)).map(([k]) => k).slice(0, 10);
  if (topics.length === 0) topics.push('general');

  // Simulate the first-pass schema miss that triggers the repair re-prompt.
  const needsRepair = bangs > 0 || t.length > 110 || entities.length > 4;
  const firstPassError = needsRepair
    ? entities.length > 4
      ? 'entities[3].type: "headcount" is not a canonical entity type'
      : 'sentiment: expected number in [-1, 1], got "very negative"'
    : null;

  return {
    record: {
      intent,
      mood,
      sentiment: Number(sentiment.toFixed(2)),
      urgency: urgent ? 'high' : 'normal',
      entities: entities.slice(0, 12),
      topics,
    },
    firstPassError,
  };
}

export const SAMPLES = [
  'URGENT!! the shift reminder went out TWICE to 4,000 nurses in Ohio. Please pause the campaign before 5pm today!',
  'Thanks so much, the new WhatsApp onboarding flow was super smooth for our drivers 🙌',
  'Hey, I was charged $49 twice on my invoice this month. Can you help me get a refund?',
  'When does my Saturday shift start? I got a text but it never said the time.',
];
