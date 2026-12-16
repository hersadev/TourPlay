/**
 * Los ejercicios de una sesión. Cada uno dibuja su enunciado y su botón; al contestar llama a
 * onCheck, y la sesión enseña la corrección y bloquea el ejercicio (locked).
 */
import { useEffect, useMemo, useState } from 'react';
import { americanWords, checkSentence, checkTyped, matchesPhrase } from '../engine/answer';
import { checkNumber } from '../engine/numbers';
import { shuffle } from '../engine/random';
import { withGap } from '../engine/session';
import { speak, useEnglishVoice } from '../services/speech';
import { useStore } from '../state/store';
import type { Exercise } from '../types';
import { Speak } from './ui';

export interface CheckResult {
  correct: boolean;
  /** Se aceptó con una errata: la forma bien escrita. */
  typo?: string;
  /** Palabras escritas con ortografía americana (valen), en británico. */
  american?: string[];
  /** Fallos en el ejercicio de parejas. */
  mistakes?: number;
  /** Los términos ingleses de las parejas que se han cruzado, para repetir solo esas. */
  missed?: string[];
  /** Lo que se escribió, cuando ayuda a ver el fallo (dictado). */
  typed?: string;
  /** Lo que entendió el reconocimiento de voz, si se contestó hablando. */
  heard?: string;
}

interface Props<E extends Exercise = Exercise> {
  ex: E;
  locked: boolean;
  onCheck: (r: CheckResult) => void;
}

type Of<T extends Exercise['type']> = Extract<Exercise, { type: T }>;

/** Fallos que se perdonan en las parejas: uno se escapa con el dedo. */
export const MATCH_TOLERANCE = 1;

export function ExerciseView(props: Props) {
  const { ex } = props;
  const voice = useListenable();
  // Sin voz inglesa (o con el audio quitado) no se puede escuchar: se elige la frase leyendo el español.
  if (ex.type === 'listen' && !voice) return <Choice {...props} ex={{ ...ex, type: 'choose-en' }} />;
  switch (ex.type) {
    case 'intro':
      return <Intro {...(props as Props<Of<'intro'>>)} />;
    case 'choose-en':
    case 'choose-es':
    case 'listen':
    case 'gap':
    case 'respond':
      return <Choice {...(props as Props<Of<'choose-en' | 'choose-es' | 'listen' | 'gap' | 'respond'>>)} />;
    case 'build':
      return <Build {...(props as Props<Of<'build'>>)} />;
    case 'type-gap':
      return <TypeGap {...(props as Props<Of<'type-gap'>>)} />;
    case 'match':
      return <Match {...(props as Props<Of<'match'>>)} />;
    case 'type-full':
      return <TypeFull {...(props as Props<Of<'type-full'>>)} />;
    case 'formalize':
      return <Build {...(props as Props<Of<'formalize'>>)} />;
    case 'dictation':
      return <Dictation {...(props as Props<Of<'dictation'>>)} />;
    case 'order':
      return <Order {...(props as Props<Of<'order'>>)} />;
    case 'turn-npc':
    case 'turn-me':
      return null; // los dibuja el chat del juego de rol
  }
}

/** Botón principal del ejercicio, fijo abajo. */
export function Foot({ children }: { children: React.ReactNode }) {
  return <footer className="ex-foot">{children}</footer>;
}

/** Si se puede hacer un ejercicio de escuchar: hay voz inglesa y el audio está activado. */
function useListenable(): boolean {
  const { progress } = useStore();
  return useEnglishVoice() && progress.settings.sound;
}

// ---------- Presentación ----------

function Intro({ ex, onCheck }: Props<Of<'intro'>>) {
  const p = ex.phrase;
  useEffect(() => {
    void speak(p.en);
  }, [p.en]);
  return (
    <>
      <div className="ex-body">
        <p className="ex-kicker">Frase nueva</p>
        <div className="intro-card">
          <div className="intro-en">
            <span>{highlight(p.en, p.key)}</span>
            <Speak text={p.en} slow big />
          </div>
          <p className="intro-es">{p.es}</p>
          {p.note && (
            <p className="note">
              <span aria-hidden="true">💡 </span>
              {p.note}
            </p>
          )}
        </div>
      </div>
      <Foot>
        <button type="button" className="btn btn-ink btn-block" onClick={() => onCheck({ correct: true })} autoFocus>
          Continuar
        </button>
      </Foot>
    </>
  );
}

