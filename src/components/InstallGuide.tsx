/**
 * Cómo instalar TourPlay en un iPhone o iPad. Allí no hay botón de instalar: se añade a mano a
 * la pantalla de inicio desde Safari. Y sin instalar, Safari borra lo guardado por las webs que
 * no se abren en 7 días, así que el progreso corre peligro.
 */
import { useState } from 'react';
import { iosInstallHint } from '../services/install';
import { appUrl } from '../services/share';

const DISMISSED = 'tourplay:ios-install-hidden';

export function IosSteps() {
  const hint = iosInstallHint();
  const [copied, setCopied] = useState(false);
  if (hint === 'open-safari') {
    return (
      <>
        <p className="small">Estás en el navegador de otra app (Instagram, Facebook…) y desde aquí no se puede instalar. Ábrela en Safari: en el menú «···» o en el icono de la brújula, elige «Abrir en Safari».</p>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() =>
            void navigator.clipboard?.writeText(appUrl()).then(
              () => setCopied(true),
              () => {},
            )
          }
        >
          {copied ? 'Enlace copiado' : 'Copiar el enlace'}
        </button>
      </>
    );
  }
  if (hint !== 'share') return null;
  return (
    <ol className="ios-steps small">
      <li>
        Toca <strong>Compartir</strong>: el cuadrado con una flecha hacia arriba <span aria-hidden="true">⬆︎</span>. Si no lo ves, está en el menú «···».
      </li>
      <li>
        Elige <strong>Añadir a pantalla de inicio</strong> (puede estar en «Ver más»).
      </li>
      <li>
        Si aparece, deja activado <strong>Abrir como app web</strong>, y pulsa <strong>Añadir</strong>.
      </li>
    </ol>
  );
}

/** Tarjeta del inicio, para quien ya tiene progreso que perder. Se puede cerrar. */
export function IosInstallCard() {
  const [hidden, setHidden] = useState(() => {
    try {
      return localStorage.getItem(DISMISSED) === '1';
    } catch {
      return false;
    }
  });
  if (hidden || !iosInstallHint()) return null;
  const close = () => {
    setHidden(true);
    try {
      localStorage.setItem(DISMISSED, '1');
    } catch {
      /* se volverá a ver la próxima vez */
    }
  };
  return (
    <section className="ios-card" aria-labelledby="ios-card-title">
      <div className="ios-card-head">
        <h2 id="ios-card-title">Instala TourPlay para no perder tu progreso</h2>
        <button type="button" className="icon-btn" onClick={close} aria-label="Cerrar">
          ✕
        </button>
      </div>
      <p className="muted small">Safari borra lo que guardan las webs que no abres en una semana. Instalada en la pantalla de inicio, no: se abre como una app y funciona sin conexión.</p>
      <IosSteps />
    </section>
  );
}
