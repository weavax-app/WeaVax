export type ModuleId =
  | 'productividad'
  | 'habitos'
  | 'rutinas'
  | '1rm'
  | 'nutricion'
  | 'agenda'

export type CoreModule = {
  id: ModuleId
  name: string
  tagline: string
  description: string
  features: string[]
  sample: { label: string; value: string }[]
}

export const coreModules: CoreModule[] = [
  {
    id: 'productividad',
    name: 'Productividad',
    tagline: 'Captura, enfoca y cierra el día.',
    description:
      'Una bandeja única para tareas, notas e ideas y un modo de foco que te obliga a tener una sola cosa delante.',
    features: [
      'Bandeja de entrada única para tareas, notas e ideas.',
      'Bloques de foco con temporizador y una sola tarea activa.',
      'Revisión diaria guiada: mover, reprogramar o archivar sin ruido.',
    ],
    sample: [
      { label: 'Bandeja', value: '4 capturas' },
      { label: 'Foco de hoy', value: '2 bloques' },
      { label: 'Cerradas', value: '7 tareas' },
    ],
  },
  {
    id: 'habitos',
    name: 'Hábitos',
    tagline: 'Rachas que aguantan una semana real.',
    description:
      'Hábitos diarios y semanales con objetivos flexibles, escudos de descanso y una vista clara de lo que ya sostienes.',
    features: [
      'Hábitos diarios y semanales con objetivo flexible.',
      'Escudos de descanso para no romper la racha por un día libre.',
      'Correlaciones entre hidratación, sueño y entrenamiento.',
    ],
    sample: [
      { label: 'Hoy', value: '3 de 5' },
      { label: 'Mejor racha', value: '21 días' },
      { label: 'Escudos', value: '2 disponibles' },
    ],
  },
  {
    id: 'rutinas',
    name: 'Rutinas',
    tagline: 'Entrenamientos con sobrecarga progresiva.',
    description:
      'Arma tus rutinas por grupo muscular, registra series y repeticiones en segundos y revisa el volumen semanal sin hojas de cálculo.',
    features: [
      'Rutinas por grupo muscular con catálogo de ejercicios.',
      'Series, repeticiones y RIR registrados en segundos.',
      'Volumen semanal por músculo listo para revisar.',
    ],
    sample: [
      { label: 'Rutina activa', value: 'Empuje · Fuerza' },
      { label: 'Semana', value: '4 sesiones' },
      { label: 'Volumen', value: '21 480 kg' },
    ],
  },
  {
    id: '1rm',
    name: '1RM',
    tagline: 'Tus marcas máximas, siempre al día.',
    description:
      'Estima tu repetición máxima con la fórmula de Epley, guarda tus récords por ejercicio y entrena con porcentajes que sí corresponden.',
    features: [
      'Calculadora de 1RM por Epley con tabla de porcentajes.',
      'Historial de récords por ejercicio y evolución mensual.',
      'Cargas de trabajo sugeridas para cada sesión.',
    ],
    sample: [
      { label: 'Press de banca', value: '102,5 kg' },
      { label: 'Sentadilla', value: '140 kg' },
      { label: 'Peso muerto', value: '175 kg' },
    ],
  },
  {
    id: 'nutricion',
    name: 'Nutrición',
    tagline: 'Macros alineados con tu entrenamiento.',
    description:
      'Define tu objetivo, reparte los macros entre comidas y mantén la proteína constante incluso en los días más largos.',
    features: [
      'Objetivos de kcal, proteína, carbohidratos y grasa.',
      'Comidas planificadas por bloque horario.',
      'Ajuste según definición, mantenimiento o volumen.',
    ],
    sample: [
      { label: 'Objetivo', value: '2 304 kcal' },
      { label: 'Proteína', value: '130 g' },
      { label: 'Comidas', value: '4 bloques' },
    ],
  },
  {
    id: 'agenda',
    name: 'Agenda sincronizada',
    tagline: 'Rutinas, comidas y foco en un calendario.',
    description:
      'La rutina del día, las comidas y tus bloques de foco viven en la misma semana, sincronizados entre móvil, web y escritorio.',
    features: [
      'La rutina y las comidas se ubican solas en tu semana.',
      'Móvil, web y escritorio siempre con la misma agenda.',
      'Recordatorios discretos, sin alertas invasivas.',
    ],
    sample: [
      { label: 'Esta semana', value: '23 bloques' },
      { label: 'Próximo', value: '06:45 Empuje' },
      { label: 'Sync', value: '3 dispositivos' },
    ],
  },
]

