import type { Lesson } from '../types/content';

/**
 * Unidad 1 de Matemáticas: Álgebra y Ecuaciones.
 * Las lecciones 1 y 2 tienen contenido completo con visualizaciones
 * interactivas; las lecciones 3 a 6 también son jugables una vez que se
 * activa el Pase de Convocatoria.
 */
export const LESSONS: Lesson[] = [
  {
    id: 'mate-u1-l1',
    order: 1,
    title: 'Leyes de los exponentes y radicales',
    subtitle: 'Multiplica, divide y eleva potencias sin perder el rumbo.',
    unit: 'Unidad 1 · Álgebra y Ecuaciones',
    minutes: 12,
    xp: 50,
    free: true,
    visual: 'exponents',
    objectives: [
      'Aplicar la ley del producto y del cociente de potencias con la misma base.',
      'Resolver potencias de potencias y exponentes negativos.',
      'Simplificar expresiones con radicales y exponentes fraccionarios.',
    ],
    guided: [
      {
        id: 'l1-g1',
        title: 'Paso 1 · Producto de potencias',
        prompt: String.raw`Simplifica $x^3 \cdot x^4$.`,
        chips: [
          String.raw`$x^{12}$`,
          String.raw`$x^7$`,
          String.raw`$7x$`,
          String.raw`$x^1$`,
        ],
        correctChip: 1,
        chipFeedback: [
          'Multiplicaste los exponentes. En un producto de potencias con la misma base los exponentes se SUMAN: 3 + 4 = 7.',
          '¡Correcto! La base se conserva y se suman los exponentes: x³ · x⁴ = x⁷.',
          'Sumaste las bases o los coeficientes. La base no cambia: solo se suman los exponentes.',
          'Restaste los exponentes. La ley del producto pide sumarlos, no restarlos.',
        ],
      },
      {
        id: 'l1-g2',
        title: 'Paso 2 · Cociente de potencias',
        prompt: String.raw`Ahora reduce $\frac{x^7}{x^2}$.`,
        chips: [
          String.raw`$x^5$`,
          String.raw`$x^9$`,
          String.raw`$x^{14}$`,
          String.raw`$x^{3.5}$`,
        ],
        correctChip: 0,
        chipFeedback: [
          '¡Exacto! En un cociente con la misma base se restan los exponentes: 7 − 2 = 5.',
          'Sumaste los exponentes. En el cociente se restan: 7 − 2 = 5.',
          'Multiplicaste los exponentes. Esa regla aplica a una potencia de potencia, no a un cociente.',
          'Dividiste los exponentes. La ley del cociente indica restarlos.',
        ],
      },
      {
        id: 'l1-g3',
        title: 'Paso 3 · Potencia de potencia',
        prompt: String.raw`Eleva al cuadrado: $(2^3)^2$.`,
        chips: [
          String.raw`$2^6$`,
          String.raw`$2^5$`,
          String.raw`$2^9$`,
          String.raw`$4^6$`,
        ],
        correctChip: 0,
        chipFeedback: [
          '¡Muy bien! Al elevar una potencia a otra potencia, los exponentes se multiplican: 3 × 2 = 6.',
          'Sumaste los exponentes. En una potencia de potencia se multiplican: 3 × 2 = 6.',
          'Sumaste el exponente interior con el exterior y además conservaste mal la base. El resultado es 2⁶.',
          'Cambiaste la base por su cuadrado. La base 2 se conserva; solo se multiplican los exponentes.',
        ],
      },
      {
        id: 'l1-g4',
        title: 'Paso 4 · Exponentes negativos',
        prompt: String.raw`Simplifica $2^6 \cdot 2^{-4}$.`,
        chips: [
          String.raw`$2^2$`,
          String.raw`$2^{10}$`,
          String.raw`$2^{-24}$`,
          String.raw`$2^{-2}$`,
        ],
        correctChip: 0,
        chipFeedback: [
          '¡Correcto! Se suman los exponentes, incluido el negativo: 6 + (−4) = 2. El resultado es 2² = 4.',
          'Restaste el exponente negativo como si fuera positivo: 6 − (−4) = 10. La ley del producto pide sumar: 6 + (−4) = 2.',
          'Multiplicaste los exponentes. Eso sería correcto en (2⁶)⁻⁴, no en un producto.',
          'Restaste de más: 6 − 4 = 2, no −2. Al sumar 6 + (−4) obtienes 2.',
        ],
      },
    ],
    practice: [
      {
        id: 'l1-p1',
        subject: 'matematicas',
        topic: 'Cociente de potencias',
        prompt: String.raw`Simplifica $\frac{a^5b^2}{a^2b^5}$ suponiendo que $a\neq0$ y $b\neq0$.`,
        options: [
          String.raw`$a^3b^3$`,
          String.raw`$\frac{a^3}{b^3}$`,
          String.raw`$\frac{a^7}{b^7}$`,
          String.raw`$a^3b^7$`,
        ],
        correctIndex: 1,
        optionFeedback: [
          'Restaste bien el exponente de a, pero en b sumaste 2 + 5. En un cociente se resta: b²⁻⁵ = b⁻³ = 1/b³.',
          '¡Exacto! a⁵⁻² = a³ y b²⁻⁵ = b⁻³ = 1/b³. El resultado es a³/b³.',
          'Sumaste los exponentes en un cociente. Aquí se restan: a⁵⁻² = a³ y b²⁻⁵ = b⁻³.',
          'Dejaste el exponente de b como positivo. Como 2 − 5 = −3, b⁻³ pasa al denominador.',
        ],
        explanation:
          'En cada base se restan los exponentes: a⁵/a² = a³ y b²/b⁵ = b⁻³ = 1/b³. Por eso la expresión se reduce a a³/b³.',
      },
      {
        id: 'l1-p2',
        subject: 'matematicas',
        topic: 'Potencia de un producto',
        prompt: String.raw`Desarrolla $(3x^2)^3$.`,
        options: [
          String.raw`$9x^6$`,
          String.raw`$27x^6$`,
          String.raw`$27x^5$`,
          String.raw`$3x^6$`,
        ],
        correctIndex: 1,
        optionFeedback: [
          'Elevaste 3 al cuadrado en lugar de al cubo. El coeficiente también se eleva al exponente exterior: 3³ = 27.',
          '¡Correcto! Se eleva cada factor: 3³ = 27 y (x²)³ = x⁶. Resultado: 27x⁶.',
          'Multiplicaste mal el exponente de x: (x²)³ = x²ˣ³ = x⁶, no x⁵.',
          'No elevaste el coeficiente 3 al cubo. Todo el producto se eleva: 3³ = 27.',
        ],
        explanation:
          'La potencia de un producto distribuye el exponente: (3x²)³ = 3³ · (x²)³ = 27x⁶.',
      },
      {
        id: 'l1-p3',
        subject: 'matematicas',
        topic: 'Radicales y exponentes',
        prompt: String.raw`Simplifica $\sqrt{16x^8}$ para $x>0$.`,
        options: [
          String.raw`$4x^4$`,
          String.raw`$8x^4$`,
          String.raw`$4x^8$`,
          String.raw`$16x^4$`,
        ],
        correctIndex: 0,
        optionFeedback: [
          '¡Muy bien! La raíz de 16 es 4 y el exponente se divide entre 2: x⁸ᐟ² = x⁴.',
          'La raíz cuadrada de 16 es 4, no 8. Además el exponente de x se divide entre 2.',
          'Dividiste la raíz de 16, pero olvidaste dividir el exponente de x: √(x⁸) = x⁴.',
          'No aplicaste la raíz al coeficiente 16. √16 = 4.',
        ],
        explanation:
          'Un radical puede escribirse como exponente fraccionario: √(16x⁸) = (16x⁸)¹ᐟ² = 4x⁴.',
      },
    ],
    challenge: {
      id: 'l1-r1',
      subject: 'matematicas',
      topic: 'Simplificación con exponentes',
      prompt: String.raw`Si $x\neq0$, ¿cuál de las siguientes expresiones es equivalente a $\frac{(x^2)^3\cdot x^{-4}}{x^{-2}}$?`,
      options: [
        String.raw`$x^0$`,
        String.raw`$x^4$`,
        String.raw`$x^8$`,
        String.raw`$x^{-4}$`,
      ],
      correctIndex: 1,
      optionFeedback: [
        'Probablemente restaste todos los exponentes sin aplicar primero la potencia de potencia. (x²)³ = x⁶; luego 6 + (−4) − (−2) = 4.',
        '¡Correcto! (x²)³ = x⁶; x⁶ · x⁻⁴ = x²; y x² ÷ x⁻² = x²⁻⁽⁻²⁾ = x⁴.',
        'Sumaste el exponente del denominador en lugar de restarlo. x² ÷ x⁻² = x²⁺² = x⁴.',
        'Aplicaste mal el signo del denominador: restar −2 equivale a sumar 2.',
      ],
      explanation:
        'Primero (x²)³ = x⁶. Luego x⁶ · x⁻⁴ = x². Finalmente x² ÷ x⁻² = x²⁻⁽⁻²⁾ = x⁴.',
      unamNote:
        'Reactivo con redacción de examen UNAM: primero simplifica el numerador y después aplica la ley del cociente.',
    },
  },
  {
    id: 'mate-u1-l2',
    order: 2,
    title: 'Productos notables y factorización clave',
    subtitle: 'Del área de un rectángulo a la factorización en segundos.',
    unit: 'Unidad 1 · Álgebra y Ecuaciones',
    minutes: 14,
    xp: 60,
    free: true,
    visual: 'area-model',
    objectives: [
      'Expandir binomios con el modelo de áreas.',
      'Factorizar trinomios de la forma x² + bx + c.',
      'Reconocer diferencias de cuadrados y trinomios cuadrados perfectos.',
    ],
    guided: [
      {
        id: 'l2-g1',
        title: 'Paso 1 · Distribuir todos los términos',
        prompt: String.raw`Desarrolla $(x+5)(x+2)$.`,
        chips: [
          String.raw`$x^2+7x+10$`,
          String.raw`$x^2+10x+7$`,
          String.raw`$x^2+7x+7$`,
          String.raw`$x^2+10$`,
        ],
        correctChip: 0,
        chipFeedback: [
          '¡Correcto! x·x = x²; x·2 + 5·x = 7x; y 5·2 = 10.',
          'Intercambiaste los términos lineales y el constante. El producto de los números es 10 y la suma es 7.',
          'Olvidaste multiplicar los términos independientes: 5·2 = 10.',
          'Solo multiplicaste los primeros y los últimos términos; falta la suma de los productos cruzados.',
        ],
      },
      {
        id: 'l2-g2',
        title: 'Paso 2 · Buscar dos números',
        prompt: String.raw`Factoriza $x^2+9x+20$.`,
        chips: [
          String.raw`$(x+4)(x+5)$`,
          String.raw`$(x+2)(x+10)$`,
          String.raw`$(x-4)(x-5)$`,
          String.raw`$(x+1)(x+20)$`,
        ],
        correctChip: 0,
        chipFeedback: [
          '¡Exacto! 4·5 = 20 y 4 + 5 = 9. Por eso la factorización es (x + 4)(x + 5).',
          '2·10 = 20, pero 2 + 10 = 12, no 9. Necesitas dos números que sumen 9.',
          'El producto es 20, pero la suma sería −9. Los dos números deben ser positivos.',
          '1·20 = 20, pero 1 + 20 = 21. Busca una pareja cuya suma sea 9.',
        ],
      },
      {
        id: 'l2-g3',
        title: 'Paso 3 · Diferencia de cuadrados',
        prompt: String.raw`Factoriza $x^2-49$.`,
        chips: [
          String.raw`$(x-7)(x+7)$`,
          String.raw`$(x-7)^2$`,
          String.raw`$(x+7)^2$`,
          String.raw`$(x-49)(x+1)$`,
        ],
        correctChip: 0,
        chipFeedback: [
          '¡Muy bien! Una diferencia de cuadrados se factoriza como (a − b)(a + b): x² − 49 = (x − 7)(x + 7).',
          'El cuadrado de un binomio produce un término lineal. Aquí no hay término en x, así que no es (x − 7)².',
          'Igual que el caso anterior: (x + 7)² tendría un término 14x, que no aparece.',
          '49 no es un cuadrado que se combine así. Reconoce que 49 = 7² y aplica diferencia de cuadrados.',
        ],
      },
      {
        id: 'l2-g4',
        title: 'Paso 4 · Trinomio cuadrado perfecto',
        prompt: String.raw`Reconoce el trinomio cuadrado perfecto $x^2+6x+9$.`,
        chips: [
          String.raw`$(x+3)^2$`,
          String.raw`$(x+9)(x+1)$`,
          String.raw`$(x-3)^2$`,
          String.raw`$(x+6)(x+3)$`,
        ],
        correctChip: 0,
        chipFeedback: [
          '¡Correcto! x² + 6x + 9 = (x + 3)², porque 2·3 = 6 y 3² = 9.',
          '9·1 = 9, pero 9 + 1 = 10, no 6. El término lineal debe ser el doble del número.',
          'El signo del término lineal es positivo, así que el binomio debe ser (x + 3)², no (x − 3)².',
          'El producto de 6 y 3 es 18, no 9. Además la suma sería 9.',
        ],
      },
    ],
    practice: [
      {
        id: 'l2-p1',
        subject: 'matematicas',
        topic: 'Diferencia de cuadrados',
        prompt: String.raw`Desarrolla $(x-4)(x+4)$.`,
        options: [
          String.raw`$x^2+16$`,
          String.raw`$x^2-16$`,
          String.raw`$x^2-8x+16$`,
          String.raw`$x^2-8x-16$`,
        ],
        correctIndex: 1,
        optionFeedback: [
          'Los términos cruzados se cancelan y el producto (−4)(4) es negativo. El resultado correcto es x² − 16.',
          '¡Correcto! Es una diferencia de cuadrados: (x − 4)(x + 4) = x² − 16.',
          'Confundiste el producto (x − 4)(x + 4) con el cuadrado (x − 4)². Aquí no queda término en x.',
          'Además de conservar el término en x, dejaste el 16 negativo. Los términos cruzados se cancelan.',
        ],
        explanation:
          'En (a − b)(a + b) los productos cruzados se anulan: a² − b². Con a = x y b = 4, queda x² − 16.',
      },
      {
        id: 'l2-p2',
        subject: 'matematicas',
        topic: 'Factorización de trinomios',
        prompt: String.raw`Factoriza $x^2-7x+12$.`,
        options: [
          String.raw`$(x+3)(x+4)$`,
          String.raw`$(x-3)(x-4)$`,
          String.raw`$(x-2)(x-6)$`,
          String.raw`$(x-1)(x-12)$`,
        ],
        correctIndex: 1,
        optionFeedback: [
          'Los signos están invertidos: con (x + 3)(x + 4) la suma sería +7, no −7.',
          '¡Correcto! (−3)(−4) = 12 y −3 + (−4) = −7.',
          '(−2)(−6) = 12, pero −2 + (−6) = −8, no −7.',
          '(−1)(−12) = 12, pero −1 + (−12) = −13, no −7.',
        ],
        explanation:
          'Buscamos dos números con producto 12 y suma −7: son −3 y −4. Por eso x² − 7x + 12 = (x − 3)(x − 4).',
      },
      {
        id: 'l2-p3',
        subject: 'matematicas',
        topic: 'Binomio al cuadrado',
        prompt: String.raw`Desarrolla $(2x+3)^2$.`,
        options: [
          String.raw`$4x^2+9$`,
          String.raw`$4x^2+6x+9$`,
          String.raw`$4x^2+12x+9$`,
          String.raw`$2x^2+12x+9$`,
        ],
        correctIndex: 2,
        optionFeedback: [
          'Olvidaste el doble producto: (a + b)² = a² + 2ab + b². Falta el término 12x.',
          'El doble producto es 2(2x)(3) = 12x, no 6x.',
          '¡Correcto! (2x)² = 4x²; 2(2x)(3) = 12x; y 3² = 9.',
          'No elevaste el coeficiente 2 al cuadrado: (2x)² = 4x², no 2x².',
        ],
        explanation:
          'Aplica (a + b)² = a² + 2ab + b² con a = 2x y b = 3: 4x² + 12x + 9.',
      },
    ],
    challenge: {
      id: 'l2-r1',
      subject: 'matematicas',
      topic: 'Factorización de trinomios',
      prompt: String.raw`Al factorizar $x^2-2x-15$, se obtiene:`,
      options: [
        String.raw`$(x-5)(x+3)$`,
        String.raw`$(x+5)(x-3)$`,
        String.raw`$(x-15)(x+1)$`,
        String.raw`$(x-3)(x-5)$`,
      ],
      correctIndex: 0,
      optionFeedback: [
        '¡Correcto! (−5)(3) = −15 y −5 + 3 = −2.',
        'El producto es −15, pero la suma es +2. El término lineal es negativo, así que el número de mayor valor absoluto debe ser negativo.',
        '(−15)(1) = −15, pero −15 + 1 = −14, no −2.',
        '(−3)(−5) = +15, no −15. Los signos deben ser distintos.',
      ],
      explanation:
        'Necesitamos dos números que multipliquen −15 y sumen −2: −5 y 3. Por eso la factorización es (x − 5)(x + 3).',
      unamNote:
        'En el examen UNAM es común que las opciones cambien solo los signos. Verifica siempre la suma y el producto.',
    },
  },
  {
    id: 'mate-u1-l3',
    order: 3,
    title: 'Ecuaciones de primer grado y despejes',
    subtitle: 'Mantén la balanza equilibrada y aísla la incógnita.',
    unit: 'Unidad 1 · Álgebra y Ecuaciones',
    minutes: 13,
    xp: 60,
    free: false,
    visual: 'concept',
    objectives: [
      'Resolver ecuaciones lineales con una incógnita.',
      'Aplicar la propiedad distributiva antes de despejar.',
      'Comprobar la solución sustituyéndola en la ecuación original.',
    ],
    concept: {
      title: 'La ecuación es una balanza',
      body: 'Lo que se hace de un lado de la igualdad debe hacerse del otro. El objetivo es dejar sola a la incógnita: primero elimina sumas y restas, después multiplicaciones y divisiones.',
      examples: [
        {
          tex: String.raw`3x+2=11 \;\Rightarrow\; 3x=9 \;\Rightarrow\; x=3`,
          caption: 'Resta 2 en ambos lados y luego divide entre 3.',
        },
        {
          tex: String.raw`\frac{x}{4}+5=9 \;\Rightarrow\; \frac{x}{4}=4 \;\Rightarrow\; x=16`,
          caption: 'Resta 5 y multiplica por 4 en ambos lados.',
        },
      ],
    },
    guided: [
      {
        id: 'l3-g1',
        title: 'Paso 1 · Elimina el término constante',
        prompt: String.raw`Despeja $x$ en $2x+5=17$.`,
        chips: [
          String.raw`$x=6$`,
          String.raw`$x=11$`,
          String.raw`$x=24$`,
          String.raw`$x=3.5$`,
        ],
        correctChip: 0,
        chipFeedback: [
          '¡Correcto! Resta 5: 2x = 12. Divide entre 2: x = 6.',
          'Restaste 5 en el lado derecho en lugar de restarlo en ambos lados: 17 − 5 = 12, no 11.',
          'Sumaste 5 en lugar de restarlo. El término constante se elimina con la operación inversa.',
          'Dividiste 17 entre 2 sin eliminar primero el +5. Primero resta 5: 2x = 12.',
        ],
      },
      {
        id: 'l3-g2',
        title: 'Paso 2 · Distribuye antes de despejar',
        prompt: String.raw`Resuelve $3(x-2)=15$.`,
        chips: [
          String.raw`$x=7$`,
          String.raw`$x=5$`,
          String.raw`$x=3$`,
          String.raw`$x=9$`,
        ],
        correctChip: 0,
        chipFeedback: [
          '¡Muy bien! Puedes dividir entre 3: x − 2 = 5, entonces x = 7.',
          'Dividiste entre 3 solo el lado izquierdo, pero no aplicaste bien la suma final: x − 2 = 5.',
          'Restaste 2 en lugar de sumarlo al despejar: x = 5 + 2 = 7.',
          'Multiplicaste 3 por 2 y luego sumaste 15 sin dividir. El resultado correcto es 7.',
        ],
      },
      {
        id: 'l3-g3',
        title: 'Paso 3 · Fracciones',
        prompt: String.raw`Resuelve $\frac{x}{5}-2=3$.`,
        chips: [
          String.raw`$x=25$`,
          String.raw`$x=5$`,
          String.raw`$x=1$`,
          String.raw`$x=15$`,
        ],
        correctChip: 0,
        chipFeedback: [
          '¡Exacto! Suma 2: x/5 = 5. Multiplica por 5: x = 25.',
          'Multiplicaste por 5 antes de eliminar el −2. Primero x/5 = 5.',
          'Restaste 2 de 3 y luego dividiste entre 5. Al despejar, el −2 pasa sumando.',
          'Multiplicaste 3 por 5, pero falta considerar el −2: x/5 = 3 + 2 = 5.',
        ],
      },
    ],
    practice: [
      {
        id: 'l3-p1',
        subject: 'matematicas',
        topic: 'Ecuaciones lineales',
        prompt: String.raw`Resuelve $5x-4=21$.`,
        options: [
          String.raw`$x=5$`,
          String.raw`$x=3.4$`,
          String.raw`$x=4.2$`,
          String.raw`$x=-5$`,
        ],
        correctIndex: 0,
        optionFeedback: [
          '¡Correcto! Suma 4: 5x = 25. Divide entre 5: x = 5.',
          'Restaste 4 de 21 en lugar de sumarlo: 5x = 25, no 17.',
          'Dividiste 21 entre 5 sin sumar primero el 4.',
          'El signo es incorrecto: al sumar 4 en ambos lados, 5x = 25, positivo.',
        ],
        explanation: '5x − 4 = 21 → 5x = 25 → x = 5.',
      },
      {
        id: 'l3-p2',
        subject: 'matematicas',
        topic: 'Ecuaciones con paréntesis',
        prompt: String.raw`Resuelve $2(x+3)=14$.`,
        options: [
          String.raw`$x=4$`,
          String.raw`$x=8.5$`,
          String.raw`$x=10$`,
          String.raw`$x=7$`,
        ],
        correctIndex: 0,
        optionFeedback: [
          '¡Correcto! Divide entre 2: x + 3 = 7, entonces x = 4.',
          'Dividiste 14 entre 2 pero no restaste 3: x + 3 = 7, no 8.5.',
          'Restaste 3 en el lado derecho después de dividir: 7 − 3 = 4.',
          'No dividiste entre 2; solo restaste 3 de 14 y luego algo más. El resultado es 4.',
        ],
        explanation: '2(x + 3) = 14 → x + 3 = 7 → x = 4.',
      },
      {
        id: 'l3-p3',
        subject: 'matematicas',
        topic: 'Ecuaciones con fracciones',
        prompt: String.raw`Resuelve $\frac{3x}{2}=9$.`,
        options: [
          String.raw`$x=6$`,
          String.raw`$x=13.5$`,
          String.raw`$x=4.5$`,
          String.raw`$x=27$`,
        ],
        correctIndex: 0,
        optionFeedback: [
          '¡Correcto! Multiplica por 2: 3x = 18. Divide entre 3: x = 6.',
          'Multiplicaste 9 por 3/2 en lugar de despejar correctamente: 3x = 18.',
          'Dividiste 9 entre 2 y no multiplicaste por 2: x = 6.',
          'Multiplicaste 9 por 3 sin dividir entre 2: 27 no satisface la ecuación.',
        ],
        explanation: '3x/2 = 9 → 3x = 18 → x = 6.',
      },
    ],
    challenge: {
      id: 'l3-r1',
      subject: 'matematicas',
      topic: 'Ecuaciones lineales',
      prompt: String.raw`Si $3(x-1)=2(x+4)$, ¿cuál es el valor de $x$?`,
      options: ['11', '5', '7', '−11'],
      correctIndex: 0,
      optionFeedback: [
        '¡Correcto! 3x − 3 = 2x + 8 → x = 11.',
        'Distribuiste mal: 3(x − 1) = 3x − 3 y 2(x + 4) = 2x + 8.',
        'Restaste los términos constantes sin cambiar de signo: x = 8 + 3 = 11.',
        'El signo es incorrecto: al restar 2x queda x − 3 = 8, entonces x = 11.',
      ],
      explanation:
        'Distribuye: 3x − 3 = 2x + 8. Resta 2x: x − 3 = 8. Suma 3: x = 11.',
      unamNote:
        'Reactivo UNAM: distribuye en ambos lados antes de agrupar términos semejantes.',
    },
  },
  {
    id: 'mate-u1-l4',
    order: 4,
    title: 'Sistemas de ecuaciones lineales 2×2',
    subtitle: 'Dos ecuaciones, dos incógnitas, una solución.',
    unit: 'Unidad 1 · Álgebra y Ecuaciones',
    minutes: 15,
    xp: 70,
    free: false,
    visual: 'concept',
    objectives: [
      'Resolver sistemas 2×2 por suma y resta.',
      'Usar sustitución cuando una variable ya está despejada.',
      'Interpretar la solución como el punto de intersección de dos rectas.',
    ],
    concept: {
      title: 'Dos rectas que se cruzan',
      body: 'Cada ecuación lineal representa una recta. La solución del sistema es el punto donde ambas rectas se intersectan. Sumar o restar las ecuaciones permite eliminar una variable.',
      examples: [
        {
          tex: String.raw`\begin{cases}x+y=10\\x-y=4\end{cases}\Rightarrow 2x=14\Rightarrow x=7,\;y=3`,
          caption: 'Sumar elimina y; después se sustituye para encontrar la otra variable.',
        },
        {
          tex: String.raw`\begin{cases}2x+y=11\\x-y=1\end{cases}\Rightarrow 3x=12\Rightarrow x=4,\;y=3`,
          caption: 'Al sumar, los términos en y se cancelan.',
        },
      ],
    },
    guided: [
      {
        id: 'l4-g1',
        title: 'Paso 1 · Suma para eliminar',
        prompt: String.raw`En el sistema $x+y=12$ y $x-y=4$, ¿qué obtienes al sumar las ecuaciones?`,
        chips: [
          String.raw`$2x=16$`,
          String.raw`$2x=8$`,
          String.raw`$2y=16$`,
          String.raw`$x=16$`,
        ],
        correctChip: 0,
        chipFeedback: [
          '¡Correcto! (x + y) + (x − y) = 2x; 12 + 4 = 16. Entonces 2x = 16.',
          'Restaste los lados derechos en lugar de sumarlos: 12 + 4 = 16.',
          'La variable y se elimina porque +y y −y se cancelan; queda 2x.',
          'Olvidaste sumar las x: x + x = 2x.',
        ],
      },
      {
        id: 'l4-g2',
        title: 'Paso 2 · Encuentra la otra variable',
        prompt: String.raw`Si $x=8$ y $x+y=12$, ¿cuánto vale $y$?`,
        chips: ['4', '8', '20', '12'],
        correctChip: 0,
        chipFeedback: [
          '¡Exacto! Sustituye x = 8: 8 + y = 12, entonces y = 4.',
          'Ese es el valor de x, no de y. Sustituye en la ecuación.',
          'Sumaste 8 y 12 en lugar de restarlos: y = 12 − 8.',
          'Ese es el valor dela suma, no de y. Despeja y.',
        ],
      },
      {
        id: 'l4-g3',
        title: 'Paso 3 · Verifica la solución',
        prompt: String.raw`¿Cuál pareja satisface ambas ecuaciones $x+y=12$ y $x-y=4$?`,
        chips: [
          String.raw`$(8,4)$`,
          String.raw`$(4,8)$`,
          String.raw`$(6,6)$`,
          String.raw`$(12,4)$`,
        ],
        correctChip: 0,
        chipFeedback: [
          '¡Correcto! 8 + 4 = 12 y 8 − 4 = 4. La solución es (8, 4).',
          'Invirtiste los valores: 4 + 8 = 12, pero 4 − 8 = −4, no 4.',
          '6 + 6 = 12, pero 6 − 6 = 0, no 4.',
          '12 + 4 = 16, no 12. Sustituye siempre en ambas ecuaciones.',
        ],
      },
    ],
    practice: [
      {
        id: 'l4-p1',
        subject: 'matematicas',
        topic: 'Sistemas 2×2',
        prompt: String.raw`Resuelve el sistema $x+y=7$ y $x-y=1$.`,
        options: [
          String.raw`$(4,3)$`,
          String.raw`$(3,4)$`,
          String.raw`$(5,2)$`,
          String.raw`$(6,1)$`,
        ],
        correctIndex: 0,
        optionFeedback: [
          '¡Correcto! Sumando: 2x = 8 → x = 4; luego y = 3.',
          'Invertiste los valores: 3 + 4 = 7, pero 3 − 4 = −1.',
          '5 + 2 = 7, pero 5 − 2 = 3, no 1.',
          '6 + 1 = 7, pero 6 − 1 = 5, no 1.',
        ],
        explanation: 'Suma: 2x = 8 → x = 4. Sustituye: 4 + y = 7 → y = 3.',
      },
      {
        id: 'l4-p2',
        subject: 'matematicas',
        topic: 'Sistemas 2×2',
        prompt: String.raw`Resuelve el sistema $2x+y=11$ y $x+y=5$.`,
        options: [
          String.raw`$(6,-1)$`,
          String.raw`$(2,3)$`,
          String.raw`$(4,3)$`,
          String.raw`$(-1,6)$`,
        ],
        correctIndex: 0,
        optionFeedback: [
          '¡Correcto! Restando: x = 6; luego 6 + y = 5 → y = −1.',
          'Con (2, 3): 2(2) + 3 = 7, no 11.',
          'Con (4, 3): 2(4) + 3 = 11, pero 4 + 3 = 7, no 5.',
          'Con (−1, 6): 2(−1) + 6 = 4, no 11.',
        ],
        explanation: 'Resta la segunda ecuación de la primera: x = 6. Entonces 6 + y = 5, y = −1.',
      },
      {
        id: 'l4-p3',
        subject: 'matematicas',
        topic: 'Sustitución',
        prompt: String.raw`Si $x=2$ y $3x+2y=16$, ¿cuál es el valor de $y$?`,
        options: [
          String.raw`$(2,5)$`,
          String.raw`$(2,8)$`,
          String.raw`$(5,2)$`,
          String.raw`$(2,2)$`,
        ],
        correctIndex: 0,
        optionFeedback: [
          '¡Correcto! 3(2) + 2y = 16 → 6 + 2y = 16 → y = 5.',
          'No sustituiste x: 3(2) + 2(8) = 22, no 16.',
          'Intercambiaste x y y. El enunciado ya indica x = 2.',
          '3(2) + 2(2) = 10, no 16.',
        ],
        explanation: 'Sustituye x = 2: 6 + 2y = 16 → 2y = 10 → y = 5.',
      },
    ],
    challenge: {
      id: 'l4-r1',
      subject: 'matematicas',
      topic: 'Sistemas de ecuaciones',
      prompt:
        'En un estacionamiento hay 20 vehículos entre automóviles y motocicletas. Si en total se cuentan 64 llantas, ¿cuántos automóviles hay?',
      options: ['12', '8', '10', '14'],
      correctIndex: 0,
      optionFeedback: [
        '¡Correcto! a + m = 20 y 4a + 2m = 64. Al resolver: 2a = 24, a = 12.',
        'Ese es el número de motocicletas. Si a = 12, entonces m = 8.',
        'Con 10 autos habría 40 llantas de autos y 20 de motos: 60, no 64.',
        'Con 14 autos y 6 motos: 56 + 12 = 68 llantas, no 64.',
      ],
      explanation:
        'Sea a el número de autos y m el de motos. a + m = 20; 4a + 2m = 64. Multiplica la primera por 2: 2a + 2m = 40. Resta: 2a = 24, a = 12.',
      unamNote:
        'Reactivo de planteamiento UNAM: traduce cada condición a una ecuación antes de resolver.',
    },
  },
  {
    id: 'mate-u1-l5',
    order: 5,
    title: 'Desigualdades lineales e intervalos',
    subtitle: 'Cuando el signo se invierte y cómo escribir la solución.',
    unit: 'Unidad 1 · Álgebra y Ecuaciones',
    minutes: 12,
    xp: 60,
    free: false,
    visual: 'concept',
    objectives: [
      'Resolver desigualdades lineales.',
      'Recordar que el sentido se invierte al multiplicar o dividir por un negativo.',
      'Expresar soluciones con notación de intervalos.',
    ],
    concept: {
      title: 'El detalle que cambia todo',
      body: 'Las desigualdades se resuelven casi como las ecuaciones, pero al multiplicar o dividir ambos lados por un número negativo el sentido del signo se invierte. En intervalos, el paréntesis excluye al extremo y el corchete lo incluye.',
      examples: [
        {
          tex: String.raw`2x+3<11 \;\Rightarrow\; x<4 \;\Rightarrow\; (-\infty,4)`,
          caption: 'Dividir entre un positivo conserva el sentido.',
        },
        {
          tex: String.raw`-3x\ge 9 \;\Rightarrow\; x\le -3 \;\Rightarrow\; (-\infty,-3]`,
          caption: 'Al dividir entre −3, el signo ≥ se invierte a ≤.',
        },
      ],
    },
    guided: [
      {
        id: 'l5-g1',
        title: 'Paso 1 · Despeja sin invertir',
        prompt: String.raw`¿Cuál es la solución de $2x+3<11$?`,
        chips: [
          String.raw`$x<4$`,
          String.raw`$x>4$`,
          String.raw`$x<7$`,
          String.raw`$x>7$`,
        ],
        correctChip: 0,
        chipFeedback: [
          '¡Correcto! 2x < 8, y al dividir entre 2 (positivo) queda x < 4.',
          'El signo se invirtió sin multiplicar por un negativo. Dividir entre 2 conserva el sentido.',
          'Restaste 3 de 11 y no dividiste entre 2: x < 4.',
          'Además del signo, el valor es incorrecto: 2x < 8 → x < 4.',
        ],
      },
      {
        id: 'l5-g2',
        title: 'Paso 2 · Invierte el signo',
        prompt: String.raw`Resuelve $-3x\ge 9$.`,
        chips: [
          String.raw`$x\le -3$`,
          String.raw`$x\ge -3$`,
          String.raw`$x\le 3$`,
          String.raw`$x\ge 3$`,
        ],
        correctChip: 0,
        chipFeedback: [
          '¡Exacto! Al dividir entre −3, el signo ≥ se invierte a ≤: x ≤ −3.',
          'Dividiste entre un negativo y no invertiste el signo. Debe quedar x ≤ −3.',
          'El signo del número también cambia: 9 ÷ (−3) = −3.',
          'Ni el signo de la desigualdad ni el del número son correctos: x ≤ −3.',
        ],
      },
      {
        id: 'l5-g3',
        title: 'Paso 3 · Notación de intervalos',
        prompt: String.raw`¿Cómo se escribe $1<x\le 5$ en notación de intervalos?`,
        chips: ['(1, 5]', '[1, 5]', '(1, 5)', '[1, 5)'],
        correctChip: 0,
        chipFeedback: [
          '¡Correcto! El 1 no se incluye (paréntesis) y el 5 sí se incluye (corchete): (1, 5].',
          'El corchete en 1 indicaría que x puede valer 1, pero la desigualdad es estricta.',
          'El paréntesis en 5 excluiría el 5, pero x ≤ 5 sí lo incluye.',
          'Invertiste los símbolos: 1 se excluye y 5 se incluye.',
        ],
      },
    ],
    practice: [
      {
        id: 'l5-p1',
        subject: 'matematicas',
        topic: 'Desigualdades lineales',
        prompt: String.raw`Resuelve $4x-5>7$.`,
        options: [
          String.raw`$x>3$`,
          String.raw`$x<3$`,
          String.raw`$x>0.5$`,
          String.raw`$x>12$`,
        ],
        correctIndex: 0,
        optionFeedback: [
          '¡Correcto! 4x > 12 → x > 3.',
          'El signo no se invierte al dividir entre 4, que es positivo.',
          'Dividiste 7 entre 4 sin sumar primero el 5: 4x > 12.',
          'No dividiste entre 4: x > 12 es demasiado grande.',
        ],
        explanation: '4x − 5 > 7 → 4x > 12 → x > 3.',
      },
      {
        id: 'l5-p2',
        subject: 'matematicas',
        topic: 'Desigualdades con negativo',
        prompt: String.raw`Resuelve $-2x+1\le 7$.`,
        options: [
          String.raw`$x\ge -3$`,
          String.raw`$x\le -3$`,
          String.raw`$x\ge 3$`,
          String.raw`$x\le 3$`,
        ],
        correctIndex: 0,
        optionFeedback: [
          '¡Correcto! −2x ≤ 6; al dividir entre −2, x ≥ −3.',
          'Olvidaste invertir el signo al dividir entre −2.',
          'El signo del número es incorrecto: 6 ÷ (−2) = −3.',
          'Invertiste el signo de la desigualdad pero no el del número.',
        ],
        explanation: '−2x + 1 ≤ 7 → −2x ≤ 6 → x ≥ −3.',
      },
      {
        id: 'l5-p3',
        subject: 'matematicas',
        topic: 'Intervalos',
        prompt: String.raw`¿Cuál intervalo representa la solución $x<-2$?`,
        options: [
          String.raw`$(-\infty,-2)$`,
          String.raw`$(-\infty,-2]$`,
          String.raw`$(-2,\infty)$`,
          String.raw`$[-2,\infty)$`,
        ],
        correctIndex: 0,
        optionFeedback: [
          '¡Correcto! x es menor que −2 sin incluirlo: (−∞, −2).',
          'El corchete incluiría −2, pero la desigualdad es estricta.',
          'Ese intervalo representa x > −2, el sentido contrario.',
          'Ese intervalo representa x ≥ −2, no x < −2.',
        ],
        explanation: 'x < −2 se escribe (−∞, −2) e incluye todos los números menores que −2.',
      },
    ],
    challenge: {
      id: 'l5-r1',
      subject: 'matematicas',
      topic: 'Desigualdades lineales',
      prompt: String.raw`¿Cuál es el conjunto solución de $-2(x-3)\le 8$?`,
      options: [
        String.raw`$[-1,\infty)$`,
        String.raw`$(-\infty,-1]$`,
        String.raw`$[1,\infty)$`,
        String.raw`$(-\infty,1]$`,
      ],
      correctIndex: 0,
      optionFeedback: [
        '¡Correcto! −2x + 6 ≤ 8 → −2x ≤ 2 → x ≥ −1, es decir [−1, ∞).',
        'Al dividir entre −2 el signo debe invertirse: x ≥ −1.',
        'Distribuiste mal: −2(x − 3) = −2x + 6, no −2x − 6.',
        'El signo de la desigualdad quedó al revés: la solución es x ≥ −1.',
      ],
      explanation:
        'Distribuye: −2x + 6 ≤ 8. Resta 6: −2x ≤ 2. Divide entre −2 e invierte: x ≥ −1. En intervalo: [−1, ∞).',
      unamNote:
        'Reactivo UNAM: cuidado con el signo al distribuir y al dividir entre un negativo.',
    },
  },
  {
    id: 'mate-u1-l6',
    order: 6,
    title: 'Ecuaciones cuadráticas y discriminante',
    subtitle: 'La fórmula general y lo que revela el discriminante.',
    unit: 'Unidad 1 · Álgebra y Ecuaciones',
    minutes: 16,
    xp: 80,
    free: false,
    visual: 'concept',
    objectives: [
      'Resolver ecuaciones cuadráticas con la fórmula general.',
      'Calcular e interpretar el discriminante.',
      'Reconocer cuándo hay dos, una o ninguna solución real.',
    ],
    concept: {
      title: 'El discriminante decide',
      body: 'Para ax² + bx + c = 0, la fórmula general es x = (−b ± √(b² − 4ac)) / 2a. El discriminante Δ = b² − 4ac indica cuántas soluciones reales hay: positivo, dos; cero, una; negativo, ninguna.',
      examples: [
        {
          tex: String.raw`x^2-5x+6=0 \;\Rightarrow\; \Delta=25-24=1 \;\Rightarrow\; x=2,\;x=3`,
          caption: 'Discriminante positivo: dos soluciones reales distintas.',
        },
        {
          tex: String.raw`x^2+2x+5=0 \;\Rightarrow\; \Delta=4-20=-16`,
          caption: 'Discriminante negativo: no hay soluciones reales.',
        },
      ],
    },
    guided: [
      {
        id: 'l6-g1',
        title: 'Paso 1 · Identifica a, b y c',
        prompt: String.raw`En $x^2-5x+6=0$, ¿cuáles son los valores de $a$, $b$ y $c$?`,
        chips: [
          String.raw`$a=1,\;b=-5,\;c=6$`,
          String.raw`$a=1,\;b=5,\;c=6$`,
          String.raw`$a=-1,\;b=5,\;c=6$`,
          String.raw`$a=1,\;b=-5,\;c=-6$`,
        ],
        correctChip: 0,
        chipFeedback: [
          '¡Correcto! El coeficiente de x² es 1, el de x es −5 y el término constante es 6.',
          'El signo de b es negativo porque el término es −5x.',
          'El coeficiente de x² es positivo 1; no hay signo negativo delante de x².',
          'El término constante es +6, no −6.',
        ],
      },
      {
        id: 'l6-g2',
        title: 'Paso 2 · Calcula el discriminante',
        prompt: String.raw`Para $a=1$, $b=-5$ y $c=6$, ¿cuánto vale $b^2-4ac$?`,
        chips: ['1', '−1', '49', '25'],
        correctChip: 0,
        chipFeedback: [
          '¡Exacto! (−5)² − 4(1)(6) = 25 − 24 = 1.',
          'Restaste mal: 25 − 24 = 1, no −1.',
          'Elevaste mal b: (−5)² = 25, no 49. Resta 4ac = 24.',
          'Calculaste b² pero olvidaste restar 4ac: 25 − 24 = 1.',
        ],
      },
      {
        id: 'l6-g3',
        title: 'Paso 3 · Interpreta el resultado',
        prompt: String.raw`Si el discriminante es $1>0$, ¿cuántas soluciones reales tiene la ecuación?`,
        chips: ['Dos soluciones distintas', 'Una solución doble', 'Ninguna solución real', 'Infinitas soluciones'],
        correctChip: 0,
        chipFeedback: [
          '¡Correcto! Un discriminante positivo indica dos soluciones reales distintas.',
          'Una solución doble ocurre cuando el discriminante es exactamente 0.',
          'Con discriminante negativo no hay soluciones reales; aquí es positivo.',
          'Una ecuación cuadrática tiene como máximo dos soluciones reales.',
        ],
      },
    ],
    practice: [
      {
        id: 'l6-p1',
        subject: 'matematicas',
        topic: 'Ecuaciones cuadráticas',
        prompt: String.raw`Resuelve $x^2-9=0$.`,
        options: [
          String.raw`$x=\pm3$`,
          String.raw`$x=3$`,
          String.raw`$x=\pm9$`,
          String.raw`$x=-3$`,
        ],
        correctIndex: 0,
        optionFeedback: [
          '¡Correcto! x² = 9 tiene dos soluciones: x = 3 y x = −3.',
          'Falta la solución negativa: (−3)² también es 9.',
          'La raíz de 9 es 3, no 9.',
          'Falta la solución positiva: 3² también es 9.',
        ],
        explanation: 'x² = 9 → x = ±√9 = ±3.',
      },
      {
        id: 'l6-p2',
        subject: 'matematicas',
        topic: 'Discriminante',
        prompt: String.raw`¿Cuántas soluciones reales tiene $x^2+2x+5=0$?`,
        options: [
          'Ninguna solución real',
          'Dos soluciones reales',
          'Una solución real',
          'Infinitas soluciones',
        ],
        correctIndex: 0,
        optionFeedback: [
          '¡Correcto! Δ = 2² − 4(1)(5) = 4 − 20 = −16 < 0, así que no hay soluciones reales.',
          'El discriminante es negativo, no positivo.',
          'Una solución real requiere discriminante igual a 0.',
          'Una ecuación cuadrática no puede tener infinitas soluciones reales.',
        ],
        explanation:
          'Δ = b² − 4ac = 4 − 20 = −16. Como es negativo, no existen soluciones reales.',
      },
      {
        id: 'l6-p3',
        subject: 'matematicas',
        topic: 'Trinomio cuadrado perfecto',
        prompt: String.raw`Resuelve $x^2-6x+9=0$.`,
        options: [
          String.raw`$x=3$`,
          String.raw`$x=-3$`,
          String.raw`$x=\pm3$`,
          String.raw`$x=9$`,
        ],
        correctIndex: 0,
        optionFeedback: [
          '¡Correcto! El trinomio es (x − 3)² = 0, así que x = 3 es una solución doble.',
          'El signo es incorrecto: (x − 3)² = 0 implica x = 3.',
          'Hay una sola solución real (doble), no dos distintas.',
          'Sustituye: 9² − 6(9) + 9 = 36, no 0.',
        ],
        explanation:
          'x² − 6x + 9 = (x − 3)². La ecuación (x − 3)² = 0 tiene la solución doble x = 3.',
      },
    ],
    challenge: {
      id: 'l6-r1',
      subject: 'matematicas',
      topic: 'Discriminante y parámetros',
      prompt: String.raw`Si la ecuación $x^2-4x+m=0$ tiene una sola solución real, ¿cuánto vale $m$?`,
      options: ['4', '−4', '2', '16'],
      correctIndex: 0,
      optionFeedback: [
        '¡Correcto! Una solución doble exige Δ = 0: 16 − 4m = 0, entonces m = 4.',
        'Con m = −4 el discriminante sería 16 + 16 = 32, positivo: dos soluciones.',
        'Con m = 2, Δ = 16 − 8 = 8, positivo: dos soluciones.',
        'Con m = 16, Δ = 16 − 64 = −48, negativo: ninguna solución real.',
      ],
      explanation:
        'Para una sola solución real, el discriminante debe ser cero: (−4)² − 4(1)(m) = 0 → 16 − 4m = 0 → m = 4.',
      unamNote:
        'Reactivo UNAM: relaciona el número de soluciones con el signo del discriminante.',
    },
  },
];

export const FREE_LESSON_IDS = LESSONS.filter((lesson) => lesson.free).map(
  (lesson) => lesson.id,
);

export const LESSON_MAP = new Map(
  LESSONS.map((lesson) => [lesson.id, lesson]),
);

export function getLesson(id: string | undefined): Lesson | undefined {
  return id ? LESSON_MAP.get(id) : undefined;
}
