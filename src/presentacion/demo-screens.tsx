import { type FormEvent, type PropsWithChildren, useState } from 'react';

import { getResourceUrl, hasStudyMatch, SESSION, STUDENTS, type StudentId, type StudyRegistration, type StudyResource } from './scenario';

export function DemoScreen({ code, title, children }: PropsWithChildren<{ code: string; title: string }>) {
  return (
    <section className="deck-demo-screen">
      <p className="deck-eyebrow">{code}</p>
      <h3 tabIndex={-1}>{title}</h3>
      {children}
    </section>
  );
}

export function DemoHome({ onStart }: { onStart: () => void }) {
  return (
    <DemoScreen code="S01 · Inicio" title="Estudia en compañía">
      <div className="deck-library" role="img" aria-label="Ilustración de la Biblioteca Central">
        <span className="deck-library-sun" />
        <span className="deck-library-tree deck-library-tree-left" />
        <span className="deck-library-tree deck-library-tree-right" />
        <span className="deck-library-roof" />
        <span className="deck-library-building"><span /><span /><span /><span /></span>
        <span className="deck-library-steps" />
      </div>
      <p>Encuentra a alguien que esté repasando tu tema y coordina sin romper el silencio.</p>
      <button type="button" className="deck-primary" onClick={onStart}>Elegir curso y tema</button>
    </DemoScreen>
  );
}

export function DemoRegistration({ registration, onSave }: {
  registration: StudyRegistration;
  onSave: (registration: StudyRegistration) => void;
}) {
  const [error, setError] = useState('');

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const course = String(fields.get('course')).trim();
    const topic = String(fields.get('topic')).trim();
    if (!course || !topic) {
      setError('Indica el curso y el tema de estudio.');
      return;
    }
    onSave({
      course,
      topic,
      availabilityMinutes: Number(fields.get('duration')),
      canHelpWith: String(fields.get('offer')).trim(),
    });
  }

  return (
    <DemoScreen code="S02 · Registro" title="Mi estudio">
      <form className="deck-demo-form" onSubmit={submit}>
        <label>Curso<input name="course" required maxLength={100} defaultValue={registration.course} /></label>
        <label>Tema de estudio<input name="topic" required maxLength={100} defaultValue={registration.topic} /></label>
        <label>Mi disponibilidad
          <select name="duration" defaultValue={registration.availabilityMinutes}>
            {[15, 25, 30, 45, 60].map((minutes) => <option key={minutes} value={minutes}>{minutes} minutos</option>)}
          </select>
        </label>
        <label>Puedo ayudar con (opcional)<input name="offer" maxLength={100} defaultValue={registration.canHelpWith} /></label>
        {error && <p className="deck-form-error" role="alert">{error}</p>}
        <button type="submit" className="deck-primary">Continuar al mapa</button>
      </form>
    </DemoScreen>
  );
}

export function DemoMap({ registration, pending, rejected, onEdit, onProfile, onPending, onInvitation }: {
  registration: StudyRegistration;
  pending: boolean;
  rejected: boolean;
  onEdit: () => void;
  onProfile?: () => void;
  onPending: () => void;
  onInvitation?: () => void;
}) {
  const match = hasStudyMatch(registration);
  const code = rejected ? 'S03c · Mapa' : pending ? 'S03a · Mapa' : match ? 'S03 · Mapa' : 'S03b · Mapa';

  return (
    <DemoScreen code={code} title="Búsqueda activa">
      <p className="deck-registration-summary">
        <strong>{registration.course}</strong> · {registration.topic} · {registration.availabilityMinutes} min
      </p>
      {rejected && <p className="deck-warning" role="status">Invitación rechazada. Tu registro sigue disponible.</p>}
      <div className="deck-map" role="group" aria-label="Mapa de ejemplo de la Biblioteca Central">
        <div className="deck-map-zone">
          <strong>Zona A</strong>
          <span className="deck-map-desk" aria-hidden="true" />
          <span className="deck-map-desk" aria-hidden="true" />
          <span className="deck-map-desk" aria-hidden="true" />
        </div>
        <div className="deck-map-zone">
          <strong>Zona B</strong>
          <span className="deck-map-desk" aria-hidden="true" />
          {match && onProfile && <button type="button" className="deck-primary" onClick={onProfile}>A12 · Ver perfil</button>}
          {match && !onProfile && <span className="deck-map-alias">A12</span>}
          {!match && <span className="deck-map-desk" aria-hidden="true" />}
          <span className="deck-map-desk" aria-hidden="true" />
        </div>
      </div>
      {!match && <p role="status">Sin coincidencias para esos datos. Edita tu registro para probar otra búsqueda.</p>}
      <div className="deck-actions">
        <button type="button" onClick={onEdit}>Editar mi registro</button>
        {pending && <button type="button" className="deck-primary" onClick={onPending}>Ver solicitud pendiente</button>}
      </div>
      {onInvitation && <button type="button" className="deck-primary" onClick={onInvitation}>Simular invitación recibida</button>}
    </DemoScreen>
  );
}

