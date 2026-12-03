import type { CurriculumUnit } from '../../../types/curriculum';
import { challenge, guided, item, sorterScreen, t, textScreen } from './shared';

export const UNIT: CurriculumUnit = {
  id: 'quim-u1',
  subject: 'quimica',
  order: 1,
  title: 'Unidad 1 · Temas básicos',
  description:
    'Sustancias puras y mezclas, estructura atómica, tabla periódica, enlace químico, nomenclatura inorgánica y concepto de mol.',
  lessons: [
    {
      id: 'quim-u1-l1',
      subject: 'quimica',
      order: 1,
      title: 'Sustancias, estructura atómica y tabla periódica',
      subtitle:
        'Distingue sustancias puras de mezclas, conoce Z, A, isótopos y tendencias periódicas.',
      unit: 'Unidad 1 · Temas básicos',
      minutes: 20,
      xp: 80,
      free: true,
      visual: 'concept',
      objectives: [
        'Clasificar materia en sustancias puras y mezclas homogéneas/heterogéneas.',
        'Calcular número atómico, número másico y electrones en átomos e iones.',
        'Identificar tendencias de electronegatividad, energía de ionización y radio atómico.',
      ],
      concept: {
        title: 'La materia y sus partículas',
        body: 'Una sustancia pura tiene composición fija (elemento o compuesto); una mezcla puede ser homogénea (solución) o heterogénea. El átomo tiene protones (Z), neutrones y electrones; A = Z + neutrones. Los isótopos tienen mismo Z y distinto A. En la tabla periódica, la electronegatividad y la energía de ionización aumentan hacia arriba y a la derecha; el radio atómico aumenta hacia abajo y a la izquierda.',
        examples: [
          {
            tex: String.raw`{}^{16}_{8}\text{O},\quad {}^{17}_{8}\text{O},\quad {}^{18}_{8}\text{O}`,
            caption: 'Isótopos del oxígeno: mismo Z=8, distinto número de neutrones.',
          },
          {
            tex: String.raw`\text{EN: F} > \text{O} > \text{N},\quad \text{Radio: Cs} > \text{Rb} > \text{K}`,
            caption: 'Tendencias periódicas representativas.',
          },
        ],
      },
      guided: [
        guided(
          'u1l1-g1',
          'Paso 1 · Sustancia vs. mezcla',
          'El aire es una mezcla homogénea. ¿Cuál de los siguientes es una sustancia pura?',
          ['Agua destilada', 'Agua de mar', 'Aire', 'Arena con sal'],
          0,
          [
            '¡Correcto! El agua destilada es H₂O puro, una sustancia compuesta.',
            'El agua de mar es una mezcla homogénea de sales disueltas en agua.',
            'El aire es una mezcla homogénea de gases (N₂, O₂, CO₂, etc.).',
            'Arena con sal es una mezcla heterogénea; se distinguen los componentes.',
          ],
        ),
        guided(
          'u1l1-g2',
          'Paso 2 · Número atómico y másico',
          String.raw`Un ion $\text{X}^{2+}$ tiene 18 electrones y 20 neutrones. ¿Cuáles son su Z y A?`,
          ['Z = 20, A = 40', 'Z = 18, A = 38', 'Z = 20, A = 38', 'Z = 16, A = 36'],
          0,
          [
            '¡Correcto! Átomo neutro tendría 20 e⁻ → Z = 20. A = Z + n = 20 + 20 = 40.',
            'Z = 18 sería argón (gas noble), pero el ion tiene carga +2.',
            'A = 38 olvida sumar los 20 neutrones a Z = 18.',
            'Z = 16 sería azufre, pero el ion X²⁺ con 18 e⁻ implica Z = 20.',
          ],
        ),
        guided(
          'u1l1-g3',
          'Paso 3 · Tendencias periódicas',
          '¿Cuál elemento tiene mayor electronegatividad: Na, Mg, Al o Si?',
          ['Si', 'Al', 'Mg', 'Na'],
          0,
          [
            '¡Correcto! La electronegatividad aumenta en el período hacia la derecha; Si (grupo 14) > Al > Mg > Na.',
            'Al está a la izquierda de Si, así que su electronegatividad es menor.',
            'Mg es un metal alcalinotérreo, menos electronegativo que los no metales.',
            'Na es metal alcalino, el de menor electronegatividad del período 3.',
          ],
        ),
      ],
      practice: [
        {
          id: 'quim-u1-l1-p1',
          subject: 'quimica',
          topic: 'Clasificación de la materia',
          prompt: '¿Cuál de los siguientes es una mezcla heterogénea?',
          options: ['Aire', 'Agua azucarada', 'Aceite y agua', 'Latón'],
          correctIndex: 2,
          optionFeedback: [
            'El aire es una mezcla homogénea de gases.',
            'El agua azucarada es una solución (mezcla homogénea).',
            '¡Correcto! Aceite y agua no se mezclan; se ven dos fases distintas.',
            'El latón es una aleación (mezcla homogénea de Cu y Zn).',
          ],
          explanation:
            'Una mezcla heterogénea presenta fases distinguibles a simple vista, como aceite y agua.',
        },
        {
          id: 'quim-u1-l1-p2',
          subject: 'quimica',
          topic: 'Isótopos',
          prompt: String.raw`El cloro tiene isótopos $^{35}\text{Cl}$ (75.77\%) y $^{37}\text{Cl}$ (24.23\%). ¿Cuál es su masa atómica promedio aproximada?`,
          options: ['35.5 u', '36 u', '35 u', '37 u'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! (35 × 0.7577) + (37 × 0.2423) ≈ 35.5 u.',
            '36 u sería el promedio simple sin ponderar por abundancia.',
            '35 u ignora el isótopo 37.',
            '37 u ignora el isótopo 35 mayoritario.',
          ],
          explanation:
            'Masa atómica = Σ(masa isótopo × abundancia fraccionaria) = 35(0.7577) + 37(0.2423) ≈ 35.5 u.',
        },
        {
          id: 'quim-u1-l1-p3',
          subject: 'quimica',
          topic: 'Radio atómico',
          prompt: 'Ordena de menor a mayor radio atómico: Li, Na, K, Rb.',
          options: ['Li < Na < K < Rb', 'Rb < K < Na < Li', 'Na < Li < K < Rb', 'K < Rb < Na < Li'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! El radio aumenta al bajar en un grupo: Li (período 2) < Na (3) < K (4) < Rb (5).',
            'Ese orden es de mayor a menor, no de menor a mayor.',
            'Li es más pequeño que Na; el orden correcto empieza con Li.',
            'K y Rb están invertidos; Rb está debajo de K y es mayor.',
          ],
          explanation:
            'En un grupo, el radio atómico aumenta al agregar capas electrónicas: Li < Na < K < Rb.',
        },
      ],
      challenge: challenge(
        'quim-u1-l1-r1',
        'Configuración electrónica · Trampa UNAM',
        String.raw`¿Cuál es la configuración electrónica del ion $\text{Fe}^{3+}$? (Z = 26)`,
        [
          String.raw`[\text{Ar}] 3d^5`,
          String.raw`[\text{Ar}] 3d^6 4s^2`,
          String.raw`[\text{Ar}] 3d^3`,
          String.raw`[\text{Ar}] 3d^6`,
        ],
        0,
        [
          '¡Correcto! Fe: [Ar] 3d⁶4s². Pierde primero los 4s² y luego un 3d → [Ar] 3d⁵.',
          'Esa es la configuración del Fe neutro, no del ion 3+.',
          'Pierde 3 electrones de 3d pero olvida que los 4s se pierden primero.',
          'Pierde solo los 4s² y queda 3d⁶; falta remover un tercer electrón de 3d.',
        ],
        'Fe (Z=26): 1s²2s²2p⁶3s²3p⁶4s²3d⁶ = [Ar] 4s²3d⁶. Al formar Fe³⁺ se pierden 3 e⁻: primero los dos 4s y luego uno 3d → [Ar] 3d⁵.',
        'Trampa UNAM: los electrones 4s se llenan antes que 3d, pero al ionizar se pierden primero los 4s. Muchos olvidan esto y dejan 3d⁶.',
      ),
      screens: [
        textScreen({
          type: 'text-highlighter',
          id: 'quim-u1-l1-s1',
          subject: 'quimica',
          contextLabel: 'Química · Sustancia pura vs. mezcla',
          instruction:
            'Toca la frase que describe una sustancia pura.',
          selectionMode: 'single',
          defaultWrongFeedback:
            'Esa frase describe una mezcla. Busca la que indica composición fija e invariables.',
          successExplanation:
            '¡Correcto! Una sustancia pura tiene composición fija y propiedades constantes.',
          tokens: [
            t('t1', 'Una'),
            t('t2', 'sustancia'),
            t('t3', 'pura'),
            t('t4', 'tiene'),
            t('t5', 'composición fija', true),
            t('t6', 'y'),
            t('t7', 'propiedades'),
            t('t8', 'constantes.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'quim-u1-l1-s2',
          subject: 'quimica',
          contextLabel: 'Química · Partículas subatómicas',
          instruction:
            'Clasifica cada partícula según su carga y ubicación en el átomo.',
          successExplanation:
            '¡Excelente! Protones (+) y neutrones (0) están en el núcleo; electrones (−) en la corteza.',
          buckets: [
            { id: 'b1', title: 'Núcleo', subtitle: 'Carga positiva o neutra' },
            { id: 'b2', title: 'Corteza', subtitle: 'Carga negativa' },
          ],
          items: [
            item('i1', 'Protón (carga +1)', 'b1', 'Está en el núcleo con carga positiva.'),
            item('i2', 'Neutrón (carga 0)', 'b1', 'Está en el núcleo, sin carga eléctrica.'),
            item('i3', 'Electrón (carga −1)', 'b2', 'Está en la corteza, carga negativa.'),
            item('i4', 'Define el número atómico Z', 'b1', 'El número de protones está en el núcleo.'),
            item('i5', 'Determina el número másico A', 'b1', 'Protones + neutrones están en el núcleo.'),
            item('i6', 'Ocupa orbitales atómicos', 'b2', 'Los electrones ocupan la corteza en orbitales.'),
          ],
        }),
        textScreen({
          type: 'text-highlighter',
          id: 'quim-u1-l1-s3',
          subject: 'quimica',
          contextLabel: 'Química · Tendencias periódicas',
          instruction:
            'Toca las dos direcciones donde aumenta la electronegatividad.',
          selectionMode: 'multiple',
          defaultWrongFeedback:
            'Esa dirección no corresponde al aumento de electronegatividad. Recuerda: hacia arriba y a la derecha.',
          successExplanation:
            '¡Correcto! La electronegatividad aumenta hacia arriba (menos capas) y hacia la derecha (más protones).',
          tokens: [
            t('t1', 'La'),
            t('t2', 'electronegatividad'),
            t('t3', 'aumenta'),
            t('t4', 'hacia arriba', true),
            t('t5', 'y hacia la derecha', true),
            t('t6', 'en la tabla periódica.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'quim-u1-l1-s4',
          subject: 'quimica',
          contextLabel: 'Química · Propiedades periódicas',
          instruction:
            'Clasifica cada propiedad según aumente o disminuya en un período (izquierda a derecha).',
          successExplanation:
            '¡Bien! En un período: radio atómico disminuye, energía de ionización y electronegatividad aumentan.',
          buckets: [
            { id: 'b1', title: 'Aumenta', subtitle: 'Izquierda → Derecha' },
            { id: 'b2', title: 'Disminuye', subtitle: 'Izquierda → Derecha' },
          ],
          items: [
            item('i1', 'Radio atómico', 'b2', 'Más protones atraen más la nube electrónica.'),
            item('i2', 'Energía de ionización', 'b1', 'Cuesta más arrancar un electrón.'),
            item('i3', 'Electronegatividad', 'b1', 'Mayor atracción por electrones compartidos.'),
            item('i4', 'Carácter metálico', 'b2', 'Los metales están a la izquierda.'),
            item('i5', 'Afinidad electrónica', 'b1', 'Libera más energía al ganar electrón.'),
            item('i6', 'Núcleo efectivo', 'b1', 'Carga nuclear efectiva aumenta.'),
          ],
        }),
      ],
    },
    {
      id: 'quim-u1-l2',
      subject: 'quimica',
      order: 2,
      title: 'Enlace químico, nomenclatura inorgánica y concepto de mol',
      subtitle:
        'Clasifica enlaces, nombra compuestos inorgánicos y domina la conversión mol-gramo.',
      unit: 'Unidad 1 · Temas básicos',
      minutes: 22,
      xp: 85,
      free: false,
      visual: 'concept',
      objectives: [
        'Distinguir enlace iónico, covalente (polar, no polar, coordinado) y metálico.',
        'Aplicar nomenclatura IUPAC/Stock a óxidos, anhídridos, hidróxidos, hidrácidos, oxiácidos y sales.',
        'Convertir entre moles, gramos, número de partículas y volumen molar.',
      ],
      concept: {
        title: 'Cómo se unen los átomos y cómo los nombramos',
        body: 'El enlace iónico transfiere electrones (metal + no metal); el covalente los comparte (no metales): polar si distinta electronegatividad, no polar si igual, coordinado si un átomo aporta el par. El metálico es un "mar de electrones" en metales. Nomenclatura: óxido (Metal + O), anhídrido (No metal + O), hidróxido (Metal + OH), hidrácido (H + No metal), oxiácido (H + anhídrido), sal (hidróxido + oxiácido). Un mol = 6.022×10²³ partículas; masa molar en g/mol = masa atómica/molecular en u.',
        examples: [
          {
            tex: String.raw`\text{NaCl (iónico)},\quad \text{H}_2\text{O (covalente polar)},\quad \text{O}_2\text{ (covalente no polar)}`,
            caption: 'Ejemplos de cada tipo de enlace.',
          },
          {
            tex: String.raw`n = \frac{m}{\text{MM}},\quad \text{MM}(\text{H}_2\text{SO}_4) = 98\ \text{g/mol}`,
            caption: 'Conversión mol-gramo y cálculo de masa molar.',
          },
        ],
      },
      guided: [
        guided(
          'u1l2-g1',
          'Paso 1 · Tipo de enlace',
          '¿Qué tipo de enlace se forma entre Mg (metal) y Cl (no metal)?',
          ['Iónico', 'Covalente polar', 'Covalente no polar', 'Metálico'],
          0,
          [
            '¡Correcto! Metal + no metal → transferencia de electrones → enlace iónico.',
            'Covalente polar ocurre entre no metales de distinta electronegatividad.',
            'Covalente no polar es entre átomos iguales (ej. Cl₂).',
            'Metálico es entre átomos de metal (ej. Cu).',
          ],
        ),
        guided(
          'u1l2-g2',
          'Paso 2 · Nomenclatura Stock',
          String.raw`¿Cuál es el nombre Stock de $\text{Fe}_2\text{O}_3$?`,
          ['Óxido de hierro(III)', 'Óxido de hierro(II)', 'Anhídrido férrico', 'Ferrita'],
          0,
          [
            '¡Correcto! Fe tiene carga +3 (3 × 2 = 6+; O es 2− × 3 = 6−). Stock: óxido de hierro(III).',
            'Hierro(II) sería FeO (carga +2).',
            'Anhídrido se usa para no metales; Fe es metal.',
            'Ferrita no es nombre IUPAC sistemático.',
          ],
        ),
        guided(
          'u1l2-g3',
          'Paso 3 · Conversión mol-gramo',
          String.raw`¿Cuántos gramos hay en 0.5 mol de $\text{CO}_2$? (MM = 44 g/mol)`,
          ['22 g', '44 g', '88 g', '11 g'],
          0,
          [
            '¡Correcto! m = n × MM = 0.5 × 44 = 22 g.',
            '44 g es 1 mol, no 0.5 mol.',
            '88 g sería 2 mol.',
            '11 g sería 0.25 mol.',
          ],
        ),
      ],
      practice: [
        {
          id: 'quim-u1-l2-p1',
          subject: 'quimica',
          topic: 'Enlace covalente coordinado',
          prompt: String.raw`En el ion amonio ($\text{NH}_4^+$), el enlace N–H formado por el par libre del N es…`,
          options: ['Covalente coordinado', 'Iónico', 'Covalente no polar', 'Metálico'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! El N aporta su par libre al H⁺; es enlace dativo o coordinado.',
            'No hay transferencia completa de electrones; no es iónico.',
            'Los átomos son distintos y el par lo da uno solo; no es covalente no polar.',
            'No hay metales involucrados.',
          ],
          explanation:
            'NH₃ + H⁺ → NH₄⁺. El nitrógeno dona su par libre al protón; enlace covalente coordinado (dativo).',
        },
        {
          id: 'quim-u1-l2-p2',
          subject: 'quimica',
          topic: 'Nomenclatura de oxiácidos',
          prompt: String.raw`¿Cuál es el nombre tradicional del $\text{H}_2\text{SO}_4$?`,
          options: ['Ácido sulfúrico', 'Ácido sulfuroso', 'Ácido hirosulfúrico', 'Ácido hiposulfuroso'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! SO₃ (anhídrido) + H₂O → H₂SO₄; sufijo -úrico para mayor estado de oxidación (+6).',
            'Ácido sulfuroso es H₂SO₃ (estado +4, sufijo -oso).',
            'Prefijo hi- y sufijo -úrico indican mayor oxidación, pero el nombre tradicional es sulfúrico.',
            'Hipo- y -oso indican menor oxidación; no corresponde a H₂SO₄.',
          ],
          explanation:
            'H₂SO₄ proviene de SO₃ (anhídrido sulfúrico) + H₂O. Estado de oxidación del S = +6 → ácido sulfúrico.',
        },
        {
          id: 'quim-u1-l2-p3',
          subject: 'quimica',
          topic: 'Volumen molar',
          prompt: String.raw`A CNTP (0°C, 1 atm), ¿qué volumen ocupan 2.5 mol de $\text{N}_2$?`,
          options: ['56 L', '22.4 L', '11.2 L', '5.6 L'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! V = n × Vₘ = 2.5 × 22.4 = 56 L.',
            '22.4 L es el volumen de 1 mol, no de 2.5 mol.',
            '11.2 L es 0.5 mol.',
            '5.6 L es 0.25 mol.',
          ],
          explanation:
            'A CNTP, el volumen molar de cualquier gas ideal es 22.4 L/mol. V = 2.5 × 22.4 = 56 L.',
        },
      ],
      challenge: challenge(
        'quim-u1-l2-r1',
        'Masa molar y trampa de paréntesis · Trampa UNAM',
        String.raw`Calcula la masa molar de $\text{Al}_2(\text{SO}_4)_3$. (Al=27, S=32, O=16)`,
        ['342 g/mol', '315 g/mol', '294 g/mol', '216 g/mol'],
        0,
        [
          '¡Correcto! 2Al=54, 3S=96, 12O=192; total = 54+96+192 = 342 g/mol.',
            '315 olvida multiplicar el O por 3 dentro del paréntesis (hace 3×4=12 O, pero calcula 9 O).',
            '294 usa mal los subíndices (ej. Al₂S₃O₁₂ pero suma mal).',
            '216 solo cuenta Al₂(SO₄)₃ como si fuera Al₂S₃O₄ (olvida el 3 externo).',
        ],
        'Al₂(SO₄)₃: 2×27 = 54; 3×32 = 96; 3×(4×16) = 192. Suma = 342 g/mol. El subíndice 3 fuera del paréntesis multiplica TODO lo que está dentro.',
        'Trampa UNAM: el subíndice fuera del paréntesis multiplica a TODOS los átomos dentro. Muchos olvidan multiplicar el oxígeno por 3.',
      ),
      screens: [
        textScreen({
          type: 'text-highlighter',
          id: 'quim-u1-l2-s1',
          subject: 'quimica',
          contextLabel: 'Química · Enlace iónico',
          instruction:
            'Toca las dos ideas que definen la formación de un enlace iónico.',
          selectionMode: 'multiple',
          defaultWrongFeedback:
            'Esa idea no define un enlace iónico. Busca transferencia de electrones y formación de iones de carga opuesta.',
          successExplanation:
            '¡Correcto! El metal pierde electrones (forma catión) y el no metal los gana (forma anión); la atracción electrostática une los iones.',
          tokens: [
            t('t1', 'El'),
            t('t2', 'metal'),
            t('t3', 'pierde electrones', true),
            t('t4', 'y forma'),
            t('t5', 'catión;'),
            t('t6', 'el'),
            t('t7', 'no metal'),
            t('t8', 'gana electrones', true),
            t('t9', 'y forma anión.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'quim-u1-l2-s2',
          subject: 'quimica',
          contextLabel: 'Química · Tipos de enlace covalente',
          instruction:
            'Clasifica cada molécula según el tipo de enlace covalente.',
          successExplanation:
            '¡Excelente! No polar: átomos iguales; polar: no metales distintos; coordinado: un átomo dona el par.',
          buckets: [
            { id: 'b1', title: 'No polar', subtitle: 'Misma electronegatividad' },
            { id: 'b2', title: 'Polar', subtitle: 'Distinta electronegatividad' },
            { id: 'b3', title: 'Coordinado', subtitle: 'Par donado por uno' },
          ],
          items: [
            item('i1', 'Cl₂', 'b1', 'Átomos idénticos, electronegatividad igual.'),
            item('i2', 'H₂O', 'b2', 'O y H tienen distinta electronegatividad.'),
            item('i3', 'NH₄⁺ (enlace N→H⁺)', 'b3', 'El N dona su par libre al H⁺.'),
            item('i4', 'O₂', 'b1', 'Enlace entre átomos iguales.'),
            item('i5', 'HCl', 'b2', 'Cl más electronegativo que H.'),
            item('i6', 'CO (enlace C→O dativo)', 'b3', 'El C dona par al O en uno de los enlaces.'),
          ],
        }),
        textScreen({
          type: 'text-highlighter',
          id: 'quim-u1-l2-s3',
          subject: 'quimica',
          contextLabel: 'Química · Nomenclatura Stock',
          instruction:
            'Toca el número romano que indica el estado de oxidación del metal.',
          selectionMode: 'single',
          defaultWrongFeedback:
            'Ese no es el número romano de oxidación. En Stock, el número romano va entre paréntesis tras el nombre del metal.',
          successExplanation:
            '¡Correcto! En óxido de hierro(III), el (III) indica que el hierro tiene carga +3.',
          tokens: [
            t('t1', 'Óxido'),
            t('t2', 'de'),
            t('t3', 'hierro'),
            t('t4', '(III)', true),
            t('t5', ': el romano III indica oxidación +3.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'quim-u1-l2-s4',
          subject: 'quimica',
          contextLabel: 'Química · Funciones inorgánicas',
          instruction:
            'Clasifica cada fórmula según su función química.',
          successExplanation:
            '¡Bien! Óxido (M+O), anhídrido (NM+O), hidróxido (M+OH), hidrácido (H+NM), oxiácido (H+anhídrido), sal (hidróxido+oxiácido).',
          buckets: [
            { id: 'b1', title: 'Óxido', subtitle: 'Metal + oxígeno' },
            { id: 'b2', title: 'Anhídrido', subtitle: 'No metal + oxígeno' },
            { id: 'b3', title: 'Hidróxido', subtitle: 'Metal + OH' },
            { id: 'b4', title: 'Hidrácido', subtitle: 'H + no metal' },
            { id: 'b5', title: 'Oxiácido', subtitle: 'H + anhídrido' },
            { id: 'b6', title: 'Sal', subtitle: 'Cation + anión' },
          ],
          items: [
            item('i1', 'MgO', 'b1', 'Metal (Mg) + oxígeno.'),
            item('i2', 'CO₂', 'b2', 'No metal (C) + oxígeno.'),
            item('i3', 'NaOH', 'b3', 'Metal (Na) + grupo OH.'),
            item('i4', 'HCl', 'b4', 'H + no metal (Cl).'),
            item('i5', 'H₂SO₄', 'b5', 'H + anhídrido SO₃.'),
            item('i6', 'NaCl', 'b6', 'Catión Na⁺ + anión Cl⁻.'),
          ],
        }),
      ],
    },
  ],
};