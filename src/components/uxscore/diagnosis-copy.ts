import type { DimensionId, GoalId, Level } from "./types";

export type ActionCopy = { title: string; why: string; done: string };

type DimensionCopy = {
  headline: { mid: string; bad: string };
  reading: { mid: string; bad: string };
  actions: { mid: ActionCopy; bad: ActionCopy };
};

export type DiagnosisCopy = {
  verdicts: Record<Level, string>;
  status: { solid: string; good: string; friction: string; critical: string; unclear: string };
  allGood: { headline: string; reading: string };
  /** Used when the visitor says their goal is not clear: direction beats polish. */
  goalHeadline: string;
  goalReading: string;
  dimensions: Record<DimensionId, DimensionCopy>;
  goalAction: ActionCopy;
  growth: ActionCopy[];
  measure: Record<GoalId, string>;
};

const ES: DiagnosisCopy = {
  verdicts: { good: "Bien", mid: "Mejorable", bad: "Problema" },
  status: {
    solid: "Base sólida",
    good: "Bien encaminada",
    friction: "Hay fricción",
    critical: "Se está perdiendo gente",
    unclear: "Falta definir el rumbo",
  },
  allGood: {
    headline: "Base sólida: no hay urgencias, hay margen.",
    reading:
      "Tu web se entiende, da confianza y es fácil avanzar. Lo que sigue no es arreglar: es medir y optimizar con datos propios.",
  },
  goalHeadline: "Antes de tocar el diseño, definí para qué existe tu web.",
  goalReading:
    "Marcaste que el objetivo no está del todo claro. Sin una prioridad, cada sección compite con las demás y ninguna decisión de diseño se puede evaluar. Elegí una sola cosa que querés que pase y el resto se ordena solo.",
  dimensions: {
    clarity: {
      headline: {
        mid: "Se entiende, pero no en los primeros segundos.",
        bad: "Se está perdiendo gente antes de que entienda qué hacés.",
      },
      reading: {
        mid: "Tu web explica bien cuando alguien se toma el trabajo de leer. La mayoría no lo hace: necesita ubicarte en la primera pantalla, no en la tercera.",
        bad: "Quien entra no encuentra en una frase para quién es tu web y qué problema resuelve. Todo lo demás —diseño, casos, formulario— rinde menos hasta que eso esté claro.",
      },
      actions: {
        mid: {
          title: "Bajá la explicación a la primera pantalla",
          why: "Hoy se entiende, pero después de leer. La mayoría no llega.",
          done: "El título y el subtítulo alcanzan, sin scrollear.",
        },
        bad: {
          title: "Decí en una frase qué hacés y para quién",
          why: "Es lo primero que se lee y lo que decide si sigue leyendo.",
          done: "Alguien que nunca te vio entiende tu trabajo en la primera pantalla.",
        },
      },
    },
    trust: {
      headline: {
        mid: "Hay señales de confianza, pero quedan escondidas.",
        bad: "No hay motivos visibles para elegirte a vos y no a otro.",
      },
      reading: {
        mid: "Tenés con qué respaldar lo que decís, pero está más abajo o demasiado resumido. Quien decide rápido no lo ve.",
        bad: "Si alguien compara tu web con la de un competidor, hoy no encuentra pruebas: casos, resultados, nombres o reseñas. La confianza no se afirma, se muestra.",
      },
      actions: {
        mid: {
          title: "Sacá las pruebas de donde están escondidas",
          why: "Si el caso está en la última sección, casi nadie lo ve.",
          done: "La prueba aparece junto a la promesa que respalda.",
        },
        bad: {
          title: "Mostrá una prueba concreta arriba",
          why: "Un caso, un resultado o un nombre pesa más que decir que sos confiable.",
          done: "Hay al menos una prueba visible antes de la mitad de la página.",
        },
      },
    },
    action: {
      headline: {
        mid: "El botón está, pero llegar a él tiene fricción de más.",
        bad: "Te encuentran, pero llegar al botón principal no es fácil.",
      },
      reading: {
        mid: "Se puede avanzar, aunque con dudas o clics innecesarios. Cada clic extra pierde una parte de la gente que ya estaba convencida.",
        bad: "El interés existe; lo que se cae es el momento de avanzar: el botón no aparece donde se lo busca, el formulario pide demasiado o hay que adivinar qué hacer.",
      },
      actions: {
        mid: {
          title: "Acortá el camino hasta el contacto",
          why: "Cada campo o clic de más pierde a alguien que ya quería avanzar.",
          done: "Se completa en menos de un minuto, desde el celular.",
        },
        bad: {
          title: "Dejá un solo botón principal, y hacelo fácil",
          why: "Cuando hay varias opciones, la gente no elige: se va.",
          done: "Un botón principal claro, visible en cada pantalla, con un formulario corto.",
        },
      },
    },
    mobile: {
      headline: {
        mid: "En el celular funciona, pero incómodo.",
        bad: "En el celular, la experiencia se rompe.",
      },
      reading: {
        mid: "Se puede usar, aunque con letra chica, imágenes pesadas o botones justos. Es el lugar donde más se nota y menos se perdona.",
        bad: "La mayoría de tus visitas entra desde el teléfono. Si ahí carga lento, el texto se aprieta o el botón no se alcanza, el problema no es de detalle: es el canal principal.",
      },
      actions: {
        mid: {
          title: "Alivianá la carga en el celular",
          why: "Imágenes pesadas y textos apretados hacen que se sienta lenta.",
          done: "Abre rápido con datos y no obliga a hacer zoom.",
        },
        bad: {
          title: "Arreglá primero la experiencia en el celular",
          why: "Es el canal por donde entra la mayoría y donde más se abandona.",
          done: "Carga rápido con datos, el texto se lee sin zoom y los botones se alcanzan con el pulgar.",
        },
      },
    },
  },
  goalAction: {
    title: "Definí una sola cosa que querés que pase",
    why: "Sin una prioridad, cada sección compite con las demás y nada se mide.",
    done: "Podés completar la frase: «esta web existe para que ___».",
  },
  growth: [
    {
      title: "Medí antes de tocar",
      why: "Sin una línea base no sabés si el cambio mejoró algo.",
      done: "Sabés cuántas consultas entran por mes y de dónde vienen.",
    },
    {
      title: "Probá un cambio por vez",
      why: "Cambiar todo junto impide saber qué funcionó.",
      done: "Una sección, una hipótesis, dos semanas.",
    },
    {
      title: "Sumá una prueba nueva",
      why: "La confianza se renueva: un caso reciente pesa más que uno de hace tres años.",
      done: "Un caso con nombre, resultado y una frase del cliente.",
    },
  ],
  measure: {
    contact: "Contá cuántas consultas reales entran por mes, no cuántas visitas. Si no lo medís, empezá por ahí.",
    sell: "Medí cuántos de los que entran terminan comprando o reservando, y en qué punto abandonan.",
    brand: "Medí cuántos vuelven, te escriben o te buscan por nombre. Es la señal de que la marca queda.",
    unclear: "Antes de medir, elegí una sola cosa que querés que pase. Después medí esa.",
  },
};

