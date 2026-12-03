import type { CurriculumUnit } from '../../../types/curriculum';
import { challenge, guided, item, sorterScreen, t, textScreen } from './shared';

export const UNIT: CurriculumUnit = {
  id: 'fis-u3',
  subject: 'fisica',
  order: 3,
  title: 'Unidad 3 · Trabajo, Energía, Impulso y Ondas',
  description:
    'Trabajo mecánico, energía, conservación, cantidad de movimiento y fenómenos ondulatorios.',
  lessons: [
    {
      id: 'fis-u3-l1',
      subject: 'fisica',
      order: 5,
      title: 'Trabajo mecánico, Energía Cinética, Potencial y Conservación',
      subtitle:
        'Calcula trabajo con ángulo, energías cinética y potencial, y aplica conservación.',
      unit: 'Unidad 3 · Trabajo, Energía, Impulso y Ondas',
      minutes: 22,
      xp: 90,
      free: false,
      visual: 'concept',
      objectives: [
        'Calcular trabajo mecánico usando W = Fd cos θ.',
        'Distinguir energía cinética de energía potencial gravitacional.',
        'Aplicar la conservación de la energía mecánica en sistemas sin fricción.',
      ],
      concept: {
        title: 'El trabajo transfiere energía',
        body: 'El trabajo mecánico es W = Fd cos θ. Si la fuerza es perpendicular al desplazamiento, cos 90° = 0 y el trabajo es cero. La energía cinética es E_c = ½mv² y la potencial gravitacional es E_p = mgh. En un sistema conservativo, sin fricción, la energía mecánica total E_c + E_p permanece constante aunque se transforme de una forma en otra.',
        examples: [
          {
            tex: String.raw`W=(10\,\text{N})(3\,\text{m})\cos0^\circ=30\,\text{J}`,
            caption: 'Cuando fuerza y desplazamiento van en la misma dirección, cos 0° = 1.',
          },
          {
            tex: String.raw`E_c=\frac{1}{2}mv^2,\qquad E_p=mgh`,
            caption: 'La energía cinética depende de v²; la potencial, de la altura.',
          },
        ],
      },
      guided: [
        guided(
          'u3l1-g1',
          'Paso 1 · Trabajo con fuerza paralela',
          String.raw`Una fuerza de $10\,\text{N}$ desplaza un objeto $3\,\text{m}$ en la misma dirección. ¿Cuál es el trabajo?`,
          ['30 J', '13 J', '3.3 J', '0 J'],
          0,
          [
            '¡Correcto! W = Fd cos 0° = (10)(3)(1) = 30 J.',
            '13 J sale de sumar fuerza y distancia.',
            '3.3 J sale de dividir fuerza entre distancia.',
            'El trabajo no es cero porque la fuerza y el desplazamiento son paralelos.',
          ],
        ),
        guided(
          'u3l1-g2',
          'Paso 2 · Energía cinética',
          String.raw`¿Cuál es la energía cinética de un cuerpo de $2\,\text{kg}$ que se mueve a $3\,\text{m/s}$?`,
          ['9 J', '6 J', '18 J', '3 J'],
          0,
          [
            '¡Correcto! E_c = ½(2)(3)² = 9 J.',
            '6 J sale de usar mv sin elevar al cuadrado ni aplicar ½.',
            '18 J sale de omitir el factor ½.',
            '3 J es la rapidez, no la energía cinética.',
          ],
        ),
        guided(
          'u3l1-g3',
          'Paso 3 · Energía potencial',
          String.raw`Un objeto de $5\,\text{kg}$ está a $2\,\text{m}$ de altura. Si $g=10\,\text{m/s}^2$, ¿cuál es su energía potencial?`,
          ['100 J', '10 J', '25 J', '50 J'],
          0,
          [
            '¡Correcto! E_p = mgh = (5)(10)(2) = 100 J.',
            '10 J sale de multiplicar 5 por 2 y omitir g.',
            '25 J sale de elevar la masa al cuadrado.',
            '50 J sale de usar solo m y g, sin la altura.',
          ],
        ),
      ],
      practice: [
        {
          id: 'fis-u3-l1-p1',
          subject: 'fisica',
          topic: 'Trabajo con ángulo',
          prompt: String.raw`Una fuerza de $20\,\text{N}$ forma un ángulo de $60^\circ$ con el desplazamiento de $4\,\text{m}$. ¿Cuál es el trabajo?`,
          options: ['40 J', '80 J', '0 J', '20 J'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! W = 20 × 4 × cos 60° = 80 × 0.5 = 40 J.',
            '80 J omite el coseno del ángulo.',
            'El trabajo sería cero solo si el ángulo fuera 90°.',
            '20 J usa solo la fuerza o divide incorrectamente.',
          ],
          explanation: 'W = Fd cos θ = 20 × 4 × 0.5 = 40 J.',
        },
        {
          id: 'fis-u3-l1-p2',
          subject: 'fisica',
          topic: 'Energía cinética',
          prompt: String.raw`¿Cuál es la energía cinética de una masa de $4\,\text{kg}$ que se mueve a $5\,\text{m/s}$?`,
          options: ['50 J', '20 J', '100 J', '25 J'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! E_c = ½(4)(5)² = 50 J.',
            '20 J sale de multiplicar masa por velocidad sin elevar ni usar ½.',
            '100 J sale de omitir el factor ½.',
            '25 J es la velocidad al cuadrado, sin la masa.',
          ],
          explanation: 'E_c = ½mv² = ½(4)(25) = 50 J.',
        },
        {
          id: 'fis-u3-l1-p3',
          subject: 'fisica',
          topic: 'Energía potencial',
          prompt: String.raw`¿Cuál es la energía potencial de un cuerpo de $2\,\text{kg}$ a $6\,\text{m}$ de altura con $g=10\,\text{m/s}^2$?`,
          options: ['120 J', '12 J', '60 J', '20 J'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! E_p = (2)(10)(6) = 120 J.',
            '12 J sale de multiplicar masa por altura y omitir g.',
            '60 J sale de usar solo m y h con g = 5, o de omitir un factor.',
            '20 J sale de multiplicar masa por g sin la altura.',
          ],
          explanation: 'E_p = mgh = 2 × 10 × 6 = 120 J.',
        },
      ],
      challenge: challenge(
        'fis-u3-l1-r1',
        'Trabajo con ángulo · Trampa UNAM',
        String.raw`Una fuerza de $50\,\text{N}$ actúa a $60^\circ$ sobre un desplazamiento de $10\,\text{m}$. ¿Cuál es el trabajo realizado?`,
        ['250 J', '500 J', '433 J', '0 J'],
        0,
        [
          '¡Correcto! W = 50 × 10 × cos 60° = 250 J.',
          '500 J omite el coseno del ángulo.',
          '433 J usaría cos 30° o sen 60°, no cos 60°.',
          'El trabajo no es cero porque la fuerza no es perpendicular al desplazamiento.',
        ],
        'W = Fd cos θ = 50 × 10 × 0.5 = 250 J. El coseno de 60° es 0.5, no 1.',
        'Trampa UNAM: si la fuerza no va en la dirección del movimiento, debes multiplicar por cos θ. No uses el ángulo equivocado.',
      ),
      screens: [
        textScreen({
          type: 'text-highlighter',
          id: 'fis-u3-l1-s1',
          subject: 'fisica',
          contextLabel: 'Física · Trabajo y dirección',
          instruction:
            'Toca las dos condiciones que hacen que una fuerza realice trabajo cero.',
          selectionMode: 'multiple',
          defaultWrongFeedback:
            'Esa condición no garantiza trabajo cero. El trabajo se anula cuando no hay desplazamiento o cuando la fuerza es perpendicular a él.',
          successExplanation:
            '¡Correcto! Si no hay desplazamiento o si la fuerza es perpendicular a él, el trabajo mecánico es cero.',
          tokens: [
            t('t1', 'Una'),
            t('t2', 'fuerza'),
            t('t3', 'realiza'),
            t('t4', 'trabajo'),
            t('t5', 'cero'),
            t('t6', 'si'),
            t('t7', 'no hay desplazamiento', true),
            t('t8', 'o'),
            t('t9', 'si'),
            t('t10', 'la fuerza es perpendicular', true),
            t('t11', 'al'),
            t('t12', 'desplazamiento.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'fis-u3-l1-s2',
          subject: 'fisica',
          contextLabel: 'Física · Tipos de energía',
          instruction:
            'Clasifica cada característica según corresponda a energía cinética o potencial gravitacional.',
          successExplanation:
            '¡Excelente! La energía cinética depende de masa y velocidad; la potencial gravitacional depende de masa, gravedad y altura.',
          buckets: [
            { id: 'b1', title: 'Energía cinética', subtitle: '½mv²' },
            { id: 'b2', title: 'Energía potencial', subtitle: 'mgh' },
          ],
          items: [
            item('i1', 'Depende de masa y velocidad', 'b1', 'La velocidad aparece al cuadrado.'),
            item('i2', 'Depende de masa, g y altura', 'b2', 'La altura es la variable gravitacional.'),
            item('i3', '½mv²', 'b1', 'Es la fórmula de la energía cinética.'),
            item('i4', 'mgh', 'b2', 'Es la fórmula de la energía potencial gravitacional.'),
            item('i5', 'Aumenta al subir un objeto', 'b2', 'Al ganar altura aumenta la energía potencial.'),
            item('i6', 'Aumenta al acelerar un objeto', 'b1', 'Al aumentar la velocidad crece la energía cinética.'),
          ],
        }),
        textScreen({
          type: 'text-highlighter',
          id: 'fis-u3-l1-s3',
          subject: 'fisica',
          contextLabel: 'Física · Conservación de la energía',
          instruction:
            'Toca las dos ideas que describen la conservación de la energía mecánica.',
          selectionMode: 'multiple',
          defaultWrongFeedback:
            'Esa expresión no describe la conservación de la energía mecánica. Busca la condición de un sistema sin fricción y la constancia de la energía total.',
          successExplanation:
            '¡Correcto! En un sistema conservativo, sin fricción, la energía mecánica total permanece constante.',
          tokens: [
            t('t1', 'En'),
            t('t2', 'un'),
            t('t3', 'sistema'),
            t('t4', 'conservativo,'),
            t('t5', 'sin fricción', true),
            t('t6', ','),
            t('t7', 'la energía mecánica total', true),
            t('t8', 'permanece'),
            t('t9', 'constante.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'fis-u3-l1-s4',
          subject: 'fisica',
          contextLabel: 'Física · Signo del trabajo',
          instruction:
            'Clasifica cada situación según el signo del trabajo realizado por la fuerza indicada.',
          successExplanation:
            '¡Bien! El trabajo es positivo si la fuerza favorece el movimiento, negativo si se opone y cero si es perpendicular o no hay desplazamiento.',
          buckets: [
            { id: 'b1', title: 'Trabajo positivo', subtitle: 'Favorece el movimiento' },
            { id: 'b2', title: 'Trabajo negativo', subtitle: 'Se opone al movimiento' },
            { id: 'b3', title: 'Trabajo cero', subtitle: 'Perpendicular o sin desplazamiento' },
          ],
          items: [
            item(
              'i1',
              'Fuerza en la misma dirección del movimiento',
              'b1',
              'El ángulo es 0° y cos 0° = 1.',
            ),
            item(
              'i2',
              'Fricción opuesta al movimiento',
              'b2',
              'La fuerza forma 180° con el desplazamiento.',
            ),
            item(
              'i3',
              'Fuerza perpendicular al desplazamiento',
              'b3',
              'El coseno de 90° es cero.',
            ),
            item('i4', 'Levantar un objeto verticalmente', 'b1', 'La fuerza aplicada va en la dirección del desplazamiento.'),
            item(
              'i5',
              'Sostener un objeto sin moverlo',
              'b3',
              'No hay desplazamiento, así que no hay trabajo mecánico.',
            ),
            item('i6', 'Frenar un objeto', 'b2', 'La fuerza de frenado se opone al movimiento.'),
          ],
        }),
      ],
    },
    {
      id: 'fis-u3-l2',
      subject: 'fisica',
      order: 6,
      title: 'Cantidad de movimiento y fenómenos ondulatorios',
      subtitle:
        'Aplica p = mv, distingue colisiones y clasifica reflexión, refracción, difracción e interferencia.',
      unit: 'Unidad 3 · Trabajo, Energía, Impulso y Ondas',
      minutes: 22,
      xp: 90,
      free: false,
      visual: 'concept',
      objectives: [
        'Calcular cantidad de movimiento y aplicar conservación en colisiones.',
        'Distinguir colisiones elásticas de inelásticas.',
        'Relacionar velocidad, longitud de onda y frecuencia, y clasificar fenómenos ondulatorios.',
      ],
      concept: {
        title: 'Choques y ondas: conservación y superposición',
        body: 'La cantidad de movimiento lineal es p = mv. En una colisión elástica se conservan la cantidad de movimiento y la energía cinética; en una inelástica se conserva la cantidad de movimiento, pero parte de la energía cinética se transforma en calor, sonido o deformación. En las ondas, v = λf. Los fenómenos principales son reflexión (la onda rebota), refracción (cambia de dirección al pasar entre medios), difracción (rodea obstáculos) e interferencia (se superpone con otra onda).',
        examples: [
          {
            tex: String.raw`p=mv=(3\,\text{kg})(4\,\text{m/s})=12\,\text{kg}\cdot\text{m/s}`,
            caption: 'La cantidad de movimiento es un vector.',
          },
          {
            tex: String.raw`v=\lambda f=(2\,\text{m})(5\,\text{Hz})=10\,\text{m/s}`,
            caption: 'La rapidez de onda relaciona longitud de onda y frecuencia.',
          },
        ],
      },
      guided: [
        guided(
          'u3l2-g1',
          'Paso 1 · Cantidad de movimiento',
          String.raw`¿Cuál es la cantidad de movimiento de un cuerpo de $3\,\text{kg}$ que se mueve a $4\,\text{m/s}$?`,
          [
            String.raw`$12\,\text{kg}\cdot\text{m/s}$`,
            String.raw`$7\,\text{kg}\cdot\text{m/s}$`,
            String.raw`$0.75\,\text{kg}\cdot\text{m/s}$`,
            String.raw`$48\,\text{kg}\cdot\text{m/s}$`,
          ],
          0,
          [
            '¡Correcto! p = mv = (3)(4) = 12 kg·m/s.',
            '7 sale de sumar masa y velocidad.',
            '0.75 sale de dividir masa entre velocidad.',
            '48 sale de multiplicar por 4 dos veces.',
          ],
        ),
        guided(
          'u3l2-g2',
          'Paso 2 · Rapidez de onda',
          String.raw`Una onda tiene $\lambda=2\,\text{m}$ y $f=5\,\text{Hz}$. ¿Cuál es su rapidez?`,
          ['10 m/s', '2.5 m/s', '7 m/s', '0.4 m/s'],
          0,
          [
            '¡Correcto! v = λf = (2)(5) = 10 m/s.',
            '2.5 m/s sale de dividir frecuencia entre longitud de onda.',
            '7 m/s sale de sumar los datos.',
            '0.4 m/s sale de dividir longitud de onda entre frecuencia.',
          ],
        ),
        guided(
          'u3l2-g3',
          'Paso 3 · Colisiones',
          'En una colisión perfectamente inelástica, ¿qué se conserva?',
          [
            'La cantidad de movimiento',
            'La energía cinética',
            'La velocidad de cada cuerpo',
            'Solo la masa',
          ],
          0,
          [
            '¡Correcto! Siempre se conserva la cantidad de movimiento; la energía cinética no se conserva completamente.',
            'En una colisión inelástica parte de la energía cinética se disipa.',
            'Las velocidades cambian y, si quedan unidos, ambos cuerpos comparten una velocidad final.',
            'La masa se conserva, pero la consigna busca la magnitud que permite resolver el choque.',
          ],
        ),
      ],
      practice: [
        {
          id: 'fis-u3-l2-p1',
          subject: 'fisica',
          topic: 'Cantidad de movimiento',
          prompt: String.raw`¿Cuál es la cantidad de movimiento de una pelota de $0.5\,\text{kg}$ que viaja a $20\,\text{m/s}$?`,
          options: [
            String.raw`$10\,\text{kg}\cdot\text{m/s}$`,
            String.raw`$20.5\,\text{kg}\cdot\text{m/s}$`,
            String.raw`$0.025\,\text{kg}\cdot\text{m/s}$`,
            String.raw`$40\,\text{kg}\cdot\text{m/s}$`,
          ],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! p = (0.5)(20) = 10 kg·m/s.',
            '20.5 sale de sumar masa y velocidad.',
            '0.025 sale de dividir masa entre velocidad.',
            '40 sale de multiplicar por 2 en lugar de 0.5.',
          ],
          explanation: 'p = mv = 0.5 × 20 = 10 kg·m/s.',
        },
        {
          id: 'fis-u3-l2-p2',
          subject: 'fisica',
          topic: 'Ondas',
          prompt: String.raw`Una onda tiene $\lambda=0.5\,\text{m}$ y $f=440\,\text{Hz}$. ¿Cuál es su rapidez?`,
          options: ['220 m/s', '440.5 m/s', '880 m/s', '0.0011 m/s'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! v = λf = 0.5 × 440 = 220 m/s.',
            '440.5 sale de sumar los datos.',
            '880 sale de multiplicar por 2 o usar el doble de la longitud de onda.',
            '0.0011 sale de dividir longitud de onda entre frecuencia.',
          ],
          explanation: 'v = λf = 0.5 × 440 = 220 m/s.',
        },
        {
          id: 'fis-u3-l2-p3',
          subject: 'fisica',
          topic: 'Fenómenos ondulatorios',
          prompt:
            'Escuchas música que proviene de una habitación aunque no veas la fuente. ¿Qué fenómeno explica principalmente que el sonido rodee la esquina?',
          options: ['Difracción', 'Reflexión', 'Refracción', 'Interferencia'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! La difracción permite que la onda rodee obstáculos o se abra por aberturas.',
            'La reflexión implica que la onda rebota; no explica por sí sola que rodee la esquina.',
            'La refracción ocurre al cambiar de medio, no al rodear un obstáculo.',
            'La interferencia es la superposición de ondas, no el rodeo de un obstáculo.',
          ],
          explanation:
            'La difracción es la capacidad de una onda para rodear obstáculos o abrirse al pasar por una rendija.',
        },
      ],
      challenge: challenge(
        'fis-u3-l2-r1',
        'Choque inelástico · Trampa UNAM',
        String.raw`Un carrito de $2\,\text{kg}$ a $3\,\text{m/s}$ choca y se queda pegado con otro de $4\,\text{kg}$ en reposo. ¿Cuál es la velocidad final del conjunto?`,
        ['1 m/s', '1.5 m/s', '3 m/s', '0.5 m/s'],
        0,
        [
          '¡Correcto! p_inicial = (2)(3) = 6; masa final = 6 kg; v = 6/6 = 1 m/s.',
          '1.5 m/s sale de dividir entre la masa del primer carrito o de sumar mal.',
          '3 m/s ignora que el segundo carrito también adquiere movimiento.',
          '0.5 m/s sale de dividir 3 entre 6 sin considerar la masa inicial.',
        ],
        'Se conserva la cantidad de movimiento: (2)(3) + (4)(0) = (2+4)v. Entonces 6 = 6v y v = 1 m/s.',
        'Trampa UNAM: en un choque inelástico los cuerpos quedan unidos y se usa la masa total. No conserves la velocidad del primero.',
      ),
      screens: [
        textScreen({
          type: 'text-highlighter',
          id: 'fis-u3-l2-s1',
          subject: 'fisica',
          contextLabel: 'Física · Colisión inelástica',
          instruction:
            'Toca las dos expresiones que describen una colisión perfectamente inelástica.',
          selectionMode: 'multiple',
          defaultWrongFeedback:
            'Esa expresión no describe una colisión inelástica. Recuerda que los cuerpos quedan unidos y la energía cinética no se conserva por completo.',
          successExplanation:
            '¡Correcto! En una colisión perfectamente inelástica los cuerpos quedan unidos; se conserva la cantidad de movimiento, pero no toda la energía cinética.',
          tokens: [
            t('t1', 'En'),
            t('t2', 'una'),
            t('t3', 'colisión'),
            t('t4', 'perfectamente'),
            t('t5', 'inelástica'),
            t('t6', 'los cuerpos quedan unidos', true),
            t('t7', 'y'),
            t('t8', 'se conserva'),
            t('t9', 'la cantidad de movimiento,'),
            t('t10', 'pero no la energía cinética', true),
            t('t11', '.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'fis-u3-l2-s2',
          subject: 'fisica',
          contextLabel: 'Física · Fenómenos ondulatorios',
          instruction:
            'Clasifica cada ejemplo según el fenómeno ondulatorio que lo explica.',
          successExplanation:
            '¡Excelente! Reflexión: rebote; refracción: cambio de medio; difracción: rodeo de obstáculos; interferencia: superposición de ondas.',
          buckets: [
            { id: 'b1', title: 'Reflexión', subtitle: 'La onda rebota' },
            { id: 'b2', title: 'Refracción', subtitle: 'Cambia de medio' },
            { id: 'b3', title: 'Difracción', subtitle: 'Rodea obstáculos' },
            { id: 'b4', title: 'Interferencia', subtitle: 'Superposición' },
          ],
          items: [
            item('i1', 'Una onda rebota al encontrar un obstáculo', 'b1', 'El rebote es reflexión.'),
            item('i2', 'La luz cambia de dirección al pasar del aire al agua', 'b2', 'El cambio de medio produce refracción.'),
            item('i3', 'Una onda rodea una roca en el agua', 'b3', 'Rodear un obstáculo es difracción.'),
            item('i4', 'Dos ondas se superponen y forman un patrón', 'b4', 'La superposición es interferencia.'),
            item('i5', 'El eco de un sonido', 'b1', 'El eco es una onda reflejada.'),
            item('i6', 'Una lente desvía la luz al cambiar de medio', 'b2', 'La desviación en la lente se debe a refracción.'),
            item('i7', 'Franjas claras y oscuras en una pantalla', 'b4', 'El patrón resulta de interferencia constructiva y destructiva.'),
            item('i8', 'Se escucha sonido detrás de una pared delgada', 'b3', 'El sonido rodea o atraviesa la barrera; la difracción explica el rodeo.'),
          ],
        }),
        textScreen({
          type: 'text-highlighter',
          id: 'fis-u3-l2-s3',
          subject: 'fisica',
          contextLabel: 'Física · Rapidez de onda',
          instruction:
            'Toca los dos factores que se multiplican para obtener la rapidez de una onda.',
          selectionMode: 'multiple',
          defaultWrongFeedback:
            'Ese factor no forma parte de la ecuación v = λf. Busca la longitud de onda y la frecuencia.',
          successExplanation:
            '¡Correcto! La rapidez de una onda se calcula multiplicando la longitud de onda λ por la frecuencia f.',
          tokens: [
            t('t1', 'La'),
            t('t2', 'rapidez'),
            t('t3', 'de'),
            t('t4', 'una'),
            t('t5', 'onda'),
            t('t6', 'se'),
            t('t7', 'calcula'),
            t('t8', 'como'),
            t('t9', 'v ='),
            t('t10', 'λ', true),
            t('t11', 'por'),
            t('t12', 'f', true),
            t('t13', '.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'fis-u3-l2-s4',
          subject: 'fisica',
          contextLabel: 'Física · Colisiones',
          instruction:
            'Clasifica cada situación según corresponda a una colisión elástica o inelástica.',
          successExplanation:
            '¡Bien! En una colisión elástica se conserva la energía cinética; en una inelástica parte de esa energía se transforma en otras formas.',
          buckets: [
            { id: 'b1', title: 'Colisión elástica', subtitle: 'Conserva E_c' },
            { id: 'b2', title: 'Colisión inelástica', subtitle: 'Pierde E_c' },
          ],
          items: [
            item('i1', 'Se conserva la energía cinética total', 'b1', 'Es la condición de una colisión elástica.'),
            item('i2', 'Los cuerpos quedan unidos después del choque', 'b2', 'Quedar unidos implica una colisión perfectamente inelástica.'),
            item('i3', 'Parte de la energía se transforma en calor', 'b2', 'La energía cinética no se conserva por completo.'),
            item('i4', 'Rebote ideal sin pérdida de energía', 'b1', 'El rebote ideal es elástico.'),
            item('i5', 'Dos masas de plastilina se pegan', 'b2', 'La plastilina se deforma y pierde energía cinética.'),
            item('i6', 'Choque ideal entre bolas de billar', 'b1', 'Se aproxima a una colisión elástica.'),
          ],
        }),
      ],
    },
  ],
};
