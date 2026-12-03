import type { LessonScreen } from '../types/interactives';

/**
 * Cuatro ejercicios de muestra con contenido realista del temario UNAM.
 * Se usan en /dev/motores para validar los motores interactivos.
 */
export const INTERACTIVE_DEMOS: LessonScreen[] = [
  /* ------------------------------------------------------------------ */
  /* Español · Sintaxis                                                  */
  /* ------------------------------------------------------------------ */
  {
    type: 'text-highlighter',
    id: 'demo-espanol-sintaxis',
    subject: 'espanol',
    contextLabel: 'Español · Sintaxis',
    instruction: 'Toca el núcleo del predicado en la siguiente oración:',
    selectionMode: 'single',
    defaultWrongFeedback:
      'Ese elemento no es el núcleo del predicado. Recuerda que el núcleo del predicado es el verbo conjugado que expresa la acción principal.',
    successExplanation:
      '¡Exacto! «Explicó» es el núcleo del predicado porque es el verbo conjugado que expresa la acción principal. «El maestro» es el sujeto y «la lección» el objeto directo.',
    tokens: [
      {
        id: 't1',
        text: 'El',
        isTarget: false,
        feedbackIfWrong:
          '«El» es un artículo que acompaña al sujeto, no el núcleo del predicado.',
      },
      {
        id: 't2',
        text: 'maestro',
        isTarget: false,
        feedbackIfWrong:
          '«Maestro» es el núcleo del sujeto. Busca el verbo conjugado.',
      },
      { id: 't3', text: 'explicó', isTarget: true },
      {
        id: 't4',
        text: 'la',
        isTarget: false,
        feedbackIfWrong: '«La» es un artículo del objeto directo.',
      },
      {
        id: 't5',
        text: 'lección',
        isTarget: false,
        feedbackIfWrong:
          '«Lección» es el objeto directo; no es el verbo principal.',
      },
      {
        id: 't6',
        text: 'con',
        isTarget: false,
        feedbackIfWrong:
          '«Con» es una preposición del complemento circunstancial.',
      },
      {
        id: 't7',
        text: 'mucha',
        isTarget: false,
        feedbackIfWrong:
          '«Mucha» es un determinante del complemento circunstancial.',
      },
      {
        id: 't8',
        text: 'paciencia',
        isTarget: false,
        feedbackIfWrong:
          '«Paciencia» es parte del complemento circunstancial de modo.',
      },
      {
        id: 't9',
        text: '.',
        isTarget: false,
        feedbackIfWrong:
          'La puntuación no puede ser el núcleo del predicado.',
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* Literatura · Corrientes                                             */
  /* ------------------------------------------------------------------ */
  {
    type: 'category-sorter',
    id: 'demo-literatura-corrientes',
    subject: 'literatura',
    contextLabel: 'Literatura · Corrientes',
    instruction:
      'Clasifica cada concepto en la corriente literaria que le corresponde.',
    successExplanation:
      '¡Muy bien! Distinguiste las tres corrientes: el realismo mágico integra lo maravilloso en lo cotidiano; el Barroco juega con el contraste y el desengaño; el Romanticismo exalta el sentimiento y la libertad individual.',
    buckets: [
      {
        id: 'realismo-magico',
        title: 'Realismo mágico',
        subtitle: 'Lo maravilloso integrado a lo cotidiano',
      },
      {
        id: 'barroco',
        title: 'Barroco',
        subtitle: 'Contraste, artificio y desengaño',
      },
      {
        id: 'romanticismo',
        title: 'Romanticismo',
        subtitle: 'Sentimiento, libertad y yo interior',
      },
    ],
    items: [
      {
        id: 'i1',
        label: 'Lo real maravilloso',
        correctBucketId: 'realismo-magico',
        hintIfMisplaced:
          'Lo real maravilloso es la categoría que Alejo Carpentier opuso al surrealismo europeo; se asocia al realismo mágico latinoamericano.',
      },
      {
        id: 'i2',
        label: '«Cien años de soledad»',
        correctBucketId: 'realismo-magico',
        hintIfMisplaced:
          'Esta novela de Gabriel García Márquez es una obra emblemática del realismo mágico.',
      },
      {
        id: 'i3',
        label: 'El desengaño y la fugacidad',
        correctBucketId: 'barroco',
        hintIfMisplaced:
          'El desengaño y la fugacidad son temas centrales del Barroco, como en Quevedo.',
      },
      {
        id: 'i4',
        label: 'Góngora y Quevedo',
        correctBucketId: 'barroco',
        hintIfMisplaced:
          'Góngora y Quevedo son los grandes poetas del Barroco español.',
      },
      {
        id: 'i5',
        label: 'La primacía del sentimiento',
        correctBucketId: 'romanticismo',
        hintIfMisplaced:
          'El Romanticismo privilegia el sentimiento y la subjetividad sobre la razón.',
      },
      {
        id: 'i6',
        label: '«Frankenstein»',
        correctBucketId: 'romanticismo',
        hintIfMisplaced:
          '«Frankenstein» de Mary Shelley se vincula con el Romanticismo y sus preocupaciones por la ciencia y lo sublime.',
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* Historia de México · Revolución                                     */
  /* ------------------------------------------------------------------ */
  {
    type: 'timeline-causality',
    id: 'demo-historia-revolucion',
    subject: 'historia-mexico',
    contextLabel: 'Historia de México · Revolución',
    instruction:
      'Ordena los acontecimientos como una cadena causal de la Revolución Mexicana.',
    mode: 'causal-chain',
    successExplanation:
      '¡Excelente! Reconstruiste la cadena causal: el descontento del Porfiriato llevó al Plan de San Luis, al levantamiento armado, a la renuncia de Díaz, a la Decena Trágica y, finalmente, a la Constitución de 1917.',
    events: [
      {
        id: 'e3',
        title: 'Levantamiento armado',
        subtitle: 'Inicio de la lucha',
        correctOrder: 3,
        dateOrPhaseReveal: 'Noviembre de 1910',
        orderHint:
          'El levantamiento armado es la consecuencia directa del llamado de Madero.',
      },
      {
        id: 'e6',
        title: 'Constitución de 1917',
        subtitle: 'Nuevo orden social',
        correctOrder: 6,
        dateOrPhaseReveal: '5 de febrero de 1917',
        orderHint:
          'La Constitución de 1917 es el resultado del proceso revolucionario y de los debates de Querétaro.',
      },
      {
        id: 'e1',
        title: 'Porfiriato y concentración de la tierra',
        subtitle: 'Causa estructural',
        correctOrder: 1,
        dateOrPhaseReveal: '1876–1910',
        orderHint:
          'El Porfiriato es el punto de partida: la concentración de tierras y la falta de movilidad social crean el descontento que detona el conflicto.',
      },
      {
        id: 'e4',
        title: 'Renuncia de Porfirio Díaz',
        subtitle: 'Fin del Porfiriato',
        correctOrder: 4,
        dateOrPhaseReveal: 'Mayo de 1911',
        orderHint:
          'La renuncia de Díaz ocurre después de la presión militar y política del movimiento maderista.',
      },
      {
        id: 'e2',
        title: 'Plan de San Luis',
        subtitle: 'Llamado a la rebelión',
        correctOrder: 2,
        dateOrPhaseReveal: 'Octubre de 1910',
        orderHint:
          'El Plan de San Luis convoca a levantarse contra Díaz; sin ese llamado no se articula el movimiento armado.',
      },
      {
        id: 'e5',
        title: 'Decena Trágica',
        subtitle: 'Golpe y asesinato de Madero',
        correctOrder: 5,
        dateOrPhaseReveal: 'Febrero de 1913',
        orderHint:
          'La Decena Trágica es posterior a la llegada de Madero al poder y rompe el orden constitucional.',
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /* Geografía de México · Placas tectónicas                             */
  /* ------------------------------------------------------------------ */
  {
    type: 'map-zone-selector',
    id: 'demo-geografia-placas',
    subject: 'geografia',
    contextLabel: 'Geografía de México · Tectónica',
    instruction:
      'Toca la placa tectónica responsable de la subducción en la costa sur de México.',
    viewBox: '0 0 800 500',
    showZoneNamesBeforeAnswer: false,
    successExplanation:
      '¡Correcto! La Placa de Cocos se subduce bajo la Placa Norteamericana frente a las costas de Michoacán, Guerrero y Oaxaca; ese proceso genera sismos y volcanes en el sur de México.',
    backdropPaths: [
      {
        label: 'Territorio mexicano',
        d: 'M 118 196 L 168 176 L 222 184 L 268 166 L 318 178 L 372 160 L 424 174 L 478 156 L 532 170 L 566 190 L 552 220 L 574 246 L 560 272 L 590 292 L 576 318 L 540 326 L 514 350 L 470 344 L 438 368 L 392 358 L 356 380 L 312 362 L 274 382 L 234 362 L 196 378 L 160 350 L 136 318 L 118 282 L 96 248 Z',
      },
    ],
    zones: [
      {
        id: 'pacifico',
        name: 'Placa del Pacífico',
        svgPath:
          'M 28 276 L 96 264 L 160 282 L 224 300 L 278 326 L 306 372 L 316 472 L 28 472 Z',
        labelCoords: { x: 150, y: 380 },
        isTarget: false,
        feedbackIfWrong:
          'Seleccionaste la Placa del Pacífico. Es vecina de la costa occidental, pero la zona de subducción frente a Oaxaca y Guerrero corresponde a la Placa de Cocos.',
      },
      {
        id: 'norteamericana',
        name: 'Placa Norteamericana',
        svgPath:
          'M 28 28 L 772 28 L 772 224 L 700 238 L 640 226 L 584 244 L 532 232 L 478 250 L 420 238 L 362 256 L 304 240 L 246 258 L 188 242 L 130 260 L 72 244 L 28 258 Z',
        labelCoords: { x: 380, y: 130 },
        isTarget: false,
        feedbackIfWrong:
          'Seleccionaste la Placa Norteamericana. Aunque cubre gran parte del territorio nacional, la subducción de la costa sur ocurre donde la Placa de Cocos se introduce bajo la Norteamericana.',
      },
      {
        id: 'caribe',
        name: 'Placa del Caribe',
        svgPath:
          'M 556 286 L 648 272 L 724 286 L 772 322 L 772 472 L 548 472 L 536 404 Z',
        labelCoords: { x: 660, y: 380 },
        isTarget: false,
        feedbackIfWrong:
          'Seleccionaste la Placa del Caribe. Su influencia se concentra en el sureste y el mar Caribe, no en la subducción de la costa sur del Pacífico mexicano.',
      },
      {
        id: 'cocos',
        name: 'Placa de Cocos',
        svgPath:
          'M 300 318 L 382 292 L 462 306 L 520 340 L 548 404 L 512 472 L 390 472 L 330 414 Z',
        labelCoords: { x: 430, y: 400 },
        isTarget: true,
      },
    ],
  },
];
