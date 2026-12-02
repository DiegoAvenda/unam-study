import type { DiagnosticQuestion } from '../types/content';

/**
 * Diagnóstico gratuito de 24 reactivos, con la mezcla solicitada:
 * Matemáticas 6, Español 4, Física 3, Química 3, Biología 2,
 * Historia Universal 2, Historia de México 2, Literatura 1 y Geografía 1.
 * Todos los reactivos están escritos con el estilo del Concurso de Selección.
 */
export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  {
    id: 'diag-mate-1',
    subject: 'matematicas',
    topic: 'Leyes de los exponentes',
    prompt: String.raw`Al simplificar $\frac{2^5 \cdot 2^3}{2^2}$, ¿qué resultado se obtiene?`,
    options: [
      String.raw`$2^6$`,
      String.raw`$2^{10}$`,
      String.raw`$2^5$`,
      String.raw`$2^{15}$`,
    ],
    correctIndex: 0,
    explanation:
      'En el producto se suman los exponentes: 5 + 3 = 8. En el cociente se restan: 8 − 2 = 6. Por eso el resultado es 2^6 = 64.',
  },
  {
    id: 'diag-mate-2',
    subject: 'matematicas',
    topic: 'Factorización de trinomios',
    prompt: String.raw`¿Cuál es la factorización de $x^2 - 5x + 6$?`,
    options: [
      String.raw`$(x-2)(x-3)$`,
      String.raw`$(x+2)(x+3)$`,
      String.raw`$(x-1)(x-6)$`,
      String.raw`$(x-6)(x+1)$`,
    ],
    correctIndex: 0,
    explanation:
      'Buscamos dos números que multiplicados den +6 y sumados den −5: son −2 y −3. Por eso la factorización es (x − 2)(x − 3).',
  },
  {
    id: 'diag-mate-3',
    subject: 'matematicas',
    topic: 'Ecuaciones de primer grado',
    prompt: String.raw`Resuelve la ecuación $3(x-2)=2x+5$.`,
    options: ['11', '1', '−11', '5'],
    correctIndex: 0,
    explanation:
      'Distribuye: 3x − 6 = 2x + 5. Resta 2x en ambos lados: x − 6 = 5. Suma 6: x = 11.',
  },
  {
    id: 'diag-mate-4',
    subject: 'matematicas',
    topic: 'Sistemas de ecuaciones 2×2',
    prompt: String.raw`En el sistema $x+y=10$ y $x-y=4$, ¿cuál es el valor de $x$?`,
    options: ['7', '3', '6', '14'],
    correctIndex: 0,
    explanation:
      'Sumando las dos ecuaciones se elimina y: 2x = 14, por lo que x = 7. Después, y = 3.',
  },
  {
    id: 'diag-mate-5',
    subject: 'matematicas',
    topic: 'Desigualdades lineales',
    prompt: String.raw`¿Cuál es el conjunto solución de $2x+3<11$?`,
    options: [
      String.raw`$x<4$`,
      String.raw`$x>4$`,
      String.raw`$x\le 4$`,
      String.raw`$x\ge 4$`,
    ],
    correctIndex: 0,
    explanation:
      'Resta 3: 2x < 8. Divide entre 2 (positivo, el sentido no cambia): x < 4. En intervalo: (−∞, 4).',
  },
  {
    id: 'diag-mate-6',
    subject: 'matematicas',
    topic: 'Ecuaciones cuadráticas y discriminante',
    prompt: String.raw`¿Cuántas soluciones reales tiene la ecuación $x^2-4x+1=0$?`,
    options: ['Dos soluciones reales', 'Una solución real', 'Ninguna solución real', 'Infinitas soluciones'],
    correctIndex: 0,
    explanation:
      'El discriminante es b² − 4ac = (−4)² − 4(1)(1) = 16 − 4 = 12. Como es positivo, hay dos soluciones reales distintas.',
  },
  {
    id: 'diag-espanol-1',
    subject: 'espanol',
    topic: 'Puntuación: dos puntos',
    prompt: '¿En cuál oración se emplean correctamente los dos puntos?',
    options: [
      'Compré tres cosas: pan, leche y café.',
      'Compré: tres cosas pan, leche y café.',
      'Compré tres cosas, pan: leche y café.',
      'Compré tres cosas; pan: leche y café.',
    ],
    correctIndex: 0,
    explanation:
      'Los dos puntos anuncian una enumeración que se desarrolla después. La primera opción presenta la lista de forma clara y correcta.',
  },
  {
    id: 'diag-espanol-2',
    subject: 'espanol',
    topic: 'Acentuación',
    prompt: '¿Cuál de las siguientes palabras es esdrújula?',
    options: ['brújula', 'canción', 'árbol', 'papel'],
    correctIndex: 0,
    explanation:
      'Las palabras esdrújulas llevan la fuerza de pronunciación en la antepenúltima sílaba y siempre se acentúan: brú-ju-la.',
  },
  {
    id: 'diag-espanol-3',
    subject: 'espanol',
    topic: 'Sintaxis: proposición subordinada',
    prompt:
      'En la oración «Los alumnos que terminaron el examen salieron temprano», la proposición subordinada es:',
    options: [
      'que terminaron el examen',
      'Los alumnos',
      'salieron temprano',
      'el examen salieron',
    ],
    correctIndex: 0,
    explanation:
      'La proposición «que terminaron el examen» depende del sustantivo «alumnos» y cumple la función de especificarlo; es una subordinada adjetiva.',
  },
  {
    id: 'diag-espanol-4',
    subject: 'espanol',
    topic: 'Conectores lógicos',
    prompt: '¿Qué conector expresa consecuencia?',
    options: ['por lo tanto', 'sin embargo', 'aunque', 'mientras'],
    correctIndex: 0,
    explanation:
      '«Por lo tanto» introduce una conclusión o consecuencia. «Sin embargo» marca contraste; «aunque», concesión; «mientras», tiempo o simultaneidad.',
  },
  {
    id: 'diag-fisica-1',
    subject: 'fisica',
    topic: 'Cinemática: velocidad media',
    prompt:
      'Un automóvil recorre 120 m en 15 s con velocidad constante. ¿Cuál es su velocidad media?',
    options: ['8 m/s', '1 800 m/s', '0.125 m/s', '105 m/s'],
    correctIndex: 0,
    explanation:
      'La velocidad media es distancia entre tiempo: v = 120 m ÷ 15 s = 8 m/s.',
  },
  {
    id: 'diag-fisica-2',
    subject: 'fisica',
    topic: 'Segunda ley de Newton',
    prompt:
      'Una fuerza neta de 12 N actúa sobre un cuerpo de 4 kg. ¿Cuál es su aceleración?',
    options: [
      String.raw`$3\ \text{m/s}^2$`,
      String.raw`$48\ \text{m/s}^2$`,
      String.raw`$0.33\ \text{m/s}^2$`,
      String.raw`$16\ \text{m/s}^2$`,
    ],
    correctIndex: 0,
    explanation:
      'Por la segunda ley de Newton, F = ma. Entonces a = F/m = 12 N ÷ 4 kg = 3 m/s².',
  },
  {
    id: 'diag-fisica-3',
    subject: 'fisica',
    topic: 'Ley de Ohm',
    prompt:
      'En un circuito, la resistencia es de 4 Ω y la corriente de 3 A. ¿Cuál es el voltaje?',
    options: ['12 V', '0.75 V', '7 V', '1.33 V'],
    correctIndex: 0,
    explanation: 'La ley de Ohm establece V = IR = (3 A)(4 Ω) = 12 V.',
  },
  {
    id: 'diag-quimica-1',
    subject: 'quimica',
    topic: 'Mol y masa molar',
    prompt: String.raw`¿Cuántos moles hay en 36 g de agua? La masa molar del agua es $18\ \text{g/mol}$.`,
    options: ['2 mol', '1 mol', '18 mol', '36 mol'],
    correctIndex: 0,
    explanation:
      'n = masa ÷ masa molar = 36 g ÷ 18 g/mol = 2 mol. Un mol contiene 6.022 × 10²³ partículas.',
  },
  {
    id: 'diag-quimica-2',
    subject: 'quimica',
    topic: 'pH de disoluciones',
    prompt: String.raw`Si la concentración de iones hidrógeno es $[H^+]=1\times10^{-3}\ \text{M}$, ¿cuál es el pH?`,
    options: ['3', '11', '−3', '1'],
    correctIndex: 0,
    explanation:
      'El pH se calcula como −log[H⁺]. Al ser 10⁻³ M, el pH es 3; la disolución es ácida.',
  },
  {
    id: 'diag-quimica-3',
    subject: 'quimica',
    topic: 'Molaridad',
    prompt:
      '¿Cuál es la molaridad de una disolución que contiene 0.50 mol de soluto en 250 mL?',
    options: ['2 M', '0.125 M', '0.5 M', '4 M'],
    correctIndex: 0,
    explanation:
      'Convierte el volumen a litros: 250 mL = 0.25 L. M = moles ÷ litros = 0.50 ÷ 0.25 = 2 M.',
  },
  {
    id: 'diag-bio-1',
    subject: 'biologia',
    topic: 'Respiración celular',
    prompt:
      '¿Cuál organelo es la principal sede de la respiración celular y de la producción de ATP?',
    options: ['Mitocondria', 'Ribosoma', 'Aparato de Golgi', 'Núcleo'],
    correctIndex: 0,
    explanation:
      'En la mitocondria se realiza la respiración celular: el ciclo de Krebs y la fosforilación oxidativa producen la mayor parte del ATP.',
  },
  {
    id: 'diag-bio-2',
    subject: 'biologia',
    topic: 'Estructura del ADN',
    prompt: 'En la molécula de ADN, la adenina se aparea con:',
    options: ['Timina', 'Guanina', 'Citosina', 'Uracilo'],
    correctIndex: 0,
    explanation:
      'En el ADN, la adenina (A) se aparea con la timina (T) mediante dos puentes de hidrógeno. El uracilo aparece en el ARN.',
  },
  {
    id: 'diag-historia-universal-1',
    subject: 'historia-universal',
    topic: 'Revolución Francesa',
    prompt:
      'La toma de la Bastilla, ocurrida el 14 de julio de 1789, se considera:',
    options: [
      'el inicio de la Revolución Francesa',
      'el fin del Imperio Napoleónico',
      'el inicio de la Primera Guerra Mundial',
      'la independencia de Estados Unidos',
    ],
    correctIndex: 0,
    explanation:
      'La toma de la Bastilla simbolizó el levantamiento del pueblo de París contra la monarquía absoluta y marcó el inicio de la Revolución Francesa.',
  },
  {
    id: 'diag-historia-universal-2',
    subject: 'historia-universal',
    topic: 'Guerra Fría',
    prompt:
      '¿Cuál fue uno de los objetivos del Plan Marshall después de la Segunda Guerra Mundial?',
    options: [
      'Reconstruir Europa y contener la influencia soviética',
      'Crear la Organización de las Naciones Unidas',
      'Impulsar la descolonización de África',
      'Firmar el Tratado de Versalles',
    ],
    correctIndex: 0,
    explanation:
      'Estados Unidos financió la reconstrucción de Europa occidental para evitar crisis económicas y frenar el avance del comunismo en el contexto de la Guerra Fría.',
  },
  {
    id: 'diag-historia-mexico-1',
    subject: 'historia-mexico',
    topic: 'Constitución de 1917',
    prompt:
      '¿Qué artículo de la Constitución de 1917 estableció el derecho de la Nación a la propiedad de tierras y aguas?',
    options: ['Artículo 27', 'Artículo 3', 'Artículo 123', 'Artículo 130'],
    correctIndex: 0,
    explanation:
      'El artículo 27 estableció la propiedad originaria de la Nación sobre tierras y aguas y sentó las bases del reparto agrario. El 3 se refiere a la educación y el 123 al trabajo.',
  },
  {
    id: 'diag-historia-mexico-2',
    subject: 'historia-mexico',
    topic: 'Independencia de México',
    prompt:
      'La conspiración de Querétaro y el Grito de Dolores se relacionan con:',
    options: [
      'el inicio de la Independencia de México',
      'la Revolución Mexicana',
      'la Guerra de Reforma',
      'la Guerra de los Pasteles',
    ],
    correctIndex: 0,
    explanation:
      'La conspiración de Querétaro reunió a criollos que buscaban la independencia. El 16 de septiembre de 1810, Miguel Hidalgo llamó a levantarse en Dolores.',
  },
  {
    id: 'diag-literatura-1',
    subject: 'literatura',
    topic: 'Literatura mexicana del siglo XX',
    prompt: '¿Quién escribió «El laberinto de la soledad»?',
    options: ['Octavio Paz', 'Carlos Fuentes', 'Juan Rulfo', 'Rosario Castellanos'],
    correctIndex: 0,
    explanation:
      'Octavio Paz publicó «El laberinto de la soledad» en 1950. Es uno de los ensayos fundamentales para pensar la identidad mexicana; recibió el Nobel de Literatura en 1990.',
  },
  {
    id: 'diag-geografia-1',
    subject: 'geografia',
    topic: 'Relieve de México',
    prompt: '¿Cuál es el volcán más alto de México?',
    options: [
      'Pico de Orizaba (Citlaltépetl)',
      'Popocatépetl',
      'Iztaccíhuatl',
      'Nevado de Toluca',
    ],
    correctIndex: 0,
    explanation:
      'El Pico de Orizaba, también llamado Citlaltépetl, alcanza 5 636 metros sobre el nivel del mar y es la montaña más alta del país.',
  },
];

export const DIAGNOSTIC_QUESTION_MAP = new Map(
  DIAGNOSTIC_QUESTIONS.map((question) => [question.id, question]),
);

export const DIAGNOSTIC_SECONDS = 36 * 60;
