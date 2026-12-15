import { createRoot } from 'react-dom/client';

import { Presentation } from './presentacion/presentation';

const root = document.getElementById('root');
if (!root) throw new Error('Falta el contenedor de la presentación.');

createRoot(root).render(<Presentation />);
