import type { UnamArea } from '../types/db';

export interface CareerOption {
  id: string;
  name: string;
  plantel: string;
  area: UnamArea;
  minScore: number;
  field: string;
}

export interface AreaOption {
  id: UnamArea;
  name: string;
  shortName: string;
  description: string;
  accent: string;
}

export const AREAS: AreaOption[] = [
  {
    id: 1,
    name: 'Ciencias Físico-Matemáticas e Ingenierías',
    shortName: 'Físico-Matemáticas',
    description: 'Ingenierías, matemáticas, física, actuaría y arquitectura.',
    accent: '#2563EB',
  },
  {
    id: 2,
    name: 'Ciencias Biológicas, Químicas y de la Salud',
    shortName: 'Biológicas y Salud',
    description: 'Medicina, odontología, biología, química y enfermería.',
    accent: '#059669',
  },
  {
    id: 3,
    name: 'Ciencias Sociales',
    shortName: 'Ciencias Sociales',
    description: 'Derecho, economía, administración, comunicación y sociología.',
    accent: '#D97706',
  },
  {
    id: 4,
    name: 'Humanidades y Artes',
    shortName: 'Humanidades y Artes',
    description: 'Historia, filosofía, letras, diseño, música y geografía.',
    accent: '#9333EA',
  },
];