export type BlockCategory = 'entreno' | 'nutricion' | 'foco' | 'habitos' | 'descanso'

export type AgendaBlock = {
  time: string
  title: string
  detail: string
  category: BlockCategory
}

export type AgendaDay = {
  id: string
  short: string
  date: string
  today?: boolean
  blocks: AgendaBlock[]
}

export const categoryLabels: Record<BlockCategory, string> = {
  entreno: 'Entreno',
  nutricion: 'Nutrición',
  foco: 'Foco',
  habitos: 'Hábitos',
  descanso: 'Descanso',
}

export const agendaWeek: AgendaDay[] = [
  {
    id: 'lun',
    short: 'Lun',
    date: '21',
    blocks: [
      { time: '06:45', title: 'Empuje · Fuerza', detail: 'Press banca 4×6 · 82,5 kg · 55 min', category: 'entreno' },
      { time: '08:00', title: 'Desayuno', detail: 'Avena, huevos y fruta · 34 g de proteína', category: 'nutricion' },
      { time: '09:00', title: 'Foco profundo', detail: '90 min · Revisión del sprint', category: 'foco' },
      { time: '13:15', title: 'Almuerzo', detail: 'Pollo, arroz y ensalada · 48 g de proteína', category: 'nutricion' },
      { time: '21:30', title: 'Cierre de hábitos', detail: 'Lectura 20 min · Movilidad 10 min', category: 'habitos' },
    ],
  },
  {
    id: 'mar',
    short: 'Mar',
    date: '22',
    today: true,
    blocks: [
      { time: '06:45', title: 'Tirón · Volumen', detail: 'Dominadas 4×8 · Remo con barra 4×10 · 50 min', category: 'entreno' },
      { time: '08:00', title: 'Desayuno', detail: 'Yogur griego, avena y frutos rojos · 36 g de proteína', category: 'nutricion' },
      { time: '09:00', title: 'Foco profundo', detail: '90 min · Diseño de la semana', category: 'foco' },
      { time: '13:00', title: 'Almuerzo', detail: 'Salmón, quinoa y verduras · 46 g de proteína', category: 'nutricion' },
      { time: '18:30', title: 'Merienda + movilidad', detail: '20 g de proteína · 10 min de cadera', category: 'habitos' },
      { time: '21:00', title: 'Cena', detail: 'Tortilla de claras y ensalada · 38 g de proteína', category: 'nutricion' },
    ],
  },
  {
    id: 'mie',
    short: 'Mié',
    date: '23',
    blocks: [
      { time: '07:30', title: 'Descanso activo', detail: 'Movilidad 20 min · Caminata 30 min', category: 'descanso' },
      { time: '08:30', title: 'Desayuno', detail: 'Tostadas integrales y huevo · 28 g de proteína', category: 'nutricion' },
      { time: '10:00', title: 'Foco profundo', detail: '2 bloques de 50 min · Tareas clave', category: 'foco' },
      { time: '13:00', title: 'Almuerzo', detail: 'Legumbres y ensalada · 32 g de proteína', category: 'nutricion' },
      { time: '20:30', title: 'Cierre de hábitos', detail: 'Sueño 8 h · Lectura 20 min', category: 'habitos' },
    ],
  },
  {
    id: 'jue',
    short: 'Jue',
    date: '24',
    blocks: [
      { time: '06:45', title: 'Pierna · Fuerza', detail: 'Sentadilla 5×5 · 118 kg · 60 min', category: 'entreno' },
      { time: '08:00', title: 'Desayuno', detail: 'Avena, plátano y proteína · 35 g de proteína', category: 'nutricion' },
      { time: '09:00', title: 'Foco profundo', detail: '90 min · Bloque sin notificaciones', category: 'foco' },
      { time: '13:15', title: 'Almuerzo', detail: 'Carne magra, papa y ensalada · 50 g de proteína', category: 'nutricion' },
      { time: '21:30', title: 'Cierre de hábitos', detail: 'Movilidad 10 min · Agua completada', category: 'habitos' },
    ],
  },
  {
    id: 'vie',
    short: 'Vie',
    date: '25',
    blocks: [
      { time: '06:45', title: 'Empuje · Volumen', detail: 'Press inclinado 4×10 · 30 kg · 50 min', category: 'entreno' },
      { time: '08:00', title: 'Desayuno', detail: 'Revuelto de huevos y fruta · 33 g de proteína', category: 'nutricion' },
      { time: '09:30', title: 'Revisión semanal', detail: '45 min · Cierre de proyectos', category: 'foco' },
      { time: '13:00', title: 'Almuerzo', detail: 'Pescado, arroz y verduras · 45 g de proteína', category: 'nutricion' },
      { time: '19:00', title: 'Cena ligera', detail: 'Proteína completa y verdura · 30 g de proteína', category: 'nutricion' },
    ],
  },
  {
    id: 'sab',
    short: 'Sáb',
    date: '26',
    blocks: [
      { time: '08:30', title: 'Movilidad + caminata', detail: '40 min al aire libre', category: 'descanso' },
      { time: '09:30', title: 'Desayuno', detail: 'Café, avena y proteína · 32 g de proteína', category: 'nutricion' },
      { time: '11:00', title: 'Planificación', detail: '30 min · Rutinas de la próxima semana', category: 'foco' },
      { time: '14:00', title: 'Almuerzo libre', detail: 'Comida flexible · 40 g de proteína', category: 'nutricion' },
      { time: '20:00', title: 'Cierre de hábitos', detail: 'Lectura 20 min · Sueño 8 h', category: 'habitos' },
    ],
  },
  {
    id: 'dom',
    short: 'Dom',
    date: '27',
    blocks: [
      { time: '09:00', title: 'Descanso completo', detail: 'Sin entreno programado', category: 'descanso' },
      { time: '10:00', title: 'Revisión de marcas', detail: '20 min · 1RM y volumen semanal', category: 'foco' },
      { time: '11:30', title: 'Desayuno', detail: 'Avena, fruta y huevo · 30 g de proteína', category: 'nutricion' },
      { time: '13:30', title: 'Almuerzo', detail: 'Asado magro y ensalada · 48 g de proteína', category: 'nutricion' },
      { time: '20:30', title: 'Preparar la semana', detail: 'Ropa del gym · Agenda lista', category: 'habitos' },
    ],
  },
]

