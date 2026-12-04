import { createHash } from 'node:crypto';
import type { CollectionAfterChangeHook, CollectionBeforeChangeHook, GlobalAfterChangeHook, GlobalBeforeChangeHook, Payload, PayloadRequest } from 'payload';

// Automatic translation of published French content into English and Spanish.
// Each language keeps a hidden `translationOrigin`:
//   'auto:<hash>'  — written by the machine from the French text with that hash (refreshed when French changes)
//   'manual'       — someone edited this language by hand: it is never overwritten automatically.
export const targetLocales = ['en', 'es'] as const;
export type TargetLocale = (typeof targetLocales)[number];
const languageNames: Record<TargetLocale, string> = { en: 'English', es: 'Spanish (Spain)' };

export type TranslatableCollection = 'articles' | 'reports' | 'books' | 'pages';
export type TranslationTarget = { collection: TranslatableCollection; id: number } | { global: 'site-settings' };

type Spec = { fields?: string[]; rich?: string[]; copy?: string[]; arrays?: Record<string, Spec> };
const articleSpec: Spec = { fields: ['title', 'summary', 'seoTitle', 'seoDescription'], rich: ['content'] };
const specs: Record<TranslatableCollection | 'site-settings', Spec> = {
  articles: articleSpec,
  reports: articleSpec,
  books: { fields: ['title', 'summary'] },
  pages: {
    fields: ['title', 'summary', 'kicker', 'buttonLabel', 'secondaryLabel', 'edition', 'seoTitle', 'seoDescription'], rich: ['content'],
    arrays: { sections: { fields: ['kicker', 'title', 'text', 'buttonLabel'], arrays: { items: { fields: ['title', 'text', 'label'] } } } },
  },
  'site-settings': {
    fields: ['tagline', 'footerText', 'copyright', 'hours'], copy: ['brandName'],
    arrays: {
      navigation: { fields: ['label'], arrays: { items: { fields: ['label'] } } },
      footerColumns: { fields: ['title'], arrays: { links: { fields: ['label'] } } },
      socials: { copy: ['label'] },
    },
  },
};

type Slot = { text: string; set: (value: string) => void };
type Doc = Record<string, unknown>;
const isRecord = (value: unknown): value is Doc => typeof value === 'object' && value !== null && !Array.isArray(value);

function lexicalSlots(node: unknown, slots: Slot[]) {
  if (!isRecord(node)) return;
  if (node.type === 'text' && typeof node.text === 'string' && node.text.trim()) slots.push({ text: node.text, set: v => { node.text = v; } });
  if (Array.isArray(node.children)) node.children.forEach(child => lexicalSlots(child, slots));
  if (isRecord(node.root)) lexicalSlots(node.root, slots);
}
/** Walks a deep copy of the French document and lists every text to translate, with a setter writing into the copy. */
function collectSlots(doc: Doc, spec: Spec, slots: Slot[]) {
  for (const field of spec.fields || []) {
    const value = doc[field];
    if (typeof value === 'string' && value.trim()) slots.push({ text: value, set: v => { doc[field] = v; } });
  }
  for (const field of spec.rich || []) lexicalSlots(doc[field], slots);
  for (const [field, rowSpec] of Object.entries(spec.arrays || {})) {
    const rows = doc[field];
    if (Array.isArray(rows)) rows.forEach(row => isRecord(row) && collectSlots(row, rowSpec, slots));
  }
}
/** The fields sent when saving a translation: translated texts plus whole arrays (rows keep their ids, images and settings). */
function pickData(doc: Doc, spec: Spec) {
  const data: Doc = {};
  for (const field of [...(spec.fields || []), ...(spec.rich || []), ...(spec.copy || []), ...Object.keys(spec.arrays || {})]) if (field in doc && doc[field] !== undefined) data[field] = doc[field];
  return data;
}
const hashOf = (texts: string[]) => createHash('sha256').update(JSON.stringify(texts)).digest('hex').slice(0, 16);

