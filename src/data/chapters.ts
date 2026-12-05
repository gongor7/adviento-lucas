import type { IconName } from "@/components/icons";

export type ChapterMeta = {
  /** Día de adviento (1-24), coincide con el capítulo de Lucas. */
  day: number;
  /** Título corto del capítulo para tarjetas y cabeceras. */
  title: string;
  /** Icono que representa el día en el calendario. */
  icon: IconName;
  /** El premio del día: la promesa (versículo clave) del capítulo. */
  promise: {
    ref: string;
    text: string;
  };
};

export const CHAPTERS: ChapterMeta[] = [
  {
    day: 1,
    title: "El anuncio del Salvador",
    icon: "angel",
    promise: {
      ref: "Lucas 1:37",
      text: "Porque ninguna cosa es imposible para Dios.",
    },
  },
  {
    day: 2,
    title: "Nace el Salvador",
    icon: "star",
    promise: {
      ref: "Lucas 2:14",
      text: "Gloria en las alturas á Dios, y en la tierra paz, buena voluntad para con los hombres.",
    },
  },
  {
    day: 3,
    title: "Voz en el desierto",
    icon: "dove",
    promise: {
      ref: "Lucas 3:22",
      text: "Y descendió el Espíritu Santo sobre él en forma corporal, como paloma, y fué hecha una voz del cielo que decía: Tú eres mi Hijo amado, en ti me he complacido.",
    },
  },
  {
    day: 4,
    title: "El ministerio comienza",
    icon: "scroll",
    promise: {
      ref: "Lucas 4:18",
      text: "El Espíritu del Señor es sobre mí, por cuanto me ha ungido para dar buenas nuevas á los pobres: me ha enviado para sanar á los quebrantados de corazón; para pregonar á los cautivos libertad, y á los ciegos vista; para poner en libertad á los quebrantados:",
    },
  },
  {
    day: 5,
    title: "Pescadores de hombres",
    icon: "boat",
    promise: {
      ref: "Lucas 5:10",
      text: "Y asimismo á Jacobo y á Juan, hijos de Zebedeo, que eran compañeros de Simón. Y Jesús dijo á Simón: No temas: desde ahora pescarás hombres.",
    },
  },
  {
    day: 6,
    title: "Las bienaventuranzas",
    icon: "heart",
    promise: {
      ref: "Lucas 6:36",
      text: "Sed pues misericordiosos, como también vuestro Padre es misericordioso.",
    },
  },
  {
    day: 7,
    title: "Fe y perdón",
    icon: "lamb",
    promise: {
      ref: "Lucas 7:50",
      text: "Y dijo á la mujer: Tu fe te ha salvado, ve en paz.",
    },
  },
  {
    day: 8,
    title: "La Palabra y la fe",
    icon: "wheat",
    promise: {
      ref: "Lucas 8:50",
      text: "Y oyéndolo Jesús, le respondió: No temas: cree solamente, y será salva.",
    },
  },
  {
    day: 9,
    title: "¿Quién es Jesús?",
    icon: "cross",
    promise: {
      ref: "Lucas 9:23",
      text: "Y decía á todos: Si alguno quiere venir en pos de mí, niéguese á sí mismo, y tome su cruz cada día, y sígame.",
    },
  },
  {
    day: 10,
    title: "El buen samaritano",
    icon: "heart",
    promise: {
      ref: "Lucas 10:37",
      text: "Y él dijo: El que usó con él de misericordia. Entonces Jesús le dijo: Ve, y haz tú lo mismo.",
    },
  },
  {
    day: 11,
    title: "El Padre nuestro",
    icon: "lantern",
    promise: {
      ref: "Lucas 11:9",
      text: "Y yo os digo: Pedid, y se os dará; buscad, y hallaréis; llamad, y os será abierto.",
    },
  },
  {
    day: 12,
    title: "Tesoros en el cielo",
    icon: "crown",
    promise: {
      ref: "Lucas 12:32",
      text: "No temáis, manada pequeña; porque al Padre ha placido daros el reino.",
    },
  },
  {
    day: 13,
    title: "La puerta estrecha",
    icon: "door",
    promise: {
      ref: "Lucas 13:24",
      text: "Porfiad á entrar por la puerta angosta; porque os digo que muchos procurarán entrar, y no podrán.",
    },
  },
  {
    day: 14,
    title: "La gran cena",
    icon: "bread",
    promise: {
      ref: "Lucas 14:11",
      text: "Porque cualquiera que se ensalza, será humillado; y el que se humilla, será ensalzado.",
    },
  },
  {
    day: 15,
    title: "El hijo que volvió",
    icon: "heart",
    promise: {
      ref: "Lucas 15:24",
      text: "Porque este mi hijo muerto era, y ha revivido; habíase perdido, y es hallado. Y comenzaron á regocijarse.",
    },
  },
  {
    day: 16,
    title: "El rico y Lázaro",
    icon: "coin",
    promise: {
      ref: "Lucas 16:10",
      text: "El que es fiel en lo muy poco, también en lo más es fiel: y el que en lo muy poco es injusto, también en lo más es injusto.",
    },
  },
  {
    day: 17,
    title: "Fe y gratitud",
    icon: "candle",
    promise: {
      ref: "Lucas 17:15",
      text: "Entonces uno de ellos, como se vió que estaba limpio, volvió, glorificando á Dios á gran voz;",
    },
  },
  {
    day: 18,
    title: "El ciego ve",
    icon: "sunrise",
    promise: {
      ref: "Lucas 18:27",
      text: "Y él les dijo: Lo que es imposible para con los hombres, posible es para Dios.",
    },
  },
  {
    day: 19,
    title: "Zaqueo y el Rey",
    icon: "tree",
    promise: {
      ref: "Lucas 19:10",
      text: "Porque el Hijo del hombre vino á buscar y á salvar lo que se había perdido.",
    },
  },
  {
    day: 20,
    title: "¿Con qué autoridad?",
    icon: "scroll",
    promise: {
      ref: "Lucas 20:38",
      text: "Porque Dios no es Dios de muertos, mas de vivos: porque todos viven á él.",
    },
  },
  {
    day: 21,
    title: "Velad y orad",
    icon: "candle",
    promise: {
      ref: "Lucas 21:33",
      text: "El cielo y la tierra pasarán; mas mis palabras no pasarán.",
    },
  },
  {
    day: 22,
    title: "La última cena",
    icon: "chalice",
    promise: {
      ref: "Lucas 22:42",
      text: "Diciendo: Padre, si quieres, pasa este vaso de mí; empero no se haga mi voluntad, sino la tuya.",
    },
  },
  {
    day: 23,
    title: "El Calvario",
    icon: "cross",
    promise: {
      ref: "Lucas 23:43",
      text: "Entonces Jesús le dijo: De cierto te digo, que hoy estarás conmigo en el paraíso.",
    },
  },
  {
    day: 24,
    title: "¡Él vive!",
    icon: "sunrise",
    promise: {
      ref: "Lucas 24:6",
      text: "No está aquí, mas ha resucitado: acordaos de lo que os habló, cuando aun estaba en Galilea,",
    },
  },
];

export function chapterMeta(day: number): ChapterMeta | undefined {
  return CHAPTERS.find((c) => c.day === day);
}
