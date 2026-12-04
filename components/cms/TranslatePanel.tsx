'use client';
import { useEffect, useState } from 'react';

type State = 'missing' | 'outdated' | 'auto' | 'manual';
type Item = { target: { collection?: string; id?: number; global?: string }; title: string; states: { en: State; es: State } };
const needsWork = (item: Item) => item.states.en === 'missing' || item.states.en === 'outdated' || item.states.es === 'missing' || item.states.es === 'outdated';

// Dashboard panel: shows how much of the site exists in English and Spanish, and translates what is missing.
export function TranslatePanel() {
  const [data, setData] = useState<{ enabled: boolean; items: Item[] } | null>(null);
  const [error, setError] = useState('');
  const [progress, setProgress] = useState<{ done: number; total: number; current: string } | null>(null);
  const load = () => fetch('/api/translate-content/', { credentials: 'include' }).then(r => r.json()).then(d => d.error ? setError(d.error) : setData(d)).catch(() => setError('Impossible de charger l’état des traductions.'));
  useEffect(() => { load(); }, []);
  if (error && !data) return <section className="cms-translate"><p>{error}</p></section>;
  if (!data) return <section className="cms-translate"><p>Chargement des traductions…</p></section>;
  const todo = data.items.filter(needsWork);
  const complete = data.items.length - todo.length;
  const run = async () => {
    setError('');
    setProgress({ done: 0, total: todo.length, current: '' });
    for (const [i, item] of todo.entries()) {
      setProgress({ done: i, total: todo.length, current: item.title });
      const res = await fetch('/api/translate-content/', { method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ target: item.target }) });
      if (!res.ok) { setError(`« ${item.title} » : ${(await res.json().catch(() => ({}))).error || 'échec de la traduction'}. Vous pouvez relancer.`); break; }
    }
    setProgress(null);
    load();
  };
  return <section className="cms-translate">
    <div className="cms-section-label"><h2>Traductions · English &amp; Español</h2></div>
    <p>Quand vous publiez en français, la version anglaise et espagnole est traduite automatiquement. Pour corriger une traduction, ouvrez le contenu et choisissez <strong>English</strong> ou <strong>Español</strong> dans le sélecteur de langue en haut de l’éditeur : une traduction corrigée à la main n’est plus jamais remplacée.</p>
    <div className="cms-translate-meter" role="progressbar" aria-valuemin={0} aria-valuemax={data.items.length} aria-valuenow={complete}><span style={{ width: `${data.items.length ? (complete / data.items.length) * 100 : 100}%` }} /></div>
    <p><strong>{complete} / {data.items.length}</strong> contenus publiés sont traduits en anglais et en espagnol.</p>
    {!data.enabled && <p className="cms-translate-warning">La traduction automatique est désactivée : ajoutez la variable <code>OPENAI_API_KEY</code> dans Vercel, puis redéployez.</p>}
    {progress ? <p>Traduction en cours ({progress.done + 1}/{progress.total}) : <em>{progress.current}</em>… Gardez cette page ouverte.</p>
      : todo.length > 0 && data.enabled && <button type="button" className="cms-primary" onClick={run}>Traduire les {todo.length} contenus restants</button>}
    {error && <p className="cms-translate-warning">{error}</p>}
  </section>;
}
