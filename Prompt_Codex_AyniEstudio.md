# Prompt para Codex — presentación interactiva de AyniEstudio

quiero que en la primera diapositiva esten los nombres de todos en orden alfabetico por apelliodos primero
Trabaja sobre el repositorio actual de AyniEstudio. Antes de editar, revisa su arquitectura, código, estilos y rutas. Lee `AyniEstudio_Entregable4_Diapositivas.pdf`, que será la referencia de contenido y orden. Revisa las capturas de `capturas/` y usa https://ayni-estudio.vercel.app/ como referencia visual. La presentación está destinada a la sustentación grupal del cuarto entregable de Diseño de Interfases de Usuario de la UNMSM.

## Objetivo
Crea una presentación web de 16 diapositivas navegables, inspirada en la aplicación existente y en el PDF. No conviertas el PDF en 16 imágenes estáticas: reconstruye las diapositivas con componentes HTML, texto seleccionable, diagramas, tarjetas y pantallas interactivas. La exposición debe poder realizarse sin salir de la presentación. Mantén intacta la aplicación existente. Si el repositorio permite rutas, crea `/presentacion`; si es una web estática, utiliza `presentacion/index.html` u otra ruta equivalente compatible con el despliegue en Vercel. No cambies la página principal ni sus datos persistentes.

## Identidad visual
- Paleta del proyecto: crema `#F5F3EA`, blanco cálido `#FFFEFA`, verde principal `#13584C`, verde oscuro `#193D37`, verde claro `#E2EDDD`, ámbar `#FFF0C9` y arena `#E9D5A5`.
- Usa Georgia para titulares y Segoe UI o Arial para texto. Aplica un reparto visual aproximado 60/30/10 entre fondos neutros, verdes y acentos. Respeta la legibilidad en proyector, con pocos elementos, títulos grandes y espacios amplios.
- Conserva el logo y componentes del proyecto si existen. No agregues gradientes llamativos, neón, emojis decorativos, sombras excesivas ni animaciones constantes.

## Experiencia de presentación
- Pantalla completa, navegación con flechas izquierda/derecha, barra espaciadora, botones Anterior/Siguiente y contador de diapositivas. Escape debe cerrar una ventana emergente antes de cualquier cambio de diapositiva.
- Índice plegable con los seis puntos del informe. Muestra el nombre del expositor en todas las diapositivas. Permite ir directamente a cada punto sin perder el lugar.
- Usa transiciones cortas y suaves, revelado de contenido por bloques cuando aporte valor y `prefers-reduced-motion`. Evita que una interacción del prototipo avance accidentalmente las diapositivas.
- Adapta el diseño a un proyector 16:9 y a pantallas pequeñas. Incluye opción de reiniciar las demostraciones y de volver a la diapositiva actual. No dependas de recursos externos para las demostraciones básicas.

## Contenido y comportamientos por diapositiva
| Nº | Expositor | Contenido | Interacción propuesta |
|---|---|---|---|
| 1 | Jhair | Portada Estudia en compañía | Entrada discreta del título y la vista de inicio |
| 2 | Jhair | Problema y entrevistas exploratorias | Revelar las barreras y su relación con la necesidad |
| 3 | Jhair | Solución hiperlocal | Recorrido visual de registro, búsqueda, solicitud y encuentro |
| 4 | Jhair | Tres tareas representativas | Seleccionar T1, T2 o T3 para ver consigna y resultado esperado |
| 5 | Leonardo | C01 Registro académico | Comparador antes/rediseño con resaltado del curso, tema y disponibilidad |
| 6 | Leonardo | C02 Solicitud silenciosa | Comparador y visualización de la diferencia entre envío y espera |
| 7 | Leonardo | C03 Formación del microgrupo | Comparador y resaltado de integrantes, mesa y tiempo restante |
| 8 | Luis Mario | Herramientas y alcance | Diagrama simple HTML/CSS/JS y límites de la simulación |
| 9 | Luis Mario | Navegación y privacidad | Explorar las etapas y revelar qué información se muestra antes/después de aceptar |
| 10 | Alysson | T1 Registro académico | Formulario funcional de demostración y paso al mapa |
| 11 | Alysson | T2 Solicitud silenciosa | Mapa interactivo, perfil A12 y envío con estado pendiente |
| 12 | Alysson | T3 Microgrupo | Simular invitación de A08, aceptar/rechazar y consultar integrantes |
| 13 | Alysson | Ayuda y materiales | Abrir perfiles, leer la guía y añadir un recurso local |
| 14 | Alysson | Estados alternos y cierre | Mostrar sin coincidencias, rechazo y confirmación de finalización |
| 15 | Luis Mario | Verificación interna | Resaltar cada criterio con su pantalla y evaluación pendiente |
| 16 | Luis Mario | Conclusiones y pendientes | Resumen de C01–C03 y enlace al prototipo original |

## Fidelidad y datos del escenario
Mantén los datos del informe: Biblioteca Central, Investigación Operativa, método simplex, 30 minutos propios, A12 con 25 minutos, invitación de A08, integrantes A12/A08/Tú, Zona B · Mesa 6 y 24 minutos restantes fijos en el escenario. A12 puede ayudar con método simplex; A08 y el usuario, con inventarios. La T3 cambia al rol de receptor; no es una aceptación automática de la solicitud de T2. El grupo de tres es un escenario simulado y no evidencia la incorporación automática del tercero.

En las diapositivas 5–7 diferencia los sketches del prototipo en papel, la propuesta de rediseño y la versión web documentada. La web documentada repite el registro en el mapa y permite editar, muestra la solicitud pendiente y reemplaza el botón de envío por Volver al mapa. No presentes como implementado un temporizador real de vigencia o la cancelación si el código del prototipo no los implementa. No simules una conexión real entre usuarios, geolocalización ni notificaciones reales. Si el código actual difiere del informe, conserva la exposición del entregable y etiqueta claramente cualquier interacción adicional como demostración.

Los cambios C01, C02 y C03 fueron implementados y revisados internamente el 22/11/2026, pero la evaluación con participantes permanece pendiente. No inventes métricas de usabilidad, resultados de pruebas ni datos de usuarios. Mantén el contenido del PDF, sin añadir texto innecesario.

## Implementación y comprobación
Reutiliza el stack y las dependencias que ya existen en el repositorio. Crea componentes reutilizables como `Slide`, `PresenterLabel`, `SlideNavigation`, `BeforeAfter`, `PhoneDemo` y `FlowDiagram` si encajan con la arquitectura existente. Usa un estado separado para cada demostración y no alteres el almacenamiento de la aplicación principal. Si reutilizas componentes del prototipo, aísla su lógica o instancia de datos. Usa las capturas originales para el comparador y como respaldo visual, no como sustituto de los controles funcionales.

Verifica que se pueda recorrer el 100 % de las 16 diapositivas mediante teclado y botones. Prueba las tres tareas, los estados alternos, los modales y el reinicio de las demostraciones. Comprueba la resolución 1920×1080 y una pantalla móvil, que no existan desbordamientos ni errores de consola y que la aplicación original siga funcionando. Ejecuta las pruebas y el build disponibles en el repositorio. Documenta los archivos modificados y la ruta final para abrir la presentación. No publiques ni hagas commit sin que te lo solicite.
