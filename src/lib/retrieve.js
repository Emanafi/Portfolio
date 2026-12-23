import { knowledge } from '../data/content';

const STOP = new Set('a an the is are was were do does did what whats what\'s who how why when where which tell me about his he elpi elpis elpi\'s of to in on for and or with can you your has have any i it that this be at by from know use uses used good does tell like much many did any some him'.split(' '));

const stem = (w) => w.replace(/(ing|ed|es|s)$/, '');
const tokens = (s) => (s.toLowerCase().match(/[a-z0-9]+/g) || []).filter((w) => !STOP.has(w)).map(stem);

const index = knowledge.map((k) => ({
  ...k,
  keySet: new Set(tokens(k.keys + ' ' + k.title)),
  textSet: new Set(tokens(k.text)),
}));

/** Tiny keyword retriever: keys weigh more than body text. Returns chunks with 0..1 scores. */
export function retrieve(query, k = 3) {
  const q = [...new Set(tokens(query))];
  if (!q.length) return [];
  return index
    .map((c) => {
      let s = 0;
      for (const t of q) {
        if (c.keySet.has(t)) s += 2;
        else if ([...c.keySet].some((x) => t.length > 3 && x.length > 3 && (x.startsWith(t) || t.startsWith(x)))) s += 1.2;
        if (c.textSet.has(t)) s += 1;
      }
      return { id: c.id, title: c.title, text: c.text, score: Math.min(1, s / (q.length * 2.2)) };
    })
    .filter((c) => c.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, k);
}