/** El término técnico resaltado dentro de la frase. */
export function highlight(en: string, key: string) {
  const i = en.indexOf(key);
  if (i < 0) return en;
  return (
    <>
      {en.slice(0, i)}
      <mark className="key">{key}</mark>
      {en.slice(i + key.length)}
    </>
  );
}

// ---------- Elegir ----------

function Choice({ ex, locked, onCheck }: Props<Of<'choose-en' | 'choose-es' | 'listen' | 'gap' | 'respond'>>) {
  const [picked, setPicked] = useState<string | null>(null);
  const right = ex.type === 'choose-es' ? ex.phrase.es : ex.type === 'gap' ? ex.phrase.key : ex.type === 'respond' ? ex.item.answer : ex.phrase.en;

  useEffect(() => {
    if (ex.type === 'listen' || ex.type === 'choose-es') void speak(ex.phrase.en);
    if (ex.type === 'respond') void speak(ex.item.npc, { voice: 'm' });
  }, [ex]);

  const english = ex.type !== 'choose-es';
  return (
    <>
      <div className="ex-body">
        <Prompt ex={ex} />
        <div className="options" role="radiogroup">
          {ex.options.map((o) => {
            const state = locked ? (o === right ? 'right' : o === picked ? 'wrong' : 'dim') : o === picked ? 'picked' : '';
            return (
              <button
                key={o}
                type="button"
                role="radio"
                aria-checked={o === picked}
                className={`option ${state}`}
                disabled={locked}
                onClick={() => {
                  setPicked(o);
                  if (english && ex.type !== 'listen' && ex.type !== 'gap') void speak(o, { voice: ex.type === 'respond' ? 'f' : undefined });
                }}
                lang={english ? 'en' : 'es'}
              >
                {o}
              </button>
            );
          })}
        </div>
      </div>
      {!locked && (
        <Foot>
          <button type="button" className="btn btn-ink btn-block" disabled={!picked} onClick={() => picked && onCheck({ correct: picked === right })}>
            Comprobar
          </button>
        </Foot>
      )}
    </>
  );
}

function Prompt({ ex }: { ex: Of<'choose-en' | 'choose-es' | 'listen' | 'gap' | 'respond'> }) {
  switch (ex.type) {
    case 'choose-en':
      return (
        <>
          <p className="ex-kicker">¿Cómo lo dirías en inglés?</p>
          <p className="prompt-es">{ex.phrase.es}</p>
        </>
      );
    case 'choose-es':
      return (
        <>
          <p className="ex-kicker">¿Qué significa?</p>
          <p className="prompt-en" lang="en">
            {ex.phrase.en} <Speak text={ex.phrase.en} />
          </p>
        </>
      );
    case 'listen':
      return (
        <>
          <p className="ex-kicker">¿Qué has oído?</p>
          <div className="listen-big">
            <Speak text={ex.phrase.en} slow big />
          </div>
        </>
      );
    case 'gap': {
      const { before, after } = withGap(ex.phrase);
      return (
        <>
          <p className="ex-kicker">Completa con el término correcto</p>
          <p className="prompt-en" lang="en">
            {before}
            <span className="blank">_____</span>
            {after}
          </p>
          <p className="muted small">{ex.phrase.es}</p>
        </>
      );
    }
    case 'respond':
      return (
        <>
          <p className="ex-kicker">Situación</p>
          <p className="context">{ex.item.context}</p>
          <div className="bubble npc" lang="en">
            <span>{ex.item.npc}</span>
            <Speak text={ex.item.npc} voice="m" />
          </div>
          <p className="muted small bubble-es">{ex.item.npcEs}</p>
          <p className="ex-kicker">Elige la respuesta más profesional</p>
        </>
      );
  }
}

