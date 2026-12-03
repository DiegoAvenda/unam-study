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
  id: 'esp-u6',
  subject: 'espanol',
  order: 6,
  title: 'Unidad 6 · Ortografía y puntuación',
  description:
    'Aplica la tilde diacrítica, distingue grafías y usa la coma y el punto y coma con precisión.',
  lessons: [
    {
      id: 'esp-u6-l1',
      subject: 'espanol',
      order: 11,
      title: 'Acentuación y tilde diacrítica',
      subtitle:
        'Distingue la sílaba tónica y diferencia palabras que cambian de significado con la tilde.',
      unit: 'Unidad 6 · Ortografía y puntuación',
      minutes: 17,
      xp: 100,
      free: false,
      visual: 'concept',
      objectives: [
        'Clasificar palabras en agudas, graves y esdrújulas.',
        'Aplicar la tilde diacrítica en pares como él/el, tú/tu y mí/mi.',
        'Reconocer la tilde en palabras agudas terminadas en vocal, n o s.',
      ],
      concept: {
        title: 'La tilde que cambia el significado',
        body:
          'Las palabras agudas llevan tilde cuando terminan en vocal, n o s; las graves, cuando no terminan en vocal, n o s; las esdrújulas siempre la llevan. La tilde diacrítica distingue palabras que se escriben igual pero cumplen funciones distintas, como él/el, tú/tu, mí/mi, sé/se, más/mas y aún/aun.',
        examples: [],
      },
      guided: [
        guided(
          'esp-u6-l1-g1',
          'Paso 1 · Reconoce la tilde diacrítica',
          '¿Cuál oración usa correctamente la tilde diacrítica?',
          [
            'Él dijo que tú vendrías.',
            'El dijo que tu vendrías.',
            'Él dijo que tu vendrías.',
            'El dijo que tú vendrías.',
          ],
          0,
          [
            '¡Correcto! «Él» es pronombre personal y «tú» también; ambos llevan tilde diacrítica.',
            '«El» sin tilde es artículo y «tu» sin tilde es posesivo; aquí se necesitan pronombres.',
            '«Él» está bien, pero «tu» sin tilde es posesivo; debe ser «tú».',
            '«El» sin tilde es artículo; además «tú» sí está bien, pero falta la tilde de «él».',
          ],
        ),
        guided(
          'esp-u6-l1-g2',
          'Paso 2 · Clasifica por acentuación',
          '¿Cuál palabra es aguda y lleva tilde?',
          ['Canción', 'Árbol', 'Médico', 'Lápiz'],
          0,
          [
            '¡Muy bien! «Canción» es aguda, termina en n y lleva tilde.',
            '«Árbol» es grave: la fuerza está en la penúltima sílaba.',
            '«Médico» es esdrújula: la fuerza está en la antepenúltima sílaba.',
            '«Lápiz» es grave: la fuerza está en la penúltima sílaba.',
          ],
        ),
      ],
      practice: [],
      challenge: challenge(
        'esp-u6-l1-r1',
        'Tilde diacrítica · Trampa UNAM',
        '¿Cuál oración está correctamente acentuada?',
        [
          'Aún no sé si él vendrá.',
          'Aun no sé si el vendrá.',
          'Aún no se si él vendrá.',
          'Aun no se si el vendrá.',
        ],
        0,
        [
          '¡Correcto! «Aún» equivale a «todavía»; «sé» es verbo saber; «él» es pronombre personal.',
          '«Aun» sin tilde significa «incluso»; aquí se necesita «todavía». Además «el» debe ser «él».',
          '«Se» sin tilde es pronombre; aquí se necesita el verbo «sé».',
          'Acumula tres errores: «aun» por «aún», «se» por «sé» y «el» por «él».',
        ],
        'La tilde diacrítica distingue funciones: aún (todavía) frente a aun (incluso), sé (verbo) frente a se (pronombre) y él (pronombre) frente a el (artículo).',
        'Trampa UNAM: revisa cada palabra en su contexto. Una misma forma puede necesitar tilde o no según su función.',
      ),
      screens: [
        textScreen({
          type: 'text-highlighter',
          id: 'esp-u6-l1-s1',
          subject: 'espanol',
          contextLabel: 'Español · Tilde diacrítica',
          instruction:
            'Toca las tres palabras que deben llevar tilde diacrítica.',
          selectionMode: 'multiple',
          defaultWrongFeedback:
            'Esa palabra no necesita tilde diacrítica en este contexto. Revisa si funciona como pronombre personal.',
          successExplanation:
            '¡Correcto! «El» debe ser «Él» (pronombre), «tu» debe ser «tú» (pronombre) y «mi» debe ser «mí» (pronombre). La tilde diacrítica distingue esas funciones.',
          tokens: [
            t('t1', 'El', true),
            t('t2', 'dijo'),
            t('t3', 'que'),
            t('t4', 'tu', true),
            t(
              't5',
              'libro',
              false,
              '«Libro» es un sustantivo; no pertenece a un par de tilde diacrítica.',
            ),
            t('t6', 'era'),
            t('t7', 'para'),
            t('t8', 'mi', true),
            t('t9', '.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'esp-u6-l1-s2',
          subject: 'espanol',
          contextLabel: 'Español · Pares diacríticos',
          instruction:
            'Clasifica cada forma según lleve o no tilde diacrítica.',
          successExplanation:
            '¡Excelente! Los pronombres y algunas formas verbales llevan tilde diacrítica; los artículos, posesivos y pronombres átonos no la llevan.',
          buckets: [
            {
              id: 'b1',
              title: 'Lleva tilde diacrítica',
              subtitle: 'Pronombre o verbo',
            },
            {
              id: 'b2',
              title: 'No lleva tilde',
              subtitle: 'Artículo, posesivo o forma átona',
            },
          ],
          items: [
            item(
              'i1',
              'él',
              'b1',
              'Pronombre personal: lleva tilde para distinguirse de «el» artículo.',
            ),
            item(
              'i2',
              'el',
              'b2',
              'Artículo determinado: no lleva tilde.',
            ),
            item(
              'i3',
              'tú',
              'b1',
              'Pronombre personal: lleva tilde para distinguirse de «tu» posesivo.',
            ),
            item(
              'i4',
              'tu',
              'b2',
              'Posesivo: no lleva tilde.',
            ),
            item(
              'i5',
              'mí',
              'b1',
              'Pronombre personal: lleva tilde para distinguirse de «mi» posesivo.',
            ),
            item(
              'i6',
              'mi',
              'b2',
              'Posesivo: no lleva tilde.',
            ),
            item(
              'i7',
              'sé',
              'b1',
              'Forma del verbo saber o ser: lleva tilde diacrítica.',
            ),
            item(
              'i8',
              'se',
              'b2',
              'Pronombre átono: no lleva tilde.',
            ),
          ],
        }),
        textScreen({
          type: 'text-highlighter',
          id: 'esp-u6-l1-s3',
          subject: 'espanol',
          contextLabel: 'Español · Palabras agudas',
          instruction:
            'Toca las cuatro palabras agudas que llevan tilde.',
          selectionMode: 'multiple',
          defaultWrongFeedback:
            'Esa palabra no es una aguda con tilde. Recuerda que las agudas llevan tilde si terminan en vocal, n o s.',
          successExplanation:
            '¡Correcto! «Canción», «sonó», «compás» y «corazón» son agudas y llevan tilde. «Amor» es aguda, pero termina en r y por eso no la lleva.',
          tokens: [
            t('t1', 'La'),
            t('t2', 'canción', true),
            t('t3', 'de'),
            t(
              't4',
              'amor',
              false,
              '«Amor» es aguda, pero termina en r: no lleva tilde.',
            ),
            t('t5', 'sonó', true),
            t('t6', 'en'),
            t('t7', 'el'),
            t('t8', 'compás', true),
            t('t9', 'del'),
            t('t10', 'corazón', true),
            t('t11', '.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'esp-u6-l1-s4',
          subject: 'espanol',
          contextLabel: 'Español · Clasificación por acento',
          instruction:
            'Clasifica cada palabra según la posición de su sílaba tónica.',
          successExplanation:
            '¡Bien! La aguda lleva la fuerza en la última sílaba; la grave, en la penúltima; la esdrújula, en la antepenúltima.',
          buckets: [
            {
              id: 'b1',
              title: 'Aguda',
              subtitle: 'Última sílaba',
            },
            {
              id: 'b2',
              title: 'Grave',
              subtitle: 'Penúltima sílaba',
            },
            {
              id: 'b3',
              title: 'Esdrújula',
              subtitle: 'Antepenúltima sílaba',
            },
          ],
          items: [
            item(
              'i1',
              'canción',
              'b1',
              'Can-CIÓN: la fuerza está en la última sílaba.',
            ),
            item(
              'i2',
              'árbol',
              'b2',
              'ÁR-bol: la fuerza está en la penúltima sílaba.',
            ),
            item(
              'i3',
              'médico',
              'b3',
              'MÉ-di-co: la fuerza está en la antepenúltima sílaba.',
            ),
            item(
              'i4',
              'corazón',
              'b1',
              'Co-ra-ZÓN: la fuerza está en la última sílaba.',
            ),
            item(
              'i5',
              'lápiz',
              'b2',
              'LÁ-piz: la fuerza está en la penúltima sílaba.',
            ),
            item(
              'i6',
              'música',
              'b3',
              'MÚ-si-ca: la fuerza está en la antepenúltima sílaba.',
            ),
          ],
        }),
      ],
    },
    {
      id: 'esp-u6-l2',
      subject: 'espanol',
      order: 12,
      title: 'Grafías, coma y punto y coma',
      subtitle:
        'Elige b/v, c/s/z, g/j y usa la puntuación para separar vocativos y aclaraciones.',
      unit: 'Unidad 6 · Ortografía y puntuación',
      minutes: 18,
      xp: 105,
      free: false,
      visual: 'concept',
      objectives: [
        'Distinguir palabras escritas con b, v, c, s, z, g o j.',
        'Colocar la coma que separa un vocativo.',
        'Usar el punto y coma para separar oraciones relacionadas.',
      ],
      concept: {
        title: 'Letras y pausas que ordenan',
        body:
          'Las grafías b/v, c/s/z y g/j pueden cambiar el significado de una palabra, por eso conviene memorizar familias léxicas y revisar el contexto. En la puntuación, la coma vocativa separa el nombre de la persona a quien se habla; la coma incidental encierra aclaraciones; el punto y coma separa oraciones relacionadas y evita confusiones.',
        examples: [],
      },
      guided: [
        guided(
          'esp-u6-l2-g1',
          'Paso 1 · Detecta el error de grafía',
          'En «El directivo tubo que resolver el problema», ¿qué palabra está mal escrita?',
          ['Tubo', 'Directivo', 'Resolver', 'Problema'],
          0,
          [
            '¡Correcto! El verbo es «tuvo», con v, no «tubo» con b. «Tubo» es una pieza cilíndrica.',
            '«Directivo» está bien escrita: se refiere a quien dirige.',
            '«Resolver» está bien escrita; conserva la v de «resolver».',
            '«Problema» está bien escrita; no hay error de grafía.',
          ],
        ),
        guided(
          'esp-u6-l2-g2',
          'Paso 2 · Reconoce la coma vocativa',
          '¿Qué signo separa el vocativo en «Ana, ven pronto»?',
          ['La coma', 'El punto y coma', 'Los dos puntos', 'El punto'],
          0,
          [
            '¡Muy bien! La coma separa el nombre de la persona a quien se dirige la oración.',
            'El punto y coma separa oraciones relacionadas, no un vocativo.',
            'Los dos puntos anuncian una enumeración, una cita o una consecuencia.',
            'El punto cierra el enunciado; no cumple la función vocativa.',
          ],
        ),
      ],
      practice: [],
      challenge: challenge(
        'esp-u6-l2-r1',
        'Puntuación · Trampa UNAM',
        '¿Cuál oración está correctamente puntuada?',
        [
          'Ana, ven pronto; la reunión comenzará.',
          'Ana ven pronto, la reunión comenzará.',
          'Ana, ven pronto, la reunión comenzará.',
          'Ana; ven pronto, la reunión comenzará.',
        ],
        0,
        [
          '¡Correcto! La coma separa el vocativo «Ana» y el punto y coma une dos oraciones relacionadas.',
          'Falta la coma vocativa después de «Ana» y usa una coma donde conviene punto y coma.',
          'La coma vocativa está bien, pero la segunda coma une dos oraciones independientes sin la pausa adecuada.',
          'El punto y coma después de «Ana» rompe el vocativo y deja mal separada la segunda oración.',
        ],
        'El vocativo se separa con coma: «Ana, ven pronto». El punto y coma vincula la orden con su consecuencia: «la reunión comenzará».',
        'Trampa UNAM: no todas las pausas se escriben con coma. El punto y coma separa oraciones relacionadas; la coma vocativa aísla el nombre de la persona.',
      ),
      screens: [
        textScreen({
          type: 'text-highlighter',
          id: 'esp-u6-l2-s1',
          subject: 'espanol',
          contextLabel: 'Español · Grafías b/v',
          instruction: 'Toca la palabra mal escrita.',
          selectionMode: 'single',
          defaultWrongFeedback:
            'Esa palabra está bien escrita. Busca la forma verbal que debe escribirse con v, no con b.',
          successExplanation:
            '¡Correcto! «Tubo» con b es una pieza cilíndrica; el verbo es «tuvo», con v. La frase debe ser «tuvo que resolver».',
          tokens: [
            t('t1', 'El'),
            t('t2', 'nuevo'),
            t(
              't3',
              'directivo',
              false,
              '«Directivo» está bien escrita; se refiere a quien dirige.',
            ),
            t('t4', 'tubo', true),
            t('t5', 'que'),
            t(
              't6',
              'resolver',
              false,
              '«Resolver» está bien escrita; conserva la v de su familia léxica.',
            ),
            t('t7', 'el'),
            t(
              't8',
              'problema',
              false,
              '«Problema» está bien escrita; no hay confusión de grafías.',
            ),
            t('t9', '.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'esp-u6-l2-s2',
          subject: 'espanol',
          contextLabel: 'Español · Grafías',
          instruction:
            'Clasifica cada palabra según la letra que plantea mayor dificultad ortográfica.',
          successExplanation:
            '¡Excelente! Identificar la familia léxica y la letra dominante ayuda a elegir b/v, c/s/z o g/j con mayor seguridad.',
          buckets: [
            { id: 'b1', title: 'Con b', subtitle: 'b' },
            { id: 'b2', title: 'Con v', subtitle: 'v' },
            {
              id: 'b3',
              title: 'Con c, s o z',
              subtitle: 'c / s / z',
            },
            {
              id: 'b4',
              title: 'Con g o j',
              subtitle: 'g / j',
            },
          ],
          items: [
            item(
              'i1',
              'burbuja',
              'b1',
              'Se escribe con b: burbuja.',
            ),
            item(
              'i2',
              'vivir',
              'b2',
              'Se escribe con v: vivir.',
            ),
            item(
              'i3',
              'cereza',
              'b3',
              'Se escribe con c y z: cereza.',
            ),
            item(
              'i4',
              'gente',
              'b4',
              'Se escribe con g: gente.',
            ),
            item(
              'i5',
              'biblioteca',
              'b1',
              'Se escribe con b: biblioteca.',
            ),
            item(
              'i6',
              'navegar',
              'b2',
              'Se escribe con v: navegar.',
            ),
            item(
              'i7',
              'zapato',
              'b3',
              'Se escribe con z: zapato.',
            ),
            item(
              'i8',
              'jirafa',
              'b4',
              'Se escribe con j: jirafa.',
            ),
          ],
        }),
        textScreen({
          type: 'text-highlighter',
          id: 'esp-u6-l2-s3',
          subject: 'espanol',
          contextLabel: 'Español · Coma vocativa',
          instruction: 'Toca la coma que separa el vocativo.',
          selectionMode: 'single',
          defaultWrongFeedback:
            'Esa coma no separa el vocativo. El vocativo es el nombre de la persona a quien se dirige la oración.',
          successExplanation:
            '¡Correcto! La coma después de «Ana» separa el vocativo. Las otras comas encierran la aclaración «que estaba programada» y el punto y coma separa las oraciones.',
          tokens: [
            t('t1', 'Ana'),
            t('t2', ',', true),
            t('t3', 'ven'),
            t('t4', 'pronto'),
            t('t5', ';'),
            t('t6', 'la'),
            t('t7', 'reunión'),
            t(
              't8',
              ',',
              false,
              'Esa coma abre la aclaración «que estaba programada»; no separa el vocativo.',
            ),
            t('t9', 'que'),
            t('t10', 'estaba'),
            t('t11', 'programada'),
            t(
              't12',
              ',',
              false,
              'Esa coma cierra la aclaración incidental; no pertenece al vocativo.',
            ),
            t('t13', 'comenzará'),
            t('t14', '.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'esp-u6-l2-s4',
          subject: 'espanol',
          contextLabel: 'Español · Usos de la puntuación',
          instruction:
            'Clasifica cada ejemplo según la función del signo de puntuación.',
          successExplanation:
            '¡Bien! La coma vocativa aísla al interlocutor; la incidental encierra aclaraciones; el punto y coma separa oraciones relacionadas.',
          buckets: [
            {
              id: 'b1',
              title: 'Coma vocativa',
              subtitle: 'Separa al interlocutor',
            },
            {
              id: 'b2',
              title: 'Coma incidental',
              subtitle: 'Encierra una aclaración',
            },
            {
              id: 'b3',
              title: 'Punto y coma',
              subtitle: 'Separa oraciones relacionadas',
            },
          ],
          items: [
            item(
              'i1',
              'María, ven aquí.',
              'b1',
              'La coma separa el nombre de la persona a quien se habla: vocativa.',
            ),
            item(
              'i2',
              'Ana, la directora, llegó.',
              'b2',
              'La aclaración «la directora» va entre comas: incidental.',
            ),
            item(
              'i3',
              'Llegó tarde; sin embargo, entró.',
              'b3',
              'El punto y coma separa dos oraciones relacionadas por el contraste.',
            ),
            item(
              'i4',
              'Juan, escucha con atención.',
              'b1',
              '«Juan» es el vocativo y se separa con coma.',
            ),
            item(
              'i5',
              'La casa, que era antigua, se vendió.',
              'b2',
              'La explicación «que era antigua» se encierra entre comas: incidental.',
            ),
            item(
              'i6',
              'No estudió; por eso, reprobó.',
              'b3',
              'El punto y coma une la causa y su consecuencia en dos oraciones.',
            ),
          ],
        }),
      ],
    },
  ],
};
