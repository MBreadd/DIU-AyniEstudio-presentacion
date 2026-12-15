import { useState } from 'react';

import { BeforeAfter, captureUrl } from './before-after';
import { DemoSlide, AlternateDemos } from './demo';
import { SESSION, STUDENTS } from './scenario';
import { Choices, SlideDialog } from './ui';

const AUTHORS = [
  'Cruz Ramos, Alysson Kiara',
  'Figueroa Estrella, Jhair Alberto',
  'Palomino Antón, Leonardo David',
  'Saldaña Sánchez, Luis Mario',
] as const;

const BARRIERS = [
  { title: 'Timidez y silencio', need: 'Pedir ayuda sin interrumpir a quien estudia.', response: 'Contacto discreto dentro de la biblioteca.' },
  { title: 'Afinidad académica', need: 'Encontrar a alguien que esté estudiando el mismo tema del curso.', response: 'Coincidencias por curso y tema.' },
  { title: 'Tiempo y privacidad', need: 'Decidir con quién colaborar y qué información compartir.', response: 'Disponibilidad visible y ubicación exacta tras aceptar.' },
] as const;

const SOLUTION = [
  { name: 'Registrar', description: 'Indicar el curso, el tema específico y el tiempo del que dispones.' },
  { name: 'Encontrar', description: 'Consultar coincidencias por alias, tema, zona aproximada y disponibilidad.' },
  { name: 'Solicitar', description: 'Enviar una solicitud silenciosa y esperar una respuesta voluntaria.' },
  { name: 'Coordinar', description: 'Consultar integrantes, mesa de encuentro y tiempo restante.' },
] as const;

const TASKS = [
  { label: 'T1 · Fácil', title: 'Registro académico', prompt: 'Registra el curso Investigación Operativa, el tema método simplex y tu disponibilidad de 30 minutos.', result: 'El mapa muestra esos datos y el estado de búsqueda activa.' },
  { label: 'T2 · Intermedia', title: 'Solicitud silenciosa', prompt: 'Consulta el perfil de A12 en Zona B, con 25 minutos disponibles, y solicita estudiar.', result: 'Aparece la confirmación del envío y el estado pendiente.' },
  { label: 'T3 · Difícil', title: 'Formación del microgrupo', prompt: 'Como receptor, revisa y acepta la invitación simulada de A08.', result: 'A12, A08 y Tú aparecen en Zona B · Mesa 6, con 24 minutos restantes.' },
] as const;

const STAGES = [
  { name: 'Registro', description: 'S01 → S02 · Inicio y datos académicos' },
  { name: 'Búsqueda y solicitud', description: 'S03 → S04 / S04b · Perfil de A12, envío y espera' },
  { name: 'Invitación y sesión', description: 'S05 → S06 · Invitación de A08 y encuentro' },
  { name: 'Materiales', description: 'S07 → S07c · Guía y recursos' },
] as const;

const CHECKS = [
  { title: 'Registro', detail: 'S03 repite curso, tema y 30 min. Permite editar el registro.', file: 'S03_mapa.png', alt: 'Mapa con el resumen y Editar mi registro' },
  { title: 'Envío', detail: 'S04b identifica a A12 y comunica la espera.', file: 'S04b_solicitud_enviada.png', alt: 'Perfil A12 con el aviso Esperando respuesta' },
  { title: 'Encuentro', detail: 'S06 reúne integrantes, mesa, estado y tiempo restante.', file: 'S06_sesion.png', alt: 'Pantalla del microgrupo y punto de encuentro' },
  { title: 'Navegación', detail: 'S03c devuelve al mapa tras rechazar. S06b pide confirmación antes de finalizar en S08.', file: 'S06b_confirmar_cierre.png', alt: 'Diálogo de confirmación sobre la sesión activa' },
] as const;

const NAVIGATION_CAPTURES = [
  { title: 'S03c · Rechazo', file: 'S03c_invitacion_rechazada.png', alt: 'Mapa que conserva el registro tras rechazar la invitación' },
  { title: 'S06b · Confirmación', file: 'S06b_confirmar_cierre.png', alt: 'Diálogo de confirmación sobre la sesión activa' },
  { title: 'S08 · Cierre', file: 'S08_sesion_finalizada.png', alt: 'Pantalla que confirma la finalización de la sesión' },
] as const;

