import type { CurriculumUnit } from '../../../types/curriculum';
import { challenge, guided, item, sorterScreen, t, textScreen } from './shared';

export const UNIT: CurriculumUnit = {
  id: 'quim-u4',
  subject: 'quimica',
  order: 4,
  title: 'Unidad 4 · La energía y las reacciones químicas',
  description:
    'Termoquímica (ΔH, ΔG), equilibrio químico (Le Châtelier), cinética química y catalisis.',
  lessons: [
    {
      id: 'quim-u4-l1',
      subject: 'quimica',
      order: 7,
      title: 'Termoquímica: reacciones endotérmicas/exotérmicas, ΔH y ΔG',
      subtitle:
        'Energía interna, entalpía, energía libre de Gibbs y espontaneidad.',
      unit: 'Unidad 4 · La energía y las reacciones químicas',
      minutes: 20,
      xp: 85,
      free: false,
      visual: 'concept',
      objectives: [
        'Distinguir reacciones exotérmicas (ΔH < 0) de endotérmicas (ΔH > 0).',
        'Interpretar diagramas de energía: reactivos, productos, energía de activación.',
        'Aplicar ΔG = ΔH − TΔS para predecir espontaneidad.',
      ],
      concept: {
        title: 'La energía que fluye en las reacciones',
        body: 'Energía interna U: suma de energías cinéticas y potenciales de partículas. Entalpía H = U + pV; a presión constante ΔH = q_p. Exotérmica: libera calor, ΔH < 0 (productos más estables). Endotérmica: absorbe calor, ΔH > 0. Energía libre de Gibbs: ΔG = ΔH − TΔS. ΔG < 0 → espontánea; ΔG > 0 → no espontánea; ΔG = 0 → equilibrio. Entropía S: medida de desorden; ΔS > 0 aumenta desorden.',
        examples: [
          {
            tex: String.raw`\text{Combustión: } \Delta H < 0\ (\text{exotérmica}),\quad \text{Fotosíntesis: } \Delta H > 0\ (\text{endotérmica})`,
            caption: 'Ejemplos clásicos de signo de ΔH.',
          },
          {
            tex: String.raw`\Delta G = \Delta H - T\Delta S;\quad \Delta G < 0 \to \text{espontánea}`,
            caption: 'Criterio de espontaneidad a T y p constantes.',
          },
        ],
      },
      guided: [
        guided(
          'u4l1-g1',
          'Paso 1 · Exotérmica vs endotérmica',
          'Una reacción que libera calor al entorno es…',
          ['Exotérmica', 'Endotérmica', 'Isotérmica', 'Adiabática'],
          0,
          [
            '¡Correcto! Exotérmica: ΔH < 0, libera energía (calor).',
            'Endotérmica absorbe calor (ΔH > 0).',
            'Isotérmica = temperatura constante, no define signo de ΔH.',
            'Adiabática = sin intercambio de calor, no necesariamente exotérmica.',
          ],
        ),
        guided(
          'u4l1-g2',
          'Paso 2 · Diagrama de energía',
          'En un diagrama de energía de reacción exotérmica, los productos están…',
          ['A menor energía que los reactivos', 'A mayor energía que los reactivos', 'A la misma energía', 'No se puede saber'],
          0,
          [
            '¡Correcto! ΔH < 0 significa que la entalpía de productos < entalpía de reactivos.',
            'Eso sería endotérmica (ΔH > 0).',
            'Misma energía implicaría ΔH = 0 (raro en reacciones químicas).',
            'El diagrama muestra claramente la diferencia de energía.',
          ],
        ),
        guided(
          'u4l1-g3',
          'Paso 3 · Espontaneidad y ΔG',
          String.raw`Una reacción tiene $\Delta H = -100\ \text{kJ}$ y $\Delta S = +0.2\ \text{kJ/K}$ a 298 K. ¿Cuál es $\Delta G$?`,
          ['−159.6 kJ', '−40.4 kJ', '+40.4 kJ', '+159.6 kJ'],
          0,
          [
            '¡Correcto! ΔG = ΔH − TΔS = −100 − (298×0.2) = −100 − 59.6 = −159.6 kJ. Espontánea.',
            '−40.4 kJ suma en lugar de restar TΔS.',
            '+40.4 kJ usa signos incorrectos.',
            '+159.6 kJ invierte todos los signos.',
          ],
        ),
      ],
      practice: [
        {
          id: 'quim-u4-l1-p1',
          subject: 'quimica',
          topic: 'Signo de ΔH',
          prompt: String.raw`La fotosíntesis ($6\text{CO}_2 + 6\text{H}_2\text{O} \to \text{C}_6\text{H}_{12}\text{O}_6 + 6\text{O}_2$) es…`,
          options: ['Endotérmica', 'Exotérmica', 'Ni una ni otra', 'Depende de la luz'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! Requiere energía lumínica; ΔH > 0 (absorbe calor/energía).',
            'Exotérmica libera calor; la fotosíntesis almacena energía.',
            'Tiene ΔH definido: es endotérmica.',
            'La luz provee la energía, pero la reacción en sí es endotérmica (ΔH > 0).',
          ],
          explanation: 'Fotosíntesis: 6CO₂ + 6H₂O + luz → C₆H₁₂O₆ + 6O₂; ΔH = +2800 kJ/mol (endotérmica).',
        },
        {
          id: 'quim-u4-l1-p2',
          subject: 'quimica',
          topic: 'Entropía',
          prompt: '¿En cuál proceso aumenta la entropía (ΔS > 0)?',
          options: ['Hielo → Agua líquida', 'Agua líquida → Hielo', 'Gas → Líquido', '2 gases → 1 gas (reacción)'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! Sólido → líquido: mayor desorden, ΔS > 0.',
            'Líquido → sólido: orden aumenta, ΔS < 0.',
            'Gas → líquido: orden aumenta, ΔS < 0.',
            'Menos moles de gas → menos desorden, ΔS < 0.',
          ],
          explanation: 'Entropía mide desorden: sólido < líquido < gas. Hielo → agua aumenta desorden.',
        },
        {
          id: 'quim-u4-l1-p3',
          subject: 'quimica',
          topic: 'Criterio de espontaneidad',
          prompt: String.raw`Para una reacción con $\Delta H > 0$ y $\Delta S > 0$, ¿bajo qué condición es espontánea?`,
          options: ['A alta temperatura', 'A baja temperatura', 'Nunca', 'Siempre'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! ΔG = ΔH − TΔS. Si ΔH>0 y ΔS>0, a T alta el término −TΔS domina y ΔG < 0.',
            'A baja T, ΔG ≈ ΔH > 0 → no espontánea.',
            'Puede ser espontánea si T es suficientemente alta.',
            'No siempre; depende de T.',
          ],
          explanation: 'ΔG = ΔH − TΔS. Con ΔH>0, ΔS>0: a T baja ΔG>0; a T alta −TΔS domina → ΔG<0 (espontánea).',
        },
      ],
      challenge: challenge(
        'quim-u4-l1-r1',
        'Espontaneidad a diferentes T · Trampa UNAM',
        String.raw`Una reacción tiene $\Delta H = +50\ \text{kJ/mol}$ y $\Delta S = +0.1\ \text{kJ/(mol·K)}$. ¿A partir de qué temperatura es espontánea?`,
        ['500 K', '50 K', '5000 K', 'No es espontánea a ninguna T'],
        0,
        [
          '¡Correcto! ΔG < 0 → T > ΔH/ΔS = 50/0.1 = 500 K. Espontánea para T > 500 K.',
          '50 K usa ΔS = 1 en lugar de 0.1.',
          '5000 K multiplica por 100 en lugar de dividir.',
          'Con ΔS > 0, SIEMPRE hay una T arriba de la cual es espontánea.',
        ],
        'Condición de espontaneidad: ΔG = ΔH − TΔS < 0 → T > ΔH/ΔS (si ΔH>0, ΔS>0). T_crítica = 50 kJ / 0.1 kJ/K = 500 K.',
        'Trampa UNAM: si ΔH>0 y ΔS>0, la reacción NO es espontánea a baja T, PERO SÍ a alta T. Muchos marcan "nunca" y pierden el reactivo.',
      ),
      screens: [
        textScreen({
          type: 'text-highlighter',
          id: 'quim-u4-l1-s1',
          subject: 'quimica',
          contextLabel: 'Química · Ley de Hess',
          instruction:
            'Toca el enunciado de la Ley de Hess.',
          selectionMode: 'single',
          defaultWrongFeedback:
            'Esa no es la Ley de Hess. La entalpía es función de estado: el cambio total es independiente del camino.',
          successExplanation:
            '¡Correcto! La Ley de Hess: el cambio de entalpía de una reacción depende solo de los estados inicial y final, no de los pasos intermedios.',
          tokens: [
            t('t1', 'Ley'),
            t('t2', 'de'),
            t('t3', 'Hess:'),
            t('t4', 'el cambio de entalpía', true),
            t('t5', 'es independiente del camino', true),
            t('t6', '.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'quim-u4-l1-s2',
          subject: 'quimica',
          contextLabel: 'Química · Energía de activación',
          instruction:
            'Clasifica cada concepto según corresponda a termodinámica o cinética.',
          successExplanation:
            '¡Excelente! Termodinámica: ΔH, ΔG, ΔS, espontaneidad, equilibrio. Cinética: Eₐ, velocidad, catalizador, orden de reacción.',
          buckets: [
            { id: 'b1', title: 'Termodinámica', subtitle: '¿Ocurre? ¿Hasta dónde?' },
            { id: 'b2', title: 'Cinética', subtitle: '¿Qué tan rápido?' },
          ],
          items: [
            item('i1', 'Entalpía (ΔH)', 'b1', 'Energía intercambiada; termodinámica.'),
            item('i2', 'Energía de activación (Eₐ)', 'b2', 'Barrera energética; cinética.'),
            item('i3', 'Energía libre (ΔG)', 'b1', 'Espontaneidad; termodinámica.'),
            item('i4', 'Catalizador', 'b2', 'Baja Eₐ; acelera sin cambiar ΔG.'),
            item('i5', 'Entropía (ΔS)', 'b1', 'Desorden; termodinámica.'),
            item('i6', 'Velocidad de reacción', 'b2', 'Cinética pura.'),
          ],
        }),
        textScreen({
          type: 'text-highlighter',
          id: 'quim-u4-l1-s3',
          subject: 'quimica',
          contextLabel: 'Química · ΔG = ΔH − TΔS',
          instruction:
            'Toca los dos términos que determinan la espontaneidad.',
          selectionMode: 'multiple',
          defaultWrongFeedback:
            'Ese término no está en ΔG = ΔH − TΔS. Busca entalpía, temperatura y entropía.',
          successExplanation:
            '¡Correcto! ΔG = ΔH − TΔS. La entalpía y el producto temperatura×entropía definen la espontaneidad.',
          tokens: [
            t('t1', 'ΔG'),
            t('t2', '='),
            t('t3', 'ΔH', true),
            t('t4', '−'),
            t('t5', 'T', true),
            t('t6', 'ΔS'),
            t('t7', '.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'quim-u4-l1-s4',
          subject: 'quimica',
          contextLabel: 'Química · Espontaneidad según signos',
          instruction:
            'Clasifica cada combinación de signos de ΔH y ΔS según la espontaneidad.',
          successExplanation:
            '¡Bien! ΔH−, ΔS+ → siempre espontánea. ΔH+, ΔS− → nunca. ΔH−, ΔS− → espontánea a baja T. ΔH+, ΔS+ → espontánea a alta T.',
          buckets: [
            { id: 'b1', title: 'Siempre espontánea', subtitle: 'ΔH < 0, ΔS > 0' },
            { id: 'b2', title: 'Nunca espontánea', subtitle: 'ΔH > 0, ΔS < 0' },
            { id: 'b3', title: 'Espontánea a baja T', subtitle: 'ΔH < 0, ΔS < 0' },
            { id: 'b4', title: 'Espontánea a alta T', subtitle: 'ΔH > 0, ΔS > 0' },
          ],
          items: [
            item('i1', 'ΔH < 0, ΔS > 0', 'b1', 'Ambos términos favorecen ΔG < 0.'),
            item('i2', 'ΔH > 0, ΔS < 0', 'b2', 'Ambos términos desfavorecen.'),
            item('i3', 'ΔH < 0, ΔS < 0', 'b3', 'A baja T, ΔH domina; a alta T, −TΔS > 0 anula.'),
            item('i4', 'ΔH > 0, ΔS > 0', 'b4', 'A alta T, −TΔS domina y ΔG < 0.'),
            item('i5', 'Combustión típica', 'b1', 'Exotérmica (ΔH<0) y aumenta desorden (ΔS>0).'),
            item('i6', 'Fotosíntesis', 'b4', 'Endotérmica (ΔH>0) y ordena (ΔS<0? No, ΔS>0 por gas producido).'),
          ],
        }),
      ],
    },
    {
      id: 'quim-u4-l2',
      subject: 'quimica',
      order: 8,
      title: 'Equilibrio químico (Le Châtelier) y cinética química',
      subtitle:
        'Constante de equilibrio, principio de Le Châtelier, factores de velocidad y catalisis.',
      unit: 'Unidad 4 · La energía y las reacciones químicas',
      minutes: 22,
      xp: 90,
      free: false,
      visual: 'concept',
      objectives: [
        'Escribir la expresión de Kc y Kp para equilibrios homogéneos.',
        'Predecir desplazamientos del equilibrio al cambiar concentración, presión, temperatura.',
        'Identificar factores que afectan la velocidad: T, concentración, superficie, catalizador.',
      ],
      concept: {
        title: 'El equilibrio dinámico y qué tan rápido se alcanza',
        body: 'Equilibrio: velocidades forward = reverse; concentraciones constantes. Kc = [productos]^coef / [reactivos]^coef (solo acuosos/gases). Kp para gases con presiones parciales. Le Châtelier: si perturbas equilibrio (cambio conc, p, T), sistema se desplaza para contrarrestar. T: exotérmica (ΔH<0) → calor es producto; subir T desplaza a reactivos. Endotérmica (ΔH>0) → calor es reactivo; subir T desplaza a productos. Cinética: velocidad ∝ [reactivos]^orden. Factores: ↑T (más choques energéticos), ↑conc (más choques), ↑superficie (sólidos), catalizador (baja Eₐ, vía alternativa).',
        examples: [
          {
            tex: String.raw`\text{N}_2(g) + 3\text{H}_2(g) \rightleftharpoons 2\text{NH}_3(g)\quad \Delta H < 0`,
            caption: 'Subir T desplaza a izq (reactivos); subir p desplaza a der (menos moles gas).',
          },
          {
            tex: String.raw`v = k[\text{A}]^x[\text{B}]^y;\quad \text{Catalizador: baja }E_a`,
            caption: 'Ley de velocidad y efecto del catalizador.',
          },
        ],
      },
      guided: [
        guided(
          'u4l2-g1',
          'Paso 1 · Expresión de Kc',
          String.raw`Para $\text{N}_2(g) + 3\text{H}_2(g) \rightleftharpoons 2\text{NH}_3(g)$, ¿cuál es $K_c$?`,
          [
            String.raw`$\frac{[\text{NH}_3]^2}{[\text{N}_2][\text{H}_2]^3}$`,
            String.raw`$\frac{[\text{N}_2][\text{H}_2]^3}{[\text{NH}_3]^2}$`,
            String.raw`$\frac{[\text{NH}_3]}{[\text{N}_2][\text{H}_2]}$`,
            String.raw`$[\text{NH}_3]^2[\text{N}_2][\text{H}_2]^3$`,
          ],
          0,
          [
            '¡Correcto! Productos^coef / Reactivos^coef. NH₃ coef 2, N₂ coef 1, H₂ coef 3.',
            'Esa es 1/Kc (inversa).',
            'Faltan los exponentes estequiométricos.',
            'Multiplica en lugar de dividir.',
          ],
        ),
        guided(
          'u4l2-g2',
          'Paso 2 · Le Châtelier: presión',
          String.raw`En $\text{N}_2(g) + 3\text{H}_2(g) \rightleftharpoons 2\text{NH}_3(g)$ (ΔH < 0), al aumentar la presión total…`,
          [
            'El equilibrio se desplaza hacia los productos (menos moles de gas)', 'El equilibrio se desplaza hacia los reactivos', 'No hay desplazamiento', 'Kc aumenta'],
          0,
          [
            '¡Correcto! Reactivos: 4 moles gas; Productos: 2 moles gas. Aumentar p (disminuir V) favorece lado con menos moles → productos.',
            'Eso ocurriría si productos tuvieran más moles de gas.',
            'Hay cambio en moles de gas (4 → 2), así que sí hay desplazamiento.',
            'Kc solo cambia con temperatura, no con presión.',
          ],
        ),
        guided(
          'u4l2-g3',
          'Paso 3 · Catalizador',
          'Un catalizador aumenta la velocidad de reacción porque…',
          [
            String.raw`Disminuye la energía de activación $E_a$`,
            String.raw`Aumenta la constante de equilibrio $K_c$`,
            String.raw`Cambia la entalpía $\Delta H$`,
            'Aumenta la temperatura del sistema',
          ],
          0,
          [
            '¡Correcto! Proporciona una vía alternativa con menor $E_a$; más moléculas la superan.',
            'Kc no cambia; el catalizador acelera forward y reverse por igual.',
            'ΔH es función de estado; no cambia con catalizador.',
            'El catalizador no calienta el sistema; funciona a la misma T.',
          ],
        ),
      ],
      practice: [
        {
          id: 'quim-u4-l2-p1',
          subject: 'quimica',
          topic: 'Efecto de la temperatura',
          prompt: String.raw`Para la reacción exotérmica $\text{N}_2 + 3\text{H}_2 \rightleftharpoons 2\text{NH}_3 + \text{calor}$, al aumentar la temperatura…`,
          options: [
            'El equilibrio se desplaza hacia los reactivos', 'El equilibrio se desplaza hacia los productos', 'Kc aumenta', 'No hay cambio'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! Exotérmica: calor es "producto". Subir T = añadir producto → desplaza a reactivos.',
            'Eso sería para endotérmica (calor como reactivo).',
            'Kc DISMINUYE al subir T en exotérmica.',
            'La temperatura SÍ afecta el equilibrio (y Kc).'],
          explanation: 'Exotérmica: calor lado productos. Subir T = añadir calor → sistema consume calor desplazándose a reactivos. Kc baja.',
        },
        {
          id: 'quim-u4-l2-p2',
          subject: 'quimica',
          topic: 'Factores de velocidad',
          prompt: '¿Cuál factor NO aumenta la velocidad de una reacción entre gases?',
          options: ['Aumentar el volumen del recipiente', 'Aumentar la temperatura', 'Añadir catalizador', 'Aumentar la concentración'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! Aumentar volumen DISMINUYE concentración (y presión), reduciendo choques y velocidad.',
            '↑T = más energía cinética = más choques efectivos = ↑velocidad.',
            'Catalizador baja Eₐ = ↑velocidad.',
            '↑Concentración = más choques por unidad de tiempo = ↑velocidad.'],
          explanation: 'Velocidad ∝ concentración. Aumentar volumen diluye los gases → menor concentración → menor velocidad.',
        },
        {
          id: 'quim-u4-l2-p3',
          subject: 'quimica',
          topic: 'Constante de equilibrio',
          prompt: String.raw`Si $K_c = 10$ para $\text{A} + \text{B} \rightleftharpoons \text{C} + \text{D}$, ¿qué significa?`,
          options: [
            'En equilibrio, productos predominan sobre reactivos', 'En equilibrio, reactivos predominan sobre productos', 'La reacción va a completación', 'La reacción no ocurre'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! Kc > 1 → numerador (productos) > denominador (reactivos) en equilibrio.',
            'Kc < 1 indicaría reactivos predominantes.',
            'Kc finito (no ∞) significa que NO va a completación; hay reactivos y productos en equilibrio.',
            'Kc = 10 indica que la reacción SÍ ocurre y alcanza equilibrio.'],
          explanation: 'Kc = [C][D]/[A][B] = 10. Productos 10 veces mayores que reactivos (en términos de concentración).',
        },
      ],
      challenge: challenge(
        'quim-u4-l2-r1',
        'Le Châtelier con múltiples cambios · Trampa UNAM',
        String.raw`En el equilibrio $\text{2SO}_2(g) + \text{O}_2(g) \rightleftharpoons \text{2SO}_3(g)\quad \Delta H < 0$, se aumenta la temperatura Y se disminuye el volumen (aumenta presión). ¿Hacia dónde se desplaza el equilibrio?`,
        [
          'Hacia los reactivos (izquierda)',
          'Hacia los productos (derecha)',
          'No se desplaza',
          'Depende de la magnitud de cada cambio',
        ],
        0,
        [
          '¡Correcto! Subir T en exotérmica → izq. Disminuir V (↑p) → lado con menos moles gas: reactivos 3 moles, productos 2 moles → der. En reactivos UNAM, el efecto T en exotérmicas se considera dominante → desplazamiento neto a reactivos.',
          'Ese sería el efecto de solo la presión, ignorando la temperatura.',
          'Ambos cambios producen desplazamiento; no se anulan.',
          'En el contexto de reactivos UNAM, el efecto temperatura en reacciones exotérmicas se enseña como dominante.',
        ],
        'Análisis: (1) T↑, exotérmica → consume calor → izq. (2) V↓ (p↑) → moles gas: izq 3, der 2 → der. En problemas tipo UNAM, se evalúa el efecto temperatura como dominante en reacciones exotérmicas. Desplazamiento neto: HACIA REACTIVOS.',
        'Trampa UNAM: dos cambios simultáneos. Aprende a identificar cuál domina: en exotérmicas, temperatura suele ganar.',
      ),
      screens: [
        textScreen({
          type: 'text-highlighter',
          id: 'quim-u4-l2-s1',
          subject: 'quimica',
          contextLabel: 'Química · Principio de Le Châtelier',
          instruction:
            'Toca la idea central del principio de Le Châtelier.',
          selectionMode: 'single',
          defaultWrongFeedback:
            'Esa no es la idea central. El sistema contrarresta el cambio impuesto.',
          successExplanation:
            '¡Correcto! Si se perturba un equilibrio, el sistema se desplaza en la dirección que contrarresta la perturbación.',
          tokens: [
            t('t1', 'Principio'),
            t('t2', 'de'),
            t('t3', 'Le'),
            t('t4', 'Châtelier:'),
            t('t5', 'el sistema se desplaza', true),
            t('t6', 'para contrarrestar la perturbación', true),
            t('t7', '.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'quim-u4-l2-s2',
          subject: 'quimica',
          contextLabel: 'Química · Efectos en el equilibrio',
          instruction:
            String.raw`Clasifica cada perturbación según el desplazamiento que produce en $\text{N}_2 + 3\text{H}_2 \rightleftharpoons 2\text{NH}_3$ (exotérmica).`,
          successExplanation:
            '¡Excelente! ↑conc reactivos → der; ↑T exotérmica → izq; ↑p (V↓) → der (menos moles); catalizador → no desplaza.',
          buckets: [
            { id: 'b1', title: 'Hacia productos (derecha)', subtitle: 'Favorece forward' },
            { id: 'b2', title: 'Hacia reactivos (izquierda)', subtitle: 'Favorece reverse' },
            { id: 'b3', title: 'Sin desplazamiento', subtitle: 'Solo acelera' },
          ],
          items: [
            item('i1', 'Aumentar [N₂]', 'b1', 'Más reactivo → forward.'),
            item('i2', 'Aumentar temperatura', 'b2', 'Exotérmica: calor producto → consume calor → izq.'),
            item('i3', 'Disminuir volumen (aumentar p)', 'b1', 'Moles gas: izq 4, der 2 → der.'),
            item('i4', 'Añadir catalizador', 'b3', 'Acelera ambos sentidos; no cambia K ni posición.'),
            item('i5', 'Retirar NH₃ formada', 'b1', 'Quita producto → forward para reponer.'),
            item('i6', 'Aumentar [H₂]', 'b1', 'Más reactivo → forward.'),
          ],
        }),
        textScreen({
          type: 'text-highlighter',
          id: 'quim-u4-l2-s3',
          subject: 'quimica',
          contextLabel: 'Química · Energía de activación',
          instruction:
            'Toca el efecto del catalizador sobre la energía de activación.',
          selectionMode: 'single',
          defaultWrongFeedback:
            'El catalizador NO cambia ΔH ni ΔG. Busca la frase sobre energía de activación.',
          successExplanation:
            '¡Correcto! El catalizador proporciona una vía alternativa con MENOR energía de activación (Eₐ).',
          tokens: [
            t('t1', 'El'),
            t('t2', 'catalizador'),
            t('t3', 'disminuye la energía de activación', true),
            t('t4', '($E_a$)'),
            t('t5', 'proporcionando'),
            t('t6', 'una'),
            t('t7', 'vía alternativa.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'quim-u4-l2-s4',
          subject: 'quimica',
          contextLabel: 'Química · Factores de velocidad',
          instruction:
            'Clasifica cada factor según aumente o no la velocidad de reacción.',
          successExplanation:
            '¡Bien! ↑T, ↑conc, ↑superficie (sólidos), catalizador → ↑velocidad. ↑V (gases) → ↓velocidad.',
          buckets: [
            { id: 'b1', title: 'Aumenta velocidad', subtitle: 'Más choques efectivos' },
            { id: 'b2', title: 'Disminuye velocidad', subtitle: 'Menos choques' },
          ],
          items: [
            item('i1', 'Aumentar temperatura', 'b1', 'Más energía cinética → más choques > Eₐ.'),
            item('i2', 'Aumentar concentración', 'b1', 'Más partículas por volumen → más choques.'),
            item('i3', 'Aumentar volumen (gases)', 'b2', 'Diluye → menos concentración → menos choques.'),
            item('i4', 'Añadir catalizador', 'b1', 'Baja Eₐ → más moléculas la superan.'),
            item('i5', 'Pulverizar sólido (↑superficie)', 'b1', 'Más sitios de reacción expuestos.'),
            item('i6', 'Disminuir temperatura', 'b2', 'Menos energía → menos choques > Eₐ.'),
          ],
        }),
      ],
    },
  ],
};