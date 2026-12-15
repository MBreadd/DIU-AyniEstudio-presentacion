import { useEffect, useReducer, useRef, useState } from 'react';

import { captureUrl } from './before-after';
import {
  DemoFinished,
  DemoHome,
  DemoInvitation,
  DemoMap,
  DemoMaterials,
  DemoProfile,
  DemoRegistration,
  DemoResourceForm,
  DemoSession,
} from './demo-screens';
import { createInitialDemoState, demoReducer, GUIDE, STUDENTS, type DemoState, type StudentId } from './scenario';
import { Choices, DeckBrand, SlideDialog } from './ui';

type DemoKind = 'registration' | 'request' | 'invitation' | 'materials' | 'empty' | 'rejection' | 'finish';
type DemoPage = 'home' | 'registration' | 'map' | 'profile' | 'invitation' | 'session' | 'materials' | 'resource' | 'finished';
type DemoModal = { kind: 'member'; id: StudentId } | { kind: 'guide' } | { kind: 'finish' };

const PAGES: Record<DemoKind, DemoPage> = {
  registration: 'home',
  request: 'map',
  invitation: 'map',
  materials: 'session',
  empty: 'map',
  rejection: 'invitation',
  finish: 'session',
};

const PHASE: Record<DemoPage, number> = {
  home: 0,
  registration: 0,
  map: 1,
  profile: 1,
  invitation: 2,
  session: 2,
  materials: 3,
  resource: 3,
  finished: 2,
};

const ALTERNATIVES = [
  { label: 'Sin coincidencias', kind: 'empty', detail: 'Edita el tema del registro para volver a buscar coincidencias.', file: 'S03b_sin_coincidencias.png' },
  { label: 'Rechazo', kind: 'rejection', detail: 'Rechaza la invitación de A08 y comprueba que el mapa conserva el registro.', file: 'S03c_invitacion_rechazada.png' },
  { label: 'Cierre', kind: 'finish', detail: 'Abre la confirmación de cierre. Puedes volver a la sesión o finalizarla.', file: 'S06b_confirmar_cierre.png' },
] as const;

function seedDemo(kind: DemoKind): DemoState {
  const state = createInitialDemoState();

  if (kind === 'empty') {
    return { ...state, registration: { ...state.registration, topic: 'Inventarios' } };
  }

  if (kind === 'materials' || kind === 'finish' || kind === 'rejection') {
    const invited = demoReducer(state, { type: 'SIMULATE_INVITATION' });
    return kind === 'rejection' ? invited : demoReducer(invited, { type: 'ACCEPT_INVITATION' });
  }
  return state;
}

export function DemoSlide({ kind, screenshot, steps, summary }: {
  kind: DemoKind;
  screenshot: string;
  steps: readonly string[];
  summary?: string;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="deck-demo-layout" data-expanded={expanded}>
      <div className="deck-demo-intro" hidden={expanded}>
        <h2>Recorrido</h2>
        <ol>{steps.map((step) => <li key={step}>{step}</li>)}</ol>
        {summary && <p className="deck-note">{summary}</p>}
        <DemoCapture file={screenshot} />
      </div>
      <PhoneDemo kind={kind} expanded={expanded} onExpand={() => setExpanded(!expanded)} />
    </div>
  );
}

export function AlternateDemos() {
  const [selected, setSelected] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const scenario = ALTERNATIVES[selected];

  return (
    <div className="deck-demo-layout" data-expanded={expanded}>
      <div className="deck-demo-intro" hidden={expanded}>
        <h2>Estados para demostrar</h2>
        <Choices options={ALTERNATIVES.map(({ label }) => label)} active={selected} onSelect={setSelected} label="Estado alterno" />
        <p className="deck-note" aria-live="polite">{scenario.detail}</p>
        <DemoCapture file={scenario.file} />
      </div>
      {ALTERNATIVES.map(({ kind }, index) => (
        <div key={kind} className="deck-alternate-demo" hidden={index !== selected}>
          <PhoneDemo kind={kind} expanded={expanded} onExpand={() => setExpanded(!expanded)} />
        </div>
      ))}
    </div>
  );
}

function DemoCapture({ file }: { file: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className="deck-capture-link" onClick={() => setOpen(true)}>Ver captura del entregable</button>
      {open && (
        <SlideDialog title="Captura del entregable" onClose={() => setOpen(false)}>
          <img className="deck-dialog-image" src={captureUrl(file)} alt="Pantalla correspondiente en el prototipo documentado" />
        </SlideDialog>
      )}
    </>
  );
}

