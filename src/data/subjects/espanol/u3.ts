import type { CurriculumUnit } from '../../../types/curriculum';
import {
  challenge,
  guided,
  item,
  sorterScreen,
  t,
  textScreen,
} from './shared';

export const UNIT: CurriculumUnit = {
  id: 'esp-u3',
  subject: 'espanol',
  order: 3,
  title: 'Unidad 3 · Comprensión de lectura',
  description:
    'Identifica ideas principales, sintetiza párrafos e infiere posturas y significados a partir del contexto.',
  lessons: [
    {
      id: 'esp-u3-l1',
      subject: 'espanol',
      order: 5,
      title: 'Idea principal y síntesis',
      subtitle:
        'Distingue la idea que organiza el texto de los datos que solo la apoyan.',
      unit: 'Unidad 3 · Comprensión de lectura',
      minutes: 17,
      xp: 85,
      free: false,
      visual: 'concept',
      objectives: [
        'Localizar la idea principal de un párrafo.',
        'Diferenciar ideas secundarias de detalles de apoyo.',
        'Formular una síntesis que no sea demasiado amplia ni demasiado estrecha.',
      ],
      concept: {
        title: 'La idea que sostiene todo',
        body:
          'La idea principal enuncia lo esencial del texto y suele organizar las demás oraciones. Las ideas secundarias amplían o explican esa idea; los detalles de apoyo aportan ejemplos, cifras o casos. Una buena síntesis integra lo esencial con precisión, sin copiar todo ni quedarse con un dato aislado.',
        examples: [],
      },
      guided: [
        guided(
          'esp-u3-l1-g1',
          'Paso 1 · Encuentra la idea principal',
          '¿Cuál es la idea principal de «La desigualdad educativa limita la movilidad social. Muchos estudiantes carecen de materiales, internet y espacios adecuados»?',
          [
            'La desigualdad educativa limita la movilidad social.',
            'Muchos estudiantes carecen de materiales.',
            'Internet es necesario para estudiar.',
            'La movilidad social depende del transporte.',
          ],
          0,
          [
            '¡Correcto! Es la afirmación general que las demás oraciones explican con detalles.',
            'Ese es un detalle de apoyo: ejemplifica una carencia, pero no enuncia la idea central.',
            'Ese es un detalle específico dentro de las carencias, no la idea que organiza el párrafo.',
            'El párrafo no habla de transporte; esa opción introduce información ajena.',
          ],
        ),
        guided(
          'esp-u3-l1-g2',
          'Paso 2 · Reconoce una síntesis',
          '¿Qué caracteriza a una síntesis correcta?',
          [
            'Integra lo esencial en una formulación breve y precisa.',
            'Copia todas las oraciones del texto.',
            'Elige un solo detalle llamativo.',
            'Añade una opinión personal que no está en el texto.',
          ],
          0,
          [
            '¡Muy bien! La síntesis conserva lo esencial y elimina lo accesorio.',
            'Copiar todo no es sintetizar: es reproducir sin jerarquizar.',
            'Un detalle aislado puede ser cierto, pero no representa el conjunto.',
            'Una síntesis debe apoyarse en el texto, no inventar una postura.',
          ],
        ),
      ],
      practice: [],
      challenge: challenge(
        'esp-u3-l1-r1',
        'Idea principal · Trampa UNAM',
        'Lee: «La contaminación del aire afecta la salud respiratoria de la población infantil. En la Ciudad de México, los niveles de ozono se incrementan durante la temporada seca y aumentan las consultas médicas por asma». ¿Cuál es la idea principal?',
        [
          'La contaminación del aire afecta la salud respiratoria infantil.',
          'Las consultas médicas por asma son costosas.',
          'La Ciudad de México tiene una temporada seca.',
          'El ozono es un gas presente en la atmósfera.',
        ],
        0,
        [
          '¡Correcto! Es la afirmación general que el resto del texto respalda con el caso de la Ciudad de México.',
          'El costo de las consultas no se menciona; además sería un detalle, no la idea central.',
          'La temporada seca es el contexto en el que aumenta el ozono, no la idea principal.',
          'La definición del ozono es un dato externo; el texto se centra en el efecto sobre la salud.',
        ],
        'La idea principal debe abarcar el conjunto del párrafo. Los datos de la Ciudad de México y del ozono funcionan como apoyo del efecto principal.',
        'Trampa UNAM: la opción más llamativa no siempre es la idea principal. Comprueba si incluye a las demás oraciones sin quedarse en un solo detalle.',
      ),
      screens: [
        textScreen({
          type: 'text-highlighter',
          id: 'esp-u3-l1-s1',
          subject: 'espanol',
          contextLabel: 'Español · Idea principal',
          instruction:
            'Toca las cuatro palabras que forman el núcleo de la idea principal.',
          selectionMode: 'multiple',
          defaultWrongFeedback:
            'Esa palabra pertenece a un detalle de apoyo. La idea principal se concentra en la relación entre desigualdad educativa y movilidad social.',
          successExplanation:
            '¡Muy bien! «Desigualdad educativa limita movilidad» concentra la idea principal. Materiales, internet y espacios son detalles que la ejemplifican.',
          tokens: [
            t('t1', 'La'),
            t('t2', 'desigualdad', true),
            t('t3', 'educativa', true),
            t('t4', 'limita', true),
            t('t5', 'la'),
            t('t6', 'movilidad', true),
            t('t7', 'social', false, '«Social» precisa el término, pero el núcleo está en «movilidad».'),
            t('t8', '.'),
            t('t9', 'Muchos'),
            t(
              't10',
              'estudiantes',
              false,
              '«Estudiantes» introduce el ejemplo de quienes sufren la desigualdad, no la idea central.',
            ),
            t('t11', 'carecen'),
            t('t12', 'de'),
            t(
              't13',
              'materiales',
              false,
              '«Materiales» es un detalle de apoyo: una de las carencias concretas.',
            ),
            t('t14', ','),
            t(
              't15',
              'internet',
              false,
              '«Internet» es otro detalle de apoyo, no la idea que organiza el párrafo.',
            ),
            t('t16', 'y'),
            t(
              't17',
              'espacios',
              false,
              '«Espacios» también es un detalle de las carencias; no enuncia la idea principal.',
            ),
            t('t18', 'adecuados'),
            t('t19', 'para'),
            t('t20', 'estudiar'),
            t('t21', '.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'esp-u3-l1-s2',
          subject: 'espanol',
          contextLabel: 'Español · Jerarquía de ideas',
          instruction:
            'Clasifica cada enunciado según el nivel de información que ocupa en un texto.',
          successExplanation:
            '¡Excelente! La idea principal organiza; la secundaria amplía o explica; el detalle aporta un caso, una cifra o un ejemplo.',
          buckets: [
            {
              id: 'b1',
              title: 'Idea principal',
              subtitle: 'Organiza el texto',
            },
            {
              id: 'b2',
              title: 'Idea secundaria',
              subtitle: 'Amplía o explica',
            },
            {
              id: 'b3',
              title: 'Detalle de apoyo',
              subtitle: 'Ejemplo, cifra o caso',
            },
          ],
          items: [
            item(
              'i1',
              'La lectura frecuente mejora la comprensión.',
              'b1',
              'Es una afirmación general que puede organizar un párrafo: idea principal.',
            ),
            item(
              'i2',
              'La comprensión es clave para el estudio.',
              'b2',
              'Amplía la importancia de la comprensión: idea secundaria.',
            ),
            item(
              'i3',
              'Un estudio de 2023 midió 200 casos.',
              'b3',
              'Aporta un dato concreto: detalle de apoyo.',
            ),
            item(
              'i4',
              'El hábito lector se asocia con mayor vocabulario.',
              'b2',
              'Explica un efecto de la lectura: idea secundaria.',
            ),
            item(
              'i5',
              'El 68% de los encuestados leyó menos de dos libros.',
              'b3',
              'Es una cifra específica: detalle de apoyo.',
            ),
            item(
              'i6',
              'La lectura fortalece el vocabulario y la expresión.',
              'b1',
              'Integra dos beneficios centrales: idea principal.',
            ),
          ],
        }),
        textScreen({
          type: 'text-highlighter',
          id: 'esp-u3-l1-s3',
          subject: 'espanol',
          contextLabel: 'Español · Síntesis',
          instruction:
            'Toca las cuatro palabras que sintetizan el beneficio central de la lectura.',
          selectionMode: 'multiple',
          defaultWrongFeedback:
            'Esa palabra no forma parte del beneficio central. Busca las acciones y los objetos que expresan qué aporta la lectura.',
          successExplanation:
            '¡Correcto! «Amplía vocabulario» y «mejora expresión» resumen el beneficio. «Sin embargo, tiempo y constancia» introduce una condición, no el beneficio.',
          tokens: [
            t('t1', 'La'),
            t('t2', 'lectura'),
            t('t3', 'frecuente'),
            t('t4', 'amplía', true),
            t('t5', 'el'),
            t('t6', 'vocabulario', true),
            t('t7', 'y'),
            t('t8', 'mejora', true),
            t('t9', 'la'),
            t('t10', 'expresión', true),
            t('t11', '.'),
            t(
              't12',
              'Sin',
              false,
              '«Sin embargo» introduce una objeción o condición; no es el beneficio central.',
            ),
            t(
              't13',
              'embargo',
              false,
              '«Embargo» forma parte del conector adversativo; no sintetiza el beneficio.',
            ),
            t('t14', ','),
            t('t15', 'requiere'),
            t(
              't16',
              'tiempo',
              false,
              '«Tiempo» es una condición de la lectura, no el beneficio que se destaca.',
            ),
            t('t17', 'y'),
            t(
              't18',
              'constancia',
              false,
              '«Constancia» también es una condición; el beneficio está en ampliar y mejorar.',
            ),
            t('t19', '.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'esp-u3-l1-s4',
          subject: 'espanol',
          contextLabel: 'Español · Calidad de la síntesis',
          instruction:
            'Clasifica cada formulación según la calidad de la síntesis.',
          successExplanation:
            '¡Bien! Una síntesis adecuada conserva lo esencial con precisión. Si es demasiado amplia, pierde el foco; si es demasiado estrecha, deja fuera información central.',
          buckets: [
            {
              id: 'b1',
              title: 'Síntesis adecuada',
              subtitle: 'Integra lo esencial',
            },
            {
              id: 'b2',
              title: 'Demasiado amplia',
              subtitle: 'Pierde el foco',
            },
            {
              id: 'b3',
              title: 'Demasiado estrecha',
              subtitle: 'Se queda en un detalle',
            },
          ],
          items: [
            item(
              'i1',
              'La lectura fortalece el vocabulario y la expresión.',
              'b1',
              'Recoge los dos beneficios centrales sin añadir detalles: síntesis adecuada.',
            ),
            item(
              'i2',
              'La lectura es importante.',
              'b2',
              'Es tan general que no dice qué aporta la lectura: demasiado amplia.',
            ),
            item(
              'i3',
              'La lectura ayuda a escribir.',
              'b3',
              'Solo considera un aspecto y deja fuera el vocabulario: demasiado estrecha.',
            ),
            item(
              'i4',
              'La lectura frecuente mejora el vocabulario y la expresión, aunque exige constancia.',
              'b1',
              'Integra el beneficio y su condición: síntesis adecuada.',
            ),
            item(
              'i5',
              'La lectura de novelas policiacas es útil.',
              'b3',
              'Se limita a un género y a una valoración vaga: demasiado estrecha.',
            ),
            item(
              'i6',
              'La educación transforma a las personas.',
              'b2',
              'No menciona la lectura ni sus efectos específicos: demasiado amplia.',
            ),
          ],
        }),
      ],
    },
    {
      id: 'esp-u3-l2',
      subject: 'espanol',
      order: 6,
      title: 'Inferencia, postura y léxico en contexto',
      subtitle:
        'Lee lo que el texto sugiere sin confundirlo con lo que afirma literalmente.',
      unit: 'Unidad 3 · Comprensión de lectura',
      minutes: 18,
      xp: 90,
      free: false,
      visual: 'concept',
      objectives: [
        'Inferir la postura del autor a partir de marcas valorativas.',
        'Deducir el significado de una palabra desconocida por su contexto.',
        'Distinguir una inferencia válida de una conclusión que excede el texto.',
      ],
      concept: {
        title: 'Leer entre líneas sin inventar',
        body:
          'Inferir es obtener una conclusión que el texto permite, aunque no la diga de forma literal. Las marcas valorativas, los conectores y las palabras cercanas orientan la postura del autor. Una inferencia válida se apoya en pistas textuales; una conclusión que excede el texto añade información que no puede comprobarse.',
        examples: [],
      },
      guided: [
        guided(
          'esp-u3-l2-g1',
          'Paso 1 · Reconoce la postura',
          '¿Qué revela el adverbio «lamentablemente» en «Lamentablemente, el informe apenas menciona la desigualdad»?',
          [
            'Una valoración crítica del autor.',
            'Una neutralidad absoluta.',
            'Una celebración del informe.',
            'Una duda sobre la existencia de la desigualdad.',
          ],
          0,
          [
            '¡Correcto! «Lamentablemente» expresa desaprobación ante lo que se informa.',
            'El adverbio introduce una carga valorativa; no es una marca neutra.',
            'El autor lamenta la omisión, no celebra el informe.',
            'La crítica se dirige a la omisión del informe, no a la existencia del problema.',
          ],
        ),
        guided(
          'esp-u3-l2-g2',
          'Paso 2 · Deduce por contexto',
          'En «El funcionario soslayó las preguntas: no las respondió y desvió la conversación», ¿qué significa «soslayó»?',
          [
            'Evitó o eludió.',
            'Respondió con detalle.',
            'Celebró las preguntas.',
            'Repitió las preguntas.',
          ],
          0,
          [
            '¡Muy bien! El contexto lo aclara: no respondió y desvió la conversación.',
            'El texto dice lo contrario: no las respondió.',
            'No hay ninguna marca de celebración; hay una acción de evasión.',
            'Repetir no explica que desviara la conversación; la clave es evitar.',
          ],
        ),
      ],
      practice: [],
      challenge: challenge(
        'esp-u3-l2-r1',
        'Léxico en contexto · Trampa UNAM',
        'En «La autoridad prefirió soslayar el problema: no lo mencionó y desvió la atención hacia otros temas», ¿qué significa «soslayar»?',
        ['Evitar o eludir', 'Explicar con detalle', 'Resolver por completo', 'Denunciar públicamente'],
        0,
        [
          '¡Correcto! Las pistas «no lo mencionó» y «desvió la atención» indican que lo evitó.',
          'El texto muestra lo contrario: no lo mencionó.',
          'No hay ninguna señal de resolución; la autoridad desvía la atención.',
          'Denunciar implicaría mencionar el problema, pero el texto dice que no lo hizo.',
        ],
        'El significado se deduce de las palabras cercanas. «No lo mencionó» y «desvió la atención» funcionan como definición contextual de «soslayar».',
        'Trampa UNAM: no elijas el significado que conoces fuera de contexto; verifica qué sentido construyen las pistas del enunciado.',
      ),
      screens: [
        textScreen({
          type: 'text-highlighter',
          id: 'esp-u3-l2-s1',
          subject: 'espanol',
          contextLabel: 'Español · Postura del autor',
          instruction:
            'Toca las tres palabras que revelan la postura crítica del autor.',
          selectionMode: 'multiple',
          defaultWrongFeedback:
            'Esa palabra no expresa valoración. Busca las marcas que muestran desaprobación o minimización del informe.',
          successExplanation:
            '¡Muy bien! «Lamentablemente» expresa desaprobación, «apenas» minimiza la mención y «soslayar» señala que se evita el problema. Esas son marcas de la postura crítica.',
          tokens: [
            t('t1', 'Lamentablemente', true),
            t('t2', ','),
            t('t3', 'el'),
            t(
              't4',
              'informe',
              false,
              '«Informe» es el documento al que se refiere el autor; no expresa por sí mismo una valoración.',
            ),
            t('t5', 'apenas', true),
            t('t6', 'menciona'),
            t('t7', 'la'),
            t(
              't8',
              'desigualdad',
              false,
              '«Desigualdad» es el tema del texto; la crítica está en cómo se lo trata.',
            ),
            t('t9', ';'),
            t('t10', 'la'),
            t(
              't11',
              'autoridad',
              false,
              '«Autoridad» identifica a quien actúa; no es la marca valorativa.',
            ),
            t('t12', 'prefirió'),
            t('t13', 'soslayar', true),
            t('t14', 'el'),
            t(
              't15',
              'problema',
              false,
              '«Problema» nombra el asunto; la postura crítica aparece en los adverbios y verbos.',
            ),
            t('t16', '.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'esp-u3-l2-s2',
          subject: 'espanol',
          contextLabel: 'Español · Tono valorativo',
          instruction:
            'Clasifica cada palabra según el tono que aporta al texto.',
          successExplanation:
            '¡Correcto! Las palabras críticas expresan desaprobación; las neutras solo nombran; las favorables destacan un aspecto positivo.',
          buckets: [
            {
              id: 'b1',
              title: 'Crítico',
              subtitle: 'Desaprobación',
            },
            {
              id: 'b2',
              title: 'Neutro',
              subtitle: 'Sin valoración',
            },
            {
              id: 'b3',
              title: 'Favorable',
              subtitle: 'Valoración positiva',
            },
          ],
          items: [
            item(
              'i1',
              'Lamentablemente',
              'b1',
              'Expresa pesar o desaprobación: tono crítico.',
            ),
            item(
              'i2',
              'Precario',
              'b1',
              'Indica insuficiencia o carencia: tono crítico.',
            ),
            item(
              'i3',
              'Informe',
              'b2',
              'Nombra un tipo de documento sin valorarlo: tono neutro.',
            ),
            item(
              'i4',
              'Registro',
              'b2',
              'Nombra un documento o acción administrativa: tono neutro.',
            ),
            item(
              'i5',
              'Avance',
              'b3',
              'Sugiere progreso: tono favorable.',
            ),
            item(
              'i6',
              'Mejora',
              'b3',
              'Indica un cambio positivo: tono favorable.',
            ),
          ],
        }),
        textScreen({
          type: 'text-highlighter',
          id: 'esp-u3-l2-s3',
          subject: 'espanol',
          contextLabel: 'Español · Claves de contexto',
          instruction:
            'Toca las palabras que ayudan a inferir el significado de «soslayó».',
          selectionMode: 'multiple',
          defaultWrongFeedback:
            'Esa palabra no aclara el significado de «soslayó». Busca las acciones que muestran qué hizo el funcionario con las preguntas.',
          successExplanation:
            '¡Correcto! «No», «respondió» y «desvió» funcionan como pistas: si no respondió y desvió la conversación, soslayó las preguntas. El contexto define el verbo.',
          tokens: [
            t('t1', 'El'),
            t(
              't2',
              'funcionario',
              false,
              '«Funcionario» identifica al sujeto; no explica el significado del verbo.',
            ),
            t('t3', 'soslayó'),
            t('t4', 'las'),
            t(
              't5',
              'preguntas',
              false,
              '«Preguntas» es el objeto de la acción; por sí solo no define «soslayó».',
            ),
            t(
              't6',
              'incómodas',
              false,
              '«Incómodas» explica por qué se evitan, pero no qué significa evitar.',
            ),
            t('t7', ':'),
            t('t8', 'no', true),
            t('t9', 'las'),
            t('t10', 'respondió', true),
            t('t11', 'y'),
            t('t12', 'desvió', true),
            t('t13', 'la'),
            t('t14', 'conversación'),
            t('t15', '.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'esp-u3-l2-s4',
          subject: 'espanol',
          contextLabel: 'Español · Inferencias',
          instruction:
            'A partir de «El funcionario soslayó las preguntas: no las respondió y desvió la conversación», clasifica cada inferencia.',
          successExplanation:
            '¡Bien! Una inferencia válida se sostiene en lo dicho; si añade motivos, intenciones o datos que el texto no ofrece, excede la información disponible.',
          buckets: [
            {
              id: 'b1',
              title: 'Inferencia válida',
              subtitle: 'Se apoya en el texto',
            },
            {
              id: 'b2',
              title: 'Excede el texto',
              subtitle: 'Añade información no comprobable',
            },
          ],
          items: [
            item(
              'i1',
              'El funcionario evitó responder.',
              'b1',
              'Se deduce de «no las respondió» y «desvió la conversación»: inferencia válida.',
            ),
            item(
              'i2',
              'El funcionario no comprendió las preguntas.',
              'b2',
              'El texto no dice que no las entendiera; solo que no las respondió: excede el texto.',
            ),
            item(
              'i3',
              'Las preguntas resultaban incómodas.',
              'b1',
              'El adjetivo «incómodas» lo afirma de manera directa: inferencia válida.',
            ),
            item(
              'i4',
              'El funcionario quería ocultar información.',
              'b2',
              'Es una intención posible, pero el texto no la confirma: excede el texto.',
            ),
            item(
              'i5',
              'El funcionario desvió la conversación.',
              'b1',
              'Está dicho literalmente en el texto: inferencia válida.',
            ),
            item(
              'i6',
              'El funcionario era nuevo en el cargo.',
              'b2',
              'No hay ninguna pista sobre su experiencia: excede el texto.',
            ),
          ],
        }),
      ],
    },
  ],
};
