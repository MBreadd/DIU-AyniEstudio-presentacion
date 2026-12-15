export interface StudyRegistration {
  course: string;
  topic: string;
  availabilityMinutes: number;
  canHelpWith: string;
}

export type StudentId = 'a12' | 'a08' | 'me';

export interface StudyResource {
  id: string;
  title: string;
  topic: string;
  sharedBy: StudentId;
  kind: 'guide' | 'link';
  url?: string;
  content?: readonly string[];
}

export const SCENARIO_REGISTRATION: StudyRegistration = {
  course: 'Investigación Operativa',
  topic: 'Método simplex',
  availabilityMinutes: 30,
  canHelpWith: 'Inventarios',
};

export const STUDENTS = {
  a12: {
    alias: 'A12',
    course: SCENARIO_REGISTRATION.course,
    topic: SCENARIO_REGISTRATION.topic,
    zone: 'Zona B',
    availabilityMinutes: 25,
    canHelpWith: 'Método simplex',
  },
  a08: {
    alias: 'A08',
    course: SCENARIO_REGISTRATION.course,
    topic: SCENARIO_REGISTRATION.topic,
    zone: 'Zona B',
    canHelpWith: 'Inventarios',
  },
  me: {
    alias: 'Tú',
    canHelpWith: SCENARIO_REGISTRATION.canHelpWith,
  },
} as const;

export const SESSION = {
  memberIds: ['a12', 'a08', 'me'],
  zone: 'Zona B',
  table: 'Mesa 6',
  remainingMinutes: 24,
} as const satisfies {
  memberIds: readonly StudentId[];
  zone: string;
  table: string;
  remainingMinutes: number;
};

export const GUIDE: StudyResource = {
  id: 'simplex-guide',
  title: 'Guía del método simplex',
  topic: 'Método simplex',
  sharedBy: 'a12',
  kind: 'guide',
  content: [
    'Identifica la variable entrante según el criterio de la fila objetivo de tu tabla. Para elegir la variable saliente, compara los cocientes entre el término independiente y los coeficientes positivos de la columna entrante.',
    'Normaliza la fila pivote y elimina los demás valores de la columna. Revisa el criterio de optimalidad antes de repetir.',
  ],
};

export interface DemoState {
  registration: StudyRegistration;
  requestPending: boolean;
  invitation: 'idle' | 'received' | 'rejected';
  sessionActive: boolean;
  resources: StudyResource[];
  notice: string | null;
}

type DemoAction =
  | { type: 'RESET'; state: DemoState }
  | { type: 'SAVE_REGISTRATION'; registration: StudyRegistration }
  | { type: 'SEND_REQUEST' }
  | { type: 'SIMULATE_INVITATION' }
  | { type: 'ACCEPT_INVITATION' }
  | { type: 'REJECT_INVITATION' }
  | { type: 'ADD_RESOURCE'; resource: StudyResource }
  | { type: 'FINISH_SESSION' }
  | { type: 'RETURN_TO_MAP' };

export function createInitialDemoState(): DemoState {
  return {
    registration: { ...SCENARIO_REGISTRATION },
    requestPending: false,
    invitation: 'idle',
    sessionActive: false,
    resources: [GUIDE],
    notice: null,
  };
}

export function demoReducer(state: DemoState, action: DemoAction): DemoState {
  switch (action.type) {
    case 'RESET':
      return action.state;
    case 'SAVE_REGISTRATION':
      return { ...state, registration: action.registration, notice: null };
    case 'SEND_REQUEST':
      if (state.requestPending || state.sessionActive) return state;
      return { ...state, requestPending: true };
    case 'SIMULATE_INVITATION':
      if (state.sessionActive) return state;
      return { ...state, invitation: 'received' };
    case 'ACCEPT_INVITATION':
      if (state.invitation !== 'received' || state.sessionActive) return state;
      return { ...state, requestPending: false, invitation: 'idle', sessionActive: true, resources: [GUIDE], notice: null };
    case 'REJECT_INVITATION':
      if (state.invitation !== 'received') return state;
      return { ...state, invitation: 'rejected' };
    case 'ADD_RESOURCE':
      if (!state.sessionActive || state.resources.some(({ id }) => id === action.resource.id)) return state;
      return { ...state, resources: [action.resource, ...state.resources], notice: 'Recurso compartido con el grupo' };
    case 'FINISH_SESSION':
      return { ...state, sessionActive: false, resources: [GUIDE], notice: null };
    case 'RETURN_TO_MAP':
      return { ...createInitialDemoState(), registration: state.registration };
  }
}

function normalize(value: string) {
  return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').trim().toLowerCase();
}

export function hasStudyMatch({ course, topic }: StudyRegistration) {
  return normalize(course).includes(normalize(STUDENTS.a12.course)) && normalize(topic).includes('simplex');
}

export function getResourceUrl(value: string): string | null {
  const input = value.trim();
  if (!/^https?:\/\/[^/?#\s\\]/i.test(input) || /[\s\\]/.test(input)) return null;

  try {
    const parsed = new URL(input);
    return parsed.hostname ? parsed.href : null;
  } catch {
    return null;
  }
}