const REGISTRATION_CAPTURES = [
  { title: 'Boceto del registro', file: 'papel_registro.png', alt: 'Boceto en papel del registro académico' },
  { title: 'Registro en la web del informe', file: 'S02_registro.png', alt: 'Formulario web de registro con el curso, el tema y la disponibilidad' },
] as const;

export function SlideContent({ number }: { number: number }) {
  switch (number) {
    case 1: return <Cover />;
    case 2: return <Problem />;
    case 3: return <Solution />;
    case 4: return <Tasks />;
    case 5:
    case 6:
    case 7: return <BeforeAfter number={number} />;
    case 8: return <Tools />;
    case 9: return <Privacy />;
    case 10:
      return (
        <DemoSlide
          kind="registration"
          screenshot="S02_registro.png"
          steps={['Elige Investigación Operativa y método simplex.', 'Indica 30 minutos. Puedes ofrecer ayuda con inventarios.', 'Continúa al mapa y comprueba el resumen editable.']}
        />
      );
    case 11:
      return (
        <DemoSlide
          kind="request"
          screenshot="S04b_solicitud_enviada.png"
          steps={['Abre el perfil de A12 en Zona B. Tiene 25 minutos.', 'Solicita estudiar y revisa el aviso de espera.', 'Vuelve al mapa y abre la solicitud pendiente.']}
        />
      );
    case 12:
      return (
        <DemoSlide
          kind="invitation"
          screenshot="S05_invitacion.png"
          steps={['Simula una invitación de A08 en el rol de receptor.', 'Acepta para consultar a A12, A08 y Tú.', 'Identifica Zona B · Mesa 6 y los 24 minutos del escenario.']}
          summary="Los tres integrantes forman parte del escenario de demostración. La incorporación de un tercero queda por definir."
        />
      );
    case 13:
      return (
        <DemoSlide
          kind="materials"
          screenshot="S07_materiales.png"
          steps={['Consulta quién puede ayudar con simplex o con inventarios.', 'Abre Materiales del grupo y lee la guía de A12.', 'Añade una práctica de inventarios a la lista.']}
        />
      );
    case 14: return <AlternateDemos />;
    case 15: return <Verification />;
    case 16: return <Conclusion />;
    default: return null;
  }
}

function Cover() {
  return (
    <>
      <div className="deck-cover-copy">
        <p className="deck-cover-lead">Cuarto entregable · Del prototipo en papel a una experiencia digital navegable</p>
        <ul className="deck-authors" aria-label="Integrantes del equipo">
          {AUTHORS.map((name) => <li key={name}>{name}</li>)}
        </ul>
        <div className="deck-cover-credit">
          <p>UNMSM · Facultad de Ingeniería de Sistemas e Informática</p>
          <p>Docente Gelber Christian Uscuchagua Flores · 2026</p>
        </div>
      </div>
      <figure className="deck-cover-visual">
        <div className="deck-cover-phone">
          <img src={captureUrl('S01_inicio.png')} alt="Inicio de AyniEstudio con la ilustración de la Biblioteca Central" />
        </div>
        <figcaption>Vista de inicio</figcaption>
      </figure>
    </>
  );
}

