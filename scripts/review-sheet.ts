/**
 * Exporta todo el inglés del curso a un CSV para que lo revise un nativo (ver src/data/review.ts).
 * Uso: npm run review-sheet [-- --pending] (solo lo que aún no se ha revisado).
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { allLessons, curiositiesOf, glossary, loadedPack, loadPacks, packList } from '../src/data';
import { isReviewed } from '../src/data/review';

const pendingOnly = process.argv.includes('--pending');
const ids = packList.map((p) => p.id);
await loadPacks(ids);

type Row = [id: string, where: string, kind: string, en: string, es: string, note: string];
const rows: Row[] = [];
const add = (...r: Row) => rows.push(r);

for (const l of allLessons(ids)) {
  if (pendingOnly && isReviewed(l.id)) continue;
  const where = `${l.pack ?? 'núcleo'} · ${l.title}`;
  for (const p of l.phrases ?? []) {
    add(p.id, where, 'frase', p.en, p.es, p.note ?? '');
    for (const a of p.accept ?? []) add(p.id, where, 'también vale', a, '', '');
    if (p.informal) add(p.id, where, 'versión informal (debe sonar informal, no incorrecta)', p.informal, '', '');
  }
  (l.respond ?? []).forEach((r, i) => {
    const id = `${l.id}/situación-${i + 1}`;
    add(id, where, 'cliente', r.npc, r.npcEs, r.context);
    add(id, where, 'respuesta correcta', r.answer, '', r.why);
    for (const w of r.wrong) add(id, where, 'opción falsa (debe estar mal o sonar poco profesional)', w, '', '');
  });
  l.roleplay?.turns.forEach((t, i) => {
    const id = `${l.id}/turno-${i + 1}`;
    if ('npc' in t) add(id, where, `cliente (${l.roleplay!.partner.from})`, t.npc, t.es, '');
    else {
      add(id, where, 'respuesta correcta', t.me.answer, '', t.me.hint);
      for (const w of t.me.wrong) add(id, where, 'opción falsa (debe estar mal o sonar poco profesional)', w, '', '');
    }
  });
}
for (const c of curiositiesOf(ids)) {
  if (pendingOnly && isReviewed(c.id)) continue;
  add(c.id, `curiosidad · ${c.place}`, 'texto del guía', c.en, c.es, c.facts.map((f) => f.claim).join(' / '));
  add(c.id, `curiosidad · ${c.place}`, 'pregunta', c.question.q, '', c.question.answer);
}
if (!pendingOnly) {
  for (const g of glossary) for (const t of g.terms) add(`glosario/${g.sector}`, g.title, 'definición', `${t.en}: ${t.def}`, t.es, t.note ?? '');
  for (const id of ids) for (const x of loadedPack(id)!.names) add(`${id}/nombres`, 'pronunciación', 'nombre propio', x.name, x.heard, x.tip);
}

const cell = (s: string) => `"${s.replace(/"/g, '""')}"`;
const header = ['id', 'dónde', 'qué es', 'inglés', 'español', 'nota / contexto', '¿bien? (sí/no)', 'comentario del revisor'];
const csv = '﻿' + [header, ...rows.map((r) => [...r, '', ''])].map((r) => r.map(cell).join(',')).join('\r\n') + '\r\n';
mkdirSync('review', { recursive: true });
const file = `review/tourplay-revision${pendingOnly ? '-pendiente' : ''}.csv`;
writeFileSync(file, csv);
console.log(`${rows.length} filas en ${file}`);