export const CAREERS: CareerOption[] = [
  // Área 1
  {
    id: 'medico-cirujano-cu',
    name: 'Médico Cirujano',
    plantel: 'CU',
    area: 2,
    minScore: 113,
    field: 'Salud',
  },
  {
    id: 'medico-cirujano-iztacala',
    name: 'Médico Cirujano',
    plantel: 'FES Iztacala',
    area: 2,
    minScore: 108,
    field: 'Salud',
  },
  {
    id: 'odontologia-cu',
    name: 'Cirujano Dentista',
    plantel: 'CU',
    area: 2,
    minScore: 104,
    field: 'Salud',
  },
  {
    id: 'medicina-veterinaria-cu',
    name: 'Médico Veterinario y Zootecnista',
    plantel: 'CU',
    area: 2,
    minScore: 96,
    field: 'Salud',
  },
  {
    id: 'biologia-cu',
    name: 'Biología',
    plantel: 'CU',
    area: 2,
    minScore: 99,
    field: 'Ciencias naturales',
  },
  {
    id: 'quimica-cu',
    name: 'Química',
    plantel: 'CU',
    area: 2,
    minScore: 94,
    field: 'Ciencias naturales',
  },
  {
    id: 'quimica-farmaceutico-biologica-cu',
    name: 'Química Farmacéutico Biológica',
    plantel: 'CU',
    area: 2,
    minScore: 100,
    field: 'Salud',
  },
  {
    id: 'enfermeria-zaragoza',
    name: 'Enfermería',
    plantel: 'FES Zaragoza',
    area: 2,
    minScore: 85,
    field: 'Salud',
  },
  {
    id: 'psicologia-iztacala',
    name: 'Psicología',
    plantel: 'FES Iztacala',
    area: 2,
    minScore: 92,
    field: 'Ciencias de la conducta',
  },
  {
    id: 'psicologia-cu',
    name: 'Psicología',
    plantel: 'CU',
    area: 2,
    minScore: 99,
    field: 'Ciencias de la conducta',
  },

  // Área 1
  {
    id: 'ingenieria-computacion-cu',
    name: 'Ingeniería en Computación',
    plantel: 'CU',
    area: 1,
    minScore: 102,
    field: 'Ingeniería',
  },
  {
    id: 'ciencias-computacion-cu',
    name: 'Ciencias de la Computación',
    plantel: 'CU',
    area: 1,
    minScore: 105,
    field: 'Ciencias exactas',
  },
  {
    id: 'ingenieria-civil-cu',
    name: 'Ingeniería Civil',
    plantel: 'CU',
    area: 1,
    minScore: 100,
    field: 'Ingeniería',
  },
  {
    id: 'ingenieria-mecanica-electrica-cu',
    name: 'Ingeniería Mecánica Eléctrica',
    plantel: 'CU',
    area: 1,
    minScore: 98,
    field: 'Ingeniería',
  },
  {
    id: 'actuaria-cu',
    name: 'Actuaría',
    plantel: 'CU',
    area: 1,
    minScore: 101,
    field: 'Ciencias exactas',
  },
  {
    id: 'arquitectura-cu',
    name: 'Arquitectura',
    plantel: 'CU',
    area: 1,
    minScore: 98,
    field: 'Diseño y construcción',
  },
  {
    id: 'arquitectura-aragon',
    name: 'Arquitectura',
    plantel: 'FES Aragón',
    area: 1,
    minScore: 90,
    field: 'Diseño y construcción',
  },
  {
    id: 'matematicas-cu',
    name: 'Matemáticas',
    plantel: 'CU',
    area: 1,
    minScore: 96,
    field: 'Ciencias exactas',
  },
  {
    id: 'fisica-cu',
    name: 'Física',
    plantel: 'CU',
    area: 1,
    minScore: 95,
    field: 'Ciencias exactas',
  },

  // Área 3
  {
    id: 'derecho-cu',
    name: 'Derecho',
    plantel: 'CU',
    area: 3,
    minScore: 94,
    field: 'Ciencias sociales',
  },
  {
    id: 'derecho-acatlan',
    name: 'Derecho',
    plantel: 'FES Acatlán',
    area: 3,
    minScore: 88,
    field: 'Ciencias sociales',
  },
  {
    id: 'contaduria-cu',
    name: 'Contaduría',
    plantel: 'CU',
    area: 3,
    minScore: 90,
    field: 'Ciencias sociales',
  },
  {
    id: 'administracion-cu',
    name: 'Administración',
    plantel: 'CU',
    area: 3,
    minScore: 92,
    field: 'Ciencias sociales',
  },
  {
    id: 'economia-cu',
    name: 'Economía',
    plantel: 'CU',
    area: 3,
    minScore: 93,
    field: 'Ciencias sociales',
  },
  {
    id: 'relaciones-internacionales-cu',
    name: 'Relaciones Internacionales',
    plantel: 'CU',
    area: 3,
    minScore: 98,
    field: 'Ciencias sociales',
  },
  {
    id: 'ciencias-comunicacion-cu',
    name: 'Ciencias de la Comunicación',
    plantel: 'CU',
    area: 3,
    minScore: 96,
    field: 'Ciencias sociales',
  },
  {
    id: 'trabajo-social-ents',
    name: 'Trabajo Social',
    plantel: 'ENTS',
    area: 3,
    minScore: 80,
    field: 'Ciencias sociales',
  },
  {
    id: 'sociologia-cu',
    name: 'Sociología',
    plantel: 'CU',
    area: 3,
    minScore: 86,
    field: 'Ciencias sociales',
  },
  {
    id: 'pedagogia-acatlan',
    name: 'Pedagogía',
    plantel: 'FES Acatlán',
    area: 3,
    minScore: 84,
    field: 'Ciencias sociales',
  },

  // Área 4
  {
    id: 'diseno-comunicacion-visual-fad',
    name: 'Diseño y Comunicación Visual',
    plantel: 'FAD',
    area: 4,
    minScore: 93,
    field: 'Artes y diseño',
  },
  {
    id: 'artes-visuales-fad',
    name: 'Artes Visuales',
    plantel: 'FAD',
    area: 4,
    minScore: 88,
    field: 'Artes y diseño',
  },
  {
    id: 'historia-cu',
    name: 'Historia',
    plantel: 'CU',
    area: 4,
    minScore: 85,
    field: 'Humanidades',
  },
  {
    id: 'filosofia-cu',
    name: 'Filosofía',
    plantel: 'CU',
    area: 4,
    minScore: 83,
    field: 'Humanidades',
  },
  {
    id: 'letras-hispanicas-cu',
    name: 'Letras Hispánicas',
    plantel: 'CU',
    area: 4,
    minScore: 87,
    field: 'Humanidades',
  },
  {
    id: 'geografia-cu',
    name: 'Geografía',
    plantel: 'CU',
    area: 4,
    minScore: 82,
    field: 'Humanidades',
  },
  {
    id: 'literatura-dramatica-cu',
    name: 'Literatura Dramática y Teatro',
    plantel: 'CU',
    area: 4,
    minScore: 84,
    field: 'Artes y humanidades',
  },
  {
    id: 'musica-fam',
    name: 'Música',
    plantel: 'FaM',
    area: 4,
    minScore: 80,
    field: 'Artes',
  },
  {
    id: 'estudios-latinoamericanos-cu',
    name: 'Estudios Latinoamericanos',
    plantel: 'CU',
    area: 4,
    minScore: 86,
    field: 'Humanidades',
  },
];

export function careersForArea(area: UnamArea) {
  return CAREERS.filter((career) => career.area === area);
}

export function getCareer(id: string | undefined) {
  return CAREERS.find((career) => career.id === id);
}

export function getArea(id: number | undefined): AreaOption {
  return AREAS.find((area) => area.id === id) ?? AREAS[0];
}

export const SUBJECT_ORDER = [
  'matematicas',
  'espanol',
  'fisica',
  'quimica',
  'biologia',
  'historia-universal',
  'historia-mexico',
  'literatura',
  'geografia',
  'habilidad-verbal',
] as const;

export type SubjectId = (typeof SUBJECT_ORDER)[number];

