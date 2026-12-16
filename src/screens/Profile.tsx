import { useEffect, useRef, useState } from 'react';
import { IosSteps } from '../components/InstallGuide';
import { ProgressBar, Stamp, TopBar } from '../components/ui';
import { allLessons, curiositiesOf, packMeta, sectorNames, units } from '../data';
import { streak } from '../engine/dates';
import { curiositiesRead, doneLessons, learnedIds, levelNames, LEVELS, masteredCount, parseBackup, rank, unitComplete } from '../engine/progress';
import { iosInstallHint, useInstallPrompt } from '../services/install';
import { recognitionSupported } from '../services/recognition';
import { referenceVoiceName, speak, speechSupported, useEnglishVoice } from '../services/speech';
import { downloadBackup, isPersisted } from '../services/storage';
import { navigate } from '../state/router';
import { useStore } from '../state/store';
import type { Theme, Variety } from '../types';
import { Onboarding } from './Onboarding';

export function Profile() {
  const { progress, setSettings, setLevel, replace, reset } = useStore();
  const [editing, setEditing] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const file = useRef<HTMLInputElement>(null);
  const voice = useEnglishVoice();
  const install = useInstallPrompt();
  const ios = iosInstallHint();
  const [persisted, setPersisted] = useState<boolean | null>(null);
  useEffect(() => {
    void isPersisted().then(setPersisted);
  }, []);
  const r = rank(progress.xp);
  const done = doneLessons(progress).length;
  const total = allLessons(progress.packs).length;
  const s = progress.settings;

  if (editing) return <Onboarding editing onDone={() => setEditing(false)} />;

  const importFile = async (f: File) => {
    try {
      const parsed = parseBackup(JSON.parse(await f.text()));
      if (!parsed) throw new Error();
      replace({ ...parsed, onboarded: true });
      setMsg('Progreso importado.');
    } catch {
      setMsg('Ese fichero no es una copia de TourPlay.');
    }
  };

  return (
    <div className="page">
      <TopBar title="Perfil" />
      <section className="rank-card">
        <p className="hero-kicker">Tu rango</p>
        <h1>{r.title}</h1>
        <p className="muted small">{r.next ? `${progress.xp} / ${r.next} XP para el siguiente rango` : `${progress.xp} XP · rango máximo`}</p>
        {r.next && <ProgressBar value={(progress.xp - r.min) / (r.next - r.min)} />}
      </section>

      <section className="review-stats four">
        <div>
          <strong>🔥 {streak(progress.days)}</strong>
          <span>días de racha</span>
        </div>
        <div>
          <strong>
            {done}/{total}
          </strong>
          <span>lecciones</span>
        </div>
        <div>
          <strong>{learnedIds(progress).length}</strong>
          <span>frases ({masteredCount(progress)} dominadas)</span>
        </div>
        <div>
          <strong>
            {curiositiesRead(progress)}/{curiositiesOf(progress.packs).length}
          </strong>
          <span>curiosidades</span>
        </div>
      </section>

      <h2 className="section-title">Pasaporte</h2>
      <div className="passport">
        {units.map((u, i) => (
          <Stamp key={u.id} label={u.title} icon={u.icon} color={u.color} done={unitComplete(progress, u)} size={96} rotate={((i * 37) % 24) - 12} />
        ))}
      </div>

      <h2 className="section-title">Destinos y sectores</h2>
      <div className="settings">
        <p className="setting-row">
          <span className="grow">
            {progress.packs.map((id) => packMeta(id)?.name).filter(Boolean).join(', ')}
            <span className="muted small">
              {' · '}
              {progress.profile.length ? progress.profile.map((p) => sectorNames[p]).join(', ') : 'todos los sectores'}
            </span>
          </span>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => setEditing(true)}>
            Cambiar
          </button>
        </p>
      </div>

      <h2 className="section-title">Nivel</h2>
      <div className="settings">
        <div className="setting-row">
          <span className="grow">
            {progress.level ? levelNames[progress.level] : 'Sin elegir'}
            {progress.placement && (
              <span className="muted small">
                {' · '}prueba: {progress.placement.right}/{progress.placement.total}
              </span>
            )}
          </span>
          <div className="seg">
            {LEVELS.map((l) => (
              <button key={l} type="button" className={progress.level === l ? 'on' : ''} onClick={() => setLevel(l)}>
                {levelNames[l]}
              </button>
            ))}
          </div>
        </div>
        <p className="setting-row">
          <span className="grow small muted">El nivel decide qué itinerario sale primero. Todo el curso está abierto.</span>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => navigate('/nivel')}>
            {progress.placement ? 'Repetir la prueba' : 'Hacer la prueba'}
          </button>
        </p>
      </div>

      <h2 className="section-title">Ajustes</h2>
      <div className="settings">
        <div className="setting-row">
          <span className="grow">
            Inglés de referencia
            <span className="muted small"> · la voz de las frases y la ortografía</span>
          </span>
          <div className="seg">
            {(
              [
                ['gb', 'Británico'],
                ['us', 'Americano'],
              ] as [Variety, string][]
            ).map(([v, l]) => (
              <button key={v} type="button" className={s.variety === v ? 'on' : ''} onClick={() => setSettings({ variety: v })}>
                {l}
              </button>
            ))}
          </div>
        </div>
        {recognitionSupported() && (
          <label className="setting-row">
            <span className="grow">
              Contestar hablando en los juegos de rol
              <span className="muted small"> · necesita conexión; siempre puedes tocar la respuesta</span>
            </span>
            <input type="checkbox" checked={s.speakTurns} onChange={(e) => setSettings({ speakTurns: e.target.checked })} />
          </label>
        )}
        <label className="setting-row">
          <span className="grow">Audio en inglés</span>
          <input type="checkbox" checked={s.sound} onChange={(e) => setSettings({ sound: e.target.checked })} />
        </label>
        <div className="setting-row">
          <span className="grow">Velocidad de la voz</span>
          <div className="seg">
            {[
              { v: 0.85, l: 'Pausada' },
              { v: 1, l: 'Normal' },
              { v: 1.15, l: 'Rápida' },
            ].map((o) => (
              <button key={o.v} type="button" className={s.rate === o.v ? 'on' : ''} onClick={() => setSettings({ rate: o.v })}>
                {o.l}
              </button>
            ))}
          </div>
        </div>
        {speechSupported() && (
          <div className="setting-row">
            <span className="grow small muted">
              {voice
                ? `Voz: ${referenceVoiceName()}. Los clientes de otros países usan la voz de su idioma si el dispositivo la tiene.`
                : 'No se ha encontrado una voz inglesa: instala una en los ajustes de voz del sistema.'}
            </span>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => void speak('Welcome! The old town is just a short walk from here.', { force: true })}>
              Probar la voz
            </button>
          </div>
        )}
        <div className="setting-row">
          <span className="grow">Tema</span>
          <div className="seg">
            {(
              [
                ['auto', 'Auto'],
                ['light', 'Claro'],
                ['dark', 'Oscuro'],
              ] as [Theme, string][]
            ).map(([v, l]) => (
              <button key={v} type="button" className={s.theme === v ? 'on' : ''} onClick={() => setSettings({ theme: v })}>
                {l}
              </button>
            ))}
          </div>
        </div>
        {ios && (
          <div className="setting-row wrap">
            <span className="grow">Instalar como app en el iPhone (funciona sin conexión y no se pierde el progreso)</span>
            <IosSteps />
          </div>
        )}
        {install && (
          <p className="setting-row">
            <span className="grow">Instalar como app (funciona sin conexión)</span>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => void install()}>
              Instalar
            </button>
          </p>
        )}
      </div>

      <h2 className="section-title">Tu progreso</h2>
      <div className="settings">
        <p className="setting-row">
          <span className="grow small muted">
            Se guarda solo en este dispositivo. Descarga una copia para pasarlo a otro.
            {persisted === true && ' El navegador lo tiene protegido: no lo borrará para liberar espacio.'}
            {persisted === false && ios && ' Mientras no instales la app, Safari puede borrarlo si pasas una semana sin abrirla.'}
          </span>
        </p>
        <div className="setting-row wrap">
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => downloadBackup(progress)}>
            Descargar copia
          </button>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => file.current?.click()}>
            Importar copia
          </button>
          <button
            type="button"
            className="btn btn-ghost btn-sm danger-text"
            onClick={() => {
              if (window.confirm('¿Borrar todo el progreso? No se puede deshacer.')) reset();
            }}
          >
            Borrar progreso
          </button>
          <input
            ref={file}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) void importFile(f);
              e.target.value = '';
            }}
          />
        </div>
        {msg && <p className="setting-row small">{msg}</p>}
      </div>
      <p className="center muted small pad">TourPlay {__APP_VERSION__} · Inglés para turismo</p>
    </div>
  );
}