async function translateTexts(texts: string[], locale: TargetLocale): Promise<string[]> {
  const out: string[] = [];
  // Batches keep each request well below the model's output limit.
  let batch: string[] = [];
  let size = 0;
  const flush = async () => { if (batch.length) { out.push(...await requestTranslation(batch, locale)); batch = []; size = 0; } };
  for (const text of texts) {
    if (size + text.length > 6000 && batch.length) await flush();
    batch.push(text); size += text.length;
  }
  await flush();
  return out;
}

async function requestTranslation(texts: string[], locale: TargetLocale): Promise<string[]> {
  if (!process.env.OPENAI_API_KEY) throw new Error('OPENAI_API_KEY is not configured');
  const response = await fetch('https://api.openai.com/v1/responses', {
    method: 'POST', signal: AbortSignal.timeout(120000),
    headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL || 'gpt-4.1-mini', store: false, max_output_tokens: 16000,
      instructions: `You translate the website of the Moroccan Academy of Gastronomy (Académie Marocaine de la Gastronomie) from French into ${languageNames[locale]}. `
        + 'Translate every string of the input array and return them in the same order, one output per input. Keep the meaning, tone and formatting '
        + '(line breaks, punctuation, numbers, dates, emails, phone numbers, URLs). Keep proper names, people, places and Moroccan dish names '
        + '(tajine, couscous, pastilla, ras-el-hanout…) as they are commonly written in the target language. Never add explanations.',
      input: JSON.stringify(texts),
      text: { format: { type: 'json_schema', name: 'translations', strict: true, schema: {
        type: 'object', additionalProperties: false, required: ['translations'],
        properties: { translations: { type: 'array', items: { type: 'string' } } },
      } } },
    }),
  });
  if (!response.ok) throw new Error(`OpenAI error ${response.status}`);
  const result = await response.json();
  const message = (result.output || []).find((item: { type: string }) => item.type === 'message');
  const text = message?.content?.find((part: { type: string }) => part.type === 'output_text')?.text;
  const translations = JSON.parse(text || '{}').translations;
  if (!Array.isArray(translations) || translations.length !== texts.length || translations.some(t => typeof t !== 'string')) throw new Error('Invalid translation response');
  return translations;
}

async function load(payload: Payload, target: TranslationTarget, locale: string, req?: PayloadRequest) {
  const options = { locale: locale as 'fr', fallbackLocale: false as const, depth: 0, overrideAccess: true, draft: false, req };
  if ('global' in target) return await payload.findGlobal({ slug: target.global, ...options }) as unknown as Doc;
  return await payload.findByID({ collection: target.collection, id: target.id, ...options }) as unknown as Doc;
}

export type TranslationState = 'missing' | 'outdated' | 'auto' | 'manual';
/** Where each language stands compared with the current French text. */
export async function translationStatus(payload: Payload, target: TranslationTarget, req?: PayloadRequest) {
  const french = structuredClone(await load(payload, target, 'fr', req));
  const slots: Slot[] = [];
  collectSlots(french, specs['global' in target ? target.global : target.collection], slots);
  const hash = hashOf(slots.map(s => s.text));
  const states = {} as Record<TargetLocale, TranslationState>;
  for (const locale of targetLocales) {
    const origin = (await load(payload, target, locale, req)).translationOrigin;
    states[locale] = origin === 'manual' ? 'manual' : origin === `auto:${hash}` ? 'auto' : origin ? 'outdated' : 'missing';
  }
  return { french, states, title: String(french.title || french.brandName || '') };
}

/** Returns one translation per text, or null to keep the French text. */
export type Translator = (texts: string[], locale: TargetLocale) => Promise<(string | null)[]>;