export type Habit = {
  id: string
  name: string
  detail: string
  streak: number
  done: boolean
}

export const initialHabits: Habit[] = [
  { id: 'agua', name: '2 L de agua', detail: 'Un vaso en cada bloque del día', streak: 12, done: true },
  { id: 'sueno', name: 'Dormir 8 h', detail: 'Ventana 23:00 – 07:00', streak: 5, done: false },
  { id: 'proteina', name: 'Proteína ≥ 130 g', detail: 'Repartida en 4 comidas', streak: 3, done: true },
  { id: 'movilidad', name: 'Movilidad 10 min', detail: 'Cadera y hombro', streak: 8, done: false },
  { id: 'lectura', name: 'Leer 20 min', detail: 'Sin pantallas', streak: 21, done: true },
]

export type RoutineExercise = {
  exercise: string
  sets: number
  reps: number
  loadKg: number
  loadLabel: string
  rir: number
}

export type Routine = {
  id: string
  name: string
  focus: string
  duration: number
  exercises: RoutineExercise[]
}

export const routines: Routine[] = [
  {
    id: 'empuje',
    name: 'Empuje · Fuerza',
    focus: 'Pecho · hombro · tríceps',
    duration: 55,
    exercises: [
      { exercise: 'Press de banca', sets: 4, reps: 6, loadKg: 82.5, loadLabel: '82,5 kg', rir: 2 },
      { exercise: 'Press inclinado con mancuernas', sets: 3, reps: 8, loadKg: 30, loadLabel: '30 kg', rir: 2 },
      { exercise: 'Press militar', sets: 3, reps: 8, loadKg: 47.5, loadLabel: '47,5 kg', rir: 1 },
      { exercise: 'Fondos en paralelas', sets: 3, reps: 10, loadKg: 10, loadLabel: '+10 kg', rir: 2 },
      { exercise: 'Extensión de tríceps en polea', sets: 3, reps: 12, loadKg: 25, loadLabel: '25 kg', rir: 1 },
    ],
  },
  {
    id: 'tiron',
    name: 'Tirón · Volumen',
    focus: 'Espalda · bíceps',
    duration: 50,
    exercises: [
      { exercise: 'Dominadas pronas', sets: 4, reps: 8, loadKg: 0, loadLabel: 'Corporal', rir: 2 },
      { exercise: 'Remo con barra', sets: 4, reps: 10, loadKg: 70, loadLabel: '70 kg', rir: 2 },
      { exercise: 'Jalón al pecho', sets: 3, reps: 12, loadKg: 55, loadLabel: '55 kg', rir: 1 },
      { exercise: 'Remo unilateral con mancuerna', sets: 3, reps: 10, loadKg: 32, loadLabel: '32 kg', rir: 2 },
      { exercise: 'Curl de bíceps con barra', sets: 3, reps: 10, loadKg: 22.5, loadLabel: '22,5 kg', rir: 1 },
    ],
  },
  {
    id: 'pierna',
    name: 'Pierna · Fuerza',
    focus: 'Cuádriceps · cadena posterior',
    duration: 60,
    exercises: [
      { exercise: 'Sentadilla trasera', sets: 5, reps: 5, loadKg: 118, loadLabel: '118 kg', rir: 2 },
      { exercise: 'Peso muerto rumano', sets: 4, reps: 8, loadKg: 90, loadLabel: '90 kg', rir: 2 },
      { exercise: 'Prensa de piernas', sets: 3, reps: 10, loadKg: 180, loadLabel: '180 kg', rir: 1 },
      { exercise: 'Zancadas con mancuernas', sets: 3, reps: 12, loadKg: 20, loadLabel: '20 kg', rir: 2 },
      { exercise: 'Elevación de gemelos', sets: 4, reps: 15, loadKg: 60, loadLabel: '60 kg', rir: 1 },
    ],
  },
  {
    id: 'movilidad',
    name: 'Descanso activo',
    focus: 'Movilidad · core',
    duration: 25,
    exercises: [
      { exercise: 'Movilidad de cadera', sets: 2, reps: 10, loadKg: 0, loadLabel: 'Corporal', rir: 0 },
      { exercise: 'Movilidad torácica', sets: 2, reps: 10, loadKg: 0, loadLabel: 'Corporal', rir: 0 },
      { exercise: 'Bird dog', sets: 3, reps: 12, loadKg: 0, loadLabel: 'Corporal', rir: 0 },
      { exercise: 'Puente de glúteo', sets: 3, reps: 15, loadKg: 0, loadLabel: 'Corporal', rir: 0 },
    ],
  },
]

