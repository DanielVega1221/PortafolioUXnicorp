import type { GoalOption, Question } from "./types";

export const GOAL_OPTIONS_ES: GoalOption[] = [
  {
    id: "contact",
    label: "Que me contacte",
    detail:
      "Consultas, presupuestos o reuniones. El objetivo es que la persona dé el primer paso y te escriba.",
  },
  {
    id: "sell",
    label: "Que compre o reserve",
    detail:
      "La web tiene que llevar a una compra o reserva concreta, sin depender de que alguien te escriba antes.",
  },
  {
    id: "brand",
    label: "Que conozca mi trabajo",
    detail:
      "Te interesa que se entienda qué hacés y que se acuerden de vos, aunque la venta llegue más adelante.",
  },
  {
    id: "unclear",
    label: "No lo tengo del todo claro",
    detail:
      "Es normal. Si todavía no hay una respuesta, el diagnóstico arranca por ayudarte a definir qué querés que pase.",
  },
];

export const GOAL_PROMPT_ES = "¿Qué querés que haga alguien que entra a tu web?";
export const GOAL_HELPER_ES =
  "No suma ni resta puntos. Nos sirve para orientar el diagnóstico a tu caso.";
export const GOAL_LOOK_ES =
  "Pensá en la última consulta o venta que te llegó por la web: ¿qué hizo esa persona antes de escribirte?";

export const QUESTIONS_ES: Question[] = [
  {
    id: "clarity",
    label: "Se entiende",
    phase: "Claridad",
    phaseHint: "Qué se entiende en la primera pantalla",
    prompt: "¿Se entiende rápido qué hacés y para quién?",
    helper:
      "Pensá en alguien que nunca te vio. Si tarda en ubicarte, se va. La primera pantalla tiene que responder eso sin que haya que scrollear.",
    look: "Mirá el título y el subtítulo de tu home, sin scrollear. ¿Se entiende qué hacés y para quién?",
    options: [
      {
        id: "clear",
        label: "Se entiende de entrada",
        detail:
          "En la primera pantalla queda claro qué hacés, para quién y qué problema resolvés. No hace falta scrollear ni adivinar.",
        score: 100,
      },
      {
        id: "partial",
        label: "Se entiende, pero con esfuerzo",
        detail:
          "La información está, aunque hay que leer un par de párrafos para ubicarse. Parte de la gente se va antes de llegar.",
        score: 55,
      },
      {
        id: "unclear",
        label: "Cuesta entenderlo",
        detail:
          "El título es genérico o habla de vos y no del cliente. Alguien que entra por primera vez no sabe qué ofrecés ni si le sirve.",
        score: 15,
      },
    ],
  },
  {
    id: "trust",
    label: "Da confianza",
    phase: "Confianza",
    phaseHint: "Qué prueba que sos confiable",
    prompt: "¿Por qué te elegirían a vos y no a otro?",
    helper:
      "La confianza no se afirma: se muestra. Casos, nombres, resultados o reseñas valen más que decir que sos confiable.",
    look: "Buscá casos, clientes, resultados o reseñas. ¿Aparecen antes de la mitad de la página?",
    options: [
      {
        id: "proof",
        label: "Hay pruebas claras",
        detail:
          "Casos, clientes con nombre, resultados concretos o reseñas reales. Se ven sin buscarlos y sostienen lo que decís.",
        score: 100,
      },
      {
        id: "some",
        label: "Hay algo, pero poco visible",
        detail:
          "Existen casos o testimonios, pero están al final de la página o en una sección aparte. Casi nadie llega a verlos.",
        score: 55,
      },
      {
        id: "none",
        label: "Casi nada",
        detail:
          "Solo hay frases como “somos confiables” o “trabajamos con calidad”. Sin nombres ni resultados, es una promesa que no se puede verificar.",
        score: 15,
      },
    ],
  },
  {
    id: "action",
    label: "Es fácil avanzar",
    phase: "Acción",
    phaseHint: "Qué tan corto es el camino",
    prompt: "¿Qué tan fácil es encontrar el botón principal y completarlo?",
    helper:
      "El botón principal es el que lleva a lo que querés que pase: escribirte, comprar, reservar o ver tu trabajo. Cada clic o duda de más pierde gente que ya estaba interesada.",
    look: "Entrá a tu web como si fueras un cliente y contá los clics hasta ese botón. ¿Se completa desde el celular en menos de un minuto?",
    options: [
      {
        id: "easy",
        label: "Es muy fácil de completar",
        detail:
          "El botón se encuentra rápido y la acción se completa en pocos clics, también desde el celular. Sin dudas ni formularios largos.",
        score: 100,
      },
      {
        id: "friction",
        label: "Se puede, pero con fricción",
        detail:
          "El botón está, aunque el camino tiene pasos de más: formularios largos, botones poco visibles o datos que se piden dos veces.",
        score: 55,
      },
      {
        id: "hard",
        label: "Cuesta o no está claro",
        detail:
          "No se encuentra el botón, el formulario falla o hay que escribir un mail a mano. La gente interesada se pierde en el camino.",
        score: 15,
      },
    ],
  },
  {
    id: "mobile",
    label: "Funciona en el celular",
    phase: "Celular",
    phaseHint: "Cómo se siente en el teléfono",
    prompt: "¿Cómo se siente tu web en el celular?",
    helper:
      "Es el lugar donde más se nota y menos se perdona. Probalo con datos del celular, no con el Wi-Fi de la oficina.",
    look: "Abrila con datos del celular y probá llegar al botón con el pulgar. ¿Carga rápido? ¿Se lee sin zoom?",
    options: [
      {
        id: "smooth",
        label: "Rápida y cómoda",
        detail:
          "Carga en pocos segundos con datos móviles, el texto se lee sin zoom y los botones se alcanzan con el pulgar.",
        score: 100,
      },
      {
        id: "slow",
        label: "Funciona, pero incómoda",
        detail:
          "Se puede usar, aunque tarda en cargar, el texto queda chico o los botones están tan juntos que se tocan mal.",
        score: 55,
      },
      {
        id: "broken",
        label: "Es un problema",
        detail:
          "Se rompe, se desborda o tarda tanto que la gente se va. En el celular es donde más se pierde una oportunidad.",
        score: 15,
      },
    ],
  },
];
