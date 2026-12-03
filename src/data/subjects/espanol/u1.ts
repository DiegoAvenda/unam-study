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
  id: 'esp-u1',
  subject: 'espanol',
  order: 1,
  title: 'Unidad 1 · Funciones de la lengua',
  description:
    'Reconoce la intención comunicativa de los textos y distingue el lenguaje objetivo, persuasivo y literario.',
  lessons: [
    {
      id: 'esp-u1-l1',
      subject: 'espanol',
      order: 1,
      title: 'Función referencial vs. función apelativa',
      subtitle:
        'Detecta si un texto informa hechos verificables o busca influir en el lector.',
      unit: 'Unidad 1 · Funciones de la lengua',
      minutes: 16,
      xp: 70,
      free: true,
      visual: 'concept',
      objectives: [
        'Distinguir la función referencial de la función apelativa.',
        'Reconocer marcas lingüísticas como datos, cifras, imperativos y vocativos.',
        'Evitar la trampa de confundir información de apoyo con la intención dominante.',
      ],
      concept: {
        title: 'Informar no es lo mismo que persuadir',
        body:
          'La función referencial transmite hechos, datos y explicaciones verificables; predomina en noticias, informes y textos académicos. La función apelativa busca influir en el receptor mediante verbos en imperativo, vocativos, segunda persona o preguntas retóricas; predomina en publicidad, discursos y exhortaciones.',
        examples: [],
      },
      guided: [
        guided(
          'esp-u1-l1-g1',
          'Paso 1 · Detecta la intención',
          '¿Qué función predomina en «La temperatura alcanzó 32 °C»?',
          ['Referencial', 'Apelativa', 'Poética', 'Metalingüística'],
          0,
          [
            '¡Correcto! Se informa un dato verificable sin intentar persuadir al lector.',
            'No hay una exhortación ni una segunda persona que busque influir; solo se informa un dato.',
            'La función poética trabaja la forma del mensaje; aquí lo central es el dato objetivo.',
            'La función metalingüística explica el lenguaje con lenguaje; aquí se informa un hecho.',
          ],
        ),
        guided(
          'esp-u1-l1-g2',
          'Paso 2 · Reconoce la marca apelativa',
          '¿Qué recurso revela la función apelativa en «¡Inscríbete hoy!»?',
          [
            'Verbo en imperativo',
            'Dato estadístico',
            'Tercera persona objetiva',
            'Tecnicismo científico',
          ],
          0,
          [
            '¡Exacto! «Inscríbete» es un verbo en imperativo que busca mover al receptor a la acción.',
            'No hay cifras ni datos verificables; el enunciado busca una acción inmediata.',
            'La tercera persona suele marcar distancia objetiva; aquí se apela directamente al tú.',
            'No aparece un término técnico: aparece una orden directa.',
          ],
        ),
      ],
      practice: [],
      challenge: challenge(
        'esp-u1-l1-r1',
        'Función apelativa · Trampa UNAM',
        '¿Qué función predomina en «¡Aprovecha la preventa! Solo hoy, lleva tu paquete completo y transforma tu futuro»?',
        ['Apelativa', 'Referencial', 'Poética', 'Metalingüística'],
        0,
        [
          '¡Correcto! Los imperativos «aprovecha», «lleva» y «transforma», además de la segunda persona, buscan convencer al receptor.',
          'Aunque hay información sobre una preventa, la intención dominante no es informar: es mover a la compra.',
          'No hay un trabajo especial sobre la forma del mensaje ni figuras que dominen el enunciado.',
          'No se explica el significado de una palabra; se exhorta a actuar.',
        ],
        'La presencia de datos comerciales no convierte el anuncio en referencial. La intención global la marcan los verbos en imperativo y la segunda persona.',
        'Trampa UNAM: no basta con encontrar una cifra o un dato; primero identifica qué busca hacer el texto con el lector.',
      ),
      screens: [
        textScreen({
          type: 'text-highlighter',
          id: 'esp-u1-l1-s1',
          subject: 'espanol',
          contextLabel: 'Español · Función referencial',
          instruction:
            'Toca los tres datos objetivos que sostienen la función referencial.',
          selectionMode: 'multiple',
          defaultWrongFeedback:
            'Ese elemento no aporta un dato verificable. La función referencial se apoya en fechas, cifras y hechos comprobables.',
          successExplanation:
            '¡Muy bien! «2025», «18%» y «ausentismo» son datos objetivos. El texto informa un hecho verificable y no intenta persuadir al lector.',
          tokens: [
            t('t1', 'El', false, '«El» es un artículo; no es un dato verificable.'),
            t(
              't2',
              'informe',
              false,
              '«Informe» es el tipo de texto, pero no el dato que se informa.',
            ),
            t(
              't3',
              'municipal',
              false,
              '«Municipal» delimita la fuente, pero no es el dato central.',
            ),
            t('t4', 'de'),
            t('t5', '2025', true),
            t(
              't6',
              'registró',
              false,
              '«Registró» es el verbo que presenta el dato; el dato mismo está en las cifras y el fenómeno.',
            ),
            t('t7', '18%', true),
            t('t8', 'de'),
            t('t9', 'ausentismo', true),
            t('t10', 'en'),
            t('t11', 'las'),
            t(
              't12',
              'secundarias',
              false,
              '«Secundarias» indica el lugar del fenómeno, pero no es el dato que se destaca.',
            ),
            t('t13', '.', false, 'La puntuación no es un dato objetivo.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'esp-u1-l1-s2',
          subject: 'espanol',
          contextLabel: 'Español · Intención comunicativa',
          instruction:
            'Clasifica cada enunciado según su función dominante.',
          successExplanation:
            '¡Correcto! Los enunciados con datos y tercera persona informan; los que usan imperativos, segunda persona o exhortaciones buscan influir.',
          buckets: [
            {
              id: 'b1',
              title: 'Referencial',
              subtitle: 'Informa hechos verificables',
            },
            {
              id: 'b2',
              title: 'Apelativa',
              subtitle: 'Busca influir en el receptor',
            },
          ],
          items: [
            item(
              'i1',
              'La temperatura alcanzó 32 °C.',
              'b1',
              'Es un dato verificable, sin exhortación ni segunda persona: función referencial.',
            ),
            item(
              'i2',
              '¡Compra ahora y ahorra!',
              'b2',
              'El imperativo «compra» y la promesa de ahorro buscan mover al receptor: función apelativa.',
            ),
            item(
              'i3',
              'El informe registró 18% de ausentismo.',
              'b1',
              'Presenta un hecho y una cifra comprobable: función referencial.',
            ),
            item(
              'i4',
              '¡Ven al taller gratuito!',
              'b2',
              'El verbo «ven» y la invitación directa apelan al receptor.',
            ),
            item(
              'i5',
              'La UNAM publicó los resultados.',
              'b1',
              'Informa un hecho verificable en tercera persona: función referencial.',
            ),
            item(
              'i6',
              'No te quedes fuera: inscríbete hoy.',
              'b2',
              'La segunda persona y el imperativo «inscríbete» buscan provocar una acción.',
            ),
          ],
        }),
        textScreen({
          type: 'text-highlighter',
          id: 'esp-u1-l1-s3',
          subject: 'espanol',
          contextLabel: 'Español · Publicidad',
          instruction:
            'Toca los cuatro verbos que convierten el anuncio en una apelación directa.',
          selectionMode: 'multiple',
          defaultWrongFeedback:
            'Ese elemento no es un verbo en imperativo. La publicidad apelativa suele ordenar o invitar directamente al receptor.',
          successExplanation:
            '¡Exacto! «Únete», «comienza», «aprovecha» y «solicita» son imperativos. El anuncio no solo informa: busca que el lector actúe.',
          tokens: [
            t('t1', '¡', false, 'El signo de apertura no es un verbo.'),
            t('t2', 'Únete', true),
            t('t3', 'a'),
            t('t4', 'nuestro'),
            t('t5', 'equipo', false, '«Equipo» es un sustantivo, no una orden.'),
            t('t6', '!'),
            t('t7', 'Tu'),
            t(
              't8',
              'futuro',
              false,
              '«Futuro» es el beneficio prometido; no es el verbo que apela.',
            ),
            t('t9', 'comienza', true),
            t('t10', 'hoy'),
            t('t11', ':'),
            t('t12', 'aprovecha', true),
            t('t13', 'la'),
            t(
              't14',
              'beca',
              false,
              '«Beca» es el objeto que se ofrece, no la forma verbal de la apelación.',
            ),
            t('t15', 'y'),
            t('t16', 'solicita', true),
            t('t17', 'tu'),
            t(
              't18',
              'lugar',
              false,
              '«Lugar» es un sustantivo; la apelación está en el verbo.',
            ),
            t('t19', '.', false, 'La puntuación no es un verbo.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'esp-u1-l1-s4',
          subject: 'espanol',
          contextLabel: 'Español · Marcas lingüísticas',
          instruction:
            'Clasifica cada marca según la función que ayuda a construir.',
          successExplanation:
            '¡Bien! Los datos, cifras y la tercera persona sostienen la referencia; los imperativos, vocativos y la segunda persona construyen la apelación.',
          buckets: [
            {
              id: 'b1',
              title: 'Función referencial',
              subtitle: 'Objetividad y datos',
            },
            {
              id: 'b2',
              title: 'Función apelativa',
              subtitle: 'Influencia y contacto',
            },
          ],
          items: [
            item(
              'i1',
              'Datos verificables',
              'b1',
              'Los datos comprobables son la base de la función referencial.',
            ),
            item(
              'i2',
              'Verbos en imperativo',
              'b2',
              'El imperativo ordena o invita, por eso pertenece a la apelación.',
            ),
            item(
              'i3',
              'Tercera persona',
              'b1',
              'La tercera persona mantiene distancia y favorece la objetividad informativa.',
            ),
            item(
              'i4',
              'Vocativos y exhortaciones',
              'b2',
              'Llamar al receptor y exhortarlo son recursos apelativos.',
            ),
            item(
              'i5',
              'Tecnicismos y cifras',
              'b1',
              'Los tecnicismos y las cifras suelen sostener la precisión referencial.',
            ),
            item(
              'i6',
              'Segunda persona',
              'b2',
              'El tú involucra directamente al lector y busca influir en él.',
            ),
          ],
        }),
      ],
    },
    {
      id: 'esp-u1-l2',
      subject: 'espanol',
      order: 2,
      title: 'Función poética y recursos literarios',
      subtitle:
        'Distingue el lenguaje connotativo y reconoce figuras retóricas en versos clásicos.',
      unit: 'Unidad 1 · Funciones de la lengua',
      minutes: 17,
      xp: 75,
      free: true,
      visual: 'concept',
      objectives: [
        'Reconocer la función poética por el trabajo especial sobre la forma del mensaje.',
        'Distinguir el significado denotativo del connotativo.',
        'Identificar metáfora, anáfora, hipérbole y personificación.',
      ],
      concept: {
        title: 'El lenguaje que se mira a sí mismo',
        body:
          'En la función poética, la forma del mensaje importa tanto como lo que se dice: se buscan ritmo, repetición, imágenes y asociaciones inesperadas. El lenguaje connotativo añade significados afectivos o simbólicos; el denotativo se apega al significado literal.',
        examples: [],
      },
      guided: [
        guided(
          'esp-u1-l2-g1',
          'Paso 1 · Reconoce una metáfora',
          '¿Qué figura hay en «La luna es una moneda de plata»?',
          ['Metáfora', 'Anáfora', 'Hipérbole', 'Pleonasmo'],
          0,
          [
            '¡Correcto! Se identifica la luna con una moneda de plata sin usar «como».',
            'La anáfora repite una palabra al inicio de varios enunciados; aquí hay una sustitución imaginaria.',
            'La hipérbole exagera; aquí se crea una imagen, no una exageración cuantitativa.',
            'El pleonasmo repite información innecesaria; aquí hay una comparación implícita.',
          ],
        ),
        guided(
          'esp-u1-l2-g2',
          'Paso 2 · Detecta la reiteración',
          '¿Qué recurso domina en «Verde que te quiero verde»?',
          [
            'Reiteración con valor poético',
            'Argumento de autoridad',
            'Dato estadístico',
            'Tecnicismo científico',
          ],
          0,
          [
            '¡Muy bien! La repetición de «verde» crea musicalidad y un significado simbólico.',
            'No se cita a ninguna autoridad para sostener una idea.',
            'No hay cifras ni datos comprobables.',
            'No se emplea un término técnico con precisión conceptual.',
          ],
        ),
      ],
      practice: [],
      challenge: challenge(
        'esp-u1-l2-r1',
        'Figuras retóricas · Trampa UNAM',
        '¿Qué figura predomina en «El tiempo es un río que arrastra los días»?',
        ['Metáfora', 'Anáfora', 'Hipérbole', 'Pleonasmo'],
        0,
        [
          '¡Correcto! Se presenta el tiempo como un río sin usar un comparativo explícito.',
          'No hay repetición de una palabra al inicio de varios enunciados.',
          'No se exagera una cantidad; se construye una imagen conceptual.',
          'No hay redundancia innecesaria: la imagen aporta un sentido nuevo.',
        ],
        'La metáfora identifica un término con otro para crear un sentido figurado. «El tiempo es un río» no debe leerse literalmente.',
        'Trampa UNAM: la palabra «como» no es obligatoria para que exista una metáfora; la identificación directa también lo es.',
      ),
      screens: [
        textScreen({
          type: 'text-highlighter',
          id: 'esp-u1-l2-s1',
          subject: 'espanol',
          contextLabel: 'Español · Función poética',
          instruction:
            'Toca las palabras que se repiten para crear musicalidad en el verso.',
          selectionMode: 'multiple',
          defaultWrongFeedback:
            'Esa palabra no sostiene la reiteración poética. Busca las formas que vuelven una y otra vez para crear ritmo.',
          successExplanation:
            '¡Muy bien! «Verde», «verde» y «Verdes» se repiten y construyen un ritmo obsesivo. Esa reiteración es una marca de la función poética.',
          tokens: [
            t('t1', 'Verde', true),
            t('t2', 'que'),
            t('t3', 'te'),
            t(
              't4',
              'quiero',
              false,
              '«Quiero» expresa deseo, pero no es la palabra que se reitera para crear el ritmo.',
            ),
            t('t5', 'verde', true),
            t('t6', '.'),
            t('t7', 'Verde', true),
            t(
              't8',
              'viento',
              false,
              '«Viento» aporta una imagen, pero no es la forma repetida que organiza el ritmo.',
            ),
            t('t9', '.'),
            t('t10', 'Verdes', true),
            t(
              't11',
              'ramas',
              false,
              '«Ramas» completa la imagen, pero no pertenece a la serie repetida.',
            ),
            t('t12', '.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'esp-u1-l2-s2',
          subject: 'espanol',
          contextLabel: 'Español · Figuras retóricas',
          instruction:
            'Clasifica cada ejemplo en la figura retórica que le corresponde.',
          successExplanation:
            '¡Excelente! La metáfora identifica dos realidades, la anáfora repite al inicio, la hipérbole exagera y la personificación atribuye rasgos humanos.',
          buckets: [
            { id: 'b1', title: 'Metáfora', subtitle: 'Identificación imaginaria' },
            { id: 'b2', title: 'Anáfora', subtitle: 'Repetición al inicio' },
            { id: 'b3', title: 'Hipérbole', subtitle: 'Exageración' },
            {
              id: 'b4',
              title: 'Personificación',
              subtitle: 'Rasgos humanos a lo no humano',
            },
          ],
          items: [
            item(
              'i1',
              'La luna es una moneda de plata.',
              'b1',
              'Se identifica la luna con una moneda: metáfora.',
            ),
            item(
              'i2',
              'Tus ojos son dos luceros.',
              'b1',
              'Los ojos se presentan como luceros sin comparación explícita: metáfora.',
            ),
            item(
              'i3',
              'Verde que te quiero verde.',
              'b2',
              'La palabra «verde» se repite al inicio: anáfora.',
            ),
            item(
              'i4',
              '¡Te lo he dicho un millón de veces!',
              'b3',
              'La cantidad se exagera deliberadamente: hipérbole.',
            ),
            item(
              'i5',
              'El viento susurra entre los árboles.',
              'b4',
              'El viento realiza una acción humana: personificación.',
            ),
            item(
              'i6',
              'La ciudad dormía bajo la lluvia.',
              'b4',
              'La ciudad recibe una acción propia de un ser vivo: personificación.',
            ),
          ],
        }),
        textScreen({
          type: 'text-highlighter',
          id: 'esp-u1-l2-s3',
          subject: 'espanol',
          contextLabel: 'Español · Lenguaje connotativo',
          instruction:
            'Toca las palabras que sostienen la imagen connotativa del verso.',
          selectionMode: 'multiple',
          defaultWrongFeedback:
            'Esa palabra no construye la imagen figurada. La connotación aparece en los términos que transforman la noche en otra realidad.',
          successExplanation:
            '¡Correcto! «Río», «negro» y «arrastra» transforman la noche en una corriente que se lleva las palabras. Es una imagen connotativa, no una descripción literal.',
          tokens: [
            t(
              't1',
              'La',
              false,
              'El artículo no aporta la imagen figurada.',
            ),
            t(
              't2',
              'noche',
              false,
              '«Noche» es el término que se transforma; la imagen está en aquello con lo que se compara.',
            ),
            t('t3', 'es'),
            t('t4', 'un'),
            t('t5', 'río', true),
            t('t6', 'negro', true),
            t('t7', 'que'),
            t('t8', 'arrastra', true),
            t('t9', 'las'),
            t(
              't10',
              'palabras',
              false,
              '«Palabras» es lo que la imagen arrastra; no es el término que crea la figura.',
            ),
            t('t11', '.', false, 'La puntuación no crea la imagen.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'esp-u1-l2-s4',
          subject: 'espanol',
          contextLabel: 'Español · Denotación y connotación',
          instruction:
            'Clasifica cada expresión según use lenguaje literal o figurado.',
          successExplanation:
            '¡Bien! El lenguaje denotativo se apega al significado literal; el connotativo añade imágenes, emociones o asociaciones.',
          buckets: [
            {
              id: 'b1',
              title: 'Denotativo',
              subtitle: 'Significado literal',
            },
            {
              id: 'b2',
              title: 'Connotativo',
              subtitle: 'Significado figurado',
            },
          ],
          items: [
            item(
              'i1',
              'El corazón bombea sangre.',
              'b1',
              'Describe una función biológica literal: denotativo.',
            ),
            item(
              'i2',
              'Me partió el corazón.',
              'b2',
              'No hay una ruptura física; expresa dolor emocional: connotativo.',
            ),
            item(
              'i3',
              'La luna es un satélite natural.',
              'b1',
              'Es una definición literal: denotativo.',
            ),
            item(
              'i4',
              'La luna es una moneda de plata.',
              'b2',
              'La luna se transforma en una imagen: connotativo.',
            ),
            item(
              'i5',
              'El fuego quema.',
              'b1',
              'Enuncia una propiedad literal del fuego: denotativo.',
            ),
            item(
              'i6',
              'Su mirada era fuego.',
              'b2',
              'La mirada se asocia con intensidad emocional: connotativo.',
            ),
          ],
        }),
      ],
    },
  ],
};