export interface SubjectInfo {
  id: SubjectId;
  name: string;
  shortName: string;
  color: string;
  soft: string;
  description: string;
  /** Si la materia forma parte de la tabla oficial de 120 reactivos. */
  official: boolean;
}

export const SUBJECTS: Record<SubjectId, SubjectInfo> = {
  matematicas: {
    id: 'matematicas',
    name: 'Matemáticas',
    shortName: 'Mate',
    color: '#002B7A',
    soft: '#E8EEF9',
    description: 'Álgebra, geometría, funciones y probabilidad.',
    official: true,
  },
  espanol: {
    id: 'espanol',
    name: 'Español',
    shortName: 'Español',
    color: '#B91C1C',
    soft: '#FEE2E2',
    description: 'Comprensión lectora, gramática y redacción.',
    official: true,
  },
  fisica: {
    id: 'fisica',
    name: 'Física',
    shortName: 'Física',
    color: '#1D4ED8',
    soft: '#DBEAFE',
    description: 'Mecánica, electricidad, ondas y termodinámica.',
    official: true,
  },
  quimica: {
    id: 'quimica',
    name: 'Química',
    shortName: 'Química',
    color: '#047857',
    soft: '#D1FAE5',
    description: 'Estequiometría, soluciones, ácidos y bases.',
    official: true,
  },
  biologia: {
    id: 'biologia',
    name: 'Biología',
    shortName: 'Bio',
    color: '#15803D',
    soft: '#DCFCE7',
    description: 'Célula, genética, evolución y ecología.',
    official: true,
  },
  'historia-universal': {
    id: 'historia-universal',
    name: 'Historia Universal',
    shortName: 'Hist. Universal',
    color: '#9A3412',
    soft: '#FFEDD5',
    description: 'Revoluciones, guerras mundiales y mundo contemporáneo.',
    official: true,
  },
  'historia-mexico': {
    id: 'historia-mexico',
    name: 'Historia de México',
    shortName: 'Hist. de México',
    color: '#7C2D12',
    soft: '#FEF3C7',
    description: 'Época prehispánica, Independencia, Reforma y Revolución.',
    official: true,
  },
  literatura: {
    id: 'literatura',
    name: 'Literatura',
    shortName: 'Literatura',
    color: '#7E22CE',
    soft: '#F3E8FF',
    description: 'Géneros literarios, autores y análisis de textos.',
    official: true,
  },
  geografia: {
    id: 'geografia',
    name: 'Geografía',
    shortName: 'Geografía',
    color: '#0F766E',
    soft: '#CCFBF1',
    description: 'Relieve, clima, población y geografía de México.',
    official: true,
  },
  'habilidad-verbal': {
    id: 'habilidad-verbal',
    name: 'Habilidad verbal y matemática',
    shortName: 'Habilidades',
    color: '#475569',
    soft: '#E2E8F0',
    description: 'Razonamiento transversal: lectura crítica y resolución de problemas.',
    official: false,
  },
};

/** Distribución oficial de los 120 reactivos por área. */
export const AREA_DISTRIBUTION: Record<UnamArea, Record<string, number>> = {
  1: {
    matematicas: 24,
    fisica: 18,
    quimica: 14,
    biologia: 10,
    'historia-universal': 10,
    'historia-mexico': 10,
    literatura: 8,
    geografia: 8,
    espanol: 18,
  },
  2: {
    espanol: 18,
    matematicas: 18,
    fisica: 10,
    quimica: 20,
    biologia: 22,
    'historia-universal': 8,
    'historia-mexico': 8,
    literatura: 8,
    geografia: 8,
  },
  3: {
    espanol: 20,
    matematicas: 16,
    fisica: 8,
    quimica: 8,
    biologia: 8,
    'historia-universal': 14,
    'historia-mexico': 16,
    literatura: 14,
    geografia: 16,
  },
  4: {
    espanol: 24,
    matematicas: 12,
    fisica: 6,
    quimica: 6,
    biologia: 6,
    'historia-universal': 16,
    'historia-mexico': 18,
    literatura: 18,
    geografia: 14,
  },
};

export const DIAGNOSTIC_DISTRIBUTION: Record<string, number> = {
  matematicas: 6,
  espanol: 4,
  fisica: 3,
  quimica: 3,
  biologia: 2,
  'historia-universal': 2,
  'historia-mexico': 2,
  literatura: 1,
  geografia: 1,
};

export function totalForArea(area: UnamArea) {
  return Object.values(AREA_DISTRIBUTION[area]).reduce((sum, n) => sum + n, 0);
}

export function formatMXN(amount: number) {
  return new Intl.NumberFormat('es-MX', {
    style: 'currency',
    currency: 'MXN',
    maximumFractionDigits: 0,
  }).format(amount);
}