const EN: DiagnosisCopy = {
  verdicts: { good: "Good", mid: "Could improve", bad: "Problem" },
  status: {
    solid: "Solid base",
    good: "On the right track",
    friction: "There's friction",
    critical: "You're losing people",
    unclear: "Direction missing",
  },
  allGood: {
    headline: "Solid base: no emergencies, just room to grow.",
    reading:
      "Your site is clear, builds trust and is easy to move through. What's next isn't fixing — it's measuring and optimizing with your own data.",
  },
  goalHeadline: "Before touching the design, define what your website is for.",
  goalReading:
    "You said your goal isn't entirely clear. Without a priority, every section competes with the rest and no design decision can be evaluated. Pick one single thing you want to happen and the rest falls into place.",
  dimensions: {
    clarity: {
      headline: {
        mid: "It's clear, but not in the first seconds.",
        bad: "You're losing people before they understand what you do.",
      },
      reading: {
        mid: "Your site explains things well once someone takes the time to read. Most people don't: they need to place you on the first screen, not the third.",
        bad: "Someone who lands doesn't find one sentence saying who your site is for and what problem it solves. Everything else — design, case studies, forms — performs worse until that's clear.",
      },
      actions: {
        mid: {
          title: "Move the explanation to the first screen",
          why: "Right now it's clear, but only after reading. Most people don't get there.",
          done: "The headline and subhead are enough, with no scrolling.",
        },
        bad: {
          title: "Say what you do and who it's for in one sentence",
          why: "It's the first thing people read and what decides whether they keep going.",
          done: "Someone who has never seen you understands your work on the first screen.",
        },
      },
    },
    trust: {
      headline: {
        mid: "There are trust signals, but they're hidden.",
        bad: "There's no visible reason to choose you over someone else.",
      },
      reading: {
        mid: "You have plenty to back up what you say, but it's further down or too summarized. People who decide fast never see it.",
        bad: "If someone compares your site with a competitor's, they find no proof: cases, results, names or reviews. Trust isn't claimed — it's shown.",
      },
      actions: {
        mid: {
          title: "Pull the proof out of hiding",
          why: "If the case study is in the last section, almost nobody sees it.",
          done: "Proof sits next to the claim it supports.",
        },
        bad: {
          title: "Show concrete proof near the top",
          why: "A case, a result or a name weighs more than saying you're trustworthy.",
          done: "At least one piece of proof is visible before the middle of the page.",
        },
      },
    },
    action: {
      headline: {
        mid: "The button is there, but getting to it has extra friction.",
        bad: "People find you, but reaching the main button isn't easy.",
      },
      reading: {
        mid: "People can move forward, but with doubts or unnecessary clicks. Every extra click loses part of an audience that was already convinced.",
        bad: "Interest is there; what breaks is the moment to move forward: the button isn't where people look, the form asks too much, or it's unclear what to do.",
      },
      actions: {
        mid: {
          title: "Shorten the path to contact",
          why: "Every extra field or click loses someone who already wanted to move forward.",
          done: "It takes under a minute to complete, from a phone.",
        },
        bad: {
          title: "Leave one main button, and make it easy",
          why: "When there are several options, people don't choose — they leave.",
          done: "One clear primary button, visible on every screen, with a short form.",
        },
      },
    },
    mobile: {
      headline: {
        mid: "It works on mobile, but it's uncomfortable.",
        bad: "On mobile, the experience breaks.",
      },
      reading: {
        mid: "It's usable, but with small text, heavy images or tight buttons. It's where problems show the most and are forgiven the least.",
        bad: "Most of your visits come from a phone. If it loads slowly, text feels cramped or buttons are out of reach there, it isn't a detail: it's your main channel.",
      },
      actions: {
        mid: {
          title: "Lighten the load on mobile",
          why: "Heavy images and cramped text make it feel slow.",
          done: "It opens fast on mobile data and doesn't force zooming.",
        },
        bad: {
          title: "Fix the mobile experience first",
          why: "It's where most traffic comes from and where people drop off the most.",
          done: "Fast on mobile data, readable without zooming, buttons within thumb reach.",
        },
      },
    },
  },
  goalAction: {
    title: "Define one single thing you want to happen",
    why: "Without a priority, every section competes with the rest and nothing gets measured.",
    done: "You can finish the sentence: \"this website exists so that ___\".",
  },
  growth: [
    {
      title: "Measure before you touch anything",
      why: "Without a baseline you can't tell whether a change helped.",
      done: "You know how many real inquiries come in each month and where they come from.",
    },
    {
      title: "Test one change at a time",
      why: "Changing everything at once makes it impossible to know what worked.",
      done: "One section, one hypothesis, two weeks.",
    },
    {
      title: "Add a fresh piece of proof",
      why: "Trust needs renewing: a recent case weighs more than one from three years ago.",
      done: "A case with a name, a result and a client quote.",
    },
  ],
  measure: {
    contact: "Count how many real inquiries come in each month, not how many visits. If you don't measure it, start there.",
    sell: "Measure how many visitors end up buying or booking, and at which point they drop off.",
    brand: "Measure how many come back, write to you or search for you by name. That's the sign the brand sticks.",
    unclear: "Before measuring, pick one single thing you want to happen. Then measure that.",
  },
};

export const DIAGNOSIS_COPY = { es: ES, en: EN } as const;