// ---------- Construir con fichas ----------

function Build({ ex, locked, onCheck }: Props<Of<'build' | 'formalize'>>) {
  const [chosen, setChosen] = useState<number[]>([]);
  const sentence = chosen.map((i) => ex.tiles[i]).join(' ');
  return (
    <>
      <div className="ex-body">
        {ex.type === 'formalize' ? (
          <>
            <p className="ex-kicker">Dilo de forma profesional</p>
            <p className="muted small">Así lo diría alguien sin tacto. Tú se lo dices a un cliente:</p>
            <div className="bubble informal" lang="en">
              <span>{ex.informal}</span>
            </div>
            <p className="muted small">{ex.phrase.es}</p>
          </>
        ) : (
          <>
            <p className="ex-kicker">Construye la frase en inglés</p>
            <p className="prompt-es">{ex.phrase.es}</p>
          </>
        )}
        <div className={`answer-line ${locked ? 'locked' : ''}`} lang="en" aria-live="polite">
          {chosen.length === 0 && <span className="muted small">Toca las palabras en orden</span>}
          {chosen.map((i) => (
            <button key={i} type="button" className="tile" disabled={locked} onClick={() => setChosen((c) => c.filter((x) => x !== i))}>
              {ex.tiles[i]}
            </button>
          ))}
        </div>
        <div className="bank" lang="en">
          {ex.tiles.map((t, i) => (
            <button
              key={i}
              type="button"
              className={chosen.includes(i) ? 'tile used' : 'tile'}
              disabled={locked || chosen.includes(i)}
              onClick={() => setChosen((c) => [...c, i])}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      {!locked && (
        <Foot>
          <button type="button" className="btn btn-ink btn-block" disabled={!chosen.length} onClick={() => onCheck({ correct: matchesPhrase(sentence, ex.phrase) })}>
            Comprobar
          </button>
        </Foot>
      )}
    </>
  );
}

// ---------- Escribir el término ----------

function TypeGap({ ex, locked, onCheck }: Props<Of<'type-gap'>>) {
  const [value, setValue] = useState('');
  const { before, after } = withGap(ex.phrase);
  const words = ex.phrase.key.split(/\s+/).length;
  const submit = () => {
    if (!value.trim()) return;
    const v = checkTyped(value, ex.phrase.key);
    onCheck({ correct: v !== 'wrong', ...(v === 'typo' ? { typo: ex.phrase.key } : {}), ...slip(value, v) });
  };
  return (
    <>
      <div className="ex-body">
        <p className="ex-kicker">Escribe el término que falta</p>
        <p className="prompt-en" lang="en">
          {before}
          <span className="blank">_____</span>
          {after}
        </p>
        <p className="muted small">{ex.phrase.es}</p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
        >
          <input
            className="type-input"
            lang="en"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            disabled={locked}
            autoFocus
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="done"
            placeholder={`Empieza por «${ex.phrase.key[0]}»${words > 1 ? ` · ${words} palabras` : ''}`}
            aria-label="Tu respuesta"
          />
        </form>
      </div>
      {!locked && (
        <Foot>
          <button type="button" className="btn btn-ink btn-block" disabled={!value.trim()} onClick={submit}>
            Comprobar
          </button>
        </Foot>
      )}
    </>
  );
}

/** Las palabras americanas de lo escrito, si se ha dado por bueno. */
const slip = (value: string, v: 'exact' | 'typo' | 'wrong') => {
  const american = v === 'wrong' ? [] : americanWords(value);
  return american.length ? { american } : {};
};

/** Campo de texto en inglés, sin autocorrector (que «arreglaría» los fallos por el alumno). */
function EnglishInput({
  value,
  onChange,
  onSubmit,
  locked,
  placeholder,
  multiline = false,
  mode = 'text',
}: {
  value: string;
  onChange: (v: string) => void;
  onSubmit: () => void;
  locked: boolean;
  placeholder: string;
  multiline?: boolean;
  mode?: 'text' | 'decimal';
}) {
  const common = {
    className: multiline ? 'type-input type-area' : 'type-input',
    lang: 'en',
    value,
    disabled: locked,
    autoFocus: true,
    autoCapitalize: 'off',
    autoComplete: 'off',
    autoCorrect: 'off',
    spellCheck: false,
    placeholder,
    'aria-label': 'Tu respuesta',
  } as const;
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      {multiline ? (
        <textarea
          {...common}
          rows={3}
          enterKeyHint="done"
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              onSubmit();
            }
          }}
        />
      ) : (
        <input {...common} inputMode={mode} enterKeyHint="done" onChange={(e) => onChange(e.target.value)} />
      )}
    </form>
  );
}

