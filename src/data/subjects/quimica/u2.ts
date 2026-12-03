import type { CurriculumUnit } from '../../../types/curriculum';
import { challenge, guided, item, sorterScreen, t, textScreen } from './shared';

export const UNIT: CurriculumUnit = {
  id: 'quim-u2',
  subject: 'quimica',
  order: 2,
  title: 'Unidad 2 · Agua',
  description:
    'Propiedades del agua, ácidos y bases, pH, disoluciones, concentraciones y contaminación.',
  lessons: [
    {
      id: 'quim-u2-l1',
      subject: 'quimica',
      order: 3,
      title: 'Propiedades del agua, ácidos, bases y escala de pH',
      subtitle:
        'Geometría angular, enlaces H, electrolitos, teorías ácido-base y cálculo de pH.',
      unit: 'Unidad 2 · Agua',
      minutes: 20,
      xp: 80,
      free: false,
      visual: 'concept',
      objectives: [
        'Explicar las propiedades anómalas del agua por su geometría y puentes de hidrógeno.',
        'Clasificar sustancias como ácidos/bases según Arrhenius, Brønsted-Lowry y Lewis.',
        'Calcular pH y pOH de soluciones fuertes y débiles.',
      ],
      concept: {
        title: 'El agua: disolvente universal y protagonista del equilibrio ácido-base',
        body: 'El agua es angular (104.5°), polar, forma puentes de hidrógeno: punto de ebullición anómalo (100°C), densidad máxima a 4°C, alto calor específico. Ácidos y bases: Arrhenius (H⁺/OH⁻ en agua), Brønsted (donan/aceptan H⁺), Lewis (aceptan/donan par electrónico). Escala pH = −log[H⁺]; pOH = −log[OH⁻]; pH + pOH = 14 (25°C). Electrolitos fuertes se disocian totalmente; débiles, parcialmente.',
        examples: [
          {
            tex: String.raw`\text{HCl} \to \text{H}^+ + \text{Cl}^- \quad (\text{fuerte}),\qquad \text{CH}_3\text{COOH} \rightleftharpoons \text{H}^+ + \text{CH}_3\text{COO}^- \quad (\text{débil})`,
            caption: 'Disociación completa vs. equilibrio de ácido débil.',
          },
          {
            tex: String.raw`\text{pH} = -\log[0.01] = 2,\qquad \text{pOH} = 14 - 2 = 12`,
            caption: 'Cálculo directo de pH y pOH.',
          },
        ],
      },
      guided: [
        guided(
          'u2l1-g1',
          'Paso 1 · Geometría del agua',
          'El ángulo H–O–H en la molécula de agua es aproximadamente…',
          ['104.5°', '180°', '120°', '90°'],
          0,
          [
            '¡Correcto! Geometría angular (bent) por dos pares libres en el oxígeno.',
            '180° sería lineal (ej. CO₂); el agua tiene pares libres que repelen.',
            '120° es trigonal plano (ej. BF₃); el agua tiene 4 dominios electrónicos.',
            '90° es muy agudo; la repulsión de pares libres abre el ángulo a 104.5°.',
          ],
        ),
        guided(
          'u2l1-g2',
          'Paso 2 · Teorías ácido-base',
          'Según Brønsted-Lowry, una base es…',
          ['Aceptadora de protones (H⁺)', 'Donadora de protones', 'Productora de OH⁻ en agua', 'Aceptadora de par electrónico'],
          0,
          [
            '¡Correcto! Brønsted: ácido dona H⁺, base acepta H⁺.',
            'Donadora de protones es la definición de ácido Brønsted.',
            'Productora de OH⁻ es Arrhenius, no Brønsted.',
            'Aceptadora de par electrónico es base de Lewis.',
          ],
        ),
        guided(
          'u2l1-g3',
          'Paso 3 · Cálculo de pH',
          String.raw`¿Cuál es el pH de una solución 0.001 M de HCl (ácido fuerte)?`,
          ['3', '11', '−3', '0.001'],
          0,
          [
            '¡Correcto! HCl → H⁺ + Cl⁻; [H⁺] = 0.001 = 10⁻³ M; pH = −log(10⁻³) = 3.',
            'pH = 11 sería una base fuerte 0.001 M.',
            'El pH no es negativo para concentraciones < 1 M.',
            '0.001 es la concentración, no el pH.',
          ],
        ),
      ],
      practice: [
        {
          id: 'quim-u2-l1-p1',
          subject: 'quimica',
          topic: 'Puentes de hidrógeno',
          prompt: '¿Cuál propiedad del agua NO se explica principalmente por puentes de hidrógeno?',
          options: [
            'Alta tensión superficial',
            'Densidad máxima a 4°C',
            'Polaridad de la molécula',
            'Alto calor específico',
          ],
          correctIndex: 2,
          optionFeedback: [
            'La tensión superficial alta sí es por puentes H en la superficie.',
            'La anomalía de densidad a 4°C se debe a la red de puentes H.',
            '¡Correcto! La polaridad viene de la geometría angular y la diferencia de electronegatividad O-H, no de los puentes H intermoleculares.',
            'El alto calor específico requiere romper puentes H para aumentar temperatura.',
          ],
          explanation:
            'La polaridad es propiedad intramolecular (enlace O-H); los puentes H son intermoleculares y explican tensión superficial, calor específico, anomalía de densidad, etc.',
        },
        {
          id: 'quim-u2-l1-p2',
          subject: 'quimica',
          topic: 'pH de base fuerte',
          prompt: String.raw`¿Cuál es el pH de 0.01 M NaOH?`,
          options: ['12', '2', '7', '14'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! [OH⁻] = 0.01 = 10⁻²; pOH = 2; pH = 14 − 2 = 12.',
            'pH = 2 sería un ácido fuerte 0.01 M.',
            'pH = 7 es neutro, no básico.',
            'pH = 14 sería [OH⁻] = 1 M, no 0.01 M.',
          ],
          explanation:
            'NaOH → Na⁺ + OH⁻; [OH⁻] = 0.01 M; pOH = −log(0.01) = 2; pH = 14 − pOH = 12.',
        },
        {
          id: 'quim-u2-l1-p3',
          subject: 'quimica',
          topic: 'Ácido débil',
          prompt: String.raw`El ácido acético ($\text{CH}_3\text{COOH}$, $K_a = 1.8 \times 10^{-5}$) 0.1 M tiene pH aproximado…`,
          options: ['2.9', '1.0', '7.0', '13'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! [H⁺] ≈ √(Kₐ·C) = √(1.8×10⁻⁵ × 0.1) ≈ 1.34×10⁻³; pH ≈ 2.87 ≈ 2.9.',
            'pH = 1 sería un ácido fuerte 0.1 M; el acético es débil.',
            'pH = 7 es neutro; el acético acidifica la solución.',
            'pH = 13 es fuertemente básico; incorrecto para un ácido.',
          ],
          explanation:
            'Para ácido débil: [H⁺] ≈ √(Kₐ·C) = √(1.8×10⁻⁵ × 0.1) = √(1.8×10⁻⁶) ≈ 1.34×10⁻³ M; pH = −log(1.34×10⁻³) ≈ 2.87.',
        },
      ],
      challenge: challenge(
        'quim-u2-l1-r1',
        'Autoionización del agua · Trampa UNAM',
        String.raw`A 25°C, el producto iónico del agua $K_w = [\text{H}^+][\text{OH}^-] = 1.0 \times 10^{-14}$. Si $[\text{H}^+] = 2.0 \times 10^{-3}\ \text{M}$, ¿cuál es $[\text{OH}^-]$?`,
        [
          String.raw`$5.0 \times 10^{-12}\ \text{M}$`,
          String.raw`$2.0 \times 10^{-11}\ \text{M}$`,
          String.raw`$5.0 \times 10^{-11}\ \text{M}$`,
          String.raw`$2.0 \times 10^{-3}\ \text{M}$`,
        ],
        0,
        [
          String.raw`¡Correcto! $[\text{OH}^-] = K_w / [\text{H}^+] = 10^{-14} / (2\times10^{-3}) = 5\times10^{-12}\ \text{M}$.`,
          String.raw`$2\times10^{-11}$ sale de dividir $10^{-14}$ entre $0.5\times10^{-3}$ (mal decimal).`,
          String.raw`$5\times10^{-11}$ usa $K_w = 10^{-13}$ en vez de $10^{-14}$.`,
          String.raw`Confunde $[\text{OH}^-]$ con $[\text{H}^+]$; en solución ácida $[\text{OH}^-] \ll [\text{H}^+]$.`,
        ],
        String.raw`En solución acuosa a 25°C: $[\text{H}^+][\text{OH}^-] = 10^{-14}$. Despeja $[\text{OH}^-] = 10^{-14} / [\text{H}^+]$.`,
        String.raw`Trampa UNAM: recuerda que $K_w$ es CONSTANTE a temperatura fija. Si sube $[\text{H}^+]$, $[\text{OH}^-]$ debe bajar proporcionalmente.`,
      ),
      screens: [
        textScreen({
          type: 'text-highlighter',
          id: 'quim-u2-l1-s1',
          subject: 'quimica',
          contextLabel: 'Química · Teoría de Lewis',
          instruction:
            'Toca la definición de base de Lewis.',
          selectionMode: 'single',
          defaultWrongFeedback:
            'Esa definición corresponde a Arrhenius o Brønsted. Lewis define base como dadora de par electrónico.',
          successExplanation:
            '¡Correcto! Según Lewis, una base es una especie que dona un par de electrones; un ácido lo acepta.',
          tokens: [
            t('t1', 'Según'),
            t('t2', 'Lewis,'),
            t('t3', 'una'),
            t('t4', 'base'),
            t('t5', 'es'),
            t('t6', 'donadora de par electrónico', true),
            t('t7', '.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'quim-u2-l1-s2',
          subject: 'quimica',
          contextLabel: 'Química · Electrolitos',
          instruction:
            'Clasifica cada sustancia como electrolito fuerte, débil o no electrolito.',
          successExplanation:
            '¡Excelente! Fuertes: sales solubles, ácidos/bases fuertes. Débiles: ácidos/bases débiles. No electrolitos: covalentes que no ionizan.',
          buckets: [
            { id: 'b1', title: 'Fuerte', subtitle: 'Disociación completa' },
            { id: 'b2', title: 'Débil', subtitle: 'Disociación parcial' },
            { id: 'b3', title: 'No electrolito', subtitle: 'No ioniza' },
          ],
          items: [
            item('i1', 'NaCl', 'b1', 'Sal soluble → iones Na⁺ y Cl⁻ totales.'),
            item('i2', 'CH₃COOH', 'b2', 'Ácido débil, equilibrio con iones.'),
            item('i3', 'C₆H₁₂O₆ (glucosa)', 'b3', 'Covalente, no produce iones en agua.'),
            item('i4', 'HCl', 'b1', 'Ácido fuerte, 100% ionizado.'),
            item('i5', 'NH₃', 'b2', 'Base débil, equilibrio NH₃ + H₂O ⇌ NH₄⁺ + OH⁻.'),
            item('i6', 'CH₃OH (metanol)', 'b3', 'Alcohol, no ioniza en agua.'),
          ],
        }),
        textScreen({
          type: 'text-highlighter',
          id: 'quim-u2-l1-s3',
          subject: 'quimica',
          contextLabel: 'Química · pH + pOH',
          instruction:
            'Toca la relación entre pH y pOH a 25°C.',
          selectionMode: 'single',
          defaultWrongFeedback:
            'Esa no es la relación correcta. A 25°C, pH + pOH = 14 siempre.',
          successExplanation:
            '¡Correcto! A 25°C, Kw = 10⁻¹⁴ → pKw = 14 = pH + pOH.',
          tokens: [
            t('t1', 'A'),
            t('t2', '25°C,'),
            t('t3', 'pH'),
            t('t4', '+'),
            t('t5', 'pOH'),
            t('t6', '= 14', true),
            t('t7', '.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'quim-u2-l1-s4',
          subject: 'quimica',
          contextLabel: 'Química · Ácidos y bases conjugados',
          instruction:
            'Clasifica cada par como ácido/base conjugados según Brønsted.',
          successExplanation:
            '¡Bien! El ácido dona H⁺ y se convierte en su base conjugada; la base acepta H⁺ y se convierte en su ácido conjugado.',
          buckets: [
            { id: 'b1', title: 'Ácido → Base conjugada', subtitle: 'Pierde H⁺' },
            { id: 'b2', title: 'Base → Ácido conjugado', subtitle: 'Gana H⁺' },
          ],
          items: [
            item('i1', 'HCl / Cl⁻', 'b1', 'HCl dona H⁺ → Cl⁻ (base conjugada).'),
            item('i2', 'NH₃ / NH₄⁺', 'b2', 'NH₃ acepta H⁺ → NH₄⁺ (ácido conjugado).'),
            item('i3', 'H₂SO₄ / HSO₄⁻', 'b1', 'H₂SO₄ dona H⁺ → HSO₄⁻.'),
            item('i4', 'OH⁻ / H₂O', 'b2', 'OH⁻ acepta H⁺ → H₂O.'),
            item('i5', 'CH₃COOH / CH₃COO⁻', 'b1', 'Ácido acético dona H⁺ → acetato.'),
            item('i6', 'H₂O / H₃O⁺', 'b2', 'Agua acepta H⁺ → hidronio.'),
          ],
        }),
      ],
    },
    {
      id: 'quim-u2-l2',
      subject: 'quimica',
      order: 4,
      title: 'Disoluciones, concentración porcentual, molaridad y contaminación',
      subtitle:
        'Calcula % m/m, % v/v, M; convierte mL a L; identifica contaminantes del agua.',
      unit: 'Unidad 2 · Agua',
      minutes: 22,
      xp: 85,
      free: false,
      visual: 'concept',
      objectives: [
        'Calcular concentraciones porcentuales (m/m, v/v) y molaridad (M = n/V en L).',
        'Evitar la trampa de usar mL directamente en la fórmula de molaridad.',
        'Clasificar contaminantes físicos, químicos y biológicos del agua.',
      ],
      concept: {
        title: 'Concentración: la trampa de las unidades',
        body: 'Suelto + disolvente = disolución. % m/m = (g soluto / g disolución)×100; % v/v = (mL soluto / mL disolución)×100. Molaridad M = mol soluto / L disolución (¡ojo: volumen en LITROS!). 1 L = 1000 mL. Contaminantes: físicos (turbidez, temperatura), químicos (metales pesados, pesticidas, nutrientes N/P), biológicos (bacterias, virus, parásitos).',
        examples: [
          {
            tex: String.raw`M = \frac{0.5\ \text{mol}}{0.250\ \text{L}} = 2.0\ \text{M} \quad (\text{250 mL = 0.250 L})`,
            caption: 'Siempre convierte mL a L antes de dividir.',
          },
          {
            tex: String.raw`\%\ m/m = \frac{20\ \text{g NaCl}}{200\ \text{g disolución}}\times 100 = 10\%`,
            caption: 'La masa de la disolución incluye soluto + disolvente.',
          },
        ],
      },
      guided: [
        guided(
          'u2l2-g1',
          'Paso 1 · Molaridad con conversión',
          String.raw`Se disuelven 0.2 mol de $\text{KNO}_3$ en agua hasta completar 500 mL. ¿Cuál es la molaridad?`,
          ['0.4 M', '0.0004 M', '2.5 M', '0.1 M'],
          0,
          [
            '¡Correcto! V = 500 mL = 0.5 L; M = 0.2 / 0.5 = 0.4 M.',
            '0.0004 M sale de usar 500 mL directamente sin convertir a L (0.2/500).',
            '2.5 M invierte la división (0.5/0.2).',
            '0.1 M sería si el volumen fuera 2 L.',
          ],
        ),
        guided(
          'u2l2-g2',
          'Paso 2 · Porcentaje masa/masa',
          String.raw`Una disolución tiene 15 g de $\text{NaCl}$ en 135 g de agua. ¿Cuál es el % m/m?`,
          ['10%', '15%', '11.1%', '7.5%'],
          0,
          [
            '¡Correcto! Masa disolución = 15 + 135 = 150 g; % = (15/150)×100 = 10%.',
            '15% usa solo la masa del soluto como denominador.',
            '11.1% usa 135 g (masa del agua) como denominador, no la disolución total.',
            '7.5% divide mal (15/200).',
          ],
        ),
        guided(
          'u2l2-g3',
          'Paso 3 · Preparación de disolución',
          String.raw`¿Cuántos gramos de $\text{NaOH}$ (MM = 40 g/mol) se necesitan para 1 L de disolución 0.5 M?`,
          ['20 g', '40 g', '80 g', '200 g'],
          0,
          [
            '¡Correcto! n = M×V = 0.5×1 = 0.5 mol; m = n×MM = 0.5×40 = 20 g.',
            '40 g sería para 1 M, no 0.5 M.',
            '80 g sería para 2 M.',
            '200 g confunde molaridad con porcentaje.',
          ],
        ),
      ],
      practice: [
        {
          id: 'quim-u2-l2-p1',
          subject: 'quimica',
          topic: 'Molaridad trampa mL',
          prompt: String.raw`¿Cuál es la molaridad de una disolución con 0.1 mol de soluto en 250 mL?`,
          options: ['0.4 M', '0.0004 M', '2.5 M', '0.04 M'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! V = 0.250 L; M = 0.1 / 0.250 = 0.4 M.',
            '0.0004 M usa 250 mL sin convertir (0.1/250).',
            '2.5 M invierte la división (0.250/0.1).',
            '0.04 M divide entre 2.5 en lugar de 0.25.',
          ],
          explanation: 'M = n / V(L) = 0.1 mol / 0.250 L = 0.4 M. ¡Siempre convierte mL a L!',
        },
        {
          id: 'quim-u2-l2-p2',
          subject: 'quimica',
          topic: 'Porcentaje volumen/volumen',
          prompt: String.raw`Una disolución de alcohol al 40% v/v contiene 200 mL de alcohol. ¿Cuál es el volumen total de la disolución?`,
          options: ['500 mL', '80 mL', '240 mL', '50 mL'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! % v/v = (mL soluto / mL disolución)×100 → 40 = (200 / V)×100 → V = 500 mL.',
            '80 mL multiplica 200×0.4 (usa % como fracción sin despejar).',
            '240 mL suma 200 + 40 (confunde % con mL).',
            '50 mL divide 200/4.',
          ],
          explanation: '% v/v = (V_soluto / V_dis)×100 → 40 = (200/V)×100 → V = 200×100/40 = 500 mL.',
        },
        {
          id: 'quim-u2-l2-p3',
          subject: 'quimica',
          topic: 'Contaminantes del agua',
          prompt: 'La presencia de coliformes fecales en agua indica contaminación de tipo…',
          options: ['Biológica', 'Química', 'Física', 'Radiactiva'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! Coliformes fecales son bacterias indicadoras de contaminación biológica (heces).',
            'Química sería metales pesados, pesticidas, nitratos, etc.',
            'Física es turbidez, color, olor, temperatura anómala.',
            'Radiactiva implica isótopos radiactivos, no bacterias.',
          ],
          explanation: 'Los coliformes fecales (E. coli) son microorganismos indicadores de contaminación fecal/biológica.',
        },
      ],
      challenge: challenge(
        'quim-u2-l2-r1',
        'Molaridad con masa y volumen en mL · Trampa UNAM',
        String.raw`Se disuelven 5.85 g de $\text{NaCl}$ (MM = 58.5 g/mol) en agua y se lleva a 500 mL. ¿Cuál es la molaridad?`,
        ['0.2 M', '0.1 M', '2.0 M', '0.02 M'],
        0,
        [
          '¡Correcto! n = 5.85 / 58.5 = 0.1 mol; V = 500 mL = 0.5 L; M = 0.1 / 0.5 = 0.2 M.',
          '0.1 M olvida convertir 500 mL a 0.5 L (hace 0.1/0.5 pero cree que es 0.1).',
          '2.0 M usa V = 500 mL directo: 0.1/500 = 0.0002, o invierte mal.',
          '0.02 M divide 0.1 entre 5 (usa 500 como 5 L).',
        ],
        'Dos pasos: (1) moles = masa / MM = 5.85/58.5 = 0.1 mol. (2) M = n / V(L) = 0.1 / 0.5 = 0.2 M. La trampa clásica es olvidar dividir los mL entre 1000.',
        'Trampa UNAM: te dan masa y volumen en mL. Convierte TODO: g → mol (÷ MM), mL → L (÷ 1000).',
      ),
      screens: [
        textScreen({
          type: 'text-highlighter',
          id: 'quim-u2-l2-s1',
          subject: 'quimica',
          contextLabel: 'Química · Fórmula de molaridad',
          instruction:
            'Toca las dos magnitudes que se dividen para obtener la molaridad.',
          selectionMode: 'multiple',
          defaultWrongFeedback:
            'Esa magnitud no está en la fórmula M = n / V. Busca moles de soluto y volumen de disolución EN LITROS.',
          successExplanation:
            '¡Correcto! Molaridad = moles de soluto / litros de disolución. El volumen DEBE estar en litros.',
          tokens: [
            t('t1', 'Molaridad'),
            t('t2', 'M'),
            t('t3', '='),
            t('t4', 'moles de soluto', true),
            t('t5', '/'),
            t('t6', 'litros de disolución', true),
            t('t7', '.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'quim-u2-l2-s2',
          subject: 'quimica',
          contextLabel: 'Química · Tipos de concentración',
          instruction:
            'Clasifica cada fórmula según el tipo de concentración que representa.',
          successExplanation:
            '¡Excelente! % m/m usa masas; % v/v usa volúmenes; M usa moles y litros.',
          buckets: [
            { id: 'b1', title: '% m/m', subtitle: 'Masa soluto / masa disolución × 100' },
            { id: 'b2', title: '% v/v', subtitle: 'Volumen soluto / volumen disolución × 100' },
            { id: 'b3', title: 'Molaridad (M)', subtitle: 'Mol soluto / L disolución' },
          ],
          items: [
            item('i1', '(g soluto / g disolución) × 100', 'b1', 'Definición de % masa/masa.'),
            item('i2', '(mL soluto / mL disolución) × 100', 'b2', 'Definición de % volumen/volumen.'),
            item('i3', 'mol soluto / L disolución', 'b3', 'Definición de molaridad.'),
            item('i4', '20 g sal en 180 g agua → 10% m/m', 'b1', 'Usa masas de soluto y disolución.'),
            item('i5', '50 mL alcohol en 500 mL disolución → 10% v/v', 'b2', 'Usa volúmenes de soluto y disolución.'),
            item('i6', '0.5 mol en 0.25 L → 2 M', 'b3', 'Usa moles y litros.'),
          ],
        }),
        textScreen({
          type: 'text-highlighter',
          id: 'quim-u2-l2-s3',
          subject: 'quimica',
          contextLabel: 'Química · Contaminación química',
          instruction:
            'Toca dos ejemplos de contaminantes químicos del agua.',
          selectionMode: 'multiple',
          defaultWrongFeedback:
            'Ese no es un contaminante químico típico. Busca sustancias químicas disueltas (metales, nutrientes, orgánicos).',
          successExplanation:
            '¡Correcto! Metales pesados (Pb, Hg) y nutrientes (nitratos, fosfatos) son contaminantes químicos clásicos.',
          tokens: [
            t('t1', 'Contaminantes'),
            t('t2', 'químicos:'),
            t('t3', 'metales pesados', true),
            t('t4', ','),
            t('t5', 'nutrientes (N, P)', true),
            t('t6', ', pesticidas, solventes...'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'quim-u2-l2-s4',
          subject: 'quimica',
          contextLabel: 'Química · Clasificación de contaminantes',
          instruction:
            'Clasifica cada contaminante según su tipo.',
          successExplanation:
            '¡Bien! Físicos: alteran propiedades físicas. Químicos: sustancias tóxicas/nutrientes. Biológicos: microorganismos patógenos.',
          buckets: [
            { id: 'b1', title: 'Físico', subtitle: 'Turbidez, temperatura, color' },
            { id: 'b2', title: 'Químico', subtitle: 'Metales, nutrientes, orgánicos' },
            { id: 'b3', title: 'Biológico', subtitle: 'Bacterias, virus, parásitos' },
          ],
          items: [
            item('i1', 'Turbidez excesiva', 'b1', 'Materia en suspensión que nubla el agua.'),
            item('i2', 'Plomo (Pb) disuelto', 'b2', 'Metal pesado tóxico.'),
            item('i3', 'E. coli', 'b3', 'Bacteria indicadora de contaminación fecal.'),
            item('i4', 'Aumento de temperatura industrial', 'b1', 'Contaminación térmica.'),
            item('i5', 'Nitratos (NO₃⁻) de fertilizantes', 'b2', 'Nutriente que causa eutrofización.'),
            item('i6', 'Giardia (parásito)', 'b3', 'Protozoo patógeno transmitido por agua.'),
          ],
        }),
      ],
    },
  ],
};