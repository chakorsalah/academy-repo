import { cms } from '@/lib/cms';
import { translateDocument, translationStatus, type TranslatableCollection, type TranslationTarget } from '@/cms/translate';
export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';
export const maxDuration = 300;

// Lists published content with its English/Spanish translation state (GET), and translates one item (POST).
// Used by the "Traductions" panel on the admin dashboard.
const collections: TranslatableCollection[] = ['pages', 'articles', 'reports', 'books'];
const reply = (data: unknown, status = 200) => Response.json(data, { status, headers: { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex' } });

async function session(request: Request) {
  const payload = await cms();
  const { user } = await payload.auth({ headers: request.headers });
  if (!user || !['admin', 'editor'].includes(String(user.role))) throw Object.assign(new Error('Connectez-vous à l’espace éditorial.'), { status: 401 });
  return payload;
}
const failure = (error: unknown) => reply({ error: error instanceof Error ? error.message : 'Erreur' }, (error as { status?: number })?.status || 500);

export async function GET(request: Request) {
  try {
    const payload = await session(request);
    const items = [];
    const targets: TranslationTarget[] = [{ global: 'site-settings' }];
    for (const collection of collections) {
      const docs = await payload.find({ collection, locale: 'fr', depth: 0, limit: 1000, draft: false, where: { _status: { equals: 'published' } } });
      targets.push(...docs.docs.map(doc => ({ collection, id: Number(doc.id) })));
    }
    for (const target of targets) {
      const { states, title } = await translationStatus(payload, target);
      items.push({ target, title: 'global' in target ? 'Réglages du site (menu, pied de page)' : title, states });
    }
    return reply({ enabled: Boolean(process.env.OPENAI_API_KEY), items });
  } catch (error) { return failure(error); }
}

export async function POST(request: Request) {
  try {
    const payload = await session(request);
    const origin = request.headers.get('origin');
    if (origin && ![new URL(request.url).origin, process.env.NEXT_PUBLIC_SERVER_URL].includes(origin)) return reply({ error: 'Origine refusée.' }, 403);
    if (!process.env.OPENAI_API_KEY) return reply({ error: 'Ajoutez OPENAI_API_KEY dans Vercel pour activer la traduction automatique.' }, 503);
    const body = await request.json() as { target?: { collection?: string; id?: number; global?: string } };
    const raw = body.target || {};
    let target: TranslationTarget;
    if (raw.global === 'site-settings') target = { global: 'site-settings' };
    else if (collections.includes(raw.collection as TranslatableCollection) && Number.isInteger(raw.id)) target = { collection: raw.collection as TranslatableCollection, id: Number(raw.id) };
    else return reply({ error: 'Contenu inconnu.' }, 400);
    const translated = await translateDocument(payload, target);
    return reply({ translated, ...(await translationStatus(payload, target)), french: undefined });
  } catch (error) { return failure(error); }
}
