import type { CurriculumUnit } from '../../../types/curriculum';
import { challenge, guided, item, sorterScreen, t, textScreen } from './shared';

export const UNIT: CurriculumUnit = {
  id: 'quim-u3',
  subject: 'quimica',
  order: 3,
  title: 'Unidad 3 · Aire',
  description:
    'Composición del aire, combustión, reacciones redox, ciclos biogeoquímicos y contaminación atmosférica.',
  lessons: [
    {
      id: 'quim-u3-l1',
      subject: 'quimica',
      order: 5,
      title: 'Composición del aire, combustión y reacciones redox',
      subtitle:
        'Porcentajes de gases, combustión completa/incompleta, números de oxidación y balanceo redox.',
      unit: 'Unidad 3 · Aire',
      minutes: 22,
      xp: 85,
      free: false,
      visual: 'concept',
      objectives: [
        'Identificar los componentes principales del aire y sus porcentajes.',
        'Diferenciar combustión completa (CO₂) de incompleta (CO, C).',
        'Asignar números de oxidación, identificar especie oxidada/reducida y balancear redox simple.',
      ],
      concept: {
        title: 'El aire y el fuego: oxidación en acción',
        body: 'Aire seco: N₂ ≈ 78%, O₂ ≈ 21%, Ar ≈ 0.9%, CO₂ ≈ 0.04%. Combustión: reacciona con O₂. Completa → CO₂ + H₂O (exceso O₂); incompleta → CO y/o C (hollín) + H₂O (déficit O₂). Redox: oxidación = pérdida e⁻ (sube N ox), reducción = ganancia e⁻ (baja N ox). Especie oxidada = agente reductor; especie reducida = agente oxidante. Balanceo por iones-electrón o cambio de N ox.',
        examples: [
          {
            tex: String.raw`\text{CH}_4 + 2\text{O}_2 \to \text{CO}_2 + 2\text{H}_2\text{O} \quad (\text{completa})`,
            caption: 'Metano + exceso oxígeno → dióxido de carbono.',
          },
          {
            tex: String.raw`\text{Zn} + \text{Cu}^{2+} \to \text{Zn}^{2+} + \text{Cu} \quad (\text{Zn: 0 a +2 ox; Cu: +2 a 0 red})`,
            caption: 'Zn se oxida (agente reductor), Cu²⁺ se reduce (agente oxidante).',
          },
        ],
      },
      guided: [
        guided(
          'u3l1-g1',
          'Paso 1 · Composición del aire',
          '¿Cuál es el gas mayoritario en el aire seco?',
          ['N₂ (≈78%)', 'O₂ (≈21%)', 'CO₂ (≈0.04%)', 'Ar (≈0.9%)'],
          0,
          [
            '¡Correcto! Nitrógeno ≈ 78% en volumen.',
            'Oxígeno es el segundo, ≈ 21%.',
            'CO₂ es traza, ≈ 0.04% (400 ppm).',
            'Argón ≈ 0.9%, tercer componente.',
          ],
        ),
        guided(
          'u3l1-g2',
          'Paso 2 · Combustión incompleta',
          String.raw`En la combustión incompleta de metano ($\text{CH}_4$) con poco oxígeno, ¿qué producto tóxico se forma?`,
          ['CO (monóxido de carbono)', 'CO₂', 'C (hollín)', 'H₂O'],
          0,
          [
            '¡Correcto! Falta O₂ → se forma CO (tóxico) en lugar de CO₂.',
            'CO₂ es producto de combustión completa.',
            'Hollín (C) también puede formarse, pero CO es el gas tóxico principal.',
            'H₂O se forma en ambas combustiones.',
          ],
        ),
        guided(
          'u3l1-g3',
          'Paso 3 · Números de oxidación',
          String.raw`En $\text{KMnO}_4$, ¿cuál es el número de oxidación del Mn? (K = +1, O = −2)`,
          ['+7', '+2', '+4', '−7'],
          0,
          [
            '¡Correcto! +1 + Mn + 4(−2) = 0 → Mn − 7 = 0 → Mn = +7.',
            '+2 ignora los 4 oxígenos.',
            '+4 sería MnO₂.',
            'El número de oxidación puede ser negativo, pero aquí Mn es +7.',
          ],
        ),
      ],
      practice: [
        {
          id: 'quim-u3-l1-p1',
          subject: 'quimica',
          topic: 'Agente oxidante/reductor',
          prompt: String.raw`En la reacción $\text{Zn} + \text{CuSO}_4 \to \text{ZnSO}_4 + \text{Cu}$, ¿cuál es el agente oxidante?`,
          options: ['Cu²⁺', 'Zn', 'SO₄²⁻', 'Cu'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! Cu²⁺ gana electrones (se reduce a Cu) → es el agente oxidante.',
            'Zn pierde electrones (se oxida) → es el agente reductor.',
            'SO₄²⁻ es ion espectador, no cambia N ox.',
            'Cu es el producto de reducción, no el agente oxidante.',
          ],
          explanation: 'Cu²⁺ + 2e⁻ → Cu (reducción). El agente oxidante es el que se reduce: Cu²⁺.',
        },
        {
          id: 'quim-u3-l1-p2',
          subject: 'quimica',
          topic: 'Balanceo redox simple',
          prompt: String.raw`Balancea por cambio de N ox: $\text{Fe} + \text{Cu}^{2+} \to \text{Fe}^{3+} + \text{Cu}$. ¿Cuál es el coeficiente de $\text{Cu}^{2+}$?`,
          options: ['3', '2', '1', '6'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! Fe: 0 → +3 (pierde 3 e⁻); Cu: +2 → 0 (gana 2 e⁻). MCD 6 e⁻: 2 Fe y 3 Cu²⁺. Coeficiente Cu²⁺ = 3.',
            '2 sería si Fe fuera +2, pero es +3.',
            '1 no balancea electrones.',
            '6 es el número de electrones transferidos, no el coeficiente.',
          ],
          explanation: 'Fe⁰ → Fe³⁺ + 3e⁻ (×2 = 6e⁻); Cu²⁺ + 2e⁻ → Cu⁰ (×3 = 6e⁻). 2Fe + 3Cu²⁺ → 2Fe³⁺ + 3Cu.',
        },
        {
          id: 'quim-u3-l1-p3',
          subject: 'quimica',
          topic: 'Especie oxidada',
          prompt: String.raw`En $\text{Cl}_2 + 2\text{Na} \to 2\text{NaCl}$, ¿qué especie se oxida?`,
          options: ['Na', 'Cl₂', 'NaCl', 'Cl⁻'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! Na: 0 → +1 (pierde e⁻) → se oxida. Es el agente reductor.',
            'Cl₂: 0 → −1 (gana e⁻) → se reduce. Es el agente oxidante.',
            'NaCl es el producto, no una especie reactiva.',
            'Cl⁻ es el producto de reducción del Cl₂.',
          ],
          explanation: 'Na⁰ → Na⁺ + e⁻ (oxidación). Cl₂⁰ + 2e⁻ → 2Cl⁻ (reducción). El Na se oxida.',
        },
      ],
      challenge: challenge(
        'quim-u3-l1-r1',
        'Trampa del agente oxidante · Trampa UNAM',
        String.raw`En la reacción $\text{MnO}_4^- + 5\text{Fe}^{2+} + 8\text{H}^+ \to \text{Mn}^{2+} + 5\text{Fe}^{3+} + 4\text{H}_2\text{O}$, ¿cuál es el agente oxidante?`,
        ['MnO₄⁻', 'Fe²⁺', 'H⁺', 'Mn²⁺'],
        0,
        [
          '¡Correcto! MnO₄⁻ (Mn +7) → Mn²⁺ (+2) gana 5 e⁻; se reduce → es el agente oxidante.',
          'Fe²⁺ → Fe³⁺ pierde e⁻; se oxida → es el agente reductor.',
          'H⁺ no cambia N ox (+1 en reactivos y productos); es medio ácido.',
          'Mn²⁺ es el producto de reducción, no el agente oxidante.',
        ],
        'El agente oxidante es el que SE REDUCE (gana electrones). Mn en MnO₄⁻ pasa de +7 a +2 en Mn²⁺: GANA 5 e⁻ → se reduce → MnO₄⁻ es el agente oxidante.',
        'Trampa UNAM: muchos confunden "el que se oxida" con "agente oxidante". El agente oxidante es el que OXIDA AL OTRO (y él se reduce).',
      ),
      screens: [
        textScreen({
          type: 'text-highlighter',
          id: 'quim-u3-l1-s1',
          subject: 'quimica',
          contextLabel: 'Química · Reglas de números de oxidación',
          instruction:
            'Toca las dos reglas fundamentales para asignar números de oxidación.',
          selectionMode: 'multiple',
          defaultWrongFeedback:
            'Esa no es una regla general. Recuerda: O = −2 (salvo peróxidos), H = +1 (salvo hidruros), suma = carga.',
          successExplanation:
            '¡Correcto! Oxígeno suele ser −2; hidrógeno +1; la suma de N ox = carga de la especie.',
          tokens: [
            t('t1', 'Reglas:'),
            t('t2', 'O = −2', true),
            t('t3', '(salvo peróxidos),'),
            t('t4', 'H = +1', true),
            t('t5', '(salvo hidruros),'),
            t('t6', 'suma = carga de la especie.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'quim-u3-l1-s2',
          subject: 'quimica',
          contextLabel: 'Química · Combustión',
          instruction:
            'Clasifica cada situación como combustión completa o incompleta.',
          successExplanation:
            '¡Excelente! Completa: exceso O₂ → CO₂. Incompleta: déficit O₂ → CO y/o C.',
          buckets: [
            { id: 'b1', title: 'Completa', subtitle: 'Exceso O₂ → CO₂' },
            { id: 'b2', title: 'Incompleta', subtitle: 'Déficit O₂ → CO / C' },
          ],
          items: [
            item('i1', 'Quema de gas natural en estufa bien ventilada', 'b1', 'Exceso de aire → CO₂.'),
            item('i1b', 'Motor de auto con mezcla rica (poco aire)', 'b2', 'Déficit O₂ → CO tóxico.'),
            item('i2', 'Vela con llama amarilla y humo', 'b2', 'Hollín (C) por falta de O₂.'),
            item('i3', 'Mechero Bunsen con llama azul', 'b1', 'Aire suficiente → CO₂.'),
            item('i4', 'Incendio en espacio cerrado', 'b2', 'O₂ se agota → CO y C.'),
            item('i5', 'Combustión de metano: CH₄ + 2O₂ → CO₂ + 2H₂O', 'b1', 'Estequiometría exacta con exceso O₂.'),
          ],
        }),
        textScreen({
          type: 'text-highlighter',
          id: 'quim-u3-l1-s3',
          subject: 'quimica',
          contextLabel: 'Química · Redox: oxidación y reducción',
          instruction:
            'Toca la definición de oxidación en términos de electrones.',
          selectionMode: 'single',
          defaultWrongFeedback:
            'Esa es la definición de reducción. Oxidación es PÉRDIDA de electrones.',
          successExplanation:
            '¡Correcto! Oxidación = pérdida de electrones (sube N ox). Reducción = ganancia de electrones (baja N ox).',
          tokens: [
            t('t1', 'Oxidación'),
            t('t2', '='),
            t('t3', 'pérdida de electrones', true),
            t('t4', '(sube N ox).'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'quim-u3-l1-s4',
          subject: 'quimica',
          contextLabel: 'Química · Agentes redox',
          instruction:
            'Clasifica cada especie según su papel en la reacción redox.',
          successExplanation:
            '¡Bien! El agente oxidante se reduce; el agente reductor se oxida. Espectador no cambia N ox.',
          buckets: [
            { id: 'b1', title: 'Agente oxidante', subtitle: 'Se reduce (gana e⁻)' },
            { id: 'b2', title: 'Agente reductor', subtitle: 'Se oxida (pierde e⁻)' },
            { id: 'b3', title: 'Espectador', subtitle: 'No cambia N ox' },
          ],
          items: [
            item('i1', 'MnO₄⁻ en medio ácido → Mn²⁺', 'b1', 'Mn +7 → +2 gana e⁻.'),
            item('i2', 'Fe²⁺ → Fe³⁺', 'b2', 'Fe +2 → +3 pierde e⁻.'),
            item('i3', 'SO₄²⁻ en muchas reacciones', 'b3', 'S +6 no cambia.'),
            item('i4', 'Cl₂ → 2Cl⁻', 'b1', 'Cl 0 → −1 gana e⁻.'),
            item('i5', 'Zn → Zn²⁺', 'b2', 'Zn 0 → +2 pierde e⁻.'),
            item('i6', 'K⁺ en solución', 'b3', 'K +1 no cambia.'),
          ],
        }),
      ],
    },
    {
      id: 'quim-u3-l2',
      subject: 'quimica',
      order: 6,
      title: 'Ciclos biogeoquímicos y contaminación atmosférica',
      subtitle:
        'Ciclos O, N, C; contaminantes primarios/secundarios; lluvia ácida; inversión térmica; efecto invernadero; capa de ozono.',
      unit: 'Unidad 3 · Aire',
      minutes: 22,
      xp: 90,
      free: false,
      visual: 'concept',
      objectives: [
        'Describir los ciclos del oxígeno, nitrógeno y carbono.',
        'Distinguir contaminantes primarios de secundarios y explicar lluvia ácida.',
        'Explicar inversión térmica, efecto invernadero y destrucción del ozono estratosférico.',
      ],
      concept: {
        title: 'La atmósfera en movimiento: ciclos y alteraciones',
        body: 'Ciclo O: fotosíntesis (productora) / respiración y combustión (consumidoras). Ciclo N: fijación (bacterias/rayos) → amonio → nitritos → nitratos → asimilación → desnitrificación (N₂). Ciclo C: fotosíntesis (CO₂ → orgánicos) / respiración, descomposición, combustión (orgánicos → CO₂). Contaminantes primarios: emitidos directo (CO, SO₂, NOx, partículas). Secundarios: formados en atmósfera (O₃, H₂SO₄, HNO₃, PAN). Lluvia ácida: SO₂/NOx + H₂O → H₂SO₄/HNO₃. Inversión térmica: capa caliente sobre fría atrapa contaminantes. Efecto invernadero: gases (CO₂, CH₄, N₂O, vapor H₂O) atrapan radiación IR. Ozono estratosférico: CFCs liberan Cl· que cataliza O₃ → O₂.',
        examples: [
          {
            tex: String.raw`\text{SO}_2 + \text{H}_2\text{O} \to \text{H}_2\text{SO}_3 \xrightarrow{\text{O}_2} \text{H}_2\text{SO}_4 \quad (\text{lluvia ácida})`,
            caption: 'Dióxido de azufre → ácido sulfuroso → ácido sulfúrico.',
          },
          {
            tex: String.raw`\text{Cl}\cdot + \text{O}_3 \to \text{ClO}\cdot + \text{O}_2;\quad \text{ClO}\cdot + \text{O} \to \text{Cl}\cdot + \text{O}_2 \quad (\text{ciclo catalítico Cl})`,
            caption: 'Cloro cataliza destrucción de ozono sin consumirse.',
          },
        ],
      },
      guided: [
        guided(
          'u3l2-g1',
          'Paso 1 · Ciclo del nitrógeno',
          'La conversión de N₂ atmosférico a amonio (NH₄⁺) utilizable por plantas se llama…',
          ['Fijación del nitrógeno', 'Nitrificación', 'Desnitrificación', 'Ammonificación'],
          0,
          [
            '¡Correcto! Fijación: N₂ → NH₃/NH₄⁺ (bacterias fijadoras o rayos).',
            'Nitrificación: NH₄⁺ → NO₂⁻ → NO₃⁻ (bacterias nitrificantes).',
            'Desnitrificación: NO₃⁻ → N₂ (bacterias desnitrificantes, anaerobias).',
            'Ammonificación: materia orgánica → NH₄⁺ (descomponedores).',
          ],
        ),
        guided(
          'u3l2-g2',
          'Paso 2 · Lluvia ácida',
          String.raw`Los óxidos que forman lluvia ácida son principalmente…`,
          ['SO₂ y NOx', 'CO₂ y CH₄', 'O₃ y CO', 'CFCs y halones'],
          0,
          [
            '¡Correcto! SO₂ → H₂SO₄; NOx → HNO₃. Ambos acidifican la lluvia.',
            'CO₂ y CH₄ son gases de efecto invernadero, no causan lluvia ácida significativa.',
            'O₃ y CO son contaminantes fotoquímicos, no formadores de lluvia ácida.',
            'CFCs destruyen ozono estratosférico, no acidifican lluvia.',
          ],
        ),
        guided(
          'u3l2-g3',
          'Paso 3 · Capa de ozono',
          '¿Qué radical libre cataliza la destrucción del ozono estratosférico?',
          ['Cloro (Cl·)', 'Hidroxilo (OH·)', 'Carbono (C·)', 'Nitrógeno (N·)'],
          0,
          [
            '¡Correcto! Los CFCs liberan Cl· por fotólisis UV; Cl· cataliza O₃ → O₂ cíclicamente.',
            'OH· participa en química troposférica, no es el principal destruidor de ozono estratosférico.',
            'C· no es estable como radical libre en atmósfera.',
            'N· (NOx) puede afectar ozono, pero el mecanismo clásico de "agujero" es por Cl· de CFCs.',
          ],
        ),
      ],
      practice: [
        {
          id: 'quim-u3-l2-p1',
          subject: 'quimica',
          topic: 'Contaminantes primarios vs secundarios',
          prompt: 'El ozono troposférico (O₃) es un contaminante…',
          options: ['Secundario', 'Primario', 'Natural exclusivamente', 'Inerte'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! O₃ no se emite directo; se forma por reacciones de NOx y COV con luz solar.',
            'Primarios se emiten directo (ej. CO, SO₂, partículas).',
            'Aunque hay ozono natural estratosférico, el troposférico es secundario antropogénico.',
            'O₃ es muy reactivo, no inerte.',
          ],
          explanation: 'O₃ troposférico se forma por fotoquímica: NO₂ + hv → NO + O; O + O₂ → O₃. Es secundario.',
        },
        {
          id: 'quim-u3-l2-p2',
          subject: 'quimica',
          topic: 'Inversión térmica',
          prompt: 'Durante una inversión térmica, la temperatura del aire…',
          options: ['Aumenta con la altura', 'Disminuye con la altura', 'Permanece constante', 'Oscila aleatoriamente'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! Capa de aire caliente sobre capa fría impide convección y atrapa contaminantes.',
            'Normalmente la temperatura disminuye con la altura (gradiente adiabático).',
            'Constante sería isoterma, no inversión.',
            'No oscila aleatoriamente; es un perfil estable anómalo.',
          ],
          explanation: 'Inversión térmica: dT/dz > 0 (temperatura sube con altura). Impide dispersión vertical de contaminantes.',
        },
        {
          id: 'quim-u3-l2-p3',
          subject: 'quimica',
          topic: 'Efecto invernadero',
          prompt: '¿Cuál de los siguientes NO es un gas de efecto invernadero significativo?',
          options: ['N₂', 'CO₂', 'CH₄', 'H₂O (vapor)'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! N₂ (≈78% aire) no absorbe radiación infrarroja; es diatómico homonuclear sin dipolo.',
            'CO₂ es el principal gas invernadero antropogénico.',
            'CH₄ tiene potencial de calentamiento ~28× CO₂ a 100 años.',
            'Vapor de agua es el gas invernadero más abundante y potente naturalmente.',
          ],
          explanation: 'Gases invernadero absorben IR por tener dipolo o flexión vibracional. N₂ y O₂ no lo hacen.',
        },
      ],
      challenge: challenge(
        'quim-u3-l2-r1',
        'Ciclo catalítico del cloro · Trampa UNAM',
        String.raw`Un solo átomo de cloro (Cl·) puede destruir miles de moléculas de ozono porque…`,
        [
          'Actúa como catalizador: se regenera en cada ciclo',
          'Reacciona explosivamente con O₃',
          'Es muy abundante en la estratosfera',
          'Absorbe radiación UV y se multiplica',
        ],
        0,
        [
          '¡Correcto! Cl· + O₃ → ClO· + O₂; ClO· + O → Cl· + O₂. El Cl· se recupera y repite el ciclo miles de veces.',
          'No es explosiva; es un ciclo catalítico lento pero persistente.',
          'El Cl· es traza (ppb); su poder está en la catálisis, no en cantidad.',
          'El Cl· no se multiplica; se recicla. Los CFCs son la fuente, no el Cl· mismo.',
        ],
        'Ciclo: Cl· + O₃ → ClO· + O₂; ClO· + O → Cl· + O₂. Neto: O₃ + O → 2O₂. El Cl· cataliza sin consumirse. Un Cl· puede destruir ~100,000 O₃ antes de ser secuestrado (ej. como HCl).',
        'Trampa UNAM: el cloro NO se consume; es un CATALIZADOR. Muchos creen que 1 Cl· destruye 1 O₃ y se acaba. ¡FALSO! Se regenera.',
      ),
      screens: [
        textScreen({
          type: 'text-highlighter',
          id: 'quim-u3-l2-s1',
          subject: 'quimica',
          contextLabel: 'Química · Ciclo del carbono',
          instruction:
            'Toca los dos procesos que devuelven CO₂ a la atmósfera en el ciclo del carbono.',
          selectionMode: 'multiple',
          defaultWrongFeedback:
            'Ese proceso fija carbono (quita CO₂), no lo devuelve. Busca respiración, combustión, descomposición.',
          successExplanation:
            '¡Correcto! Respiración (seres vivos) y combustión (quema de combustibles) liberan CO₂ a la atmósfera.',
          tokens: [
            t('t1', 'En'),
            t('t2', 'el'),
            t('t3', 'ciclo'),
            t('t4', 'del'),
            t('t5', 'carbono:'),
            t('t6', 'respiración', true),
            t('t7', 'y'),
            t('t8', 'combustión', true),
            t('t9', 'liberan CO₂.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'quim-u3-l2-s2',
          subject: 'quimica',
          contextLabel: 'Química · Contaminantes atmosféricos',
          instruction:
            'Clasifica cada contaminante como primario o secundario.',
          successExplanation:
            '¡Excelente! Primarios: emitidos directo. Secundarios: formados en atmósfera por reacciones.',
          buckets: [
            { id: 'b1', title: 'Primario', subtitle: 'Emitido directamente' },
            { id: 'b2', title: 'Secundario', subtitle: 'Formado en atmósfera' },
          ],
          items: [
            item('i1', 'Monóxido de carbono (CO)', 'b1', 'Salida de escape, combustión incompleta.'),
            item('i2', 'Ozono troposférico (O₃)', 'b2', 'Formado por NOx + COV + luz solar.'),
            item('i3', 'Dióxido de azufre (SO₂)', 'b1', 'Quema de carbón/petróleo con azufre.'),
            item('i4', 'Ácido sulfúrico (H₂SO₄) en aerosoles', 'b2', 'SO₂ + OH· → H₂SO₄.'),
            item('i5', 'Partículas (PM2.5) de escape diésel', 'b1', 'Emitidas directo en combustión.'),
            item('i6', 'Peroxiacetil nitrato (PAN)', 'b2', 'Secundario fotoquímico, irritante ocular.'),
          ],
        }),
        textScreen({
          type: 'text-highlighter',
          id: 'quim-u3-l2-s3',
          subject: 'quimica',
          contextLabel: 'Química · Lluvia ácida',
          instruction:
            'Toca los dos óxidos que originan la lluvia ácida.',
          selectionMode: 'multiple',
          defaultWrongFeedback:
            'Ese óxido no es formador principal de lluvia ácida. Los responsables son SO₂ y NOx.',
          successExplanation:
            '¡Correcto! SO₂ forma ácido sulfúrico; NOx forma ácido nítrico. Ambos acidifican la precipitación.',
          tokens: [
            t('t1', 'Lluvia'),
            t('t2', 'ácida:'),
            t('t3', 'SO₂', true),
            t('t4', 'y'),
            t('t5', 'NOx', true),
            t('t6', '→ H₂SO₄ y HNO₃.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'quim-u3-l2-s4',
          subject: 'quimica',
          contextLabel: 'Química · Fenómenos atmosféricos',
          instruction:
            'Clasifica cada fenómeno según su causa principal.',
          successExplanation:
            '¡Bien! Inversión térmica atrapa contaminantes; invernadero calienta planeta; ozono protege UV; lluvia ácida acidifica ecosistemas.',
          buckets: [
            { id: 'b1', title: 'Inversión térmica', subtitle: 'Atrapa contaminantes' },
            { id: 'b2', title: 'Efecto invernadero', subtitle: 'Calentamiento global' },
            { id: 'b3', title: 'Capa de ozono', subtitle: 'Filtra UV-B' },
            { id: 'b4', title: 'Lluvia ácida', subtitle: 'Acidifica suelos/aguas' },
          ],
          items: [
            item('i1', 'Episodios de smog en cuenca de México', 'b1', 'Inversión térmica impide dispersión.'),
            item('i2', 'Aumento de temperatura media global', 'b2', 'Gases invernadero atrapan calor.'),
            item('i3', 'Protección contra radiación UV-B', 'b3', 'Ozono estratosférico absorbe UV.'),
            item('i4', 'Acidificación de lagos y bosques', 'b4', 'H₂SO₄/HNO₃ en precipitación.'),
            item('i5', 'Contingencia ambiental por PM2.5', 'b1', 'Inversión térmica + emisiones.'),
            item('i6', 'Derretimiento de glaciares', 'b2', 'Calentamiento por gases invernadero.'),
          ],
        }),
      ],
    },
  ],
};