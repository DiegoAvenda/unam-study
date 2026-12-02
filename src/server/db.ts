// Acceso a datos del servidor. MongoDB es la fuente de verdad cuando
// MONGODB_URI está configurada. Si falta la variable (o el servidor no está
// disponible), la app arranca con un almacén en memoria para que el MVP se
// pueda evaluar sin infraestructura; en consola se imprime cómo conectarlo.
//
// Este archivo es server-only: si un import lo arrastra al bundle del cliente,
// el build falla de inmediato.
import 'server-only';

import { MongoClient, type Collection, type Db } from 'mongodb';

import type {
  CheckoutIntentDoc,
  ProgressDoc,
  UserDoc,
} from '../types/db';

interface MemoryStore {
  users: UserDoc[];
  progress: ProgressDoc[];
  checkout_intents: CheckoutIntentDoc[];
}

interface MongoGlobals {
  __aciertoMongoClient?: Promise<MongoClient | null>;
  __aciertoMemory?: MemoryStore;
  __aciertoIndexes?: Promise<void>;
  __aciertoWarned?: boolean;
}

const globals = globalThis as typeof globalThis & MongoGlobals;

function memoryStore(): MemoryStore {
  if (!globals.__aciertoMemory) {
    globals.__aciertoMemory = {
      users: [],
      progress: [],
      checkout_intents: [],
    };
  }
  return globals.__aciertoMemory;
}

function warnOnce(message: string) {
  if (globals.__aciertoWarned) return;
  globals.__aciertoWarned = true;
  console.warn(`\n[Acierto UNAM] ${message}\n`);
}

async function connect(): Promise<MongoClient | null> {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) {
    warnOnce(
      'MONGODB_URI no está definida. Se usará un almacén en memoria (los datos se pierden al reiniciar). Copia .env.example a .env y agrega tu cadena de MongoDB para activar la persistencia.',
    );
    return null;
  }

  try {
    const client = new MongoClient(uri, {
      serverSelectionTimeoutMS: 4_000,
    });
    await client.connect();
    console.info('[Acierto UNAM] Conectado a MongoDB.');
    return client;
  } catch (error) {
    console.error(
      '[Acierto UNAM] No fue posible conectar a MongoDB. Revisa MONGODB_URI. Se usará el almacén en memoria para que la demo siga funcionando.',
      error,
    );
    return null;
  }
}

export async function getMongoClient(): Promise<MongoClient | null> {
  if (!globals.__aciertoMongoClient) {
    globals.__aciertoMongoClient = connect();
  }
  return globals.__aciertoMongoClient;
}

export async function getDb(): Promise<Db | null> {
  const client = await getMongoClient();
  if (!client) return null;
  return client.db(process.env.MONGODB_DB?.trim() || 'acierto_unam');
}

async function ensureIndexes(db: Db): Promise<void> {
  if (!globals.__aciertoIndexes) {
    globals.__aciertoIndexes = (async () => {
      try {
        await db
          .collection<UserDoc>('users')
          .createIndex({ email: 1 }, { unique: true });
        await db
          .collection<ProgressDoc>('progress')
          .createIndex({ userId: 1 }, { unique: true });
        await db
          .collection<CheckoutIntentDoc>('checkout_intents')
          .createIndex({ userId: 1, createdAt: -1 });
        console.info('[Acierto UNAM] Índices de MongoDB verificados.');
      } catch (error) {
        console.error('[Acierto UNAM] No se pudieron crear los índices:', error);
      }
    })();
  }
  return globals.__aciertoIndexes;
}

export async function getCollection<T extends object>(
  name: 'users' | 'progress' | 'checkout_intents',
): Promise<Collection<T> | null> {
  const db = await getDb();
  if (!db) return null;
  await ensureIndexes(db);
  return db.collection<T>(name);
}

export function getMemoryStore(): MemoryStore {
  return memoryStore();
}

/** Borra el estado en memoria. Útil en pruebas o para reiniciar la demo. */
export function resetMemoryStore(): void {
  globals.__aciertoMemory = {
    users: [],
    progress: [],
    checkout_intents: [],
  };
}
