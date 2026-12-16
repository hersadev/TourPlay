import { Component, type ErrorInfo, type ReactNode } from 'react';

/**
 * Si una pantalla falla al dibujarse, en lugar de dejar la app en blanco se muestra un aviso
 * con salida. El progreso no se pierde: se guarda en cada cambio.
 */
export class ErrorBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info.componentStack);
  }

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;
    return (
      <div className="complete">
        <div className="complete-body">
          <div className="complete-emoji" aria-hidden="true">
            🚧
          </div>
          <h1>Algo ha fallado</h1>
          <p className="muted">Esta pantalla no se ha podido abrir. Tu progreso sigue guardado en este dispositivo.</p>
          <details>
            <summary>Detalles del error</summary>
            <code>{error.message || String(error)}</code>
          </details>
        </div>
        <footer className="ex-foot">
          <button
            type="button"
            className="btn btn-ink btn-block"
            onClick={() => {
              window.location.hash = '#/';
              window.location.reload();
            }}
          >
            Volver a la ruta
          </button>
        </footer>
      </div>
    );
  }
}
