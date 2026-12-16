import { Speak, TopBar } from '../components/ui';
import { SayIt } from '../components/Voice';
import { loadedPack } from '../data';
import { hardWords } from '../data/pronunciation';
import { canListen } from '../services/recognition';
import { goBack } from '../state/router';
import { useStore } from '../state/store';

/**
 * Pronunciación: cómo decir los nombres del destino para que un cliente los entienda (y cómo los
 * dirá él), y las palabras inglesas que más se tuercen. Con el micrófono se comprueba si un oído
 * inglés te entiende.
 */
export function Pronunciation() {
  const { progress } = useStore();
  const packs = progress.packs.map((id) => loadedPack(id)).filter((p) => !!p);
  return (
    <div className="page">
      <TopBar
        left={
          <button type="button" className="icon-btn" onClick={() => goBack('/glosario')} aria-label="Volver">
            ‹
          </button>
        }
        title="Pronunciación"
      />
      <p className="muted pad-x">
        Escucha cómo suena cada palabra con voz inglesa{canListen() ? ' y pulsa el micrófono para ver si un oído inglés te entiende' : ''}. Lo escrito entre comillas es una aproximación a la española; la
        sílaba fuerte va en mayúsculas.
      </p>

      {packs.map((pack) => (
        <section key={pack.id}>
          <h2 className="section-title">
            {pack.icon} Nombres de {pack.name}
          </h2>
          <p className="muted small pad-x">El altavoz lo dice como lo diría un cliente británico: así lo reconocerás cuando te lo pregunten.</p>
          <ul className="terms">
            {pack.names.map((n) => (
              <li key={n.name} className="term">
                <div className="term-head">
                  <span className="term-en">{n.name}</span>
                  <span className="term-tools">
                    <Speak text={n.name} label={`Cómo lo dice un británico: ${n.name}`} />
                    <SayIt forms={[n.name]} label={n.name} />
                  </span>
                </div>
                <div className="term-es">Lo oirás como «{n.heard}»</div>
                <div className="term-note">{n.tip}</div>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <h2 className="section-title">Palabras traicioneras</h2>
      <ul className="terms">
        {hardWords.map((w) => (
          <li key={w.en} className="term">
            <div className="term-head">
              <span className="term-en" lang="en">
                {w.en}
              </span>
              <span className="term-tools">
                <Speak text={w.en} slow />
                <SayIt forms={[w.en, ...(w.heardAs ?? [])]} label={w.en} />
              </span>
            </div>
            <div className="term-es">
              {w.es} · suena «{w.say}»
            </div>
            <div className="term-note">{w.tip}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
