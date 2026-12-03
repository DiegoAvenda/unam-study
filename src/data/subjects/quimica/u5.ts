import type { CurriculumUnit } from '../../../types/curriculum';
import { challenge, guided, item, sorterScreen, t, textScreen } from './shared';

export const UNIT: CurriculumUnit = {
  id: 'quim-u5',
  subject: 'quimica',
  order: 5,
  title: 'Unidad 5 · Alimentos',
  description:
    'Carbohidratos, lípidos, proteínas, aminoácidos, vitaminas y minerales.',
  lessons: [
    {
      id: 'quim-u5-l1',
      subject: 'quimica',
      order: 9,
      title: 'Carbohidratos y lípidos: estructura y función energética',
      subtitle:
        'Monosacáridos, disacáridos, polisacáridos, ácidos grasos, triglicéridos y clasificación.',
      unit: 'Unidad 5 · Alimentos',
      minutes: 20,
      xp: 85,
      free: false,
      visual: 'concept',
      objectives: [
        'Diferenciar monosacáridos, disacáridos y polisacáridos con ejemplos.',
        'Clasificar ácidos grasos (saturados, insaturados) y entender triglicéridos.',
        'Relacionar estructura con función energética y de reserva.',
      ],
      concept: {
        title: 'Combustible y reserva: azúcares y grasas',
        body: 'Carbohidratos: monómeros = monosacáridos (glucosa, fructosa, galactosa). Disacáridos: sacarosa (glucosa+fructosa), lactosa (glucosa+galactosa), maltosa (glucosa+glucosa). Polisacáridos: almidón (reserva vegetal, α-glucosa), glucógeno (reserva animal, α-glucosa ramificada), celulosa (estructural vegetal, β-glucosa, no digerible). Lípidos: ácidos grasos saturados (sin dobles enlaces, sólidos) vs insaturados (con dobles enlaces cis, líquidos). Triglicérido = glicerol + 3 ácidos grasos (éster). Fonción: energía (9 kcal/g grasas vs 4 kcal/g carbohidratos), reserva, aislamiento, membrana.',
        examples: [
          {
            tex: String.raw`\text{Sacarosa} = \text{Glucosa}(\alpha) + \text{Fructosa}(\beta)\quad (\text{enlace } \alpha\text{-}1,2\beta)`,
            caption: 'Disacárido no reductor (ambos anoméricos unidos).',
          },
          {
            tex: String.raw`\text{Triglicérido: } \text{C}_3\text{H}_5(\text{OOCR})_3;\quad \text{Saturado: sin C=C};\quad \text{Insaturado: con C=C cis}`,
            caption: 'Estructura de grasa/aceite según saturación.',
          },
        ],
      },
      guided: [
        guided(
          'u5l1-g1',
          'Paso 1 · Monosacáridos',
          '¿Cuál de los siguientes NO es un monosacárido?',
          ['Glucosa', 'Fructosa', 'Sacarosa', 'Galactosa'],
          2,
          [
            'La sacarosa ES un disacárido (glucosa + fructosa).',
            'Glucosa es monosacárido (aldohexosa).',
            'Fructosa es monosacárido (cetohexosa).',
            'Galactosa es monosacárido (aldohexosa, epímero de glucosa).',
          ],
        ),
        guided(
          'u5l1-g2',
          'Paso 2 · Polisacáridos',
          'El polisacárido de reserva en animales es…',
          ['Glucógeno', 'Almidón', 'Celulosa', 'Quitina'],
          0,
          [
            '¡Correcto! Glucógeno: ramificado (α-1,4 y α-1,6), reserva en hígado/músculo.',
            'Almidón es reserva en plantas (amilosa lineal + amilopectina ramificada).',
            'Celulosa es estructural en plantas (β-1,4), no digerible por humanos.',
            'Quitina es estructural en exoesqueletos (polisacárido nitrogenado).',
          ],
        ),
        guided(
          'u5l1-g3',
          'Paso 3 · Ácidos grasos',
          'Un ácido graso con dobles enlaces en configuración cis es…',
          ['Insaturado', 'Saturado', 'Trans', 'Ramificado'],
          0,
          [
            '¡Correcto! Insaturado = tiene dobles enlaces C=C; cis = curvatura, punto fusión bajo (aceites).',
            'Saturado = sin dobles enlaces, cadenas lineales, sólidos (grasas).',
            'Trans = dobles enlaces pero configuración trans (industrial, dañino).',
            'Ramificado = cadena lateral, no define saturación.',
          ],
        ),
      ],
      practice: [
        {
          id: 'quim-u5-l1-p1',
          subject: 'quimica',
          topic: 'Disacáridos',
          prompt: 'La lactosa (azúcar de la leche) está formada por…',
          options: ['Glucosa + Galactosa', 'Glucosa + Fructosa', 'Glucosa + Glucosa', 'Fructosa + Galactosa'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! Lactosa = β-D-galactosa-(1→4)-D-glucosa.',
            'Glucosa + Fructosa = Sacarosa (azúcar de mesa).',
            'Glucosa + Glucosa = Maltosa (de la malta).',
            'Fructosa + Galactosa no es un disacárido común natural.',
          ],
          explanation: 'Lactosa: galactosa (β-1,4) glucosa. Enzima lactasa la hidroliza; intolerancia = déficit de lactasa.',
        },
        {
          id: 'quim-u5-l1-p2',
          subject: 'quimica',
          topic: 'Celulosa vs almidón',
          prompt: '¿Por qué los humanos digerimos almidón pero no celulosa?',
          options: [
            'Enlace α vs β: tenemos enzimas para α (amilasa), no para β (celulasa)',
            'La celulosa es proteica, no carbohidrato',
            'El almidón tiene menos glucosa',
            'La celulosa es soluble, el almidón no'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! Almidón: enlaces α-1,4/α-1,6 (amilasa). Celulosa: β-1,4 (no tenemos celulasa).',
            'Ambas son polisacáridos de glucosa; la celulosa NO es proteica.',
            'Ambas son polímeros de glucosa; la diferencia es el enlace glucosídico.',
            'La celulosa es insoluble; el almidón forma suspensiones coloidales.'],
          explanation: 'Enlace glucosídico α (almidón) vs β (celulosa). Humanos tenemos amilasa para α; rumiantes tienen bacterias con celulasa para β.',
        },
        {
          id: 'quim-u5-l1-p3',
          subject: 'quimica',
          topic: 'Triglicéridos',
          prompt: 'Un triglicérido con tres ácidos grasos saturados (ej. esteárico) a temperatura ambiente es…',
          options: ['Sólido (grasa)', 'Líquido (aceite)', 'Gas', 'Gel'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! Saturados = cadenas lineales, empaquetamiento denso, fuerzas Van der Waals fuertes → sólidos (grasas).',
            'Insaturados (cis) = doble enlace curva → empaquetamiento pobre → líquidos (aceites).',
            'No es gas; son macromoléculas.',
            'No forma gel espontáneamente.'],
          explanation: 'Triglicéridos saturados (grasa animal, manteca) son sólidos a 25°C; insaturados (aceite vegetal) son líquidos.',
        },
      ],
      challenge: challenge(
        'quim-u5-l1-r1',
        'Valor calórico y estructura · Trampa UNAM',
        String.raw`¿Por qué las grasas aportan ~9 kcal/g y los carbohidratos ~4 kcal/g?`,
        [
          'Las grasas están más reducidas (más enlaces C-H, C-C) y liberan más energía al oxidarse',
          'Las grasas pesan más por molécula',
          'Los carbohidratos tienen oxígeno en su fórmula y ya están parcialmente oxidados',
          'Ambas A y C son correctas'],
        3,
        [
          'A es cierta pero incompleta; C también es clave.',
          'El peso molecular no determina kcal/g directamente.',
          'C es cierta pero incompleta; A explica el origen estructural.',
          '¡Correcto! Ambas: (A) Grasas tienen más C-H/C-C (estado de oxidación bajo) → más energía al oxidarse a CO₂+H₂O. (C) Carbohidratos ya contienen O en su estructura (CₙH₂ₙOₙ) → están parcialmente oxidados → menos energía liberada.',
        ],
        'Grasas: fórmula aproximada C₅₅H₉₈O₆ (poco O, mucho C-H) → oxidación completa libera ~9 kcal/g. Carbohidratos: C₆H₁₂O₆ (ya tienen O) → oxidación libera ~4 kcal/g. La diferencia estructural explica la diferencia calórica.',
        'Trampa UNAM: no memorices solo los números. Entiende POR QUÉ: estado de oxidación del carbono y presencia de oxígeno en la molécula.',
      ),
      screens: [
        textScreen({
          type: 'text-highlighter',
          id: 'quim-u5-l1-s1',
          subject: 'quimica',
          contextLabel: 'Química · Enlace glucosídico',
          instruction:
            'Toca la diferencia clave entre almidón y celulosa.',
          selectionMode: 'single',
          defaultWrongFeedback:
            'Esa no es la diferencia estructural. Ambos son polímeros de glucosa; la diferencia es el enlace glucosídico (α vs β).',
          successExplanation:
            '¡Correcto! Almidón: enlaces α-1,4 (y α-1,6 ramificaciones). Celulosa: enlaces β-1,4 lineales. Esa diferencia define digestibilidad.',
          tokens: [
            t('t1', 'Almidón:'),
            t('t2', 'enlaces α-1,4', true),
            t('t3', '; Celulosa:'),
            t('t4', 'enlaces β-1,4', true),
            t('t5', '.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'quim-u5-l1-s2',
          subject: 'quimica',
          contextLabel: 'Química · Clasificación de carbohidratos',
          instruction:
            'Clasifica cada carbohidrato según su tipo.',
          successExplanation:
            '¡Excelente! Monosacáridos: 1 unidad. Disacáridos: 2 unidades. Polisacáridos: muchas unidades.',
          buckets: [
            { id: 'b1', title: 'Monosacárido', subtitle: '1 unidad' },
            { id: 'b2', title: 'Disacárido', subtitle: '2 unidades' },
            { id: 'b3', title: 'Polisacárido', subtitle: 'Muchas unidades (polímero)' },
          ],
          items: [
            item('i1', 'Glucosa', 'b1', 'Monómero base (aldohexosa).'),
            item('i2', 'Fructosa', 'b1', 'Monómero (cetohexosa).'),
            item('i3', 'Sacarosa', 'b2', 'Glucosa + Fructosa.'),
            item('i4', 'Lactosa', 'b2', 'Galactosa + Glucosa.'),
            item('i5', 'Almidón', 'b3', 'Polímero de glucosa (α-enlaces).'),
            item('i6', 'Celulosa', 'b3', 'Polímero de glucosa (β-enlaces).'),
          ],
        }),
        textScreen({
          type: 'text-highlighter',
          id: 'quim-u5-l1-s3',
          subject: 'quimica',
          contextLabel: 'Química · Ácidos grasos',
          instruction:
            'Toca la característica que define a un ácido graso insaturado.',
          selectionMode: 'single',
          defaultWrongFeedback:
            'Esa característica corresponde a saturados o no define insaturación. Busca dobles enlaces.',
          successExplanation:
            '¡Correcto! Insaturado = presencia de uno o más dobles enlaces carbono-carbono (C=C).',
          tokens: [
            t('t1', 'Ácido'),
            t('t2', 'graso'),
            t('t3', 'insaturado:'),
            t('t4', 'tiene dobles enlaces C=C', true),
            t('t5', '.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'quim-u5-l1-s4',
          subject: 'quimica',
          contextLabel: 'Química · Lípidos',
          instruction:
            'Clasifica cada lípido según su tipo y estado a temperatura ambiente.',
          successExplanation:
            '¡Bien! Saturados = grasas (sólidos). Insaturados cis = aceites (líquidos). Fosfolípidos = anfipáticos (membranas). Esteroides = 4 anillos (colesterol).',
          buckets: [
            { id: 'b1', title: 'Grasa saturada', subtitle: 'Sólida (ej. manteca)' },
            { id: 'b2', title: 'Aceite insaturado', subtitle: 'Líquido (ej. oliva)' },
            { id: 'b3', title: 'Fosfolípido', subtitle: 'Anfipático (membranas)' },
            { id: 'b4', title: 'Esteroide', subtitle: '4 anillos (colesterol)' },
          ],
          items: [
            item('i1', 'Manteca de cerdo', 'b1', 'Alta saturación → sólida.'),
            item('i2', 'Aceite de oliva', 'b2', 'Insaturado (oleico) → líquido.'),
            item('i3', 'Lecitina (yema de huevo)', 'b3', 'Fosfolípido: cabeza polar, colas apolares.'),
            item('i4', 'Colesterol', 'b4', 'Núcleo esteroide: 4 anillos fusionados.'),
            item('i5', 'Mantequilla', 'b1', 'Mayormente saturada → semisólida.'),
            item('i6', 'Aceite de maíz', 'b2', 'Rico en linoleico (insaturado) → líquido.'),
          ],
        }),
      ],
    },
    {
      id: 'quim-u5-l2',
      subject: 'quimica',
      order: 10,
      title: 'Proteínas, aminoácidos, vitaminas y minerales',
      subtitle:
        'Estructura de aminoácidos, enlace péptido, niveles de estructura proteica, vitaminas y minerales esenciales.',
      unit: 'Unidad 5 · Alimentos',
      minutes: 22,
      xp: 90,
      free: false,
      visual: 'concept',
      objectives: [
        'Identificar los grupos funcionales del aminoácido (–NH₂, –COOH, cadena lateral R).',
        'Distinguir estructura primaria, secundaria, terciaria y cuaternaria de proteínas.',
        'Clasificar vitaminas (hidrosolubles vs liposolubles) y minerales esenciales.',
      ],
      concept: {
        title: 'La maquinaria molecular: proteínas y cofactores',
        body: 'Aminoácido: NH₂–CH(R)–COOH (grupo amino, carboxilo, H, cadena lateral R). 20 aminoácidos proteogénicos. Enlace péptido: –CO–NH– (condensación entre –COOH y –NH₂, libera H₂O). Estructura proteica: 1ª = secuencia aminoácidos; 2ª = α-hélice / lámina β (puentes H); 3ª = plegamiento 3D global (interacciones R: puentes disulfuro, hidrofóbicas, iónicas, H); 4ª = ensamblaje de subunidades (ej. hemoglobina 4 subunidades). Vitaminas: hidrosolubles (complejo B, C) = coenzimas, no se almacenan; liposolubles (A, D, E, K) = se almacenan en grasa. Minerales: macrominerales (Ca, P, K, Na, Cl, Mg) y oligoelementos (Fe, Zn, I, Se, Cu).',
        examples: [
          {
            tex: String.raw`\text{Aminoácido: } \text{NH}_2-\text{CH}(R)-\text{COOH} \xrightarrow{-\text{H}_2\text{O}} \text{–CO–NH–} \text{(enlace péptido)}`,
            caption: 'Condensación forma enlace péptido; R define propiedades.',
          },
          {
            tex: String.raw`\alpha\text{-hélice: puentes H intra-cadena};\quad \text{Lámina }\beta\text{: puentes H inter-cadena}`,
            caption: 'Estructura secundaria estabilizada por puentes de hidrógeno.',
          },
        ],
      },
      guided: [
        guided(
          'u5l2-g1',
          'Paso 1 · Aminoácido',
          'Los dos grupos funcionales que todo aminoácido α tiene son…',
          ['–NH₂ y –COOH', '–OH y –COOH', '–NH₂ y –SH', '–CHO y –COOH'],
          0,
          [
            '¡Correcto! Grupo amino (–NH₂) y carboxilo (–COOH) unidos al carbono α.',
            '–OH es alcohol; no define aminoácido.',
            '–SH es tiol (solo en cisteína).',
            '–CHO es aldehído; no es grupo amino.',
          ],
        ),
        guided(
          'u5l2-g2',
          'Paso 2 · Estructura proteica',
          'Los puentes de hidrógeno entre grupos –CO y –NH del esqueleto principal definen…',
          ['Estructura secundaria (α-hélice, lámina β)', 'Estructura primaria', 'Estructura terciaria', 'Estructura cuaternaria'],
          0,
          [
            '¡Correcto! 2ª estructura: α-hélice (puentes H intra-cadena) y lámina β (inter-cadena).',
            '1ª = secuencia covalente (enlaces péptido).',
            '3ª = plegamiento 3D por interacciones de cadenas laterales R.',
            '4ª = asociación de varias cadenas polipeptídicas.',
          ],
        ),
        guided(
          'u5l2-g3',
          'Paso 3 · Vitaminas',
          'La vitamina que actúa como coenzima en el metabolismo energético (ciclo de Krebs, β-oxidación) y es hidrosoluble es…',
          ['Complejo B (B₁, B₂, B₃, B₅, etc.)', 'Vitamina A', 'Vitamina D', 'Vitamina K'],
          0,
          [
            '¡Correcto! Complejo B: tiamina (B₁), riboflavina (B₂), niacina (B₃), ácido pantoténico (B₅), piridoxina (B₆), biotina (B₇), folato (B₉), cobalamina (B₁₂). Coenzimas en metabolismo.',
            'Vitamina A (retinol) es liposoluble; visión, epitelios.',
            'Vitamina D (calciferol) liposoluble; homeostasis Ca/P.',
            'Vitamina K liposoluble; coagulación (carboxilación glutamato).',
          ],
        ),
      ],
      practice: [
        {
          id: 'quim-u5-l2-p1',
          subject: 'quimica',
          topic: 'Enlace péptido',
          prompt: 'Al formarse un dipéptido a partir de dos aminoácidos, se libera…',
          options: ['H₂O', 'CO₂', 'NH₃', 'O₂'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! Condensación: –COOH + –NH₂ → –CO–NH– + H₂O.',
            'CO₂ se libera en descarboxilación, no en formación de péptido.',
            'NH₃ en desaminación, no en condensación péptica.',
            'O₂ no participa en formación de enlace péptido.'],
          explanation: 'Condensación aminoácido 1 (–COOH) + aminoácido 2 (–NH₂) → dipeptido (–CO–NH–) + H₂O.',
        },
        {
          id: 'quim-u5-l2-p2',
          subject: 'quimica',
          topic: 'Vitaminas liposolubles',
          prompt: '¿Cuál vitamina es liposoluble y esencial para la coagulación sanguínea?',
          options: ['Vitamina K', 'Vitamina C', 'Vitamina B₁₂', 'Ácido fólico'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! Vitamina K (filoquinona/menaquinona): cofactor de γ-carboxilasa → factores coagulación II, VII, IX, X.',
            'Vitamina C es hidrosoluble; antioxidante, colágeno.',
            'B₁₂ es hidrosoluble; metilación, ADN, mielina.',
            'Ácido fólico (B₉) hidrosoluble; síntesis nucleótidos.'],
          explanation: 'Vitamina K → γ-carboxilación de glutamato en factores II, VII, IX, X, proteína C, S. Liposoluble (se almacena en hígado).',
        },
        {
          id: 'quim-u5-l2-p3',
          subject: 'quimica',
          topic: 'Minerales',
          prompt: 'El mineral que forma parte de la hemoglobina y mioglobina, esencial para transporte de O₂, es…',
          options: ['Hierro (Fe)', 'Calcio (Ca)', 'Zinc (Zn)', 'Yodo (I)'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! Fe²⁺ en grupo hemo de hemoglobina/mioglobina une O₂ reversiblemente.',
            'Ca²⁺: huesos, señalización, contracción muscular.',
            'Zn²⁺: enzimas (anhidrasa carbónica), sistema inmune.',
            'I⁻: hormonas tiroideas (T₃, T₄).'],
          explanation: 'Hierro (Fe) en centro del grupo hemo (porfirina) une O₂ en hemoglobina (transporte) y mioglobina (reserva muscular).',
        },
      ],
      challenge: challenge(
        'quim-u5-l2-r1',
        'Estructura proteica y desnaturalización · Trampa UNAM',
        String.raw`Al cocinar un huevo, la clara se vuelve blanca y sólida. ¿Qué nivel de estructura proteica se pierde principalmente?`,
        [
          'Terciaria y secundaria (plegamiento 3D y α-hélice/lámina β)', 'Primaria (secuencia de aminoácidos)', 'Cuaternaria (solo si hay subunidades)', 'Ninguna; el calor no afecta proteínas'],
          0,
          [
            '¡Correcto! Calor rompe interacciones débiles (puentes H, hidrofóbicas, iónicas) → pierde 2ª y 3ª estructura. La 1ª (enlaces péptido covalentes) NO se rompe con calor normal de cocción.',
            'La secuencia de aminoácidos (1ª) es covalente; no se rompe al cocinar.',
            'La clara de huevo es principalmente albúmina (monomérica); no tiene estructura cuaternaria significativa.',
            'El calor SÍ desnaturaliza proteínas (pierden 2ª/3ª estructura).',
          ],
        'Desnaturalización: ruptura de interacciones no covalentes (puentes H, puentes disulfuro pueden romperse, interacciones hidrofóbicas, iónicas). Se pierde estructura 2ª (α-hélice, lámina β) y 3ª (plegamiento 3D). La estructura 1ª (secuencia) permanece intacta. La coagulación de la albúmina del huevo es desnaturalización + agregación.',
        'Trampa UNAM: "¿Se rompen los enlaces péptido?" NO. Solo interacciones débiles. Muchos confunden desnaturalización con hidrólisis.',
      ),
      screens: [
        textScreen({
          type: 'text-highlighter',
          id: 'quim-u5-l2-s1',
          subject: 'quimica',
          contextLabel: 'Química · Aminoácido',
          instruction:
            'Toca los dos grupos funcionales del aminoácido α.',
          selectionMode: 'multiple',
          defaultWrongFeedback:
            'Ese no es un grupo funcional del aminoácido α. Busca –NH₂ y –COOH.',
          successExplanation:
            '¡Correcto! Todo aminoácido α tiene grupo amino (–NH₂) y carboxilo (–COOH) en el carbono α.',
          tokens: [
            t('t1', 'Aminoácido'),
            t('t2', 'α:'),
            t('t3', '–NH₂', true),
            t('t3b', 'y'),
            t('t4', '–COOH', true),
            t('t5', 'en el carbono α.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'quim-u5-l2-s2',
          subject: 'quimica',
          contextLabel: 'Química · Niveles de estructura proteica',
          instruction:
            'Clasifica cada descripción según el nivel de estructura proteica.',
          successExplanation:
            '¡Excelente! 1ª = secuencia; 2ª = α-hélice/lámina β (puentes H esqueleto); 3ª = plegamiento 3D (interacciones R); 4ª = subunidades.',
          buckets: [
            { id: 'b1', title: 'Primaria', subtitle: 'Secuencia covalente' },
            { id: 'b2', title: 'Secundaria', subtitle: 'α-hélice, lámina β (puentes H esqueleto)' },
            { id: 'b3', title: 'Terciaria', subtitle: 'Plegamiento 3D (interacciones R)' },
            { id: 'b4', title: 'Cuaternaria', subtitle: 'Ensamblaje de subunidades' },
          ],
          items: [
            item('i1', 'Secuencia de aminoácidos', 'b1', 'Enlaces péptido covalentes.'),
            item('i2', 'α-hélice', 'b2', 'Puentes H entre –CO y –NH del esqueleto (i, i+4).'),
            item('i3', 'Lámina β paralela', 'b2', 'Puentes H inter-cadena.'),
            item('i4', 'Puente disulfuro (Cys–Cys)', 'b3', 'Enlace covalente entre cadenas laterales R.'),
            item('i5', 'Interacciones hidrofóbicas', 'b3', 'Agrupamiento de R apolares en interior.'),
            item('i6', 'Hemoglobina: 4 subunidades', 'b4', '2 α + 2 β; estructura cuaternaria.'),
          ],
        }),
        textScreen({
          type: 'text-highlighter',
          id: 'quim-u5-l2-s3',
          subject: 'quimica',
          contextLabel: 'Química · Vitaminas',
          instruction:
            'Toca la clasificación de las vitaminas del complejo B y la C.',
          selectionMode: 'single',
          defaultWrongFeedback:
            'Esa clasificación es para A, D, E, K. Las del complejo B y C son hidrosolubles.',
          successExplanation:
            '¡Correcto! Vitaminas del complejo B y vitamina C son HIDROSOLUBLES (coenzimas, no se almacenan). A, D, E, K son liposolubles.',
          tokens: [
            t('t1', 'Complejo'),
            t('t2', 'B'),
            t('t3', 'y'),
            t('t4', 'vitamina C:'),
            t('t5', 'hidrosolubles', true),
            t('t6', '(coenzimas).'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'quim-u5-l2-s4',
          subject: 'quimica',
          contextLabel: 'Química · Minerales esenciales',
          instruction:
            'Clasifica cada mineral según su categoría y función principal.',
          successExplanation:
            '¡Bien! Macrominerales: cantidad > 100 mg/día (Ca, P, K, Na, Cl, Mg). Oligoelementos: < 100 mg/día (Fe, Zn, I, Se, Cu, Cr, Mn, Mo, F).',
          buckets: [
            { id: 'b1', title: 'Macromineral', subtitle: '> 100 mg/día' },
            { id: 'b2', title: 'Oligoelemento', subtitle: '< 100 mg/día (traza)' },
          ],
          items: [
            item('i1', 'Calcio (Ca): huesos, señalización', 'b1', 'Macromineral principal estructural.'),
            item('i2', 'Fósforo (P): ATP, ADN, huesos', 'b1', 'Macromineral energético/estructural.'),
            item('i3', 'Potasio (K): potencial membrana', 'b1', 'Macromineral electrolito intracelular.'),
            item('i4', 'Hierro (Fe): hemoglobina, enzimas', 'b2', 'Oligoelemento; transporte O₂.'),
            item('i5', 'Zinc (Zn): enzimas, inmune', 'b2', 'Oligoelemento; cofactor enzimático.'),
            item('i6', 'Yodo (I): hormonas tiroideas', 'b2', 'Oligoelemento; T₃/T₄.'),
          ],
        }),
      ],
    },
  ],
};