function PhoneDemo({ kind, expanded, onExpand }: { kind: DemoKind; expanded: boolean; onExpand: () => void }) {
  const [state, dispatch] = useReducer(demoReducer, kind, seedDemo);
  const [page, setPage] = useState<DemoPage>(PAGES[kind]);
  const [modal, setModal] = useState<DemoModal>();
  const [revision, setRevision] = useState(0);
  const screen = useRef<HTMLDivElement>(null);
  const needsFocus = useRef(false);
  const pending = state.requestPending;

  useEffect(() => {
    if (!needsFocus.current) return;
    needsFocus.current = false;
    const heading = screen.current?.querySelector<HTMLElement>('h3');
    heading?.focus({ preventScroll: true });
    heading?.scrollIntoView({ block: 'nearest' });
  }, [page, pending, revision]);

  function go(next: DemoPage) {
    needsFocus.current = true;
    setPage(next);
  }

  function reset() {
    dispatch({ type: 'RESET', state: seedDemo(kind) });
    setModal(undefined);
    setRevision((current) => current + 1);
    go(PAGES[kind]);
  }

  function simulateInvitation() {
    dispatch({ type: 'SIMULATE_INVITATION' });
    go('invitation');
  }

  function returnFromSession(next: 'map' | 'home') {
    dispatch({ type: 'RETURN_TO_MAP' });
    go(next);
  }

  function renderScreen() {
    switch (page) {
      case 'home':
        return <DemoHome onStart={() => go('registration')} />;
      case 'registration':
        return <DemoRegistration registration={state.registration} onSave={(value) => {
          dispatch({ type: 'SAVE_REGISTRATION', registration: value });
          go('map');
        }} />;
      case 'map':
        return (
          <DemoMap
            registration={state.registration}
            pending={pending}
            rejected={state.invitation === 'rejected'}
            onEdit={() => go('registration')}
            onProfile={kind === 'request' ? () => go('profile') : undefined}
            onPending={() => go('profile')}
            onInvitation={kind === 'invitation' || kind === 'rejection' ? simulateInvitation : undefined}
          />
        );
      case 'profile':
        return <DemoProfile pending={pending} onSend={() => {
          needsFocus.current = true;
          dispatch({ type: 'SEND_REQUEST' });
        }} onMap={() => go('map')} />;
      case 'invitation':
        return <DemoInvitation onAccept={() => {
          dispatch({ type: 'ACCEPT_INVITATION' });
          go('session');
        }} onReject={() => {
          dispatch({ type: 'REJECT_INVITATION' });
          go('map');
        }} />;
      case 'session':
        return <DemoSession
          onMember={(id) => setModal({ kind: 'member', id })}
          onMaterials={kind === 'materials' ? () => go('materials') : undefined}
          onFinish={kind === 'finish' ? () => setModal({ kind: 'finish' }) : undefined}
        />;
      case 'materials':
        return <DemoMaterials
          resources={state.resources}
          notice={state.notice}
          onAdd={() => go('resource')}
          onGuide={() => setModal({ kind: 'guide' })}
          onSession={() => go('session')}
        />;
      case 'resource':
        return <DemoResourceForm onSave={(resource) => {
          dispatch({ type: 'ADD_RESOURCE', resource: { ...resource, id: `local-${state.resources.length}`, kind: 'link', sharedBy: 'me' } });
          go('materials');
        }} onBack={() => go('materials')} />;
      case 'finished':
        return <DemoFinished onMap={() => returnFromSession('map')} onHome={() => returnFromSession('home')} />;
    }
  }

  return (
    <div className="deck-demo" data-deck-demo>
      <header className="deck-demo-header">
        <span>Demostración</span>
        <div className="deck-actions">
          <button type="button" onClick={reset}>Reiniciar demo</button>
          <button type="button" onClick={onExpand}>{expanded ? 'Volver a la diapositiva' : 'Ampliar demo'}</button>
        </div>
      </header>
      <div className="deck-phone">
        <div className="deck-phone-header"><DeckBrand compact /><span>Biblioteca Central</span></div>
        <ol className="deck-phone-steps" aria-label="Etapas de la demostración">
          {['Registro', 'Búsqueda', 'Sesión', 'Materiales'].map((label, index) => (
            <li key={label} aria-current={PHASE[page] === index ? 'step' : undefined}>{label}</li>
          ))}
        </ol>
        <div className="deck-phone-viewport" ref={screen} key={`${page}-${revision}`}>
          {renderScreen()}
        </div>
      </div>
      {modal?.kind === 'member' && (
        <SlideDialog title={modal.id === 'me' ? 'Mi perfil' : `Estudiante ${STUDENTS[modal.id].alias}`} onClose={() => setModal(undefined)}>
          <div className="deck-note">
            <strong>Puede ayudar con</strong>
            <p>{STUDENTS[modal.id].canHelpWith}</p>
          </div>
        </SlideDialog>
      )}
      {modal?.kind === 'guide' && (
        <SlideDialog title={GUIDE.title} onClose={() => setModal(undefined)}>
          {GUIDE.content?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </SlideDialog>
      )}
      {modal?.kind === 'finish' && (
        <SlideDialog
          title="¿Finalizar la sesión?"
          dismissLabel="Cancelar"
          onClose={() => setModal(undefined)}
          action={<button type="button" className="deck-primary" onClick={() => {
            dispatch({ type: 'FINISH_SESSION' });
            setModal(undefined);
            go('finished');
          }}>Sí, finalizar</button>}>
          <p>Saldrás del grupo de la Mesa 6.</p>
        </SlideDialog>
      )}
    </div>
  );
}
