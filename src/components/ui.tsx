import type { CSSProperties, ReactNode } from 'react';
import { navigateTab, useRoute } from '../state/router';
import { speak, speechSupported, type SpeakOptions } from '../services/speech';
import type { Accent } from '../types';

/** Botón de altavoz: dice el texto; con `slow`, también el botón de tortuga. */
export function Speak({
  text,
  voice,
  accent,
  slow = false,
  label = 'Escuchar',
  big = false,
}: {
  text: string;
  voice?: 'f' | 'm';
  accent?: Accent;
  slow?: boolean;
  label?: string;
  big?: boolean;
}) {
  if (!speechSupported()) return null;
  const say = (o: SpeakOptions) => void speak(text, { voice, accent, ...o });
  return (
    <span className="speak">
      <button type="button" className={big ? 'speak-btn big' : 'speak-btn'} onClick={() => say({})} aria-label={label} title={label}>
        <SpeakerIcon />
      </button>
      {slow && (
        <button type="button" className="speak-btn slow" onClick={() => say({ slow: true })} aria-label="Escuchar despacio" title="Despacio">
          🐢
        </button>
      )}
    </span>
  );
}

export function SpeakerIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" />
      <path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function MicIcon() {
  return (
    <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true">
      <rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor" />
      <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function ProgressBar({ value, color }: { value: number; color?: string }) {
  return (
    <div className="bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(value * 100)}>
      <div className="bar-fill" style={{ width: `${Math.max(0, Math.min(1, value)) * 100}%`, ...(color ? { background: color } : {}) }} />
    </div>
  );
}

export function TopBar({ title, left, right }: { title?: ReactNode; left?: ReactNode; right?: ReactNode }) {
  return (
    <header className="topbar">
      <div className="topbar-side">{left}</div>
      {title && <div className="topbar-title">{title}</div>}
      <div className="topbar-side right">{right}</div>
    </header>
  );
}

const TABS = [
  { path: '/', label: 'Ruta', icon: '🧭' },
  { path: '/repaso', label: 'Repaso', icon: '🔁' },
  { path: '/glosario', label: 'Glosario', icon: '📖' },
  { path: '/curiosidades', label: 'Cuéntalo', icon: '💬' },
  { path: '/perfil', label: 'Perfil', icon: '🪪' },
];

export function TabBar() {
  const [first = ''] = useRoute();
  const current = '/' + first;
  return (
    <nav className="tabbar" aria-label="Secciones">
      {TABS.map((t) => (
        <button
          key={t.path}
          type="button"
          className={current === t.path ? 'tab active' : 'tab'}
          aria-current={current === t.path ? 'page' : undefined}
          onClick={() => navigateTab(t.path)}
        >
          <span className="tab-icon" aria-hidden="true">
            {t.icon}
          </span>
          <span className="tab-label">{t.label}</span>
        </button>
      ))}
    </nav>
  );
}

/** Variables CSS con el color de un destino. */
export const unitStyle = (color: string): CSSProperties => ({ '--unit': color }) as CSSProperties;

/** Sello circular de pasaporte, con el nombre del destino alrededor. */
export function Stamp({ label, icon, color, done, size = 92, rotate = -8 }: { label: string; icon: string; color: string; done: boolean; size?: number; rotate?: number }) {
  const id = 'arc-' + label.replace(/\W/g, '');
  return (
    <svg
      className={done ? 'stamp done' : 'stamp'}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      style={{ color: done ? color : undefined, transform: `rotate(${rotate}deg)` }}
      role="img"
      aria-label={`${label}${done ? ': completado' : ': pendiente'}`}
    >
      <defs>
        {/* Círculo que empieza abajo y gira en el sentido de las agujas: su mitad cae arriba. */}
        <path id={id} d="M50,84 A34,34 0 1,1 50,16 A34,34 0 1,1 50,84" />
      </defs>
      <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="3" />
      <circle cx="50" cy="50" r="27" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
      <text fontSize={label.length > 22 ? 8 : label.length > 14 ? 9.5 : 11} fontWeight="700" letterSpacing={label.length > 22 ? 0.6 : 1.5} fill="currentColor">
        <textPath href={`#${id}`} startOffset="50%" textAnchor="middle">
          {label.toUpperCase()}
        </textPath>
      </text>
      <text x="50" y="58" fontSize="24" textAnchor="middle" style={{ filter: done ? undefined : 'grayscale(1)', opacity: done ? 1 : 0.45 }}>
        {icon}
      </text>
    </svg>
  );
}
