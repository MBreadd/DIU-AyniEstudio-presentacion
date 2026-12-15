import { type CSSProperties, useState } from 'react';

import { Choices, SlideDialog } from './ui';

type Bounds = readonly [left: number, top: number, width: number, height: number];

interface Capture {
  file: string;
  alt: string;
  ratio: number;
}

interface Change {
  code: string;
  paper: Capture;
  proposal: Capture;
  web: Capture;
  evidence: string;
  proposalNote: string;
  webNote: string;
  points: readonly { label: string; detail: string; proposal: Bounds; web: Bounds }[];
}

const captureUrls = import.meta.glob<string>('../../capturas/*.png', {
  eager: true,
  import: 'default',
  query: '?url',
});

export const captureUrl = (file: string) => captureUrls[`../../capturas/${file}`];

const CHANGES: Record<5 | 6 | 7, Change> = {
  5: {
    code: 'C01',
    paper: { file: 'papel_registro.png', alt: 'Sketch del registro con curso, tema y tiempo en campos separados', ratio: 489 / 861 },
    proposal: { file: 'rediseno_C01.png', alt: 'Propuesta S02 con una tarjeta de resumen y edición directa del tema', ratio: 1600 / 1056 },
    web: { file: 'S03_mapa.png', alt: 'S03 con el resumen académico encima del mapa y el botón Editar mi registro', ratio: 780 / 1928 },
    evidence: 'E1 verbalizó «programación uno» al indicar el tema. La observación quedó pendiente de confirmación visual.',
    proposalNote: 'La propuesta resume los datos en S02 y permite editar el tema desde esa tarjeta.',
    webNote: 'S03 repite los datos de la búsqueda y permite volver al formulario para editarlos.',
    points: [
      { label: 'Curso', detail: 'Investigación Operativa es el curso.', proposal: [10, 25.5, 28.2, 5.8], web: [7.1, 22.7, 46.6, 2.4] },
      { label: 'Tema', detail: 'Método simplex es el tema específico.', proposal: [10, 34.8, 28.2, 5.6], web: [54, 22.7, 30, 2.4] },
      { label: 'Disponibilidad', detail: 'Los 30 minutos corresponden a la disponibilidad propia.', proposal: [10, 43.9, 28.2, 5.6], web: [7.1, 22.7, 84, 4.7] },
    ],
  },
  6: {
    code: 'C02',
    paper: { file: 'papel_perfil.png', alt: 'Sketch del perfil de A12 con el botón Solicitar estudiar', ratio: 297 / 510 },
    proposal: { file: 'rediseno_C02.png', alt: 'Propuesta S04 con aviso de espera, vigencia prevista y opción de cancelar', ratio: 1600 / 1056 },
    web: { file: 'S04b_solicitud_enviada.png', alt: 'S04b confirma el envío a A12 y ofrece Volver al mapa', ratio: 780 / 1688 },
    evidence: 'E1 y P1 anunciaron el envío. La comprensión del estado de espera quedó por comprobar.',
    proposalNote: 'La propuesta añade un aviso persistente, una vigencia y una opción de cancelar.',
    webNote: 'S04b muestra la espera y ofrece «Volver al mapa». La vigencia y la cancelación quedan por definir en el informe.',
    points: [
      { label: 'Envío', detail: 'El aviso identifica a A12 como destinatario.', proposal: [10.3, 46.5, 27.7, 7.3], web: [8.4, 49, 82, 3.6] },
      { label: 'Espera', detail: 'El mapa conserva el acceso a la solicitud pendiente hasta recibir una respuesta.', proposal: [10.3, 64.3, 27.7, 6.1], web: [8.4, 52.6, 82, 4] },
      { label: 'Volver al mapa', detail: 'El botón de envío da paso a «Volver al mapa» en la versión documentada.', proposal: [10.3, 64.3, 27.7, 6.1], web: [7.4, 59, 38, 6.5] },
    ],
  },
  7: {
    code: 'C03',
    paper: { file: 'papel_sesion.png', alt: 'Sketch de la sesión activa con alias, ubicación y tiempo restante', ratio: 450 / 874 },
    proposal: { file: 'rediseno_C03.png', alt: 'Propuesta S06 que agrupa integrantes, punto de encuentro, tiempo y estado', ratio: 1600 / 1056 },
    web: { file: 'S06_sesion.png', alt: 'S06 muestra Estudiando, Zona B, Mesa 6, 24 minutos y tres integrantes', ratio: 780 / 1688 },
    evidence: 'E1 precisó integrantes y ubicación. P1 mencionó los elementos sin leer sus valores.',
    proposalNote: 'La propuesta reúne los alias y el punto de encuentro bajo el estado de sesión.',
    webNote: 'S06 reúne el estado «Estudiando», la ubicación exacta, el tiempo y los tres integrantes.',
    points: [
      { label: 'Integrantes', detail: 'El escenario simulado reúne a A12, A08 y Tú.', proposal: [10.3, 31.4, 27.7, 14.5], web: [7.2, 42.5, 86, 15.5] },
      { label: 'Mesa', detail: 'Zona B · Mesa 6 se revela tras aceptar la invitación de A08.', proposal: [11.6, 46.1, 25.2, 5.8], web: [7.4, 30.4, 85, 5.0] },
      { label: 'Tiempo', detail: 'El escenario muestra 24 min restantes fijos junto al estado «Estudiando».', proposal: [10.3, 54.4, 27.7, 5.8], web: [7.4, 25.7, 85, 14.2] },
    ],
  },
};

