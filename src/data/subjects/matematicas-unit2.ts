import type { CurriculumUnit } from '../../types/curriculum';
import {
  challenge,
  guided,
  item,
  sorterScreen,
  t,
  textScreen,
} from './math-shared';

export const MATH_UNIT_2: CurriculumUnit = {
  id: 'mate-u2',
  subject: 'matematicas',
  order: 2,
  title: 'Unidad 2 · Funciones, Logaritmos y Trigonometría',
  description:
    'Domina funciones, dominio y rango, exponenciales, logaritmos, razones trigonométricas, identidades y leyes de senos y cosenos.',
  lessons: [
    {
      id: 'mate-u2-l1',
      subject: 'matematicas',
      order: 7,
      title: 'Funciones algebraicas, dominio y rango',
      subtitle:
        'Evalúa funciones y detecta restricciones sin calculadora.',
      unit: 'Unidad 2 · Funciones, Logaritmos y Trigonometría',
      minutes: 17,
      xp: 80,
      free: false,
      visual: 'concept',
      objectives: [
        'Evaluar una función algebraica en un valor dado.',
        'Determinar restricciones de dominio por denominadores y raíces pares.',
        'Distinguir una función de una relación que no pasa la prueba de la recta vertical.',
      ],
      concept: {
        title: 'Una entrada, una salida',
        body: 'Una función asigna a cada valor del dominio una sola salida. El dominio son los valores de x permitidos: el denominador nunca puede ser cero y el radicando de una raíz par debe ser mayor o igual que cero. La gráfica de una función pasa la prueba de la recta vertical: ninguna recta vertical la corta más de una vez.',
        examples: [
          {
            tex: String.raw`f(x)=2x^2-3x+1 \;\Rightarrow\; f(-2)=8+6+1=15`,
            caption: 'Sustituye cada x por −2 y respeta los signos.',
          },
          {
            tex: String.raw`f(x)=\frac{1}{x-3}\;\Rightarrow\; x\ne 3`,
            caption: 'El denominador no puede ser cero.',
          },
        ],
      },
      guided: [
        guided(
          'u2l1-g1',
          'Paso 1 · Evalúa una función',
          String.raw`Si $f(x)=2x^2-3x+1$, ¿cuál es el valor de $f(-2)$?`,
          ['15', '3', '−1', '11'],
          0,
          [
            '¡Correcto! 2(−2)² − 3(−2) + 1 = 8 + 6 + 1 = 15.',
            'Obtuviste 3 probablemente al calcular 2(−2)² − 3(2) + 1; el término −3x con x = −2 vale +6.',
            'Obtuviste −1 si usaste −3(−2) como −6 y luego 8 − 6 + 1. El producto de dos negativos es positivo.',
            'Obtuviste 11 si ignoraste el término −3x; debes sustituir x en todos los términos.',
          ],
        ),
        guided(
          'u2l1-g2',
          'Paso 2 · Restricción por denominador',
          String.raw`¿Cuál es el dominio de $f(x)=\frac{1}{x-3}$?`,
          [
            String.raw`$x\ne 3$`,
            String.raw`$x\ge 3$`,
            String.raw`$x>0$`,
            'Todos los números reales',
          ],
          0,
          [
            '¡Correcto! El denominador x − 3 no puede ser cero, así que x ≠ 3.',
            'La raíz no aparece en esta función; x = 3 no se permite, pero x < 3 sí se permite.',
            'La restricción viene del denominador, no de que x sea positivo.',
            'El denominador se anula en x = 3; por eso no todo real pertenece al dominio.',
          ],
        ),
        guided(
          'u2l1-g3',
          'Paso 3 · Reconoce una función',
          '¿Cuál de estas relaciones sí representa una función y = f(x)?',
          [
            String.raw`$y=x^2$`,
            String.raw`$x=y^2$`,
            String.raw`$x^2+y^2=9$`,
            String.raw`$y^2=x$`,
          ],
          0,
          [
            '¡Muy bien! Para cada x hay una sola y: y = x² pasa la prueba de la recta vertical.',
            'Para un mismo x positivo hay dos valores de y; no es una función de x.',
            'La circunferencia falla la prueba de la recta vertical: una x puede tener dos valores de y.',
            'Es equivalente a x = y²; para un x positivo hay dos valores de y.',
          ],
        ),
      ],
      practice: [
        {
          id: 'u2l1-p1',
          subject: 'matematicas',
          topic: 'Evaluación de funciones',
          prompt: String.raw`Si $f(x)=x^2+2x-3$, ¿cuál es el valor de $f(-1)$?`,
          options: ['−4', '0', '−2', '4'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! (−1)² + 2(−1) − 3 = 1 − 2 − 3 = −4.',
            'Si obtuviste 0, calculaste 2(−1) como +2. El término vale −2, así que 1 − 2 − 3 = −4.',
            'Si obtuviste −2, olvidaste restar el 3 final. Debes usar todos los términos.',
            'Si obtuviste 4, evaluaste en x = 1, no en x = −1.',
          ],
          explanation:
            'Sustituye x = −1: 1 − 2 − 3 = −4.',
        },
        {
          id: 'u2l1-p2',
          subject: 'matematicas',
          topic: 'Dominio con raíz',
          prompt: String.raw`¿Cuál es el dominio de $f(x)=\sqrt{x-5}$?`,
          options: [
            String.raw`$x\ge 5$`,
            String.raw`$x>5$`,
            String.raw`$x\le 5$`,
            'Todos los números reales',
          ],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! El radicando debe cumplir x − 5 ≥ 0, es decir, x ≥ 5.',
            'Excluiste x = 5, pero √0 = 0 es válido. El intervalo incluye el 5.',
            'Invertiste la desigualdad: x − 5 ≥ 0 implica x ≥ 5, no x ≤ 5.',
            'La raíz cuadrada de un negativo no es real; por eso hay una restricción.',
          ],
          explanation:
            'x − 5 ≥ 0 → x ≥ 5. El dominio es [5, ∞).',
        },
        {
          id: 'u2l1-p3',
          subject: 'matematicas',
          topic: 'Dominio con denominador',
          prompt: String.raw`¿Cuál es el dominio de $f(x)=\frac{x+1}{x^2-4}$?`,
          options: [
            String.raw`$x\ne \pm 2$`,
            String.raw`$x\ne 2$`,
            String.raw`$x\ne -2$`,
            'Todos los números reales',
          ],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! x² − 4 = (x − 2)(x + 2), así que se excluyen x = 2 y x = −2.',
            'Falta excluir x = −2, porque (−2)² − 4 también es cero.',
            'Falta excluir x = 2, porque 2² − 4 también es cero.',
            'El denominador se anula en dos valores; no puede ser todo real.',
          ],
          explanation:
            'x² − 4 = 0 → x = 2 o x = −2. Por eso x ≠ ±2.',
        },
      ],
      challenge: challenge(
        'mate-u2-l1-r1',
        'Dominio combinado · Trampa UNAM',
        String.raw`¿Cuál es el dominio de $f(x)=\frac{\sqrt{x-2}}{x-5}$?`,
        [
          String.raw`$[2,5)\cup(5,\infty)$`,
          String.raw`$[2,\infty)$`,
          String.raw`$(2,5)$`,
          String.raw`$(-\infty,2]$`,
        ],
        0,
        [
          '¡Correcto! La raíz exige x ≥ 2 y el denominador exige x ≠ 5. El dominio es [2, 5) ∪ (5, ∞).',
          'Olvidaste excluir x = 5, donde el denominador se hace cero.',
          'Ese intervalo es demasiado estrecho: también se permiten valores mayores que 5.',
          'Ese intervalo va en la dirección contraria y no cumple x − 2 ≥ 0 para x > 2.',
        ],
        'Se cruzan dos restricciones: x − 2 ≥ 0 y x − 5 ≠ 0. La solución es [2, 5) ∪ (5, ∞).',
        'Reactivo UNAM: cuando hay raíz y denominador, aplica ambas restricciones y excluye el punto que anula el denominador.',
      ),
      screens: [
        textScreen({
          type: 'text-highlighter',
          id: 'mate-u2-l1-s1',
          subject: 'matematicas',
          contextLabel: 'Matemáticas · Dominio con raíz',
          instruction:
            'Toca las dos expresiones que describen la restricción del dominio.',
          selectionMode: 'multiple',
          defaultWrongFeedback:
            'Esa expresión no es una restricción de dominio. Busca la condición del radicando y su consecuencia para x.',
          successExplanation:
            '¡Correcto! La raíz exige x − 4 ≥ 0, que equivale a x ≥ 4. Esas dos expresiones describen la misma restricción.',
          tokens: [
            t('t1', 'En'),
            t(
              't2',
              'f(x)=√(x−4)',
              false,
              'La función completa no es la restricción; lo relevante es el radicando.',
            ),
            t('t3', ','),
            t('t4', 'el'),
            t('t5', 'dominio'),
            t('t6', 'exige'),
            t('t7', 'x−4 ≥ 0', true),
            t('t8', ','),
            t('t9', 'es'),
            t('t10', 'decir'),
            t('t11', ','),
            t('t12', 'x ≥ 4', true),
            t('t13', '.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'mate-u2-l1-s2',
          subject: 'matematicas',
          contextLabel: 'Matemáticas · Función o no función',
          instruction:
            'Clasifica cada relación según represente o no una función y = f(x).',
          successExplanation:
            '¡Excelente! Una relación es función si cada x del dominio tiene una sola y. La circunferencia, la parábola horizontal y la recta vertical fallan la prueba de la recta vertical.',
          buckets: [
            {
              id: 'b1',
              title: 'Sí es función',
              subtitle: 'Una sola y para cada x',
            },
            {
              id: 'b2',
              title: 'No es función',
              subtitle: 'Una x con varias y',
            },
          ],
          items: [
            item(
              'i1',
              'y = x²',
              'b1',
              'Para cada x hay una sola y; es una parábola vertical: sí es función.',
            ),
            item(
              'i2',
              'x = y²',
              'b2',
              'Para un x positivo hay dos valores de y; falla la recta vertical.',
            ),
            item(
              'i3',
              'x² + y² = 9',
              'b2',
              'Es una circunferencia: una x puede tener dos valores de y.',
            ),
            item(
              'i4',
              'y = √x',
              'b1',
              'Se toma la raíz principal; para cada x ≥ 0 hay una sola y.',
            ),
            item(
              'i5',
              'y² = x',
              'b2',
              'Es equivalente a x = y²; para x > 0 hay dos valores de y.',
            ),
            item(
              'i6',
              'x = 3',
              'b2',
              'Es una recta vertical: para x = 3 hay infinitos valores de y.',
            ),
          ],
        }),
        textScreen({
          type: 'text-highlighter',
          id: 'mate-u2-l1-s3',
          subject: 'matematicas',
          contextLabel: 'Matemáticas · Denominador distinto de cero',
          instruction:
            'Toca las tres palabras o expresiones que explican la restricción.',
          selectionMode: 'multiple',
          defaultWrongFeedback:
            'Esa palabra no explica la restricción. Fíjate en la parte del cociente que no puede anularse.',
          successExplanation:
            '¡Correcto! El denominador no puede ser cero, por eso se excluye x = 2 del dominio.',
          tokens: [
            t('t1', 'En'),
            t('t2', 'f(x)=1/(x−2)', false, 'La función completa no es la causa; la restricción está en el denominador.'),
            t('t3', ','),
            t('t4', 'el'),
            t('t5', 'denominador', true),
            t('t6', 'no'),
            t('t7', 'puede'),
            t('t8', 'ser'),
            t('t9', 'cero', true),
            t('t10', ':'),
            t('t11', 'x ≠ 2', true),
            t('t12', '.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'mate-u2-l1-s4',
          subject: 'matematicas',
          contextLabel: 'Matemáticas · Dominio y rango',
          instruction:
            'Clasifica cada condición según corresponda al dominio o al rango.',
          successExplanation:
            '¡Bien! El dominio restringe los valores de x; el rango describe los valores de y que la función puede producir.',
          buckets: [
            {
              id: 'b1',
              title: 'Restricción de dominio',
              subtitle: 'Valores de x',
            },
            {
              id: 'b2',
              title: 'Valor del rango',
              subtitle: 'Valores de y',
            },
          ],
          items: [
            item(
              'i1',
              'x ≠ 2',
              'b1',
              'Excluye un valor de entrada: restricción de dominio.',
            ),
            item(
              'i2',
              'y ≥ 0',
              'b2',
              'Describe los valores de salida: valor del rango.',
            ),
            item(
              'i3',
              'x ≥ 5',
              'b1',
              'Limita los valores de x: restricción de dominio.',
            ),
            item(
              'i4',
              'y ≠ 0',
              'b2',
              'Indica que la salida nunca es cero: valor del rango.',
            ),
            item(
              'i5',
              'x ∈ ℝ',
              'b1',
              'Afirma que cualquier real entra en la función: dominio.',
            ),
            item(
              'i6',
              'y ≥ 4',
              'b2',
              'La función produce valores desde 4 en adelante: rango.',
            ),
          ],
        }),
      ],
    },
    {
      id: 'mate-u2-l2',
      subject: 'matematicas',
      order: 8,
      title: 'Funciones exponenciales y logarítmicas',
      subtitle:
        'Traduce entre potencias y logaritmos, aplica sus leyes y despeja exponentes.',
      unit: 'Unidad 2 · Funciones, Logaritmos y Trigonometría',
      minutes: 18,
      xp: 85,
      free: false,
      visual: 'concept',
      objectives: [
        'Convertir una potencia en su forma logarítmica y viceversa.',
        'Aplicar las leyes de los logaritmos sin inventar operaciones.',
        'Resolver ecuaciones exponenciales igualando bases.',
      ],
      concept: {
        title: 'La potencia y su espejo',
        body: 'La igualdad b^y = x equivale a log_b(x) = y, siempre que b > 0, b ≠ 1 y x > 0. Las leyes de los logaritmos convierten productos en sumas, cocientes en restas y potencias en multiplicaciones: log(AB) = log A + log B, log(A/B) = log A − log B y log(A^n) = n log A.',
        examples: [
          {
            tex: String.raw`2^5=32 \;\Longleftrightarrow\; \log_2(32)=5`,
            caption: 'La base de la potencia es la base del logaritmo.',
          },
          {
            tex: String.raw`2^{3x-1}=16 \;\Rightarrow\; 2^{3x-1}=2^4 \;\Rightarrow\; 3x-1=4`,
            caption: 'Iguala las bases para comparar los exponentes.',
          },
        ],
      },
      guided: [
        guided(
          'u2l2-g1',
          'Paso 1 · De potencia a logaritmo',
          String.raw`¿Cuál es la forma logarítmica de $2^5=32$?`,
          [
            String.raw`$\log_2(32)=5$`,
            String.raw`$\log_{32}(2)=5$`,
            String.raw`$\log_5(32)=2$`,
            String.raw`$\log_2(5)=32$`,
          ],
          0,
          [
            '¡Correcto! La base 2 pasa a ser base del logaritmo: log₂ 32 = 5.',
            'Colocaste 32 como base; la base de la potencia es 2.',
            'Intercambiaste la base y el resultado; la base es 2 y el exponente es 5.',
            'Confundiste el exponente con el argumento: el argumento es 32.',
          ],
        ),
        guided(
          'u2l2-g2',
          'Paso 2 · Evalúa un logaritmo',
          String.raw`¿Cuál es el valor de $\log_3(81)$?`,
          ['4', '3', '27', '81'],
          0,
          [
            '¡Correcto! 3⁴ = 81, así que log₃ 81 = 4.',
            'Probaste 3³ = 27, no 81. El exponente correcto es 4.',
            '27 es 3³; el argumento del logaritmo es 81.',
            '81 es el argumento; buscamos el exponente al que se eleva 3.',
          ],
        ),
        guided(
          'u2l2-g3',
          'Paso 3 · Iguala exponentes',
          String.raw`Resuelve $2^{3x-1}=16$.`,
          [
            String.raw`$x=\frac{5}{3}$`,
            String.raw`$x=\frac{4}{3}$`,
            String.raw`$x=5$`,
            String.raw`$x=1$`,
          ],
          0,
          [
            '¡Correcto! 16 = 2⁴, entonces 3x − 1 = 4; al sumar 1 queda 3x = 5 y x = 5/3.',
            'Olvidaste sumar 1: 3x − 1 = 4 implica 3x = 5, no 3x = 4.',
            'Ese sería el valor de 3x + 2 o un despeje incompleto; aquí x = 5/3.',
            'Sustituye: 2^(3−1) = 4, no 16. El exponente debe valer 4.',
          ],
        ),
      ],
      practice: [
        {
          id: 'u2l2-p1',
          subject: 'matematicas',
          topic: 'Logaritmos',
          prompt: String.raw`¿Cuál es el valor de $\log_5(125)$?`,
          options: ['3', '2', '5', '25'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! 5³ = 125, por eso log₅ 125 = 3.',
            '5² = 25, no 125. El exponente correcto es 3.',
            '5 es la base, no el exponente que produce 125.',
            '25 es 5²; el argumento del logaritmo es 125.',
          ],
          explanation: 'log₅ 125 = 3 porque 5³ = 125.',
        },
        {
          id: 'u2l2-p2',
          subject: 'matematicas',
          topic: 'Leyes de logaritmos',
          prompt: String.raw`¿Cuánto vale $\log_2(8)+\log_2(4)$?`,
          options: ['5', '3', '2', '6'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! log₂ 8 = 3 y log₂ 4 = 2; la suma es 5.',
            'Ese es solo log₂ 8; falta sumar log₂ 4 = 2.',
            'Ese es solo log₂ 4; falta sumar log₂ 8 = 3.',
            'Multiplicaste los logaritmos en lugar de sumarlos: 3 + 2 = 5.',
          ],
          explanation:
            'log₂ 8 = 3 y log₂ 4 = 2. Por lo tanto, la suma es 5.',
        },
        {
          id: 'u2l2-p3',
          subject: 'matematicas',
          topic: 'Ecuaciones exponenciales',
          prompt: String.raw`Resuelve $3^{2x+1}=27$.`,
          options: ['1', '2', '1.5', '0'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! 27 = 3³, entonces 2x + 1 = 3; al restar 1 queda 2x = 2 y x = 1.',
            'Sustituye x = 2: 3^(5) = 243, no 27.',
            'Si x = 1.5, el exponente sería 4 y 3⁴ = 81, no 27.',
            'Si x = 0, el exponente sería 1 y 3¹ = 3, no 27.',
          ],
          explanation:
            '27 = 3³ → 2x + 1 = 3 → 2x = 2 → x = 1.',
        },
      ],
      challenge: challenge(
        'mate-u2-l2-r1',
        'Ecuación logarítmica · Trampa UNAM',
        String.raw`Resuelve $\log_2(x)+\log_2(x-2)=3$.`,
        ['4', '−2', '4 o −2', '8'],
        0,
        [
          '¡Correcto! log₂[x(x−2)] = 3 → x² − 2x = 8 → (x−4)(x+2)=0. Como x > 2, la única solución válida es x = 4.',
          'x = −2 hace negativo el argumento x − 2 y también x; no pertenece al dominio del logaritmo.',
          'Aunque −2 satisface la ecuación algebraica, no es válido porque los argumentos de log₂ deben ser positivos.',
          'Con x = 8: log₂ 8 + log₂ 6 = 3 + log₂ 6, que no es 3.',
        ],
        'Aplica log(AB): log₂[x(x−2)] = 3. Entonces x² − 2x = 8, x² − 2x − 8 = 0 y (x−4)(x+2)=0. La restricción x > 2 descarta −2.',
        'Trampa UNAM: siempre verifica que los argumentos del logaritmo sean positivos; una solución algebraica puede no pertenecer al dominio.',
      ),
      screens: [
        textScreen({
          type: 'text-highlighter',
          id: 'mate-u2-l2-s1',
          subject: 'matematicas',
          contextLabel: 'Matemáticas · Ecuación exponencial',
          instruction:
            'Toca las dos expresiones que permiten igualar los exponentes.',
          selectionMode: 'multiple',
          defaultWrongFeedback:
            'Esa expresión no ayuda a igualar las bases. Busca la potencia de 2 equivalente a 16 y la igualdad de exponentes.',
          successExplanation:
            '¡Correcto! 16 = 2⁴ permite escribir 2^(3x−1) = 2⁴; al igualar bases, los exponentes cumplen 3x − 1 = 4.',
          tokens: [
            t('t1', 'La'),
            t('t2', 'ecuación'),
            t('t3', '2^(3x−1)=16'),
            t('t4', 'se'),
            t('t5', 'resuelve'),
            t('t6', 'al'),
            t('t7', 'escribir'),
            t('t8', '16=2^4', true),
            t('t9', ';'),
            t('t10', 'entonces'),
            t('t11', '3x−1=4', true),
            t('t12', '.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'mate-u2-l2-s2',
          subject: 'matematicas',
          contextLabel: 'Matemáticas · Potencia y logaritmo',
          instruction:
            'Clasifica cada igualdad según esté escrita en forma exponencial o logarítmica.',
          successExplanation:
            '¡Excelente! La forma exponencial tiene la potencia b^y = x; la logarítmica invierte los papeles: log_b(x) = y.',
          buckets: [
            {
              id: 'b1',
              title: 'Forma exponencial',
              subtitle: 'b^y = x',
            },
            {
              id: 'b2',
              title: 'Forma logarítmica',
              subtitle: 'log_b(x) = y',
            },
          ],
          items: [
            item('i1', '2⁵ = 32', 'b1', 'Es una potencia con base 2 y exponente 5.'),
            item('i2', 'log₂ 32 = 5', 'b2', 'Es la forma logarítmica equivalente.'),
            item('i3', '10³ = 1000', 'b1', 'La base 10 se eleva al cubo.'),
            item('i4', 'log 1000 = 3', 'b2', 'El logaritmo base 10 de 1000 es 3.'),
            item('i5', '3⁴ = 81', 'b1', 'La base 3 se eleva a la cuarta potencia.'),
            item('i6', 'log₃ 81 = 4', 'b2', 'Es la forma logarítmica de 3⁴ = 81.'),
          ],
        }),
        textScreen({
          type: 'text-highlighter',
          id: 'mate-u2-l2-s3',
          subject: 'matematicas',
          contextLabel: 'Matemáticas · Leyes de logaritmos',
          instruction: 'Toca las tres leyes de logaritmos.',
          selectionMode: 'multiple',
          defaultWrongFeedback:
            'Esa expresión no es una ley de logaritmos. Recuerda que el logaritmo de un producto es una suma, no el producto de logaritmos.',
          successExplanation:
            '¡Correcto! Las tres leyes son log(AB) = log A + log B, log(A/B) = log A − log B y log(A^n) = n log A.',
          tokens: [
            t('t1', 'log(AB)=log A + log B', true),
            t('t2', ';'),
            t('t3', 'log(A/B)=log A − log B', true),
            t('t4', ';'),
            t('t5', 'log(A^n)=n log A', true),
            t('t6', '.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'mate-u2-l2-s4',
          subject: 'matematicas',
          contextLabel: 'Matemáticas · Errores con logaritmos',
          instruction:
            'Clasifica cada aplicación según sea correcta o cometa un error típico.',
          successExplanation:
            '¡Bien! Los logaritmos convierten productos en sumas, cocientes en restas y potencias en multiplicaciones; no distribuyen sobre sumas o restas.',
          buckets: [
            {
              id: 'b1',
              title: 'Aplicación correcta',
              subtitle: 'Usa una ley válida',
            },
            {
              id: 'b2',
              title: 'Error típico',
              subtitle: 'Distribuye donde no debe',
            },
          ],
          items: [
            item(
              'i1',
              'log(4·5) = log 4 + log 5',
              'b1',
              'La ley del producto convierte el producto en suma.',
            ),
            item(
              'i2',
              'log(4+5) = log 4 + log 5',
              'b2',
              'No existe una ley para el logaritmo de una suma.',
            ),
            item(
              'i3',
              'log(2³) = 3 log 2',
              'b1',
              'La ley de la potencia baja el exponente como factor.',
            ),
            item(
              'i4',
              'log(6/2) = log 6 − log 2',
              'b1',
              'La ley del cociente convierte la división en resta.',
            ),
            item(
              'i5',
              'log(6−2) = log 6 − log 2',
              'b2',
              'El logaritmo de una resta no se distribuye.',
            ),
            item(
              'i6',
              'log(3²) = 2 log 3',
              'b1',
              'El exponente 2 se convierte en factor.',
            ),
          ],
        }),
      ],
    },
    {
      id: 'mate-u2-l3',
      subject: 'matematicas',
      order: 9,
      title: 'Trigonometría básica y ángulos notables',
      subtitle:
        'Usa seno, coseno y tangente, y memoriza los valores exactos sin calculadora.',
      unit: 'Unidad 2 · Funciones, Logaritmos y Trigonometría',
      minutes: 18,
      xp: 90,
      free: false,
      visual: 'concept',
      objectives: [
        'Aplicar las razones trigonométricas en triángulos rectángulos.',
        'Convertir ángulos notables entre grados y radianes.',
        'Recordar los valores exactos de 30°, 45° y 60°.',
      ],
      concept: {
        title: 'El triángulo que lo explica todo',
        body: 'En un triángulo rectángulo, sin θ = opuesto/hipotenusa, cos θ = adyacente/hipotenusa y tan θ = opuesto/adyacente. Los ángulos notables tienen equivalencias exactas: 30° = π/6, 45° = π/4 y 60° = π/3. Sus valores se obtienen de triángulos de referencia, no de una calculadora.',
        examples: [
          {
            tex: String.raw`\sin\theta=\frac{\text{opuesto}}{\text{hipotenusa}},\quad \cos\theta=\frac{\text{adyacente}}{\text{hipotenusa}}`,
            caption: 'SOH-CAH-TOA: identifica los lados respecto al ángulo.',
          },
          {
            tex: String.raw`30^\circ=\frac{\pi}{6},\quad 45^\circ=\frac{\pi}{4},\quad 60^\circ=\frac{\pi}{3}`,
            caption: 'Conversión de grados a radianes multiplicando por π/180.',
          },
        ],
      },
      guided: [
        guided(
          'u2l3-g1',
          'Paso 1 · Razón seno',
          'En un triángulo rectángulo, el cateto opuesto a θ mide 3 y la hipotenusa mide 5. ¿Cuánto vale sin θ?',
          [String.raw`$\frac{3}{5}$`, String.raw`$\frac{5}{3}$`, String.raw`$\frac{3}{4}$`, String.raw`$\frac{4}{5}$`],
          0,
          [
            '¡Correcto! sin θ = opuesto/hipotenusa = 3/5.',
            'Invertiste la razón; la hipotenusa va en el denominador.',
            '3/4 sería tangente si el adyacente midiera 4, no seno.',
            '4/5 sería coseno si el adyacente midiera 4, no seno.',
          ],
        ),
        guided(
          'u2l3-g2',
          'Paso 2 · Grados a radianes',
          String.raw`¿A cuántos radianes equivalen $30^\circ$?`,
          [
            String.raw`$\frac{\pi}{6}$`,
            String.raw`$\frac{\pi}{4}$`,
            String.raw`$\frac{\pi}{3}$`,
            String.raw`$\frac{\pi}{2}$`,
          ],
          0,
          [
            '¡Correcto! 30° · π/180 = π/6.',
            'π/4 equivale a 45°, no a 30°.',
            'π/3 equivale a 60°, no a 30°.',
            'π/2 equivale a 90°, no a 30°.',
          ],
        ),
        guided(
          'u2l3-g3',
          'Paso 3 · Valor exacto',
          String.raw`¿Cuál es el valor exacto de $\sin 30^\circ$?`,
          [
            String.raw`$\frac{1}{2}$`,
            String.raw`$\frac{\sqrt{3}}{2}$`,
            String.raw`$\frac{\sqrt{2}}{2}$`,
            '1',
          ],
          0,
          [
            '¡Correcto! En el triángulo de 30°-60°-90°, sin 30° = 1/2.',
            '√3/2 es cos 30° o sin 60°, no sin 30°.',
            '√2/2 corresponde a 45°, no a 30°.',
            'sin 90° = 1; sin 30° = 1/2.',
          ],
        ),
      ],
      practice: [
        {
          id: 'u2l3-p1',
          subject: 'matematicas',
          topic: 'Ángulos notables',
          prompt: String.raw`¿Cuál es el valor exacto de $\cos 60^\circ$?`,
          options: [
            String.raw`$\frac{1}{2}$`,
            String.raw`$\frac{\sqrt{3}}{2}$`,
            String.raw`$\frac{\sqrt{2}}{2}$`,
            '1',
          ],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! cos 60° = 1/2.',
            '√3/2 es cos 30° o sin 60°, no cos 60°.',
            '√2/2 corresponde a 45°, no a 60°.',
            'cos 0° = 1; cos 60° = 1/2.',
          ],
          explanation: 'En el triángulo de 30°-60°-90°, cos 60° = 1/2.',
        },
        {
          id: 'u2l3-p2',
          subject: 'matematicas',
          topic: 'Radianes',
          prompt: String.raw`¿A cuántos radianes equivalen $45^\circ$?`,
          options: [
            String.raw`$\frac{\pi}{4}$`,
            String.raw`$\frac{\pi}{6}$`,
            String.raw`$\frac{\pi}{3}$`,
            String.raw`$\frac{\pi}{2}$`,
          ],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! 45° · π/180 = π/4.',
            'π/6 equivale a 30°, no a 45°.',
            'π/3 equivale a 60°, no a 45°.',
            'π/2 equivale a 90°, no a 45°.',
          ],
          explanation: '45° = 45π/180 = π/4.',
        },
        {
          id: 'u2l3-p3',
          subject: 'matematicas',
          topic: 'Razones trigonométricas',
          prompt:
            'En un triángulo rectángulo, la hipotenusa mide 13 y el cateto opuesto a A mide 5. ¿Cuánto vale sin A?',
          options: [
            String.raw`$\frac{5}{13}$`,
            String.raw`$\frac{12}{13}$`,
            String.raw`$\frac{5}{12}$`,
            String.raw`$\frac{13}{5}$`,
          ],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! sin A = opuesto/hipotenusa = 5/13.',
            '12/13 sería cos A si el adyacente midiera 12; el opuesto es 5.',
            '5/12 sería tan A, no seno.',
            'Invertiste la razón; la hipotenusa va en el denominador.',
          ],
          explanation: 'sin A = 5/13.',
        },
      ],
      challenge: challenge(
        'mate-u2-l3-r1',
        'Valor exacto · Trampa UNAM',
        String.raw`¿Cuál es el valor exacto de $\tan 60^\circ$?`,
        [
          String.raw`$\sqrt{3}$`,
          '1',
          String.raw`$\frac{1}{\sqrt{3}}$`,
          String.raw`$\frac{\sqrt{3}}{2}$`,
        ],
        0,
        [
          '¡Correcto! tan 60° = √3. En el triángulo de 30°-60°-90°, opuesto/adyacente = (√3/2)/(1/2) = √3.',
          'tan 45° = 1, no tan 60°.',
          '1/√3 = √3/3 es tan 30°, no tan 60°.',
          '√3/2 es sin 60° o cos 30°, no la tangente.',
        ],
        'tan 60° = sin 60°/cos 60° = (√3/2)/(1/2) = √3.',
        'Reactivo UNAM: no confundas seno, coseno y tangente de ángulos notables. Escribe la razón antes de sustituir.',
      ),
      screens: [
        textScreen({
          type: 'text-highlighter',
          id: 'mate-u2-l3-s1',
          subject: 'matematicas',
          contextLabel: 'Matemáticas · Razones trigonométricas',
          instruction:
            'Toca las tres razones trigonométricas correctas.',
          selectionMode: 'multiple',
          defaultWrongFeedback:
            'Esa expresión no corresponde a una razón trigonométrica básica. Revisa qué lado va en el numerador y cuál en el denominador.',
          successExplanation:
            '¡Correcto! sin θ = opuesto/hipotenusa, cos θ = adyacente/hipotenusa y tan θ = opuesto/adyacente.',
          tokens: [
            t('t1', 'En'),
            t('t2', 'un'),
            t('t3', 'triángulo'),
            t('t4', 'rectángulo:'),
            t('t5', 'sin θ = opuesto/hipotenusa', true),
            t('t6', ','),
            t('t7', 'cos θ = adyacente/hipotenusa', true),
            t('t8', 'y'),
            t('t9', 'tan θ = opuesto/adyacente', true),
            t('t10', '.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'mate-u2-l3-s2',
          subject: 'matematicas',
          contextLabel: 'Matemáticas · Grados y radianes',
          instruction:
            'Clasifica cada medida angular según su unidad.',
          successExplanation:
            '¡Excelente! 30°, 45°, 60° y 90° equivalen a π/6, π/4, π/3 y π/2 radianes, respectivamente.',
          buckets: [
            { id: 'b1', title: 'Grados', subtitle: 'Medida en grados' },
            { id: 'b2', title: 'Radianes', subtitle: 'Medida en radianes' },
          ],
          items: [
            item('i1', '30°', 'b1', 'El símbolo ° indica grados.'),
            item('i2', 'π/6', 'b2', 'π/6 es la medida en radianes de 30°.'),
            item('i3', '45°', 'b1', '45° está expresado en grados.'),
            item('i4', 'π/4', 'b2', 'π/4 equivale a 45°.'),
            item('i5', '60°', 'b1', '60° está expresado en grados.'),
            item('i6', 'π/3', 'b2', 'π/3 equivale a 60°.'),
            item('i7', '90°', 'b1', '90° está expresado en grados.'),
            item('i8', 'π/2', 'b2', 'π/2 equivale a 90°.'),
          ],
        }),
        textScreen({
          type: 'text-highlighter',
          id: 'mate-u2-l3-s3',
          subject: 'matematicas',
          contextLabel: 'Matemáticas · Valores exactos',
          instruction:
            'Toca los tres valores exactos correctos para los ángulos notables.',
          selectionMode: 'multiple',
          defaultWrongFeedback:
            'Ese valor no corresponde al ángulo indicado. Distingue entre 30°, 45° y 60° antes de elegir.',
          successExplanation:
            '¡Correcto! sin 30° = 1/2, cos 45° = √2/2 y tan 60° = √3. Son valores exactos que conviene reconocer sin calculadora.',
          tokens: [
            t('t1', 'Los'),
            t('t2', 'valores'),
            t('t3', 'exactos'),
            t('t4', 'son'),
            t('t5', 'sin 30° = 1/2', true),
            t('t6', ','),
            t('t7', 'cos 45° = √2/2', true),
            t('t8', 'y'),
            t('t9', 'tan 60° = √3', true),
            t('t10', '.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'mate-u2-l3-s4',
          subject: 'matematicas',
          contextLabel: 'Matemáticas · Seno, coseno y tangente',
          instruction:
            'Clasifica cada razón o valor según la función trigonométrica que le corresponde.',
          successExplanation:
            '¡Bien! Seno usa opuesto/hipotenusa, coseno usa adyacente/hipotenusa y tangente usa opuesto/adyacente.',
          buckets: [
            { id: 'b1', title: 'Seno', subtitle: 'sin θ' },
            { id: 'b2', title: 'Coseno', subtitle: 'cos θ' },
            { id: 'b3', title: 'Tangente', subtitle: 'tan θ' },
          ],
          items: [
            item('i1', 'opuesto/hipotenusa', 'b1', 'Es la razón del seno.'),
            item('i2', 'adyacente/hipotenusa', 'b2', 'Es la razón del coseno.'),
            item('i3', 'opuesto/adyacente', 'b3', 'Es la razón de la tangente.'),
            item('i4', 'sin 30° = 1/2', 'b1', 'La expresión comienza con seno.'),
            item('i5', 'cos 60° = 1/2', 'b2', 'La expresión comienza con coseno.'),
            item('i6', 'tan 45° = 1', 'b3', 'La expresión comienza con tangente.'),
          ],
        }),
      ],
    },
    {
      id: 'mate-u2-l4',
      subject: 'matematicas',
      order: 10,
      title: 'Identidades trigonométricas, Ley de Senos y Ley de Cosenos',
      subtitle:
        'Reconoce identidades y decide qué ley aplicar en un triángulo no rectángulo.',
      unit: 'Unidad 2 · Funciones, Logaritmos y Trigonometría',
      minutes: 19,
      xp: 95,
      free: false,
      visual: 'concept',
      objectives: [
        'Aplicar la identidad pitagórica y las identidades recíprocas.',
        'Resolver triángulos con la Ley de Senos cuando hay pares lado-ángulo opuesto.',
        'Elegir la Ley de Cosenos para casos SAS o SSS.',
      ],
      concept: {
        title: 'Identidades y leyes para triángulos',
        body: 'La identidad pitagórica sin²θ + cos²θ = 1 relaciona seno y coseno; de ella salen csc θ = 1/sin θ, sec θ = 1/cos θ y cot θ = 1/tan θ. La Ley de Senos se usa cuando conoces un lado con su ángulo opuesto; la Ley de Cosenos, cuando conoces dos lados y el ángulo entre ellos o los tres lados.',
        examples: [
          {
            tex: String.raw`\sin^2\theta+\cos^2\theta=1`,
            caption: 'Si conoces seno y el cuadrante, puedes obtener coseno.',
          },
          {
            tex: String.raw`\frac{a}{\sin A}=\frac{b}{\sin B}=\frac{c}{\sin C}`,
            caption: 'Ley de Senos: cada lado con su ángulo opuesto.',
          },
          {
            tex: String.raw`c^2=a^2+b^2-2ab\cos C`,
            caption: 'Ley de Cosenos: dos lados y el ángulo incluido.',
          },
        ],
      },
      guided: [
        guided(
          'u2l4-g1',
          'Paso 1 · Identidad pitagórica',
          String.raw`Si $\sin\theta=\frac{3}{5}$ y $\theta$ es agudo, ¿cuánto vale $\cos\theta$?`,
          [
            String.raw`$\frac{4}{5}$`,
            String.raw`$\frac{2}{5}$`,
            String.raw`$\frac{5}{4}$`,
            String.raw`$\frac{1}{5}$`,
          ],
          0,
          [
            '¡Correcto! cos²θ = 1 − (3/5)² = 16/25; como θ es agudo, cos θ = 4/5.',
            'Restaste mal: 1 − 9/25 = 16/25, no 4/25.',
            'Invertiste la razón; el coseno de un ángulo agudo no puede ser mayor que 1.',
            'Perdiste el cuadrado: debes calcular 16/25 y luego su raíz, 4/5.',
          ],
        ),
        guided(
          'u2l4-g2',
          'Paso 2 · Identidad recíproca',
          String.raw`¿Cuál es la identidad recíproca de $\sin\theta$?`,
          [
            String.raw`$\csc\theta=\frac{1}{\sin\theta}$`,
            String.raw`$\sec\theta=\frac{1}{\sin\theta}$`,
            String.raw`$\cot\theta=\frac{1}{\sin\theta}$`,
            String.raw`$\cos\theta=\frac{1}{\sin\theta}$`,
          ],
          0,
          [
            '¡Correcto! La cosecante es el recíproco del seno.',
            'La secante es el recíproco del coseno, no del seno.',
            'La cotangente es el recíproco de la tangente.',
            'El coseno no es el recíproco del seno; entre ellos se relaciona la identidad pitagórica.',
          ],
        ),
        guided(
          'u2l4-g3',
          'Paso 3 · Elige la ley',
          '¿En cuál caso conviene aplicar directamente la Ley de Cosenos?',
          [
            'Dos lados y el ángulo entre ellos',
            'Dos ángulos y un lado',
            'Un lado y su ángulo opuesto',
            'Tres ángulos y ningún lado',
          ],
          0,
          [
            '¡Correcto! La Ley de Cosenos resuelve el caso SAS: dos lados y el ángulo incluido.',
            'Con dos ángulos y un lado suele convenir la Ley de Senos.',
            'Con un lado y su ángulo opuesto, la Ley de Senos es la elección natural.',
            'Con tres ángulos y ningún lado no se determina un triángulo único; falta una longitud.',
          ],
        ),
      ],
      practice: [
        {
          id: 'u2l4-p1',
          subject: 'matematicas',
          topic: 'Identidad pitagórica',
          prompt: String.raw`¿A qué es igual $\sin^2\theta+\cos^2\theta$?`,
          options: ['1', '0', String.raw`$\sin 2\theta$`, String.raw`$\tan\theta$`],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! Es la identidad pitagórica fundamental.',
            'La suma no es cero; para cualquier ángulo es 1.',
            'sin 2θ es el seno del ángulo doble, no la suma de cuadrados.',
            'tan θ es una razón, no el resultado de la suma de cuadrados.',
          ],
          explanation: 'sin²θ + cos²θ = 1 para todo ángulo θ.',
        },
        {
          id: 'u2l4-p2',
          subject: 'matematicas',
          topic: 'Ley de Senos',
          prompt:
            'En un triángulo, A = 30°, B = 45° y a = 6. ¿Cuál expresión permite calcular b con la Ley de Senos?',
          options: [
            String.raw`$b=\frac{6\sin 45^\circ}{\sin 30^\circ}$`,
            String.raw`$b=\frac{6\sin 30^\circ}{\sin 45^\circ}$`,
            String.raw`$b=\frac{\sin 45^\circ}{6\sin 30^\circ}$`,
            String.raw`$b=6\sin 30^\circ\sin 45^\circ$`,
          ],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! De a/sin A = b/sin B se obtiene b = a sin B / sin A.',
            'Invertiste los ángulos: b se multiplica por sin B y se divide entre sin A.',
            'Dejaste b en el denominador; al despejar, b queda en el numerador.',
            'La Ley de Senos es una proporción, no un producto directo de senos.',
          ],
          explanation:
            'a/sin A = b/sin B → b = a sin B / sin A = 6 sin 45° / sin 30°.',
        },
        {
          id: 'u2l4-p3',
          subject: 'matematicas',
          topic: 'Ley de Cosenos',
          prompt:
            'Si a = 5, b = 7 y C = 60°, ¿cuál es el valor de c²?',
          options: ['39', '74', '24', '109'],
          correctIndex: 0,
          optionFeedback: [
            '¡Correcto! c² = 25 + 49 − 2(5)(7)(1/2) = 74 − 35 = 39.',
            'Olvidaste restar el término 2ab cos C; solo sumaste 25 + 49.',
            'Restaste 2ab completo (70) sin multiplicar por cos 60° = 1/2.',
            'Sumaste el término de corrección en lugar de restarlo: 74 + 35 = 109.',
          ],
          explanation:
            'c² = 5² + 7² − 2(5)(7)cos 60° = 25 + 49 − 35 = 39.',
        },
      ],
      challenge: challenge(
        'mate-u2-l4-r1',
        'Identidad y razón · Trampa UNAM',
        String.raw`Si $\tan\theta=\frac{3}{4}$ y $\theta$ es agudo, ¿cuánto vale $\sin\theta$?`,
        [
          String.raw`$\frac{3}{5}$`,
          String.raw`$\frac{4}{5}$`,
          String.raw`$\frac{3}{4}$`,
          String.raw`$\frac{4}{3}$`,
        ],
        0,
        [
          '¡Correcto! Con cateto opuesto 3 y adyacente 4, la hipotenusa es 5; sin θ = 3/5.',
          '4/5 es cos θ, porque el adyacente es 4 y la hipotenusa es 5.',
          '3/4 es tan θ; el seno usa la hipotenusa, no el adyacente.',
          '4/3 invierte la tangente y no corresponde al seno.',
        ],
        'tan θ = opuesto/adyacente = 3/4. El triángulo 3-4-5 tiene hipotenusa 5, así que sin θ = 3/5.',
        'Trampa UNAM: si te dan la tangente, construye el triángulo rectángulo o usa la identidad 1 + tan²θ = sec²θ para llegar al seno.',
      ),
      screens: [
        textScreen({
          type: 'text-highlighter',
          id: 'mate-u2-l4-s1',
          subject: 'matematicas',
          contextLabel: 'Matemáticas · Identidades recíprocas',
          instruction:
            'Toca las tres identidades recíprocas.',
          selectionMode: 'multiple',
          defaultWrongFeedback:
            'Esa igualdad no es una identidad recíproca. Relaciona cada función con su inverso multiplicativo.',
          successExplanation:
            '¡Correcto! csc θ = 1/sin θ, sec θ = 1/cos θ y cot θ = 1/tan θ son las identidades recíprocas. sin²θ + cos²θ = 1 es la identidad pitagórica.',
          tokens: [
            t('t1', 'La'),
            t('t2', 'identidad'),
            t('t3', 'pitagórica'),
            t('t4', 'es'),
            t('t5', 'sin²θ + cos²θ = 1', false, 'Es una identidad fundamental, pero no es recíproca.'),
            t('t6', ';'),
            t('t7', 'csc θ = 1/sin θ', true),
            t('t8', ','),
            t('t9', 'sec θ = 1/cos θ', true),
            t('t10', 'y'),
            t('t11', 'cot θ = 1/tan θ', true),
            t('t12', '.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'mate-u2-l4-s2',
          subject: 'matematicas',
          contextLabel: 'Matemáticas · Ley de Senos y Cosenos',
          instruction:
            'Clasifica cada caso según la ley que conviene aplicar directamente.',
          successExplanation:
            '¡Excelente! La Ley de Senos brilla cuando hay un lado con su ángulo opuesto; la de Cosenos, con dos lados y el ángulo incluido o con tres lados.',
          buckets: [
            {
              id: 'b1',
              title: 'Ley de Senos',
              subtitle: 'Pares lado-ángulo opuesto',
            },
            {
              id: 'b2',
              title: 'Ley de Cosenos',
              subtitle: 'SAS o SSS',
            },
          ],
          items: [
            item(
              'i1',
              'Dos ángulos y un lado',
              'b1',
              'Conoces un lado y su ángulo opuesto; puedes plantear una proporción de senos.',
            ),
            item(
              'i2',
              'Dos lados y el ángulo entre ellos',
              'b2',
              'Es el caso SAS: el ángulo incluido pide Ley de Cosenos.',
            ),
            item(
              'i3',
              'Tres lados',
              'b2',
              'Con SSS se usa la Ley de Cosenos para despejar un ángulo.',
            ),
            item(
              'i4',
              'Un lado y su ángulo opuesto',
              'b1',
              'Es la estructura natural de la Ley de Senos.',
            ),
            item(
              'i5',
              'Dos lados y el ángulo opuesto a uno de ellos',
              'b1',
              'Hay un par lado-ángulo opuesto; conviene la Ley de Senos, cuidando el caso ambiguo.',
            ),
            item(
              'i6',
              'Tres lados y un ángulo desconocido',
              'b2',
              'Con los tres lados se despeja el ángulo con la Ley de Cosenos.',
            ),
          ],
        }),
        textScreen({
          type: 'text-highlighter',
          id: 'mate-u2-l4-s3',
          subject: 'matematicas',
          contextLabel: 'Matemáticas · Fórmula de la Ley de Cosenos',
          instruction:
            'Toca las dos partes que forman el lado derecho de la Ley de Cosenos.',
          selectionMode: 'multiple',
          defaultWrongFeedback:
            'Esa parte no corresponde a la Ley de Cosenos. Recuerda que se suman los cuadrados de dos lados y se resta el doble producto por el coseno del ángulo incluido.',
          successExplanation:
            '¡Correcto! La Ley de Cosenos es c² = a² + b² − 2ab cos C. El lado derecho se compone de a² + b² y del término −2ab cos C.',
          tokens: [
            t('t1', 'La'),
            t('t2', 'Ley'),
            t('t3', 'de'),
            t('t4', 'Cosenos'),
            t('t5', 'es'),
            t('t6', 'c² ='),
            t('t7', 'a² + b²', true),
            t('t8', '− 2ab cos C', true),
            t('t9', '.'),
          ],
        }),
        sorterScreen({
          type: 'category-sorter',
          id: 'mate-u2-l4-s4',
          subject: 'matematicas',
          contextLabel: 'Matemáticas · Identidades trigonométricas',
          instruction:
            'Clasifica cada igualdad según sea una identidad trigonométrica válida o una expresión incorrecta.',
          successExplanation:
            '¡Bien! Las identidades se cumplen para todo ángulo permitido; expresiones como sin 2θ = 2 sin θ o sin(θ+φ) = sinθ + sinφ son falsas.',
          buckets: [
            {
              id: 'b1',
              title: 'Identidad válida',
              subtitle: 'Se cumple siempre',
            },
            {
              id: 'b2',
              title: 'Expresión incorrecta',
              subtitle: 'No es identidad',
            },
          ],
          items: [
            item(
              'i1',
              'sin²θ + cos²θ = 1',
              'b1',
              'Es la identidad pitagórica fundamental.',
            ),
            item(
              'i2',
              '1 + tan²θ = sec²θ',
              'b1',
              'Se obtiene al dividir la identidad pitagórica entre cos²θ.',
            ),
            item(
              'i3',
              'sin 2θ = 2 sin θ',
              'b2',
              'La identidad correcta es sin 2θ = 2 sin θ cos θ.',
            ),
            item(
              'i4',
              'cos 2θ = cos²θ − sin²θ',
              'b1',
              'Es una forma válida de la identidad del ángulo doble.',
            ),
            item(
              'i5',
              'tan θ = sin θ / cos θ',
              'b1',
              'Es la definición de tangente en términos de seno y coseno.',
            ),
            item(
              'i6',
              'sin(θ + φ) = sin θ + sin φ',
              'b2',
              'El seno de una suma no se distribuye; usa la fórmula de suma de ángulos.',
            ),
          ],
        }),
      ],
    },
  ],
};
