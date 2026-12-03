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
  id: 'esp-u4',
  subject: 'espanol',
  order: 4,
  title: 'Unidad 4 · Gramática y sintaxis',
  description:
    'Identifica el sujeto, el predicado y los complementos verbales para analizar oraciones con precisión.',
  lessons: [
    {
      id: 'esp-u4-l1',
      subject: 'espanol',
      order: 7,
      title: 'Sujeto, núcleo y sujeto tácito',
      subtitle:
        'Encuentra quién realiza la acción aunque el sujeto no aparezca escrito.',
      unit: 'Unidad 4 · Gramática y sintaxis',
      minutes: 17,
      xp: 90,
      free: false,
      visual: 'concept',
      objectives: [
        'Localizar el núcleo del sujeto en oraciones con complementos.',
        'Reconocer el sujeto tácito por la terminación del verbo.',
        'Evitar confundir el núcleo del sujeto con el núcleo de un complemento.',
      ],
      concept: {
        title: 'El sujeto no siempre está a la vista',
        body:
          'El sujeto es la persona, animal o cosa de quien se dice algo; su núcleo es el sustantivo o pronombre principal. Los complementos del sujeto pueden alargarlo y esconder su núcleo. El sujeto tácito no se escribe, pero se reconoce por la persona y el número del verbo.',
        examples: [],
      },
      guided: [
        guided(
          'esp-u4-l1-g1',
          'Paso 1 · Encuentra el núcleo',
          'En «Los estudiantes de la facultad llegaron tarde», ¿cuál es el núcleo del sujeto?',
          ['Estudiantes', 'Facultad', 'Llegaron', 'Tarde'],
          0,
          [
            '¡Correcto! «Estudiantes» es el sustantivo principal del sujeto; «de la facultad» lo complementa.',
            '«Facultad» es el núcleo del complemento «de la facultad», no del sujeto.',
            '«Llegaron» es el verbo del predicado, no el núcleo del sujeto.',
            '«Tarde» es un circunstancial de tiempo, no el sujeto.',
          ],
        ),
        guided(
          'esp-u4-l1-g2',
          'Paso 2 · Reconoce el sujeto tácito',
          '¿Cuál oración tiene sujeto tácito?',
          [
            'Mañana entregaremos el proyecto final.',
            'El equipo entregó el proyecto final.',
            'Lucía y Ana entregaron el proyecto.',
            'La escuela entregó los resultados.',
          ],
          0,
          [
            '¡Muy bien! «Entregaremos» indica primera persona del plural: el sujeto es «nosotros», no está escrito.',
            'El sujeto «El equipo» está explícito.',
            'El sujeto «Lucía y Ana» está explícito.',
            'El sujeto «La escuela» está explícito.',
          ],
        ),
      ],
      practice: [],
      challenge: challenge(
        'esp-u4-l1-r1',
        'Núcleo del sujeto · Trampa UNAM',
        'En «El conjunto de normas que regulan la convivencia en los planteles necesita actualización», ¿cuál es el núcleo del sujeto?',
        ['Conjunto', 'Normas', 'Convivencia', 'Planteles'],
        0,
        [
          '¡Correcto! El sujeto es «El conjunto de normas que regulan la convivencia en los planteles»; su núcleo es «conjunto».',
          '«Normas» es el núcleo del complemento «de normas»; está dentro del sujeto, pero no es su núcleo.',
          '«Convivencia» es el núcleo del complemento «en los planteles» o de la subordinada, no del sujeto principal.',
          '«Planteles» es el núcleo del complemento «en los planteles», no el sujeto.',
        ],
        'Para encontrar el núcleo del sujeto, elimina los complementos y pregúntate qué sustantivo concuerda con el verbo principal: «El conjunto... necesita».',
        'Trampa UNAM: los sustantivos más cercanos al verbo no siempre son el núcleo del sujeto. Revisa la concordancia con el verbo principal.',
      ),
      screens: [
        textScreen({
          type: 'text-highlighter',
          id: 'esp-u4-l1-s1',
          subject: 'espanol',
          contextLabel: 'Español · Núcleo del sujeto',
          instruction: 'Toca el núcleo del sujeto.',
          selectionMode: 'single',
          defaultWrongFeedback:
            'Ese elemento no es el núcleo del sujeto. Busca el sustantivo principal que concuerda con el verbo «presentaron».',
          successExplanation:
            '¡Correcto! El sujeto es «Los estudiantes de la facultad que llegaron tarde» y su núcleo es «estudiantes». Los demás elementos son complementos que lo amplían.',
          tokens: [
            t('t1', 'Los'),
            t('t2', 'estudiantes', true),
            t('t3', 'de'),
            t(
              't4',
              'la',
              false,
              '«La» es un artículo dentro del complemento «de la facultad»; no es el núcleo.',
            ),
            t(
              't5',
              'facultad',
              false,
              '«Facultad» es el núcleo del complemento «de la facultad», no del sujeto.',
            ),
            t(
              't6',
              'que',
              false,
              '«Que» introduce una oración subordinada que amplía al sujeto; no es su núcleo.',
            ),
            t('t7', 'llegaron'),
            t(
              't8',
              'tarde',
              false,
              '«Tarde» es un circunstancial de tiempo dentro de la subordinada.',
            ),
            t('t9', 'presentaron'),
            t('t10', 'el'),
            t(
              't11',
              'examen',
              false,
              '«Examen» es el objeto directo del verbo «presentaron»; no es el sujeto.',
            ),
            t('t12', '.'),
          ],
        }),
        textScreen({
          type: 'text-highlighter',
          id: 'esp-u4-l1-s2',
          subject: 'espanol',
          contextLabel: 'Español · Sujeto tácito',
          instruction:
            'Toca el verbo que contiene un sujeto tácito.',
          selectionMode: 'single',
          defaultWrongFeedback:
            'Ese elemento no es el verbo que oculta el sujeto. Busca la forma verbal que indica quién realiza la acción sin nombrarlo.',
          successExplanation:
            '¡Correcto! «Entregaremos» está en primera persona del plural: el sujeto es «nosotros» y no aparece escrito. Ese es un sujeto tácito.',
          tokens: [
            t(
              't1',
              'Mañana',
              false,
              '«Mañana» es un circunstancial de tiempo; no contiene al sujeto.',
            ),
            t('t2', 'entregaremos', true),
            t('t3', 'el'),
            t(
              't4',
              'proyecto',
              false,
              '«Proyecto» es el objeto directo, no el verbo con sujeto tácito.',
            ),
            t(
              't5',
              'final',
              false,
              '«Final» es un adjetivo que modifica a «proyecto».',
            ),
            t('t6', '.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'esp-u4-l1-s3',
          subject: 'espanol',
          contextLabel: 'Español · Tipos de sujeto',
          instruction:
            'Clasifica cada oración según su sujeto esté escrito o solo implícito en el verbo.',
          successExplanation:
            '¡Bien! El sujeto explícito aparece nombrado; el tácito se recupera por la desinencia verbal y no se escribe.',
          buckets: [
            {
              id: 'b1',
              title: 'Sujeto explícito',
              subtitle: 'Aparece en la oración',
            },
            {
              id: 'b2',
              title: 'Sujeto tácito',
              subtitle: 'Se recupera por el verbo',
            },
          ],
          items: [
            item(
              'i1',
              'Los alumnos prepararon el examen.',
              'b1',
              'El sujeto «Los alumnos» está escrito: explícito.',
            ),
            item(
              'i2',
              'Llegamos temprano a la escuela.',
              'b2',
              '«Llegamos» indica «nosotros»; el sujeto no está escrito: tácito.',
            ),
            item(
              'i3',
              'La biblioteca cerró a las ocho.',
              'b1',
              'El sujeto «La biblioteca» está expreso: explícito.',
            ),
            item(
              'i4',
              '¿Terminaste la tarea?',
              'b2',
              '«Terminaste» indica «tú»; el sujeto es tácito.',
            ),
            item(
              'i5',
              'México tiene una gran diversidad cultural.',
              'b1',
              'El sujeto «México» está explícito.',
            ),
            item(
              'i6',
              'Iremos al museo el sábado.',
              'b2',
              '«Iremos» indica «nosotros»; el sujeto es tácito.',
            ),
          ],
        }),
        textScreen({
          type: 'text-highlighter',
          id: 'esp-u4-l1-s4',
          subject: 'espanol',
          contextLabel: 'Español · Sujeto con complementos',
          instruction: 'Toca el núcleo del sujeto.',
          selectionMode: 'single',
          defaultWrongFeedback:
            'Ese elemento pertenece a un complemento del sujeto. Busca el sustantivo que concuerda con «permanece».',
          successExplanation:
            '¡Correcto! El sujeto es «La colección de libros antiguos de la biblioteca central» y su núcleo es «colección». «Perderse» entre complementos es la trampa clásica.',
          tokens: [
            t('t1', 'La'),
            t('t2', 'colección', true),
            t('t3', 'de'),
            t(
              't4',
              'libros',
              false,
              '«Libros» es el núcleo del complemento «de libros antiguos»; no es el núcleo del sujeto.',
            ),
            t('t5', 'antiguos'),
            t('t6', 'de'),
            t('t7', 'la'),
            t(
              't8',
              'biblioteca',
              false,
              '«Biblioteca» es el núcleo del complemento «de la biblioteca central».',
            ),
            t(
              't9',
              'central',
              false,
              '«Central» es un adjetivo que modifica a «biblioteca».',
            ),
            t('t10', 'permanece'),
            t(
              't11',
              'cerrada',
              false,
              '«Cerrada» es un atributo del predicado nominal, no el núcleo del sujeto.',
            ),
            t('t12', '.'),
          ],
        }),
      ],
    },
    {
      id: 'esp-u4-l2',
      subject: 'espanol',
      order: 8,
      title: 'Predicado nominal, verbal y complementos',
      subtitle:
        'Distingue cómo se completa el verbo y reconoce objeto directo e indirecto.',
      unit: 'Unidad 4 · Gramática y sintaxis',
      minutes: 18,
      xp: 95,
      free: false,
      visual: 'concept',
      objectives: [
        'Diferenciar predicado nominal y predicado verbal.',
        'Identificar el objeto directo y el objeto indirecto.',
        'Sustituir complementos por pronombres para verificar su función.',
      ],
      concept: {
        title: 'El verbo y sus acompañantes',
        body:
          'El predicado nominal se construye con verbos copulativos como ser, estar o parecer y un atributo que completa al sujeto. El predicado verbal tiene un verbo con significado pleno y puede llevar objeto directo, objeto indirecto o circunstanciales. El objeto directo puede sustituirse por lo, la, los o las; el indirecto, por le o les.',
        examples: [],
      },
      guided: [
        guided(
          'esp-u4-l2-g1',
          'Paso 1 · Reconoce el predicado nominal',
          '¿Cuál oración tiene predicado nominal?',
          [
            'El cielo está nublado.',
            'El niño corre por el parque.',
            'La maestra explica la lección.',
            'El perro ladra fuerte.',
          ],
          0,
          [
            '¡Correcto! «Está» es un verbo copulativo y «nublado» es el atributo que completa al sujeto.',
            '«Corre» es un verbo pleno con significado: predicado verbal.',
            '«Explica» es un verbo transitivo: predicado verbal.',
            '«Ladra» es un verbo pleno: predicado verbal.',
          ],
        ),
        guided(
          'esp-u4-l2-g2',
          'Paso 2 · Ubica el objeto directo',
          'En «El profesor entregó las tareas a los alumnos», ¿cuál es el objeto directo?',
          ['Las tareas', 'El profesor', 'A los alumnos', 'Entregó'],
          0,
          [
            '¡Correcto! «Las tareas» recibe directamente la acción de entregar y puede sustituirse por «las».',
            '«El profesor» es el sujeto que realiza la acción.',
            '«A los alumnos» es el objeto indirecto, el destinatario de la entrega.',
            '«Entregó» es el verbo, no el complemento.',
          ],
        ),
      ],
      practice: [],
      challenge: challenge(
        'esp-u4-l2-r1',
        'Objeto indirecto · Trampa UNAM',
        'En «El maestro le explicó la lección a Lucía», ¿qué función cumple «le»?',
        [
          'Objeto indirecto',
          'Objeto directo',
          'Sujeto',
          'Complemento circunstancial',
        ],
        0,
        [
          '¡Correcto! «Le» sustituye a «Lucía», que es el objeto indirecto. El objeto directo es «la lección».',
          'El objeto directo es «la lección»; se sustituiría por «la». «Le» no puede sustituir al objeto directo en este caso.',
          'El sujeto es «El maestro»; «le» no realiza la acción.',
          '«Le» no expresa una circunstancia de lugar, tiempo o modo; es el destinatario de la explicación.',
        ],
        'El objeto indirecto indica el destinatario de la acción y se sustituye por le o les. El objeto directo es «la lección», que se sustituiría por «la».',
        'Trampa UNAM: cuando aparecen «le» y «la lección» juntos, «le» suele duplicar al objeto indirecto; no lo confundas con el directo.',
      ),
      screens: [
        textScreen({
          type: 'text-highlighter',
          id: 'esp-u4-l2-s1',
          subject: 'espanol',
          contextLabel: 'Español · Objeto directo',
          instruction: 'Toca el objeto directo.',
          selectionMode: 'single',
          defaultWrongFeedback:
            'Ese complemento no recibe directamente la acción. Pregunta qué se entregó y comprueba si puede sustituirse por «las».',
          successExplanation:
            '¡Correcto! «Las tareas» es el objeto directo: es lo que se entrega y puede sustituirse por «las». «A los alumnos» es el objeto indirecto.',
          tokens: [
            t('t1', 'El'),
            t(
              't2',
              'profesor',
              false,
              '«Profesor» es el núcleo del sujeto que realiza la acción.',
            ),
            t('t3', 'entregó'),
            t('t4', 'las'),
            t('t5', 'tareas', true),
            t('t6', 'a'),
            t('t7', 'los'),
            t(
              't8',
              'alumnos',
              false,
              '«Alumnos» es el destinatario de la entrega: objeto indirecto.',
            ),
            t('t9', '.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'esp-u4-l2-s2',
          subject: 'espanol',
          contextLabel: 'Español · Predicado',
          instruction:
            'Clasifica cada oración según el tipo de predicado.',
          successExplanation:
            '¡Excelente! El predicado nominal usa verbos copulativos y un atributo; el verbal tiene un verbo pleno que puede llevar complementos.',
          buckets: [
            {
              id: 'b1',
              title: 'Predicado nominal',
              subtitle: 'Verbo copulativo + atributo',
            },
            {
              id: 'b2',
              title: 'Predicado verbal',
              subtitle: 'Verbo pleno + complementos',
            },
          ],
          items: [
            item(
              'i1',
              'María está cansada.',
              'b1',
              '«Está» es copulativo y «cansada» es atributo: predicado nominal.',
            ),
            item(
              'i2',
              'El tren llegó a la estación.',
              'b2',
              '«Llegó» es un verbo pleno: predicado verbal.',
            ),
            item(
              'i3',
              'La casa parece antigua.',
              'b1',
              '«Parece» es copulativo y «antigua» es atributo: predicado nominal.',
            ),
            item(
              'i4',
              'Los estudiantes leyeron el texto.',
              'b2',
              '«Leyeron» es un verbo pleno con objeto directo: predicado verbal.',
            ),
            item(
              'i5',
              'El examen fue difícil.',
              'b1',
              '«Fue» es copulativo y «difícil» es atributo: predicado nominal.',
            ),
            item(
              'i6',
              'La niña dibujó un paisaje.',
              'b2',
              '«Dibujó» es un verbo pleno con objeto directo: predicado verbal.',
            ),
          ],
        }),
        textScreen({
          type: 'text-highlighter',
          id: 'esp-u4-l2-s3',
          subject: 'espanol',
          contextLabel: 'Español · Objeto indirecto',
          instruction: 'Toca el núcleo del objeto indirecto.',
          selectionMode: 'single',
          defaultWrongFeedback:
            'Ese elemento no es el destinatario de la receta. Busca la persona a quien se le receta el jarabe.',
          successExplanation:
            '¡Correcto! «Niña» es el núcleo del objeto indirecto: recibe el beneficio de la acción. «Un jarabe» es el objeto directo.',
          tokens: [
            t('t1', 'El'),
            t(
              't2',
              'médico',
              false,
              '«Médico» es el sujeto que realiza la acción.',
            ),
            t('t3', 'recetó'),
            t('t4', 'un'),
            t(
              't5',
              'jarabe',
              false,
              '«Jarabe» es el objeto directo: lo que se receta.',
            ),
            t('t6', 'a'),
            t('t7', 'la'),
            t('t8', 'niña', true),
            t('t9', '.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'esp-u4-l2-s4',
          subject: 'espanol',
          contextLabel: 'Español · Pronombres y complementos',
          instruction:
            'Clasifica cada pronombre según el complemento que sustituye.',
          successExplanation:
            '¡Bien! Lo, la, los y las sustituyen al objeto directo; le y les sustituyen al objeto indirecto.',
          buckets: [
            {
              id: 'b1',
              title: 'Sustituye objeto directo',
              subtitle: 'lo, la, los, las',
            },
            {
              id: 'b2',
              title: 'Sustituye objeto indirecto',
              subtitle: 'le, les',
            },
          ],
          items: [
            item(
              'i1',
              'Lo compré ayer.',
              'b1',
              '«Lo» sustituye al objeto directo: lo compré.',
            ),
            item(
              'i2',
              'Le entregué el libro.',
              'b2',
              '«Le» sustituye a la persona destinataria: objeto indirecto.',
            ),
            item(
              'i3',
              'La vimos en el parque.',
              'b1',
              '«La» sustituye al objeto directo femenino.',
            ),
            item(
              'i4',
              'Les avisamos temprano.',
              'b2',
              '«Les» sustituye a los destinatarios: objeto indirecto.',
            ),
            item(
              'i5',
              'Los invitaron a la fiesta.',
              'b1',
              '«Los» sustituye al objeto directo masculino plural.',
            ),
            item(
              'i6',
              'Le escribí una carta.',
              'b2',
              '«Le» indica a quién se dirige la carta: objeto indirecto.',
            ),
          ],
        }),
      ],
    },
  ],
};
