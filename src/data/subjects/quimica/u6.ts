import type { CurriculumUnit } from '../../../types/curriculum';
import { challenge, guided, item, sorterScreen, t, textScreen } from './shared';

export const UNIT: CurriculumUnit = {
  id: 'quim-u6',
  subject: 'quimica',
  order: 6,
  title: 'Unidad 6 · Química del carbono (Enfoque Área 2 UNAM)',
  description:
    'Hibridación del carbono, hidrocarburos, grupos funcionales orgánicos e isomería estructural.',
  lessons: [
    {
      id: 'quim-u6-l1',
      subject: 'quimica',
      order: 11,
      title: 'Hibridación del carbono (sp³, sp², sp) e hidrocarburos',
      subtitle:
        'Geometría molecular, ángulos de enlace, alcanos, alquenos, alquinos y benceno.',
      unit: 'Unidad 6 · Química del carbono (Enfoque Área 2 UNAM)',
      minutes: 22,
      xp: 90,
      free: false,
      visual: 'concept',
      objectives: [
        'Relacionar hibridación (sp³, sp², sp) con geometría y ángulos de enlace.',
        'Nombrar y distinguir alcanos, alquenos, alquinos y aromáticos.',
        'Identificar isomería de cadena, posición y geométrica (cis/trans) en hidrocarburos.',
      ],
      concept: {
        title: 'El carbono: tetravalente y versátil',
        body: 'Hibridación: sp³ (4 orbitales, tetraédrico, 109.5°, enlaces σ simples, alcanos). sp² (3 orbitales, trigonal plano, 120°, 1 σ + 1 π = doble enlace, alquenos). sp (2 orbitales, lineal, 180°, 1 σ + 2 π = triple enlace, alquinos). Benceno: sp², anillo plano, resonancia, aromático (4n+2 π, n=1). Hidrocarburos: alcanos CₙH₂ₙ₊₂ (saturados), alquenos CₙH₂ₙ (doble enlace), alquinos CₙH₂ₙ₋₂ (triple enlace), aromáticos (benceno y derivados). Isomería: cadena (esqueleto), posición (funcionalidad), geométrica cis/trans (doble enlace rígido).',
        examples: [
          {
            tex: String.raw`\text{CH}_4\ (sp^3,\ 109.5^\circ);\quad \text{C}_2\text{H}_4\ (sp^2,\ 120^\circ);\quad \text{C}_2\text{H}_2\ (sp,\ 180^\circ)`,
            caption: 'Geometrías características de cada hibridación.',
          },
          {
            tex: String.raw`\text{Butano: } n\text{-butano vs isobutano (cadena)};\quad \text{2-buteno: cis vs trans (geométrica)}`,
            caption: 'Ejemplos de isomería estructural y geométrica.',
          },
        ],
      },
      guided: [
        guided(
          'u6l1-g1',
          'Paso 1 · Hibridación y geometría',
          'Un carbono con hibridación sp² tiene geometría…',
          ['Trigonal plana (120°)', 'Tetraédrica (109.5°)', 'Lineal (180°)', 'Piramidal'],
          0,
          [
            '¡Correcto! sp²: 3 orbitales híbridos en plano, 120°; 1 orbital p perpendicular para enlace π.',
            'Tetraédrica es sp³ (4 orbitales).',
            'Lineal es sp (2 orbitales).',
            'Piramidal corresponde a NH₃ (sp³ con par libre).',
          ],
        ),
        guided(
          'u6l1-g2',
          'Paso 2 · Fórmula general',
          'La fórmula general de los alquenos (un doble enlace) es…',
          ['CₙH₂ₙ', 'CₙH₂ₙ₊₂', 'CₙH₂ₙ₋₂', 'CₙHₙ'],
          0,
          [
            '¡Correcto! Alquenos: un C=C → 2 H menos que alcano correspondiente. CₙH₂ₙ.',
            'CₙH₂ₙ₊₂ = alcanos (saturados).',
            'CₙH₂ₙ₋₂ = alquinos (triple) o cicloalquenos.',
            'CₙHₙ no corresponde a ninguna familia simple.',
          ],
        ),
        guided(
          'u6l1-g3',
          'Paso 3 · Benceno',
          'El benceno (C₆H₆) es aromático porque…',
          [
            'Tiene 6 electrones π deslocalizados (cumple regla 4n+2 con n=1)', 'Tiene 3 dobles enlaces alternados fijos', 'Es un ciclo de 6 carbonos', 'Todos sus carbonos son sp³',
          ],
          0,
          [
            '¡Correcto! 6 e⁻ π en anillo plano, conjugado, cíclico → 4n+2 (n=1) = aromático (Hückel).',
            'Los dobles enlaces NO son fijos; hay resonancia (deslocalización).',
            'Ciclohexano (C₆H₁₂) es ciclo de 6C pero saturado (sp³), no aromático.',
            'Carbonos sp³ no tienen orbital p para π; benceno es sp².',
          ],
        ),
      ],
      practice: [
        {
          id: 'quim-u6-l1-p1',
          subject: 'quimica',
          topic: 'Hibridación en alquinos',
          prompt: 'En el etino (acetileno, C₂H₂), cada carbono tiene hibridación…',
          options: ['sp', 'sp²', 'sp³', 'sp³d'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! Triple enlace = 1 σ + 2 π → 2 orbitales híbridos (sp) + 2 orbitales p puros.',
            'sp² daría 1 π (doble enlace), no 2 π.',
            'sp³ solo tiene enlaces σ (alcano).',
            'sp³d no existe en carbono (requiere orbitales d).'],
          explanation: 'C₂H₂: H–C≡C–H. Cada C: 2 dominios (1 σ C-H, 1 σ C-C) → sp lineal 180°. 2 orbitales p forman 2 enlaces π.'
        },
        {
          id: 'quim-u6-l1-p2',
          subject: 'quimica',
          topic: 'Isomería geométrica',
          prompt: '¿Cuál de los siguientes puede presentar isomería cis-trans (geométrica)?',
          options: ['2-buteno (CH₃–CH=CH–CH₃)', '1-buteno (CH₂=CH–CH₂–CH₃)', 'Etano (CH₃–CH₃)', 'Benceno'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! 2-buteno: cada C del doble enlace tiene dos sustituyentes distintos (H y CH₃) → cis/trans posible.',
            '1-buteno: un carbono del doble enlace tiene 2 H → no hay cis/trans.',
            'Etano: solo enlaces σ, rotación libre, sin isomería geométrica.',
            'Benceno: anillo aromático plano, no hay isomería geométrica.'],
          explanation: 'Cis-trans requiere: (1) doble enlace (rigidez) y (2) cada carbono del doble enlace con DOS sustituyentes DISTINTOS. 2-buteno cumple; 1-buteno no (CH₂=).'
        },
        {
          id: 'quim-u6-l1-p3',
          subject: 'quimica',
          topic: 'Nomenclatura de alquinos',
          prompt: 'El nombre IUPAC de CH≡C–CH₂–CH₃ es…',
          options: ['1-butino', '2-butino', '1-buteno', 'Butano'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! Triple enlace en C-1 → 1-butino (but-1-ino). Numeración da locante más bajo al triple enlace.',
            '2-butino sería CH₃–C≡C–CH₃ (triple en C-2).',
            '1-buteno tiene doble enlace, no triple.',
            'Butano es alcano saturado (solo enlaces simples).'],
          explanation: '4 carbonos + triple en C-1 → but-1-ino (1-butino). Regla: numerar para dar locante mínimo al enlace múltiple.'
        },
      ],
      challenge: challenge(
        'quim-u6-l1-r1',
        'Hibridación en benceno · Trampa UNAM',
        String.raw`En el benceno, todos los carbonos son sp². ¿Cuántos orbitales p puros (no hibridizados) hay en total en el anillo?`,
        ['6', '3', '12', '0'],
        0,
        [
          '¡Correcto! 6 carbonos × 1 orbital p cada uno = 6 orbitales p → 6 e⁻ π deslocalizados.',
          '3 sería la mitad; cada carbono aporta 1 p, no 0.5.',
          '12 confunde con orbitales totales (cada C tiene 4 orbitales: 3 sp² + 1 p).',
          '0 implicaría que no hay orbitales p → sin π → no aromático.',
        ],
        'Cada C sp² usa 3 orbitales sp² (σ C-C, σ C-H) y queda 1 orbital p perpendicular al plano. 6 C × 1 p = 6 orbitales p → 6 e⁻ π deslocalizados en anillo (nube π arriba y abajo). Regla Hückel 4n+2: 6 = 4(1)+2 → aromático.',
        'Trampa UNAM: no cuentes orbitales sp² (son 18 en total: 6C × 3). La pregunta pide orbitales p PUROS (no hibridizados). Cada C sp² tiene 1 p puro → total 6.'
      ),
      screens: [
        textScreen({
          type: 'text-highlighter',
          id: 'quim-u6-l1-s1',
          subject: 'quimica',
          contextLabel: 'Química · Hibridación sp³',
          instruction:
            'Toca la descripción del carbono sp³.',
          selectionMode: 'single',
          defaultWrongFeedback:
            'Esa descripción corresponde a sp² (trigonal) o sp (lineal). sp³ es tetraédrico 109.5°.',
          successExplanation:
            '¡Correcto! Carbono sp³: 4 orbitales híbridos, geometría tetraédrica, ángulo 109.5°, 4 enlaces σ (alcano).',
          tokens: [
            t('t1', 'Carbono'),
            t('t2', 'sp³:'),
            t('t3', 'tetraédrico,', true),
            t('t4', '109.5°', true),
            t('t5', '4 enlaces σ.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'quim-u6-l1-s2',
          subject: 'quimica',
          contextLabel: 'Química · Familias de hidrocarburos',
          instruction:
            'Clasifica cada hidrocarburo según su familia.',
          successExplanation:
            '¡Excelente! Alcanos: solo σ, CₙH₂ₙ₊₂. Alquenos: 1 C=C, CₙH₂ₙ. Alquinos: 1 C≡C, CₙH₂ₙ₋₂. Aromáticos: benceno/derivados.',
          buckets: [
            { id: 'b1', title: 'Alcano', subtitle: 'Saturado, CₙH₂ₙ₊₂' },
            { id: 'b2', title: 'Alqueno', subtitle: '1 doble enlace, CₙH₂ₙ' },
            { id: 'b3', title: 'Alquino', subtitle: '1 triple enlace, CₙH₂ₙ₋₂' },
            { id: 'b4', title: 'Aromático', subtitle: 'Benceno/derivados' },
          ],
          items: [
            item('i1', 'Metano (CH₄)', 'b1', 'Alcano más simple.'),
            item('i2', 'Eteno (C₂H₄)', 'b2', 'Alqueno más simple (CH₂=CH₂).'),
            item('i3', 'Etino (C₂H₂)', 'b3', 'Alquino más simple (HC≡CH).'),
            item('i4', 'Benceno (C₆H₆)', 'b4', 'Aromático por excelencia.'),
            item('i5', 'Ciclohexano (C₆H₁₂)', 'b1', 'Cicloalcano saturado (CₙH₂ₙ).'),
            item('i6', 'Propeno (C₃H₆)', 'b2', 'Alqueno de 3 carbonos.'),
          ],
        }),
        textScreen({
          type: 'text-highlighter',
          id: 'quim-u6-l1-s3',
          subject: 'quimica',
          contextLabel: 'Química · Resonancia en benceno',
          instruction:
            'Toca la idea clave de la resonancia en benceno.',
          selectionMode: 'single',
          defaultWrongFeedback:
            'Esa no describe la resonancia. Los enlaces NO son fijos; hay deslocalización de electrones π.',
          successExplanation:
            '¡Correcto! En benceno, los 6 electrones π están deslocalizados sobre todo el anillo; los enlaces C-C son equivalentes (orden 1.5).',
          tokens: [
            t('t1', 'Benceno:'),
            t('t2', '6 electrones π'),
            t('t3', 'deslocalizados', true),
            t('t4', 'sobre el anillo;'),
            t('t5', 'enlaces equivalentes', true),
            t('t6', '(orden 1.5).'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'quim-u6-l1-s4',
          subject: 'quimica',
          contextLabel: 'Química · Isomería en hidrocarburos',
          instruction:
            'Clasifica cada par de isómeros según el tipo de isomería.',
          successExplanation:
            '¡Bien! Cadena: distinto esqueleto. Posición: mismo esqueleto, distinto locante. Geométrica: cis/trans en doble enlace. Funcional: distinta función (no en hidrocarburos puros).',
          buckets: [
            { id: 'b1', title: 'Cadena', subtitle: 'Esqueleto distinto' },
            { id: 'b2', title: 'Posición', subtitle: 'Mismo esqueleto, locante distinto' },
            { id: 'b3', title: 'Geométrica (cis/trans)', subtitle: 'Doble enlace rígido' },
          ],
          items: [
            item('i1', 'n-butano vs isobutano (2-metilpropano)', 'b1', 'Esqueleto lineal vs ramificado.'),
            item('i2', '1-buteno vs 2-buteno', 'b2', 'Doble enlace en C-1 vs C-2.'),
            item('i3', 'cis-2-buteno vs trans-2-buteno', 'b3', 'Misma conectividad, distinta disposición espacial.'),
            item('i4', 'n-pentano vs 2-metilbutano', 'b1', 'Cadena lineal vs ramificada.'),
            item('i5', '1-pentino vs 2-pentino', 'b2', 'Triple enlace en C-1 vs C-2.'),
            item('i6', 'cis-3-hexeno vs trans-3-hexeno', 'b3', 'Geométrica en doble enlace interno.'),
          ],
        }),
      ],
    },
    {
      id: 'quim-u6-l2',
      subject: 'quimica',
      order: 12,
      title: 'Grupos funcionales orgánicos e isomería estructural',
      subtitle:
        'Alcoholes, éteres, aldehídos, cetonas, ácidos carboxílicos, ésteres, aminas, amidas; isomería de cadena, posición, función, metamería y tautómera.',
      unit: 'Unidad 6 · Química del carbono (Enfoque Área 2 UNAM)',
      minutes: 24,
      xp: 100,
      free: false,
      visual: 'concept',
      objectives: [
        'Identificar la estructura y nomenclatura de los 8 grupos funcionales principales.',
        'Distinguir isomería de cadena, posición, función, metamería y tautómera.',
        'Reconocer reacciones características: oxidación de alcoholes, hidrólisis de ésteres, formación de amidas.',
      ],
      concept: {
        title: 'La diversidad de la química orgánica: funciones y esqueletos',
        body: 'Grupos funcionales: Alcohol (–OH), Éter (–O–), Aldehído (–CHO), Cetona (–CO–), Ácido carboxílico (–COOH), Éster (–COOR), Amina (–NH₂, –NHR, –NR₂), Amida (–CONH₂). Nomenclatura: sufijos -ol, -al, -ona, -oico, -oato, -amina, -amida; éter = alcoxi-alcano. Reacciones: Alcohol 1° → [O] → Aldehído → [O] → Ácido; Alcohol 2° → [O] → Cetona; Alcohol 3° no se oxida suave. Éster + H₂O (H⁺/OH⁻) → Ácido + Alcohol (hidrólisis). Amida: ácido + amina → amida + H₂O (condensación). Isomería: Cadena (esqueleto), Posición (locante), Función (distinto grupo funcional), Metamería (distinta distribución C en éteres/aminas), Tautómera (equilibrio rápido, ej. ceto-enol).',
        examples: [
          {
            tex: String.raw`\text{CH}_3\text{CH}_2\text{OH} \xrightarrow{[O]} \text{CH}_3\text{CHO} \xrightarrow{[O]} \text{CH}_3\text{COOH}`,
            caption: 'Oxidación sucesiva: alcohol 1° → aldehído → ácido carboxílico.',
          },
          {
            tex: String.raw`\text{R-COOR'} + \text{H}_2\text{O} \xrightarrow{\text{H}^+/\text{OH}^-} \text{R-COOH} + \text{R'OH} \quad (\text{hidrólisis de éster})`,
            caption: 'Hidrólisis ácida o básica (saponificación) de éster.',
          },
        ],
      },
      guided: [
        guided(
          'u6l2-g1',
          'Paso 1 · Grupo funcional aldehído',
          'El grupo funcional de los aldehídos es…',
          ['–CHO', '–CO–', '–COOH', '–OH'],
          0,
          [
            '¡Correcto! Aldehído: –CHO (carbonilo con al menos un H). Cetona: –CO– (carbonilo con dos C).',
            '–CO– es cetona (carbonilo interno).',
            '–COOH es ácido carboxílico.',
            '–OH es alcohol.',
          ],
        ),
        guided(
          'u6l2-g2',
          'Paso 2 · Oxidación de alcoholes',
          'Un alcohol secundario (2°) al oxidarse suavemente forma…',
          ['Cetona', 'Aldehído', 'Ácido carboxílico', 'No reacciona'],
          0,
          [
            '¡Correcto! 2°: –CH(OH)– → –CO– (cetona). 1°: –CH₂OH → –CHO → –COOH. 3°: sin H en C–OH → no oxida.',
            'Aldehído sale de alcohol 1° (oxidación suave).',
            'Ácido sale de alcohol 1° (oxidación fuerte) o de aldehído.',
            '3° no oxida; 2° sí.',
          ],
        ),
        guided(
          'u6l2-g3',
          'Paso 3 · Tautomeria ceto-enol',
          String.raw`La tautomeria ceto-enol implica equilibrio entre…`,
          ['Cetona (C=O) y enol (C=C–OH)', 'Aldehído y alcohol', 'Ácido y éster', 'Amina y amida'],
          0,
          [
            '¡Correcto! Ceto: –CO–; Enol: –C=C–OH. Migración de H y desplazamiento de doble enlace.',
            'Aldehído/alcohol no son pares tautoméricos típicos.',
            'Ácido/éster son funciones distintas, no tautómeros.',
            'Amina/amida tienen N, no O en el grupo funcional.',
          ],
        ),
      ],
      practice: [
        {
          id: 'quim-u6-l2-p1',
          subject: 'quimica',
          topic: 'Identificación de grupo funcional',
          prompt: String.raw`La fórmula $\text{CH}_3\text{COOCH}_2\text{CH}_3$ corresponde a un…`,
          options: ['Éster', 'Ácido carboxílico', 'Éter', 'Cetona'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! –COO– (carbonilo + éter) = éster. Nombre: etanoato de etilo (acetato de etilo).',
            'Ácido sería CH₃COOH (–COOH libre).',
            'Éter sería CH₃–O–CH₂CH₃ (sin carbonilo).',
            'Cetona tendría –CO– entre dos carbonos (CH₃COCH₃).'],
          explanation: 'CH₃COOCH₂CH₃: acilo CH₃CO– + alcoxi –OCH₂CH₃ → éster (etanoato de etilo).'
        },
        {
          id: 'quim-u6-l2-p2',
          subject: 'quimica',
          topic: 'Hidrólisis de éster',
          prompt: String.raw`La hidrólisis básica (saponificación) de un éster produce…`,
          options: ['Carboxilato (sal) + alcohol', 'Ácido carboxílico + alcohol', 'Aldehído + alcohol', 'Cetona + agua'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! Éster + OH⁻ → carboxilato (RCOO⁻) + alcohol (R\'OH). Es irreversible (equilibrio desplazado).',
            'Ácido + alcohol es hidrólisis ÁCIDA (reversible).',
            'Aldehído no se forma en hidrólisis de éster.',
            'Cetona + agua no es producto de hidrólisis de éster.'],
          explanation: 'Saponificación: RCOOR\' + NaOH → RCOONa + R\'OH. Base consume el ácido formado → equilibrio hacia productos.'
        },
        {
          id: 'quim-u6-l2-p3',
          subject: 'quimica',
          topic: 'Isomería de función',
          prompt: String.raw`$\text{CH}_3\text{CH}_2\text{CHO}$ (propanal) y $\text{CH}_3\text{COCH}_3$ (acetona) son isómeros de…`,
          options: ['Función', 'Cadena', 'Posición', 'Metamería'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! Mismo C₃H₆O, distinto grupo funcional: aldehído (–CHO) vs cetona (–CO–).',
            'Cadena: mismo esqueleto de 3C.',
            'Posición: requeriría mismo grupo funcional en distinta posición.',
            'Metamería: aplica a éteres/aminas (distinta distribución C a lados de heteroátomo).'],
          explanation: 'Isomería de función: misma fórmula molecular, distinto grupo funcional. Propanal (aldehído) vs acetona (cetona).'
        },
      ],
      challenge: challenge(
        'quim-u6-l2-r1',
        'Oxidación selectiva · Trampa UNAM',
        String.raw`Se oxida $\text{CH}_3\text{CH(OH)CH}_3$ (isopropanol) con $\text{KMnO}_4$ diluido en frío. ¿Cuál es el producto principal?`,
        ['Acetona (propanona)', 'Ácido acético', 'Propano', 'No reacciona'],
        0,
        [
          '¡Correcto! Isopropanol = alcohol 2° (–CH(OH)–). Oxidación suave → cetona (acetona).',
          'Ácido acético requeriría romper cadena C-C (oxidación fuerte/ruptura).',
          'Propano sería reducción, no oxidación.',
          'Alcohol 2° SÍ reacciona con KMnO₄ suave; solo 3° no reacciona.',
        ],
        'Isopropanol (CH₃–CH(OH)–CH₃) es alcohol SECUNDARIO. Oxidación suave (KMnO₄ frío, PCC, etc.) → cetona (CH₃–CO–CH₃ = acetona). Alcohol 1° → aldehído (suave) → ácido (fuerte). Alcohol 3° → no oxida (sin H en C–OH).',
        'Trampa UNAM: identificar el GRADO del alcohol (1°, 2°, 3°) ANTES de predecir producto. 2° → cetona SIEMPRE (no da ácido ni aldehído).'
      ),
      screens: [
        textScreen({
          type: 'text-highlighter',
          id: 'quim-u6-l2-s1',
          subject: 'quimica',
          contextLabel: 'Química · Grupo carbonilo',
          instruction:
            'Toca la diferencia estructural entre aldehído y cetona.',
          selectionMode: 'multiple',
          defaultWrongFeedback:
            'Esa no es la diferencia. Ambos tienen C=O; la diferencia es qué sustituyentes tiene el carbono carbonilo.',
          successExplanation:
            '¡Correcto! Aldehído: carbonilo con al menos 1 H (–CHO). Cetona: carbonilo con 2 carbonos (–CO–).',
          tokens: [
            t('t1', 'Aldehído:'),
            t('t2', '–CHO', true),
            t('t3', '(C=O con H);'),
            t('t4', 'Cetona:'),
            t('t5', '–CO–', true),
            t('t6', '(C=O con 2 C).'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'quim-u6-l2-s2',
          subject: 'quimica',
          contextLabel: 'Química · Grupos funcionales oxigenados',
          instruction:
            'Clasifica cada compuesto según su grupo funcional.',
          successExplanation:
            '¡Excelente! Alcohol –OH; Éter –O–; Aldehído –CHO; Cetona –CO–; Ácido –COOH; Éster –COOR.',
          buckets: [
            { id: 'b1', title: 'Alcohol', subtitle: '–OH' },
            { id: 'b2', title: 'Éter', subtitle: '–O–' },
            { id: 'b3', title: 'Aldehído', subtitle: '–CHO' },
            { id: 'b4', title: 'Cetona', subtitle: '–CO–' },
            { id: 'b5', title: 'Ácido carboxílico', subtitle: '–COOH' },
            { id: 'b6', title: 'Éster', subtitle: '–COOR' },
          ],
          items: [
            item('i1', 'Etanol (CH₃CH₂OH)', 'b1', '–OH en carbono sp³.'),
            item('i2', 'Éter dimetílico (CH₃OCH₃)', 'b2', '–O– entre dos alquilos.'),
            item('i3', 'Formaldehído (HCHO)', 'b3', '–CHO (aldehído más simple).'),
            item('i4', 'Acetona (CH₃COCH₃)', 'b4', '–CO– (cetona simétrica).'),
            item('i5', 'Ácido acético (CH₃COOH)', 'b5', 'Presenta el grupo carboxilo –COOH.'),
            item('i6', 'Acetato de etilo (CH₃COOCH₂CH₃)', 'b6', '–COO– (éster).'),
          ],
        }),
        textScreen({
          type: 'text-highlighter',
          id: 'quim-u6-l2-s3',
          subject: 'quimica',
          contextLabel: 'Química · Isomería tautomérica',
          instruction:
            'Toca los dos tautómeros en el equilibrio ceto-enol.',
          selectionMode: 'multiple',
          defaultWrongFeedback:
            'Ese no es un par tautomérico ceto-enol. Busca cetona (C=O) y enol (C=C–OH).',
          successExplanation:
            '¡Correcto! Ceto: –CO–; Enol: –C=C–OH. Equilibrio rápido, migración de H α al carbonilo.',
          tokens: [
            t('t1', 'Tautomeria'),
            t('t2', 'ceto-enol:'),
            t('t3', 'Cetona (–CO–)', true),
            t('t4', '⇌'),
            t('t5', 'Enol (–C=C–OH)', true),
            t('t6', '.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'quim-u6-l2-s4',
          subject: 'quimica',
          contextLabel: 'Química · Tipos de isomería estructural',
          instruction:
            'Clasifica cada par de isómeros según el tipo de isomería.',
          successExplanation:
            '¡Bien! Cadena: esqueleto. Posición: locante. Función: grupo funcional. Metamería: distribución C en éteres/aminas. Tautomeria: equilibrio ceto-enol.',
          buckets: [
            { id: 'b1', title: 'Cadena', subtitle: 'Esqueleto carbónico' },
            { id: 'b2', title: 'Posición', subtitle: 'Locante de función' },
            { id: 'b3', title: 'Función', subtitle: 'Grupo funcional distinto' },
            { id: 'b4', title: 'Metamería', subtitle: 'Distribución C en éter/amina' },
            { id: 'b5', title: 'Tautomeria', subtitle: 'Equilibrio ceto-enol' },
          ],
          items: [
            item('i1', 'n-pentano vs 2-metilbutano', 'b1', 'Cadena lineal vs ramificada.'),
            item('i2', '1-cloropropano vs 2-cloropropano', 'b2', 'Cl en C-1 vs C-2.'),
            item('i3', 'Propanal (aldehído) vs acetona (cetona)', 'b3', '–CHO vs –CO–; misma C₃H₆O.'),
            item('i4', 'Éter metilpropílico vs éter dietílico', 'b4', 'Distinta distribución C a lados del O.'),
            item('i5', 'Acetona ⇌ prop-1-en-2-ol', 'b5', 'Ceto (CH₃COCH₃) ⇌ Enol (CH₂=C(OH)CH₃).'),
            item('i6', '2-metil-1-propanol vs 2-metil-2-propanol', 'b2', '–OH en C-1 vs C-2 (misma cadena).'),
          ],
        }),
      ],
    },
  ],
};