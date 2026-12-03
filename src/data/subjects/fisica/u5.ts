import type { CurriculumUnit } from '../../../types/curriculum';
import {
  challenge,
  event,
  guided,
  item,
  sorterScreen,
  t,
  textScreen,
  timelineScreen,
} from './shared';

export const UNIT: CurriculumUnit = {
  id: 'fis-u5',
  subject: 'fisica',
  order: 5,
  title: 'Unidad 5 · Electromagnetismo, Óptica y Física Contemporánea',
  description:
    'Coulomb, Ohm, circuitos, inducción, lentes, modelos atómicos y radiactividad.',
  lessons: [
    {
      id: 'fis-u5-l1',
      subject: 'fisica',
      order: 9,
      title: 'Ley de Coulomb, Ley de Ohm y circuitos en serie y paralelo',
      subtitle:
        'Relaciona fuerza eléctrica, voltaje, corriente, resistencia y potencia.',
      unit: 'Unidad 5 · Electromagnetismo, Óptica y Física Contemporánea',
      minutes: 22,
      xp: 95,
      free: false,
      visual: 'concept',
      objectives: [
        'Aplicar la proporcionalidad de la Ley de Coulomb.',
        'Calcular corriente, voltaje o resistencia con la Ley de Ohm.',
        'Obtener resistencia equivalente y potencia en circuitos sencillos.',
      ],
      concept: {
        title: 'Cargas, corriente y resistencia',
        body: 'La Ley de Coulomb establece que la fuerza entre dos cargas es F = kq₁q₂/r²; si la distancia se duplica, la fuerza se reduce a la cuarta parte. La Ley de Ohm relaciona voltaje, corriente y resistencia: V = IR. En serie, la resistencia equivalente es la suma de las resistencias y la corriente es la misma. En paralelo, el voltaje es el mismo y 1/R_eq = 1/R₁ + 1/R₂ + … La potencia eléctrica se calcula con P = VI.',
        examples: [
          {
            tex: String.raw`V=IR\;\Rightarrow\;I=\frac{V}{R}=\frac{12\,\text{V}}{4\,\Omega}=3\,\text{A}`,
            caption: 'La corriente se obtiene dividiendo el voltaje entre la resistencia.',
          },
          {
            tex: String.raw`R_{\text{serie}}=2\,\Omega+3\,\Omega=5\,\Omega`,
            caption: 'En serie, las resistencias se suman directamente.',
          },
        ],
      },
      guided: [
        guided(
          'u5l1-g1',
          'Paso 1 · Ley de Coulomb',
          'Si la distancia entre dos cargas se duplica, la fuerza eléctrica…',
          [
            'Se reduce a la cuarta parte',
            'Se duplica',
            'Se reduce a la mitad',
            'No cambia',
          ],
          0,
          [
            '¡Correcto! F ∝ 1/r²; al duplicar r, el denominador se multiplica por 4.',
            'La fuerza disminuye cuando aumenta la distancia.',
            'Se reduciría a la mitad si dependiera de r, pero depende de r².',
            'La distancia sí modifica la fuerza eléctrica.',
          ],
        ),
        guided(
          'u5l1-g2',
          'Paso 2 · Ley de Ohm',
          String.raw`Un circuito tiene $12\,\text{V}$ y $4\,\Omega$. ¿Cuál es la corriente?`,
          ['3 A', '48 A', '0.33 A', '16 A'],
          0,
          [
            '¡Correcto! I = V/R = 12/4 = 3 A.',
            '48 A sale de multiplicar voltaje por resistencia.',
            '0.33 A sale de dividir resistencia entre voltaje.',
            '16 A sale de sumar voltaje y resistencia.',
          ],
        ),
        guided(
          'u5l1-g3',
          'Paso 3 · Circuito en serie',
          String.raw`Dos resistencias de $2\,\Omega$ y $3\,\Omega$ están en serie. ¿Cuál es la resistencia equivalente?`,
          [
            String.raw`$5\,\Omega$`,
            String.raw`$1.2\,\Omega$`,
            String.raw`$6\,\Omega$`,
            String.raw`$0.83\,\Omega$`,
          ],
          0,
          [
            '¡Correcto! En serie, R_eq = 2 + 3 = 5 Ω.',
            '1.2 Ω sale de usar la fórmula de paralelo.',
            '6 Ω sale de multiplicar las resistencias.',
            '0.83 Ω sale de sumar los recíprocos y luego invertir, como si estuvieran en paralelo.',
          ],
        ),
      ],
      practice: [
        {
          id: 'fis-u5-l1-p1',
          subject: 'fisica',
          topic: 'Resistencia en paralelo',
          prompt: String.raw`¿Cuál es la resistencia equivalente de $6\,\Omega$ y $3\,\Omega$ en paralelo?`,
          options: [
            String.raw`$2\,\Omega$`,
            String.raw`$9\,\Omega$`,
            String.raw`$18\,\Omega$`,
            String.raw`$4.5\,\Omega$`,
          ],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! 1/R_eq = 1/6 + 1/3 = 1/2; R_eq = 2 Ω.',
            '9 Ω suma las resistencias como si estuvieran en serie.',
            '18 Ω multiplica las resistencias y no divide entre la suma.',
            '4.5 Ω promedia las resistencias, pero el paralelo no se promedia.',
          ],
          explanation:
            '1/R_eq = 1/6 + 1/3 = 1/6 + 2/6 = 3/6 = 1/2. Por eso R_eq = 2 Ω.',
        },
        {
          id: 'fis-u5-l1-p2',
          subject: 'fisica',
          topic: 'Potencia eléctrica',
          prompt: String.raw`Un dispositivo opera con $120\,\text{V}$ y $2\,\text{A}$. ¿Cuál es su potencia?`,
          options: ['240 W', '60 W', '122 W', '0.017 W'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! P = VI = (120)(2) = 240 W.',
            '60 W divide el voltaje entre la corriente.',
            '122 W suma voltaje y corriente.',
            '0.017 W divide la corriente entre el voltaje.',
          ],
          explanation: 'P = VI = 120 × 2 = 240 W.',
        },
        {
          id: 'fis-u5-l1-p3',
          subject: 'fisica',
          topic: 'Ley de Coulomb',
          prompt:
            'Si la carga de una de dos partículas se duplica y la distancia permanece igual, la fuerza eléctrica…',
          options: [
            'Se duplica',
            'Se reduce a la mitad',
            'Se cuadruplica',
            'No cambia',
          ],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! La fuerza es proporcional al producto de las cargas; si una se duplica, F se duplica.',
            'La fuerza aumenta, no disminuye, al aumentar la carga.',
            'Se cuadruplicaría si ambas cargas se duplicaran.',
            'La fuerza depende del producto de las cargas; si cambia una, cambia la fuerza.',
          ],
          explanation:
            'F ∝ q₁q₂. Si q₁ se duplica y q₂ permanece igual, la fuerza resultante se duplica.',
        },
      ],
      challenge: challenge(
        'fis-u5-l1-r1',
        'Circuito en paralelo · Trampa UNAM',
        String.raw`¿Cuál es la resistencia equivalente de $4\,\Omega$ y $12\,\Omega$ conectadas en paralelo?`,
        [
          String.raw`$3\,\Omega$`,
          String.raw`$16\,\Omega$`,
          String.raw`$8\,\Omega$`,
          String.raw`$48\,\Omega$`,
        ],
        0,
        [
          '¡Correcto! 1/R_eq = 1/4 + 1/12 = 4/12 = 1/3; R_eq = 3 Ω.',
          '16 Ω suma las resistencias como si estuvieran en serie.',
          '8 Ω promedia las resistencias, pero el paralelo no se promedia.',
          '48 Ω multiplica las resistencias sin dividir entre la suma.',
        ],
        'En paralelo: 1/R_eq = 1/4 + 1/12 = 3/12 + 1/12 = 4/12 = 1/3. Por eso R_eq = 3 Ω.',
        'Trampa UNAM: en paralelo no se suman directamente las resistencias. Usa recíprocos y luego invierte el resultado.',
      ),
      screens: [
        textScreen({
          type: 'text-highlighter',
          id: 'fis-u5-l1-s1',
          subject: 'fisica',
          contextLabel: 'Física · Ley de Coulomb',
          instruction:
            'Toca las dos ideas que describen la dependencia de la fuerza eléctrica con la distancia.',
          selectionMode: 'multiple',
          defaultWrongFeedback:
            'Esa expresión no describe la Ley de Coulomb. La fuerza disminuye con el cuadrado de la distancia.',
          successExplanation:
            '¡Correcto! La fuerza eléctrica es inversamente proporcional al cuadrado de la distancia entre las cargas.',
          tokens: [
            t('t1', 'En'),
            t('t2', 'la'),
            t('t3', 'Ley'),
            t('t4', 'de'),
            t('t5', 'Coulomb,'),
            t('t6', 'la fuerza'),
            t('t7', 'es inversamente proporcional', true),
            t('t8', 'al'),
            t('t9', 'cuadrado de la distancia', true),
            t('t10', '.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'fis-u5-l1-s2',
          subject: 'fisica',
          contextLabel: 'Física · Circuitos',
          instruction:
            'Clasifica cada característica según corresponda a un circuito en serie o en paralelo.',
          successExplanation:
            '¡Excelente! En serie la corriente es la misma y las resistencias se suman; en paralelo el voltaje es el mismo y se usan recíprocos.',
          buckets: [
            { id: 'b1', title: 'Serie', subtitle: 'Una sola trayectoria' },
            { id: 'b2', title: 'Paralelo', subtitle: 'Varias ramas' },
          ],
          items: [
            item('i1', 'La corriente es la misma en todos los elementos', 'b1', 'En serie no hay ramas alternas.'),
            item('i2', 'El voltaje es el mismo en cada rama', 'b2', 'Todas las ramas están conectadas a los mismos puntos.'),
            item('i3', 'R_eq = R₁ + R₂', 'b1', 'Las resistencias en serie se suman.'),
            item('i4', '1/R_eq = 1/R₁ + 1/R₂', 'b2', 'Es la fórmula para resistencias en paralelo.'),
            item('i5', 'Si falla un elemento, se interrumpe el circuito', 'b1', 'La corriente tiene una sola trayectoria.'),
            item('i6', 'Cada rama puede funcionar de forma independiente', 'b2', 'Las ramas paralelas tienen trayectorias separadas.'),
          ],
        }),
        textScreen({
          type: 'text-highlighter',
          id: 'fis-u5-l1-s3',
          subject: 'fisica',
          contextLabel: 'Física · Potencia eléctrica',
          instruction:
            'Toca los dos factores que se multiplican para calcular la potencia eléctrica.',
          selectionMode: 'multiple',
          defaultWrongFeedback:
            'Ese factor no forma parte de P = VI. La potencia eléctrica se obtiene multiplicando voltaje por corriente.',
          successExplanation:
            '¡Correcto! La potencia eléctrica se calcula como P = VI: voltaje por corriente.',
          tokens: [
            t('t1', 'La'),
            t('t2', 'potencia'),
            t('t3', 'eléctrica'),
            t('t4', 'se'),
            t('t5', 'calcula'),
            t('t6', 'como'),
            t('t7', 'P ='),
            t('t8', 'V', true),
            t('t9', 'por'),
            t('t10', 'I', true),
            t('t11', '.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'fis-u5-l1-s4',
          subject: 'fisica',
          contextLabel: 'Física · Leyes eléctricas',
          instruction:
            'Clasifica cada fórmula o descripción según la ley eléctrica correspondiente.',
          successExplanation:
            '¡Bien! Coulomb describe la fuerza entre cargas; Ohm relaciona V, I y R; la potencia relaciona voltaje y corriente.',
          buckets: [
            { id: 'b1', title: 'Ley de Coulomb', subtitle: 'Fuerza entre cargas' },
            { id: 'b2', title: 'Ley de Ohm', subtitle: 'V = IR' },
            { id: 'b3', title: 'Potencia eléctrica', subtitle: 'P = VI' },
          ],
          items: [
            item('i1', 'F = kq₁q₂/r²', 'b1', 'Es la Ley de Coulomb.'),
            item('i2', 'V = IR', 'b2', 'Es la Ley de Ohm.'),
            item('i3', 'P = VI', 'b3', 'Es la potencia eléctrica.'),
            item('i4', 'Fuerza entre dos cargas', 'b1', 'La fuerza electrostática corresponde a Coulomb.'),
            item('i5', 'Relación entre voltaje, corriente y resistencia', 'b2', 'Esa relación es la Ley de Ohm.'),
            item('i6', 'Energía consumida por unidad de tiempo', 'b3', 'La potencia es energía por unidad de tiempo.'),
          ],
        }),
      ],
    },
    {
      id: 'fis-u5-l2',
      subject: 'fisica',
      order: 10,
      title: 'Magnetismo, Óptica y Física Moderna',
      subtitle:
        'Comprende la inducción, distingue reflexión de refracción y ordena los modelos atómicos.',
      unit: 'Unidad 5 · Electromagnetismo, Óptica y Física Contemporánea',
      minutes: 24,
      xp: 100,
      free: false,
      visual: 'concept',
      objectives: [
        'Explicar la inducción electromagnética con Faraday y Lenz.',
        'Distinguir reflexión, refracción y tipos de lentes.',
        'Reconocer los modelos atómicos y los tipos básicos de radiactividad.',
      ],
      concept: {
        title: 'Del imán al átomo',
        body: 'La inducción electromagnética ocurre cuando un campo magnético variable produce una corriente en un conductor; Faraday describió este fenómeno y Lenz estableció que la corriente inducida se opone al cambio que la produce. En óptica, la reflexión es el rebote de la luz y la refracción es el cambio de dirección al pasar entre medios. Una lente convergente concentra los rayos; una divergente los separa. En física moderna, los modelos atómicos evolucionaron de Dalton a Thomson, Rutherford y Bohr. La radiactividad incluye emisiones alfa, beta y gamma; la fisión divide núcleos pesados y la fusión une núcleos ligeros.',
        examples: [
          {
            tex: String.raw`\varepsilon=-\frac{\Delta\Phi_B}{\Delta t}`,
            caption: 'La fem inducida depende del cambio de flujo magnético en el tiempo.',
          },
          {
            tex: String.raw`\lambda=\frac{v}{f}`,
            caption: 'En una onda, longitud de onda, rapidez y frecuencia están relacionadas.',
          },
        ],
      },
      guided: [
        guided(
          'u5l2-g1',
          'Paso 1 · Inducción electromagnética',
          '¿Qué fenómeno ocurre cuando un imán se mueve cerca de una bobina conductora?',
          [
            'Inducción electromagnética',
            'Refracción',
            'Difracción',
            'Fisión nuclear',
          ],
          0,
          [
            '¡Correcto! El cambio de flujo magnético induce una corriente en la bobina.',
            'La refracción es un cambio de dirección de la luz al pasar entre medios.',
            'La difracción es el rodeo de ondas alrededor de obstáculos.',
            'La fisión es la división de un núcleo pesado, no la interacción imán-bobina.',
          ],
        ),
        guided(
          'u5l2-g2',
          'Paso 2 · Lentes',
          'Una lente que concentra los rayos en un punto focal se llama…',
          [
            'Convergente',
            'Divergente',
            'Plana',
            'Dispersiva',
          ],
          0,
          [
            '¡Correcto! La lente convergente concentra los rayos en su foco.',
            'La lente divergente separa los rayos como si vinieran de un foco virtual.',
            'Una lente plana no concentra los rayos de esa manera.',
            'Dispersiva no es el nombre del tipo de lente que converge.',
          ],
        ),
        guided(
          'u5l2-g3',
          'Paso 3 · Radiactividad',
          'Una partícula alfa es equivalente a un núcleo de…',
          [
            'Helio',
            'Hidrógeno',
            'Oxígeno',
            'Carbono',
          ],
          0,
          [
            '¡Correcto! Una partícula alfa está formada por 2 protones y 2 neutrones: un núcleo de helio.',
            'El hidrógeno tiene un solo protón; no corresponde a una partícula alfa.',
            'El oxígeno tiene 8 protones; es demasiado grande para una partícula alfa.',
            'El carbono tiene 6 protones; no es una partícula alfa.',
          ],
        ),
      ],
      practice: [
        {
          id: 'fis-u5-l2-p1',
          subject: 'fisica',
          topic: 'Reflexión',
          prompt:
            'Un rayo de luz incide sobre un espejo plano con un ángulo de 35° respecto a la normal. ¿Cuál es el ángulo de reflexión?',
          options: ['35°', '55°', '70°', '90°'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! El ángulo de incidencia es igual al ángulo de reflexión: 35°.',
            '55° sale de restar 35° de 90°, pero la ley de reflexión usa el ángulo con la normal.',
            '70° duplica el ángulo de incidencia.',
            '90° sería una incidencia rasante, no la reflexión de 35°.',
          ],
          explanation:
            'La ley de reflexión establece que el ángulo de incidencia es igual al ángulo de reflexión respecto a la normal.',
        },
        {
          id: 'fis-u5-l2-p2',
          subject: 'fisica',
          topic: 'Refracción',
          prompt:
            'Cuando la luz pasa del aire al agua y cambia de dirección, el fenómeno se llama…',
          options: ['Refracción', 'Reflexión', 'Difracción', 'Interferencia'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! La refracción es el cambio de dirección al pasar de un medio a otro.',
            'La reflexión es el rebote de la luz, no el cambio de medio.',
            'La difracción es el rodeo de obstáculos.',
            'La interferencia es la superposición de ondas.',
          ],
          explanation:
            'La luz cambia de rapidez y dirección al pasar entre medios con distinto índice de refracción; eso es refracción.',
        },
        {
          id: 'fis-u5-l2-p3',
          subject: 'fisica',
          topic: 'Radiactividad',
          prompt: '¿Qué emisión radiactiva está formada por núcleos de helio?',
          options: ['Partículas alfa', 'Partículas beta', 'Rayos gamma', 'Rayos X'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! Las partículas alfa son núcleos de helio con 2 protones y 2 neutrones.',
            'Las partículas beta son electrones o positrones, no núcleos de helio.',
            'Los rayos gamma son radiación electromagnética de alta energía.',
            'Los rayos X son radiación electromagnética, no partículas alfa.',
          ],
          explanation:
            'Una partícula alfa está formada por dos protones y dos neutrones, equivalente a un núcleo de helio-4.',
        },
      ],
      challenge: challenge(
        'fis-u5-l2-r1',
        'Inducción electromagnética · Trampa UNAM',
        'Un imán se acerca y se aleja repetidamente de una bobina conectada a un galvanómetro. ¿Qué fenómeno explica la corriente observada?',
        ['Inducción electromagnética', 'Refracción', 'Difracción', 'Conducción térmica'],
        0,
        [
          '¡Correcto! El flujo magnético variable induce una corriente en la bobina.',
          'La refracción es un fenómeno óptico, no la generación de corriente por un imán.',
          'La difracción describe ondas que rodean obstáculos.',
          'La conducción térmica transfiere calor; no explica la corriente inducida.',
        ],
        'El movimiento del imán cambia el flujo magnético a través de la bobina y, por la Ley de Faraday, se induce una corriente.',
        'Trampa UNAM: no confundas inducción con conducción. La corriente aparece por un campo magnético variable, aunque no haya una batería conectada.',
      ),
      screens: [
        textScreen({
          type: 'text-highlighter',
          id: 'fis-u5-l2-s1',
          subject: 'fisica',
          contextLabel: 'Física · Inducción',
          instruction:
            'Toca la expresión que describe cómo se genera la corriente inducida.',
          selectionMode: 'single',
          defaultWrongFeedback:
            'Esa expresión no describe la inducción. Busca la idea de un campo magnético variable que produce una corriente.',
          successExplanation:
            '¡Correcto! Un campo magnético variable induce una corriente en una bobina; es la base de la inducción electromagnética.',
          tokens: [
            t('t1', 'Un'),
            t('t2', 'imán'),
            t('t3', 'se'),
            t('t4', 'mueve'),
            t('t5', 'cerca'),
            t('t6', 'de'),
            t('t7', 'una'),
            t('t8', 'bobina.'),
            t('t9', 'El campo magnético variable induce una corriente', true),
            t('t10', '.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'fis-u5-l2-s2',
          subject: 'fisica',
          contextLabel: 'Física · Óptica',
          instruction:
            'Clasifica cada fenómeno o dispositivo según el concepto óptico que lo describe.',
          successExplanation:
            '¡Excelente! La reflexión rebota la luz, la refracción la desvía al cambiar de medio, la lente convergente concentra los rayos y la divergente los separa.',
          buckets: [
            { id: 'b1', title: 'Reflexión', subtitle: 'Rebote de la luz' },
            { id: 'b2', title: 'Refracción', subtitle: 'Cambio de medio' },
            { id: 'b3', title: 'Lente convergente', subtitle: 'Concentra rayos' },
            { id: 'b4', title: 'Lente divergente', subtitle: 'Separa rayos' },
          ],
          items: [
            item('i1', 'La luz rebota en un espejo', 'b1', 'El espejo refleja la luz.'),
            item('i2', 'La luz cambia de dirección al pasar del aire al agua', 'b2', 'El cambio de medio produce refracción.'),
            item('i3', 'Concentra los rayos en un punto focal', 'b3', 'Una lente convergente concentra los rayos.'),
            item('i4', 'Separa los rayos como si vinieran de un foco virtual', 'b4', 'Una lente divergente separa los rayos.'),
            item('i5', 'Imagen formada en un espejo plano', 'b1', 'La imagen especular se debe a reflexión.'),
            item('i6', 'Una lupa aumenta la imagen de un objeto', 'b3', 'La lupa es una lente convergente.'),
            item('i7', 'Lente cóncava', 'b4', 'La lente cóncava es divergente.'),
            item('i8', 'Arcoíris por dispersión de la luz en gotas', 'b2', 'La luz se refracta y dispersa al entrar y salir de las gotas.'),
          ],
        }),
        timelineScreen({
          type: 'timeline-causality',
          id: 'fis-u5-l2-s3',
          subject: 'fisica',
          contextLabel: 'Física · Modelos atómicos',
          mode: 'chronological',
          instruction:
            'Ordena cronológicamente los modelos atómicos, del más antiguo al más reciente.',
          successExplanation:
            '¡Correcto! La secuencia es Dalton, Thomson, Rutherford, Bohr y el modelo cuántico actual, cada uno incorporando nueva evidencia experimental.',
          events: [
            event(
              'e1',
              'Modelo de Dalton',
              1,
              'Esfera indivisible',
              'Dalton propuso que el átomo era una esfera maciza e indivisible.',
              'Principios del siglo XIX',
            ),
            event(
              'e2',
              'Modelo de Thomson',
              2,
              'Descubrimiento del electrón',
              'Thomson descubrió el electrón y propuso el modelo del budín de pasas.',
              'Finales del siglo XIX',
            ),
            event(
              'e3',
              'Modelo de Rutherford',
              3,
              'Núcleo positivo',
              'Rutherford demostró que la carga positiva se concentra en un núcleo.',
              'Principios del siglo XX',
            ),
            event(
              'e4',
              'Modelo de Bohr',
              4,
              'Órbitas cuantizadas',
              'Bohr propuso niveles de energía y órbitas permitidas para el electrón.',
              '1913',
            ),
            event(
              'e5',
              'Modelo cuántico actual',
              5,
              'Nube de probabilidad',
              'El modelo actual describe al electrón mediante orbitales y probabilidad.',
              'Siglo XX y XXI',
            ),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'fis-u5-l2-s4',
          subject: 'fisica',
          contextLabel: 'Física · Física nuclear',
          instruction:
            'Clasifica cada situación según corresponda a fisión, fusión o radiactividad.',
          successExplanation:
            '¡Bien! La fisión divide núcleos pesados, la fusión une núcleos ligeros y la radiactividad es la emisión espontánea de partículas o energía.',
          buckets: [
            { id: 'b1', title: 'Fisión', subtitle: 'División de núcleos' },
            { id: 'b2', title: 'Fusión', subtitle: 'Unión de núcleos' },
            { id: 'b3', title: 'Radiactividad', subtitle: 'Emisión espontánea' },
          ],
          items: [
            item('i1', 'Un núcleo pesado se divide en núcleos más pequeños', 'b1', 'La división nuclear es fisión.'),
            item('i2', 'Dos núcleos ligeros se unen para formar uno más pesado', 'b2', 'La unión nuclear es fusión.'),
            item('i3', 'Emisión espontánea de partículas alfa o beta', 'b3', 'La emisión espontánea es radiactividad.'),
            item('i4', 'Reacción que ocurre en el Sol', 'b2', 'El Sol produce energía por fusión de hidrógeno.'),
            item('i5', 'Reacción en un reactor nuclear convencional', 'b1', 'Los reactores convencionales aprovechan la fisión del uranio.'),
            item('i6', 'Decaimiento de un núcleo inestable', 'b3', 'El decaimiento radiactivo ocurre en núcleos inestables.'),
          ],
        }),
      ],
    },
  ],
};
