import type { ReactNode } from 'react';
import { TabBar } from './components/ui';
import { CuriosityReader, Curiosities } from './screens/Curiosities';
import { Glossary } from './screens/Glossary';
import { Home } from './screens/Home';
import { LessonRoute } from './screens/LessonRoute';
import { Onboarding } from './screens/Onboarding';
import { PlacementRoute } from './screens/Placement';
import { Profile } from './screens/Profile';
import { Pronunciation } from './screens/Pronunciation';
import { Review, ReviewSession } from './screens/Review';
import { UnitScreen } from './screens/UnitScreen';
import { useUpdate } from './services/install';
import { usePacks } from './state/content';
import { Redirect, useRoute } from './state/router';
import { useStore } from './state/store';

/** Pantalla con la barra de pestañas abajo. */
const Tabbed = ({ children }: { children: ReactNode }) => (
  <div className="shell">
    <UpdateBanner />
    <main className="shell-main">{children}</main>
    <TabBar />
  </div>
);

/** Aviso de versión nueva. Solo entre pantallas, nunca a mitad de una lección. */
function UpdateBanner() {
  const update = useUpdate();
  if (!update) return null;
  return (
    <div className="update-banner" role="status">
      <span>Hay una versión nueva de TourPlay.</span>
      <button type="button" className="btn btn-sm btn-ink" onClick={update}>
        Actualizar
      </button>
    </div>
  );
}

export function App() {
  const { progress } = useStore();
  const [first = '', second] = useRoute();
  const packs = usePacks(progress.onboarded ? progress.packs : []);

  if (!progress.onboarded) return <Onboarding />;
  if (packs !== 'ready') {
    return (
      <div className="loading" role="status">
        {packs === 'loading' ? 'Cargando tu destino…' : 'No se ha podido descargar tu destino. Se reintentará al volver la conexión.'}
      </div>
    );
  }

  switch (first) {
    case '':
      return (
        <Tabbed>
          <Home />
        </Tabbed>
      );
    case 'destino':
      return second ? (
        <Tabbed>
          <UnitScreen id={second} />
        </Tabbed>
      ) : (
        <Redirect to="/" />
      );
    case 'leccion':
      return second ? <LessonRoute id={second} /> : <Redirect to="/" />;
    case 'repaso':
      if (second === 'frases' || second === 'libre' || second === 'situaciones' || second === 'dictado') return <ReviewSession key={second} kind={second} />;
      return (
        <Tabbed>
          <Review />
        </Tabbed>
      );
    case 'glosario':
      return (
        <Tabbed>
          <Glossary sector={second} />
        </Tabbed>
      );
    case 'curiosidades':
      return second ? (
        <CuriosityReader key={second} id={second} />
      ) : (
        <Tabbed>
          <Curiosities />
        </Tabbed>
      );
    case 'nivel':
      return <PlacementRoute />;
    case 'pronunciacion':
      return (
        <Tabbed>
          <Pronunciation />
        </Tabbed>
      );
    case 'perfil':
      return (
        <Tabbed>
          <Profile />
        </Tabbed>
      );
    default:
      return <Redirect to="/" />;
  }
}