export type PersonalRecord = {
  exercise: string
  oneRm: number
  date: string
}

export const initialRecords: PersonalRecord[] = [
  { exercise: 'Press de banca', oneRm: 102.5, date: '12 dic' },
  { exercise: 'Sentadilla trasera', oneRm: 140, date: '5 dic' },
  { exercise: 'Peso muerto', oneRm: 175, date: '28 nov' },
  { exercise: 'Press militar', oneRm: 62.5, date: '15 dic' },
]

export type MealPlan = {
  name: string
  time: string
  share: number
  hint: string
}

export const mealPlan: MealPlan[] = [
  { name: 'Desayuno', time: '08:00', share: 0.25, hint: 'Proteína y carbohidrato de digestión lenta' },
  { name: 'Almuerzo', time: '13:00', share: 0.35, hint: 'Proteína magra, verdura y cereal' },
  { name: 'Merienda', time: '17:30', share: 0.1, hint: 'Antes o después del entreno' },
  { name: 'Cena', time: '21:00', share: 0.3, hint: 'Ligera y con proteína completa' },
]

export const faqItems = [
  {
    question: '¿Qué es WeaVax Core?',
    answer:
      'Es el companion de WeaVax dedicado a tu rendimiento diario: productividad, hábitos, rutinas, marcas de 1RM, nutrición y una agenda que mantiene todo coordinado entre el móvil, la web y el escritorio.',
  },
  {
    question: '¿Cómo se sincroniza mi agenda?',
    answer:
      'Cada rutina, comida y bloque de foco se guarda en tu cuenta WeaVax. Cuando lo cambias en un dispositivo, el resto lo refleja en la siguiente sincronización, sin duplicar entradas.',
  },
  {
    question: '¿La calculadora de 1RM guarda mis marcas?',
    answer:
      'En el companion web puedes estimar tu 1RM con la fórmula de Epley y guardar la marca en tu tablero de récords para cada ejercicio.',
  },
  {
    question: '¿Necesito instalar algo para usar el companion?',
    answer:
      'No. WeaVax Core funciona en el navegador y se adapta a móvil y escritorio. Si quieres llevarlo contigo, puedes añadirlo a la pantalla de inicio.',
  },
  {
    question: '¿Dónde consulto la privacidad o elimino mi cuenta?',
    answer:
      'Las políticas son globales para todo el ecosistema WeaVax y se gestionan desde la Casa Matriz: la política de privacidad y las condiciones están en weavax.link, y la eliminación de cuenta se solicita en weavax.link/eliminar-cuenta.',
  },
]