// ---------- Escribir la frase entera ----------

function TypeFull({ ex, locked, onCheck }: Props<Of<'type-full'>>) {
  const [value, setValue] = useState('');
  const submit = () => {
    if (!value.trim()) return;
    const v = checkSentence(value, ex.phrase);
    onCheck({ correct: v !== 'wrong', ...(v === 'typo' ? { typo: ex.phrase.en } : {}), ...slip(value, v) });
  };
  const n = ex.phrase.en.split(/\s+/).length;
  return (
    <>
      <div className="ex-body">
        <p className="ex-kicker">Escribe la frase entera en inglés</p>
        <p className="prompt-es">{ex.phrase.es}</p>
        <p className="muted small">
          {n} palabras · el término clave es «<span lang="en">{ex.phrase.key}</span>»
        </p>
        <EnglishInput value={value} onChange={setValue} onSubmit={submit} locked={locked} placeholder="Escribe aquí…" multiline />
      </div>
      {!locked && (
        <Foot>
          <button type="button" className="btn btn-ink btn-block" disabled={!value.trim()} onClick={submit}>
            Comprobar
          </button>
        </Foot>
      )}
    </>
  );
}

// ---------- Dictado de números ----------

function Dictation({ ex, locked, onCheck }: Props<Of<'dictation'>>) {
  const [value, setValue] = useState('');
  const { progress } = useStore();
  const voice = useListenable();
  const { item } = ex;
  useEffect(() => {
    if (voice) void speak(item.say);
  }, [item.say, voice]);
  const submit = () => value.trim() && onCheck({ correct: checkNumber(item, value), typed: value.trim() });
  const placeholder = { time: 'Ej.: 17:30', price: 'Ej.: 24,50', number: 'Ej.: 15', year: 'Ej.: 1988', phone: 'Ej.: 612 345 678', date: 'Ej.: 21/3' }[item.kind];
  return (
    <>
      <div className="ex-body">
        <p className="ex-kicker">Dictado · {item.ask}</p>
        {voice ? (
          <div className="listen-big">
            <Speak text={item.say} slow big />
          </div>
        ) : (
          <>
            <p className="muted small">
              {progress.settings.sound ? 'Sin voz inglesa en este dispositivo' : 'Tienes el audio desactivado'}: léelo y escríbelo en cifras.
            </p>
            <p className="prompt-en" lang="en">
              {item.say}
            </p>
          </>
        )}
        {locked && voice && (
          <p className="prompt-en" lang="en">
            {item.say}
          </p>
        )}
        <EnglishInput value={value} onChange={setValue} onSubmit={submit} locked={locked} placeholder={placeholder} mode={item.kind === 'time' || item.kind === 'date' ? 'text' : 'decimal'} />
      </div>
      {!locked && (
        <Foot>
          <button type="button" className="btn btn-ink btn-block" disabled={!value.trim()} onClick={submit}>
            Comprobar
          </button>
        </Foot>
      )}
    </>
  );
}

// ---------- Ordenar un diálogo ----------

