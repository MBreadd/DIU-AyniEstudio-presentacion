import './presentation.css';

import { type PropsWithChildren, useCallback, useEffect, useRef, useState } from 'react';

import { SlideContent } from './slide-content';
import { DeckBrand } from './ui';

const CHAPTERS = [
  { start: 2, label: 'Problema y solución general' },
  { start: 4, label: 'Tareas representativas' },
  { start: 5, label: 'Revisión de la interfaz' },
  { start: 8, label: 'Vista general del prototipo' },
  { start: 10, label: 'Pantallas y funcionamiento' },
  { start: 15, label: 'Verificación y conclusiones' },
] as const;

const SLIDES = [
  { presenter: 'Jhair', title: 'Estudia en compañía.' },
  { presenter: 'Jhair', title: 'Estudiar cerca no siempre es estudiar juntos' },
  { presenter: 'Jhair', title: 'Una app hiperlocal de apoyo académico' },
  { presenter: 'Jhair', title: 'Tres tareas, tres niveles de complejidad' },
  { presenter: 'Leonardo', title: 'Registro académico' },
  { presenter: 'Leonardo', title: 'Solicitud silenciosa' },
  { presenter: 'Leonardo', title: 'Formación del microgrupo' },
  { presenter: 'Luis Mario', title: 'Del papel a un prototipo navegable' },
  { presenter: 'Luis Mario', title: 'Navegación y privacidad progresiva' },
  { presenter: 'Alysson', title: 'T1 · Registrar el estudio' },
  { presenter: 'Alysson', title: 'T2 · Enviar una solicitud silenciosa' },
  { presenter: 'Alysson', title: 'T3 · Aceptar y formar el microgrupo' },
  { presenter: 'Alysson', title: 'T3 · Ayuda y materiales del grupo' },
  { presenter: 'Alysson', title: 'Estados alternos y cierre de sesión' },
  { presenter: 'Luis Mario', title: '¿Qué se ha comprobado hasta ahora?' },
  { presenter: 'Luis Mario', title: 'Conclusiones del cuarto entregable' },
] as const;