/** Translates one published document into every language that is missing or out of date. Manual translations are kept. */
export async function translateDocument(payload: Payload, target: TranslationTarget, { onlyLocales, translate = translateTexts, req }: { onlyLocales?: TargetLocale[]; translate?: Translator; req?: PayloadRequest } = {}) {
  const spec = specs['global' in target ? target.global : target.collection];
  const { states } = await translationStatus(payload, target, req);
  const done: TargetLocale[] = [];
  for (const locale of onlyLocales || targetLocales) {
    if (states[locale] === 'manual' || states[locale] === 'auto') continue;
    const copy = structuredClone(await load(payload, target, 'fr', req));
    if ('_status' in copy && copy._status !== 'published') return done;
    const slots: Slot[] = [];
    collectSlots(copy, spec, slots);
    const source = slots.map(s => s.text);
    const translated = await translate(source, locale);
    if (source.length && translated.every(t => t === null)) continue; // nothing known for this document
    slots.forEach((slot, i) => { const t = translated[i]; if (t !== null) slot.set(t); });
    const data = { ...pickData(copy, spec), translationOrigin: `auto:${hashOf(source)}` };
    const context = { autoTranslate: true };
    if ('global' in target) await payload.updateGlobal({ slug: target.global, locale, data: { ...data, _status: 'published' } as never, depth: 0, context, overrideAccess: true, req });
    else await payload.update({ collection: target.collection, id: target.id, locale, data: { ...data, _status: 'published' } as never, depth: 0, context, overrideAccess: true, req });
    done.push(locale);
  }
  return done;
}

/** Applies the translations shipped in cms/translations/content.json (French text → English / Spanish) to every published document. */
export async function importBundledTranslations(payload: Payload, req?: PayloadRequest) {
  const { default: bundle } = await import('./translations/content.json') as unknown as { default: Record<TargetLocale, Record<string, string>> };
  const translate: Translator = async (texts, locale) => texts.map(text => bundle[locale][text] ?? null);
  const targets: TranslationTarget[] = [{ global: 'site-settings' }];
  for (const collection of ['pages', 'articles', 'reports', 'books'] as const) {
    const { docs } = await payload.find({ collection, where: { _status: { equals: 'published' } }, limit: 1000, depth: 0, locale: 'fr', overrideAccess: true, req, pagination: false });
    for (const doc of docs) targets.push({ collection, id: Number(doc.id) });
  }
  let count = 0;
  for (const target of targets) {
    try { count += (await translateDocument(payload, target, { translate, req })).length; }
    catch (error) { payload.logger.error({ err: error, msg: `Translation import failed for ${JSON.stringify(target)}` }); }
  }
  payload.logger.info(`Imported ${count} translations`);
}

// ── Hooks ────────────────────────────────────────────────────────────────

/** A hand edit in English or Spanish marks that language as 'manual' so the machine never overwrites it. */
export const markManualEdit: CollectionBeforeChangeHook & GlobalBeforeChangeHook = ({ data, req, context }) => {
  if (!context?.autoTranslate && (targetLocales as readonly string[]).includes(String(req.locale))) data.translationOrigin = 'manual';
  return data;
};

async function runLater(work: () => Promise<unknown>) {
  try {
    // Finish the save first; on Vercel, after() keeps the function alive until the translation is written.
    const { after } = await import('next/server');
    after(work);
  } catch {
    void work(); // outside a Next.js request (scripts)
  }
}
function schedule(payload: Payload, target: TranslationTarget) {
  if (!process.env.OPENAI_API_KEY) return;
  void runLater(() => translateDocument(payload, target).catch(error => payload.logger.error({ err: error, msg: 'Automatic translation failed' })));
}
const fromFrench = (locale: unknown) => !locale || locale === 'fr';

export const translateCollectionAfterPublish = (collection: TranslatableCollection): CollectionAfterChangeHook => ({ doc, req, context }) => {
  if (!context?.autoTranslate && fromFrench(req.locale) && doc._status === 'published') schedule(req.payload, { collection, id: doc.id });
  return doc;
};
export const translateSettingsAfterPublish: GlobalAfterChangeHook = ({ doc, req, context }) => {
  if (!context?.autoTranslate && fromFrench(req.locale) && doc._status === 'published') schedule(req.payload, { global: 'site-settings' });
  return doc;
};