function Order({ ex, locked, onCheck }: Props<Of<'order'>>) {
  // Posiciones de `lines` en el orden en que se han tocado.
  const [chosen, setChosen] = useState<number[]>([]);
  const label = (who: 'npc' | 'me') => (who === 'npc' ? ex.partner.name : 'Tú');
  const full = chosen.length === ex.lines.length;
  return (
    <>
      <div className="ex-body">
        <p className="ex-kicker">Ordena la conversación</p>
        <p className="muted small">Toca las líneas en el orden en que se dicen. Toca una ya puesta para quitarla.</p>
        <ol className="order-done" aria-live="polite">
          {chosen.map((li, k) => (
            <li key={li}>
              <button type="button" className={`order-line ${ex.lines[li].who}`} disabled={locked} onClick={() => setChosen((c) => c.filter((x) => x !== li))} lang="en">
                <span className="order-who">
                  {k + 1}. {label(ex.lines[li].who)}
                </span>
                {ex.lines[li].text}
              </button>
            </li>
          ))}
        </ol>
        {!full && (
          <div className="order-bank">
            {ex.shuffled
              .filter((li) => !chosen.includes(li))
              .map((li) => (
                <button key={li} type="button" className={`order-line ${ex.lines[li].who}`} disabled={locked} onClick={() => setChosen((c) => [...c, li])} lang="en">
                  <span className="order-who">{label(ex.lines[li].who)}</span>
                  {ex.lines[li].text}
                </button>
              ))}
          </div>
        )}
      </div>
      {!locked && (
        <Foot>
          <button type="button" className="btn btn-ink btn-block" disabled={!full} onClick={() => onCheck({ correct: chosen.every((li, k) => li === k) })}>
            Comprobar
          </button>
        </Foot>
      )}
    </>
  );
}

// ---------- Parejas ----------

function Match({ ex, locked, onCheck }: Props<Of<'match'>>) {
  const left = useMemo(() => shuffle(ex.pairs.map((p) => p.en)), [ex]);
  const right = useMemo(() => shuffle(ex.pairs.map((p) => p.es)), [ex]);
  const [en, setEn] = useState<string | null>(null);
  const [es, setEs] = useState<string | null>(null);
  const [done, setDone] = useState<string[]>([]);
  const [wrong, setWrong] = useState<string | null>(null);
  const [mistakes, setMistakes] = useState(0);
  // Las parejas que se han cruzado: el término tocado y el dueño de la traducción equivocada.
  const [missed, setMissed] = useState<string[]>([]);

  useEffect(() => {
    if (!en || !es) return;
    const ok = ex.pairs.some((p) => p.en === en && p.es === es);
    if (ok) {
      const next = [...done, en];
      setDone(next);
      if (next.length === ex.pairs.length) onCheck({ correct: mistakes <= MATCH_TOLERANCE, mistakes, missed });
    } else {
      const owner = ex.pairs.find((p) => p.es === es)?.en;
      setMistakes((m) => m + 1);
      setMissed((m) => [...new Set([...m, en, ...(owner ? [owner] : [])])]);
      setWrong(en + '|' + es);
      setTimeout(() => setWrong(null), 500);
    }
    setEn(null);
    setEs(null);
  }, [en, es]);

  const doneEs = ex.pairs.filter((p) => done.includes(p.en)).map((p) => p.es);
  const cls = (side: 'en' | 'es', v: string) => {
    const isDone = side === 'en' ? done.includes(v) : doneEs.includes(v);
    const sel = side === 'en' ? en === v : es === v;
    const bad = wrong && wrong.split('|')[side === 'en' ? 0 : 1] === v;
    return `pair ${isDone ? 'done' : ''} ${sel ? 'picked' : ''} ${bad ? 'shake' : ''}`;
  };

  return (
    <div className="ex-body">
      <p className="ex-kicker">Une cada término con su traducción</p>
      <div className="pairs">
        <div className="pairs-col" lang="en">
          {left.map((v) => (
            <button
              key={v}
              type="button"
              className={cls('en', v)}
              disabled={locked || done.includes(v)}
              onClick={() => {
                setEn(v);
                void speak(v);
              }}
            >
              {v}
            </button>
          ))}
        </div>
        <div className="pairs-col">
          {right.map((v) => (
            <button key={v} type="button" className={cls('es', v)} disabled={locked || doneEs.includes(v)} onClick={() => setEs(v)}>
              {v}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
