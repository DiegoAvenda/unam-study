# Acierto UNAM

Plataforma de preparación para el **Concurso de Selección de la UNAM**: diagnóstico gratuito de 24 reactivos, ruta personalizada por carrera, lecciones interactivas, entrenador de errores y un Pase de Convocatoria de $699 MXN.

Construida con **Solid 2**, **Solid Router 2**, **Tailwind CSS 4**, **MongoDB** (driver oficial) y autenticación propia con `scrypt` + JWT en cookie HttpOnly.

## Requisitos

- Node.js 22+
- pnpm 10+
- MongoDB local o Atlas (opcional para la demo)

## Puesta en marcha

```bash
pnpm install
cp .env.example .env
pnpm dev
```

Abre <http://localhost:3000>.

### Variables de entorno

| Variable      | Descripción                                                                 |
| ------------- | --------------------------------------------------------------------------- |
| `MONGODB_URI` | Cadena de conexión de MongoDB. Si falta, la app usa un almacén en memoria.  |
| `MONGODB_DB`  | Nombre de la base de datos. Por defecto, `acierto_unam`.                     |
| `AUTH_SECRET` | Secreto de al menos 32 caracteres para firmar las sesiones JWT.             |

`MONGODB_URI` y `AUTH_SECRET` se leen directamente de `process.env` en los módulos de servidor. Si no están definidas, la aplicación arranca con un almacén en memoria y un secreto de desarrollo, e imprime instrucciones claras en consola. **En producción configura ambas variables.**

Para generar un secreto:

```bash
openssl rand -base64 32
```

## Scripts

```bash
pnpm dev        # Servidor de desarrollo con SSR y recarga en caliente
pnpm build      # Build de producción (cliente + servidor Node)
pnpm start      # Ejecuta dist/server/node.js con .env
pnpm typecheck  # tsc --noEmit
pnpm lint       # oxlint
pnpm test       # vitest
```

## Flujo del producto

1. **Landing + onboarding invitado** (`/`): elige área y carrera; el avance vive en `sessionStorage`.
2. **Diagnóstico** (`/diagnostico`): 24 reactivos, temporizador opcional de 36 minutos, puntaje proyectado sobre 120, comparación contra el corte de la carrera y mapa de calor por materia. Los fallos entran a la cola de errores.
3. **Registro / inicio de sesión** (`/registro`, `/login`): migra automáticamente el perfil, el diagnóstico, las lecciones y los errores del invitado a MongoDB.
4. **Ruta** (`/ruta`): panel protegido con las 10 materias, avance, XP, diagnóstico y las 6 lecciones de Matemáticas.
5. **Lección** (`/leccion/:lessonId`): intuición visual, construcción guiada, práctica con diagnóstico por distractor y reto estilo UNAM. Las lecciones 1 y 2 son gratis; 3 a 6 requieren el pase.
6. **Entrenador de errores** (`/repaso`): cada reactivo fallado necesita **2 aciertos consecutivos** para salir de la cola.
7. **Pase de Convocatoria**: modal con OXXO, SPEI o tarjeta, referencia única y simulación de pago acreditado para probar el desbloqueo al instante.

## Rutas

| Ruta                 | Descripción                                            |
| -------------------- | ------------------------------------------------------ |
| `/`                  | Landing y onboarding                                   |
| `/diagnostico`       | Diagnóstico de 24 reactivos                            |
| `/registro`          | Crear cuenta                                           |
| `/login`             | Iniciar sesión                                         |
| `/ruta`              | Panel protegido con la ruta de estudio                 |
| `/leccion/:lessonId` | Lección interactiva (1–6 de Matemáticas)               |
| `/repaso`            | Entrenador de errores                                  |

## Estructura

```
src/
  components/        UI reutilizable (onboarding, preguntas, heatmap, paywall, iconos SVG)
  data/              Contenido completo: 24 reactivos y 6 lecciones
  lib/               Server functions y lógica de cliente
    auth.ts          Registro, login, logout, cambio de meta
    progress.ts      Diagnóstico, errores, lecciones, sincronización
    checkout.ts      Fichas OXXO/SPEI/tarjeta y pago demo
    guest.ts         Persistencia temporal en sessionStorage
    scoring.ts       Evaluación del diagnóstico y cola de repaso
  routes/            Páginas del producto
  server/            Solo servidor
    db.ts            Singleton de MongoClient + fallback en memoria
    auth.ts          scrypt, JWT (jose) y cookie HttpOnly
    store.ts         Operaciones de users / progress / checkout_intents
  types/             DTOs y documentos de MongoDB
```

## MongoDB

Colecciones: `users`, `progress`, `checkout_intents`.

- `users`: nombre, correo único, hash de contraseña, área/carrera meta, corte, plan y fecha de alta.
- `progress`: diagnóstico, lecciones completadas y cola de errores con racha de aciertos.
- `checkout_intents`: método de pago, importe, referencia única, estado y fecha.

La app crea los índices necesarios al conectar (`email` único, `userId` único en progreso y compuesto en checkout).

## Nota

Acierto UNAM es una plataforma independiente. No está afiliada ni patrocinada por la Universidad Nacional Autónoma de México.