function Problem() {
  const [open, setOpen] = useState<number>();

  return (
    <div className="deck-problem">
      <div className="deck-problem-question">
        <p>¿Cómo encontrar a alguien que estudia el mismo tema sin interrumpirlo?</p>
        <span>Cuatro entrevistas exploratorias del entregable 2 orientaron el diseño.</span>
      </div>
      <div className="deck-barriers">
        {BARRIERS.map((barrier, index) => (
          <div className="deck-barrier" key={barrier.title}>
            <button
              type="button"
              aria-controls={`deck-barrier-${index}`}
              aria-expanded={open === index}
              onClick={() => setOpen(open === index ? undefined : index)}>
              <span>{barrier.title}</span>
              <span aria-hidden="true">{open === index ? '−' : '+'}</span>
            </button>
            <div id={`deck-barrier-${index}`} className="deck-barrier-detail" hidden={open !== index}>
              <p>{barrier.need}</p>
              <strong>{barrier.response}</strong>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FlowDiagram({ steps, label }: { steps: readonly { name: string; description: string }[]; label: string }) {
  const [selected, setSelected] = useState(0);

  return (
    <div className="deck-flow" aria-label={label}>
      <ol>
        {steps.map((step, index) => (
          <li key={step.name}>
            <button type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}>
              {step.name}
            </button>
          </li>
        ))}
      </ol>
      <p className="deck-flow-caption" aria-live="polite">{steps[selected].description}</p>
    </div>
  );
}

function Solution() {
  return (
    <div className="deck-flow-content">
      <p className="deck-lead">Microgrupos presenciales, voluntarios y temporales dentro de la Biblioteca Central.</p>
      <FlowDiagram steps={SOLUTION} label="Recorrido de apoyo académico" />
      <p className="deck-note"><strong>Privacidad progresiva</strong> · Primero se muestra la zona aproximada. La mesa se revela tras aceptar la invitación.</p>
    </div>
  );
}

function Tasks() {
  const [selected, setSelected] = useState(0);
  const task = TASKS[selected];

  return (
    <div className="deck-tasks">
      <p className="deck-lead">Las consignas del entregable 3 permiten comparar las versiones.</p>
      <div className="deck-task-options" role="group" aria-label="Tareas representativas">
        {TASKS.map(({ label, title }, index) => (
          <button type="button" key={label} aria-pressed={selected === index} onClick={() => setSelected(index)}>
            <span>{label}</span>
            <strong>{title}</strong>
          </button>
        ))}
      </div>
      <dl className="deck-task-detail" aria-live="polite">
        <div><dt>Consigna</dt><dd>{task.prompt}</dd></div>
        <div><dt>Resultado esperado</dt><dd>{task.result}</dd></div>
      </dl>
    </div>
  );
}

function Tools() {
  const [zoom, setZoom] = useState<(typeof REGISTRATION_CAPTURES)[number]>();

  return (
    <div className="deck-tools">
      <ol className="deck-versions" aria-label="Evolución del prototipo">
        <li>
          <h2>Prototipo en papel</h2>
          <p>Seis pantallas para representar el recorrido del estudiante.</p>
          <VersionCapture index={0} onSelect={setZoom} />
        </li>
        <li>
          <h2>Web del informe</h2>
          <p><strong>HTML, CSS y JavaScript.</strong> Edición en VS Code y revisión en Chrome en vista móvil.</p>
          <VersionCapture index={1} onSelect={setZoom} />
        </li>
        <li>
          <h2>App actual</h2>
          <p><strong>Expo, React Native y TypeScript.</strong> Guardado local con AsyncStorage.</p>
          <p className="deck-note"><strong>Aporte de Luis Mario</strong><br />Adaptación del prototipo para móvil y navegador.</p>
        </li>
      </ol>
      {zoom && (
        <SlideDialog title={zoom.title} onClose={() => setZoom(undefined)}>
          <img className="deck-dialog-image" src={captureUrl(zoom.file)} alt={zoom.alt} />
        </SlideDialog>
      )}
    </div>
  );
}

function VersionCapture({ index, onSelect }: {
  index: 0 | 1;
  onSelect: (capture: (typeof REGISTRATION_CAPTURES)[number]) => void;
}) {
  const capture = REGISTRATION_CAPTURES[index];
  return (
    <button type="button" className="deck-version-capture" onClick={() => onSelect(capture)} aria-label={`Ampliar ${capture.title.toLocaleLowerCase('es')}`}>
      <img src={captureUrl(capture.file)} alt={capture.alt} loading="lazy" />
      <span>{capture.title}</span>
    </button>
  );
}

function Privacy() {
  const [accepted, setAccepted] = useState(0);
  const peer = STUDENTS.a12;

  return (
    <div className="deck-flow-content deck-privacy">
      <FlowDiagram steps={STAGES} label="Etapas del prototipo" />
      <Choices options={['Antes de aceptar', 'Después de aceptar']} label="Información visible" active={accepted} onSelect={setAccepted} />
      <div className="deck-note deck-privacy-example" aria-live="polite">
        {accepted === 0
          ? <>
              <p>{peer.alias} · {peer.course} · {peer.topic} · <strong>{peer.zone}</strong> · {peer.availabilityMinutes} min disponibles</p>
              <p>Al solicitar estudiar, el aviso muestra «Esperando respuesta».</p>
            </>
          : <>
              <p>A12, A08 y Tú · <strong>{SESSION.zone} · {SESSION.table}</strong> · {SESSION.remainingMinutes} min simulados</p>
              <p>Al aceptar la invitación de A08 como receptor, se revela la mesa y se habilitan los materiales.</p>
            </>}
      </div>
      <p className="deck-muted">Calm Technology · Avisos visuales, baja carga cognitiva y control del usuario.</p>
    </div>
  );
}

function Verification() {
  const [selection, setSelection] = useState(0);
  const [navigationScreen, setNavigationScreen] = useState(1);
  const [zoom, setZoom] = useState(false);
  const navigationSelected = CHECKS[selection].title === 'Navegación';
  const evidence = navigationSelected ? NAVIGATION_CAPTURES[navigationScreen] : CHECKS[selection];

  return (
    <div className="deck-verification">
      <div>
        <span className="deck-status">Evaluación con participantes pendiente</span>
        <p className="deck-verification-lead"><strong>22/11/2026</strong> · Los cuatro integrantes recorrieron las tres tareas con las mismas consignas.</p>
        <table>
          <thead><tr><th scope="col">Criterio y evidencia</th><th scope="col">Con participantes</th></tr></thead>
          <tbody>
            {CHECKS.map(({ title, detail }, index) => (
              <tr key={title} data-selected={selection === index}>
                <td>
                  <button type="button" aria-pressed={selection === index} onClick={() => setSelection(index)}>{title}</button>
                  <p>{detail}</p>
                </td>
                <td>Pendiente</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figure className="deck-verification-image">
        {navigationSelected && (
          <Choices options={NAVIGATION_CAPTURES.map(({ title }) => title)} label="Evidencia de navegación" active={navigationScreen} onSelect={setNavigationScreen} />
        )}
        <button type="button" className="deck-evidence-image" aria-label={`Ampliar evidencia de ${evidence.title.toLocaleLowerCase('es')}`} onClick={() => setZoom(true)}>
          <img key={evidence.file} src={captureUrl(evidence.file)} alt={evidence.alt} loading="lazy" />
        </button>
        <figcaption>{evidence.title}</figcaption>
      </figure>
      {zoom && <SlideDialog title={evidence.title} onClose={() => setZoom(false)}><img className="deck-dialog-image" src={captureUrl(evidence.file)} alt={evidence.alt} /></SlideDialog>}
    </div>
  );
}

function Conclusion() {
  return (
    <div className="deck-conclusion">
      <section>
        <h2>Lo conseguido</h2>
        <dl>
          <div><dt>C01</dt><dd>Registro académico editable.</dd></div>
          <div><dt>C02</dt><dd>Estado de espera visible al enviar la solicitud.</dd></div>
          <div><dt>C03</dt><dd>Integrantes, mesa y tiempo en la misma vista.</dd></div>
        </dl>
      </section>
      <section>
        <h2>Siguientes pasos</h2>
        <ul>
          <li><strong>Prueba con participantes.</strong> Repetir las tres tareas y registrar comprensión, edición y ayudas requeridas.</li>
          <li><strong>Versión funcional.</strong> Definir la incorporación del tercer integrante, la vigencia y la cancelación. Probar geolocalización y avisos reales.</li>
        </ul>
        <p className="deck-conclusion-note">La app actual muestra una vigencia fija y permite cancelar la solicitud simulada.</p>
      </section>
      <a className="deck-primary" href="https://ayni-estudio.vercel.app/" target="_blank" rel="noreferrer">Abrir prototipo original <span aria-hidden="true">↗</span></a>
    </div>
  );
}