export function Presentation() {
  const deck = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLElement>(null);
  const indexButton = useRef<HTMLButtonElement>(null);
  const [number, setNumber] = useState(1);
  const [indexOpen, setIndexOpen] = useState(false);
  const [jumpFrom, setJumpFrom] = useState<number>();
  const [fullscreen, setFullscreen] = useState(false);
  const [fullscreenAvailable, setFullscreenAvailable] = useState(false);
  const [fullscreenMessage, setFullscreenMessage] = useState('');
  const chapter = [...CHAPTERS].reverse().find(({ start }) => number >= start);

  const goToSlide = useCallback((target: number) => {
    setIndexOpen(false);
    setNumber(Math.max(1, Math.min(SLIDES.length, target)));
  }, []);

  const focusSlide = useCallback(() => {
    deck.current?.querySelector<HTMLElement>(`#deck-slide-${number}-title`)?.focus({ preventScroll: true });
  }, [number]);

  useEffect(() => {
    if (stage.current) stage.current.scrollTop = 0;
    focusSlide();
  }, [focusSlide]);

  useEffect(() => {
    setFullscreenAvailable(Boolean(document.fullscreenEnabled && deck.current?.requestFullscreen));
    const syncFullscreen = () => setFullscreen(document.fullscreenElement === deck.current);
    document.addEventListener('fullscreenchange', syncFullscreen);
    return () => document.removeEventListener('fullscreenchange', syncFullscreen);
  }, []);

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (event.defaultPrevented || event.isComposing || event.altKey || event.ctrlKey || event.metaKey) return;
      if (deck.current?.querySelector('dialog[open]')) return;
      if (indexOpen) {
        if (event.key === 'Escape') {
          event.preventDefault();
          setIndexOpen(false);
          indexButton.current?.focus();
        }
        return;
      }

      const target = event.target;
      if (target instanceof Element) {
        if (target.closest('input, select, textarea, [contenteditable], [data-deck-demo]')) return;
        if (event.key === ' ' && target.closest('button, a')) return;
      }
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight' || event.key === ' ') {
        event.preventDefault();
        if (!event.repeat) goToSlide(number + (event.key === 'ArrowLeft' ? -1 : 1));
      }
    }

    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [goToSlide, indexOpen, number]);

  async function toggleFullscreen() {
    if (!deck.current) return;
    setFullscreenMessage('');
    try {
      if (document.fullscreenElement === deck.current) await document.exitFullscreen();
      else await deck.current.requestFullscreen();
      focusSlide();
    } catch {
      setFullscreenMessage('El navegador no pudo activar la pantalla completa.');
    }
  }

  function jumpToChapter(start: number) {
    if (start === number) indexButton.current?.focus();
    else setJumpFrom(number);
    goToSlide(start);
  }

  return (
    <div className="study-deck" ref={deck}>
      <div className="deck-frame">
        <header className="deck-header">
          <DeckBrand />
          <div className="deck-header-actions">
            <button
              type="button"
              ref={indexButton}
              aria-expanded={indexOpen}
              aria-controls="deck-index"
              onClick={() => setIndexOpen(!indexOpen)}>
              Índice <span aria-hidden="true">{indexOpen ? '▴' : '▾'}</span>
            </button>
            {fullscreenAvailable && (
              <button type="button" onClick={toggleFullscreen} aria-pressed={fullscreen}>
                {fullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'}
              </button>
            )}
          </div>
          <nav className="deck-index" id="deck-index" aria-label="Índice del informe" hidden={!indexOpen}>
            <ol>
              {CHAPTERS.map(({ start, label }) => (
                <li key={start}>
                  <button
                    type="button"
                    aria-current={chapter?.start === start ? 'location' : undefined}
                    onClick={() => jumpToChapter(start)}>
                    <span>{label}</span>
                    <span className="deck-index-number" aria-label={`Diapositiva ${start}`}>
                      {String(start).padStart(2, '0')}
                    </span>
                  </button>
                </li>
              ))}
            </ol>
            {jumpFrom !== undefined && (
              <button type="button" className="deck-index-return" onClick={() => {
                if (jumpFrom === number) indexButton.current?.focus();
                goToSlide(jumpFrom);
                setJumpFrom(undefined);
              }}>
                Volver a la diapositiva {jumpFrom}
              </button>
            )}
          </nav>
          {fullscreenMessage && <p className="deck-fullscreen-message" role="status">{fullscreenMessage}</p>}
        </header>

        <main className="deck-stage" ref={stage}>
          {SLIDES.map(({ title }, index) => {
            const page = index + 1;
            return (
              <Slide key={page} number={page} title={title} active={number === page}>
                <SlideContent number={page} />
              </Slide>
            );
          })}
        </main>

        <footer className="deck-footer">
          <PresenterLabel name={SLIDES[number - 1].presenter} />
          <SlideNavigation number={number} onSelect={goToSlide} />
          <span className="deck-key-hint">← → · Espacio</span>
        </footer>
      </div>
    </div>
  );
}

function Slide({ number, title, active, children }: PropsWithChildren<{
  number: number;
  title: string;
  active: boolean;
}>) {
  const titleId = `deck-slide-${number}-title`;
  const chapter = [...CHAPTERS].reverse().find(({ start }) => number >= start);

  return (
    <article
      className={`deck-slide${number === 1 ? ' deck-cover' : ''}${number === 16 ? ' deck-closing' : ''}`}
      aria-labelledby={titleId}
      hidden={!active}>
      <header className="deck-slide-heading">
        <p className="deck-eyebrow">{chapter?.label ?? 'Diseño de Interfases de Usuario'}</p>
        <h1 id={titleId} tabIndex={-1}>{title}</h1>
      </header>
      {children}
    </article>
  );
}

function PresenterLabel({ name }: { name: string }) {
  return <p className="deck-presenter">Expone <strong>{name}</strong></p>;
}

function SlideNavigation({ number, onSelect }: { number: number; onSelect: (number: number) => void }) {
  return (
    <nav className="deck-navigation" aria-label="Navegación de diapositivas">
      <button type="button" disabled={number === 1} onClick={() => onSelect(number - 1)}>
        <span aria-hidden="true">← </span>Anterior
      </button>
      <output aria-live="polite" aria-label={`Diapositiva ${number} de ${SLIDES.length}`}>
        {String(number).padStart(2, '0')} <span>/</span> {SLIDES.length}
      </output>
      <button type="button" className="deck-primary" disabled={number === SLIDES.length} onClick={() => onSelect(number + 1)}>
        Siguiente<span aria-hidden="true"> →</span>
      </button>
    </nav>
  );
}