export function DemoProfile({ pending, onSend, onMap }: { pending: boolean; onSend: () => void; onMap: () => void }) {
  const peer = STUDENTS.a12;
  return (
    <DemoScreen code={pending ? 'S04b · Solicitud' : 'S04 · Perfil'} title={`Estudiante ${peer.alias}`}>
      <dl className="deck-demo-facts">
        <div><dt>Curso</dt><dd>{peer.course}</dd></div>
        <div><dt>Tema</dt><dd>{peer.topic}</dd></div>
        <div><dt>Ubicación</dt><dd>{peer.zone}</dd></div>
        <div><dt>Disponible</dt><dd>{peer.availabilityMinutes} min</dd></div>
      </dl>
      {pending ? (
        <>
          <div className="deck-warning" role="status"><strong>Solicitud enviada a A12</strong><p>Esperando respuesta</p></div>
          <button type="button" className="deck-primary" onClick={onMap}>Volver al mapa</button>
        </>
      ) : (
        <div className="deck-actions">
          <button type="button" className="deck-primary" onClick={onSend}>Solicitar estudiar</button>
          <button type="button" onClick={onMap}>Mapa</button>
        </div>
      )}
    </DemoScreen>
  );
}

export function DemoInvitation({ onAccept, onReject }: { onAccept: () => void; onReject: () => void }) {
  const peer = STUDENTS.a08;
  return (
    <DemoScreen code="S05 · Invitación recibida" title={`${peer.alias} quiere estudiar contigo`}>
      <div className="deck-note"><strong>{peer.course}</strong><p>{peer.topic} · {peer.zone}</p></div>
      <div className="deck-actions">
        <button type="button" className="deck-primary" onClick={onAccept}>Aceptar invitación</button>
        <button type="button" onClick={onReject}>Rechazar</button>
      </div>
    </DemoScreen>
  );
}

export function DemoSession({ onMember, onMaterials, onFinish }: {
  onMember: (id: StudentId) => void;
  onMaterials?: () => void;
  onFinish?: () => void;
}) {
  return (
    <DemoScreen code="S06 · Microgrupo" title="Sesión activa">
      <span className="deck-status">Estudiando</span>
      <div className="deck-note"><strong>{SESSION.zone} · {SESSION.table}</strong><p>{SESSION.remainingMinutes} min restantes en el escenario</p></div>
      <div>
        <h4>Integrantes ({SESSION.memberIds.length})</h4>
        <div className="deck-members">
          {SESSION.memberIds.map((id) => (
            <button type="button" key={id} aria-label={`Consultar perfil de ${STUDENTS[id].alias}`} onClick={() => onMember(id)}>
              {STUDENTS[id].alias} <span aria-hidden="true">›</span>
            </button>
          ))}
        </div>
      </div>
      {onMaterials && <button type="button" className="deck-primary" onClick={onMaterials}>Materiales del grupo</button>}
      {onFinish && <button type="button" onClick={onFinish}>Finalizar sesión</button>}
    </DemoScreen>
  );
}

export function DemoMaterials({ resources, notice, onGuide, onAdd, onSession }: {
  resources: StudyResource[];
  notice: string | null;
  onGuide: () => void;
  onAdd: () => void;
  onSession: () => void;
}) {
  return (
    <DemoScreen code={resources.length > 1 ? 'S07c · Recurso compartido' : 'S07 · Repositorio'} title="Materiales del grupo">
      {notice && <p className="deck-note" role="status">{notice}</p>}
      <div className="deck-actions">
        <button type="button" className="deck-primary" onClick={onAdd}>Añadir recurso</button>
        <button type="button" onClick={onSession}>Sesión activa</button>
      </div>
      <h4>Recursos ({resources.length})</h4>
      <ul className="deck-resources">
        {resources.map((resource) => (
          <li key={resource.id}>
            <strong>{resource.title}</strong>
            <p>{resource.topic} · Compartido por {resource.sharedBy === 'me' ? 'ti' : STUDENTS[resource.sharedBy].alias}</p>
            {resource.url && <p className="deck-resource-url">{resource.url}</p>}
            {resource.kind === 'guide' && <button type="button" onClick={onGuide}>Leer guía</button>}
          </li>
        ))}
      </ul>
    </DemoScreen>
  );
}

export function DemoResourceForm({ onSave, onBack }: {
  onSave: (resource: Pick<StudyResource, 'title' | 'topic' | 'url'>) => void;
  onBack: () => void;
}) {
  const [error, setError] = useState('');

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const title = String(fields.get('title')).trim();
    const topic = String(fields.get('topic')).trim();
    const input = String(fields.get('url')).trim();
    const url = getResourceUrl(input);
    if (!title || !topic || (input && !url)) {
      setError(!title || !topic ? 'Indica un título y un tema.' : 'Escribe un enlace que comience con https:// o http://.');
      return;
    }
    onSave({ title, topic, url: url ?? undefined });
  }

  return (
    <DemoScreen code="S07b · Repositorio" title="Añadir recurso">
      <form className="deck-demo-form" onSubmit={submit}>
        <label>Título<input name="title" required maxLength={100} defaultValue="Práctica de inventarios" /></label>
        <label>Tema<input name="topic" required maxLength={100} defaultValue="Inventarios" /></label>
        <label>Enlace al material (opcional)<input type="url" name="url" maxLength={1800} /></label>
        {error && <p className="deck-form-error" role="alert">{error}</p>}
        <div className="deck-actions">
          <button type="submit" className="deck-primary">Compartir con el grupo</button>
          <button type="button" onClick={onBack}>Volver a materiales</button>
        </div>
      </form>
    </DemoScreen>
  );
}

export function DemoFinished({ onMap, onHome }: { onMap: () => void; onHome: () => void }) {
  return (
    <DemoScreen code="S08 · Cierre" title="Sesión finalizada">
      <p>Has salido del grupo de la Mesa 6. Tu registro sigue disponible para otra búsqueda.</p>
      <div className="deck-actions">
        <button type="button" className="deck-primary" onClick={onMap}>Volver al mapa</button>
        <button type="button" onClick={onHome}>Inicio</button>
      </div>
    </DemoScreen>
  );
}