export function BeforeAfter({ number }: { number: keyof typeof CHANGES }) {
  const change = CHANGES[number];
  const [version, setVersion] = useState(0);
  const [pointIndex, setPointIndex] = useState(0);
  const [zoom, setZoom] = useState<{ capture: Capture; title: string }>();
  const showWeb = version === 1;
  const after = showWeb ? change.web : change.proposal;
  const afterTitle = showWeb ? 'Web documentada' : 'Propuesta de rediseño';
  const point = change.points[pointIndex];

  return (
    <div className="deck-comparison">
      <div className="deck-comparison-media">
        <Choices
          label="Versión posterior al prototipo en papel"
          options={['Propuesta de rediseño', 'Web documentada']}
          active={version}
          onSelect={setVersion}
        />
        <div className="deck-comparison-pair">
          <CaptureFigure
            capture={change.paper}
            title="Prototipo en papel"
            onZoom={() => setZoom({ capture: change.paper, title: 'Prototipo en papel' })}
          />
          <CaptureFigure
            capture={after}
            title={afterTitle}
            bounds={showWeb ? point.web : point.proposal}
            onZoom={() => setZoom({ capture: after, title: afterTitle })}
          />
        </div>
      </div>
      <div className="deck-comparison-notes">
        <p className="deck-eyebrow">{change.code} · Observación del entregable 3</p>
        <p>{change.evidence}</p>
        <Choices label="Resaltar en la captura" options={change.points.map(({ label }) => label)} active={pointIndex} onSelect={setPointIndex} />
        <div className="deck-note" aria-live="polite">
          <strong>{point.label}</strong>
          <p>{point.detail}</p>
        </div>
        <p className="deck-muted">{showWeb ? change.webNote : change.proposalNote}</p>
        <span className="deck-status">Implementado · Evaluación pendiente</span>
      </div>
      {zoom && (
        <SlideDialog title={zoom.title} onClose={() => setZoom(undefined)}>
          <img className="deck-dialog-image" src={captureUrl(zoom.capture.file)} alt={zoom.capture.alt} />
        </SlideDialog>
      )}
    </div>
  );
}

function CaptureFigure({ capture, title, onZoom, bounds }: {
  capture: Capture;
  title: string;
  onZoom: () => void;
  bounds?: Bounds;
}) {
  const [left, top, width, height] = bounds ?? [];

  return (
    <figure className="deck-capture">
      <button type="button" onClick={onZoom} aria-label={`Ampliar ${title.toLocaleLowerCase('es')}`}>
        <span className="deck-capture-image" style={{ '--deck-image-ratio': capture.ratio } as CSSProperties}>
          <img key={capture.file} src={captureUrl(capture.file)} alt={capture.alt} loading="lazy" />
          {bounds && <span aria-hidden="true" className="deck-image-highlight" style={{ left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }} />}
        </span>
      </button>
      <figcaption>{title}</figcaption>
    </figure>
  );
}
