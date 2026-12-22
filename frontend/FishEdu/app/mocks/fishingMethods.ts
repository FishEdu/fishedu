import type { LanguageCode } from "@/app/constants/language";

import type {
  FishingMethodDetails,
  FishingMethodSummary,
  FishingSetup,
  FishingSubmethod,
} from "@/app/types/fishingMethods";

type LocalizedText = {
  pl: string;
  en: string;
};

type MockSetupItem = {
  id: number;
  name: LocalizedText;
  description?: LocalizedText | null;
  quantity?: string | null;
  sort_order: number;
};

type MockSetup = {
  id: number;
  method_id: number;
  submethod_id: number | null;
  name: LocalizedText;
  description?: LocalizedText | null;
  sort_order: number;
  items: MockSetupItem[];
};

type MockSubmethod = {
  id: number;
  method_id: number;
  name: LocalizedText;
  description: LocalizedText;
  sort_order: number;
  setups: MockSetup[];
};

type MockMethod = {
  id: number;
  name: LocalizedText;
  description: LocalizedText;
  image_url: string | null;
  sort_order: number;
  submethods: MockSubmethod[];
  setups: MockSetup[];
};


const mockFishingMethods: MockMethod[] = [
  // METODA 1 - SPINNING (3 PODMETODY)

  {
    id: 1,

    name: {
      pl: "Spinning",
      en: "Spinning",
    },

    description: {
      pl: "Spinning to metoda połowu polegająca na aktywnym poszukiwaniu drapieżnych ryb przy użyciu przynęt sztucznych.",
      en: "Spinning is a fishing method based on actively searching for predatory fish using artificial lures.",
    },

    image_url: null,
    sort_order: 1,

    submethods: [
      {
        id: 101,
        method_id: 1,

        name: {
          pl: "Łatwy",
          en: "Easy",
        },

        description: {
          pl: "Podstawowy zestaw spinningowy przeznaczony dla osób rozpoczynających przygodę ze spinningiem.",
          en: "A basic spinning setup designed for beginners.",
        },

        sort_order: 1,

        setups: [
          {
            id: 1001,
            method_id: 1,
            submethod_id: 101,

            name: {
              pl: "Zestaw na okonia",
              en: "Perch setup",
            },

            description: {
              pl: "Lekki zestaw do połowu okoni.",
              en: "A light setup for perch fishing.",
            },

            sort_order: 1,

            items: [
              {
                id: 10001,
                name: {
                  pl: "Wędka spinningowa",
                  en: "Spinning rod",
                },
                quantity: "1 szt.",
                sort_order: 1,
              },
              {
                id: 10002,
                name: {
                  pl: "Kołowrotek",
                  en: "Fishing reel",
                },
                quantity: "1 szt.",
                sort_order: 2,
              },
              {
                id: 10003,
                name: {
                  pl: "Plecionka",
                  en: "Braided line",
                },
                quantity: "1 szt.",
                sort_order: 3,
              },
            ],
          },
        ],
      },

      {
        id: 102,
        method_id: 1,

        name: {
          pl: "Średni",
          en: "Medium",
        },

        description: {
          pl: "Zestaw o średniej mocy przeznaczony do połowu większych drapieżników.",
          en: "A medium-power setup designed for catching larger predators.",
        },

        sort_order: 2,

        setups: [
          {
            id: 1002,
            method_id: 1,
            submethod_id: 102,

            name: {
              pl: "Zestaw szczupakowy",
              en: "Pike setup",
            },

            description: {
              pl: "Zestaw przeznaczony do połowu szczupaków.",
              en: "A setup designed for pike fishing.",
            },

            sort_order: 1,

            items: [
              {
                id: 10004,
                name: {
                  pl: "Wędka spinningowa",
                  en: "Spinning rod",
                },
                quantity: "1 szt.",
                sort_order: 1,
              },
              {
                id: 10005,
                name: {
                  pl: "Kołowrotek",
                  en: "Fishing reel",
                },
                quantity: "1 szt.",
                sort_order: 2,
              },
              {
                id: 10006,
                name: {
                  pl: "Przypon",
                  en: "Leader",
                },
                quantity: "1 szt.",
                sort_order: 3,
              },
            ],
          },
        ],
      },

      {
        id: 103,
        method_id: 1,

        name: {
          pl: "Trudny",
          en: "Advanced",
        },

        description: {
          pl: "Mocniejszy zestaw przeznaczony do wymagającego spinningowania.",
          en: "A stronger setup designed for demanding spinning techniques.",
        },

        sort_order: 3,

        setups: [
          {
            id: 1003,
            method_id: 1,
            submethod_id: 103,

            name: {
              pl: "Zestaw na duże drapieżniki",
              en: "Large predator setup",
            },

            description: {
              pl: "Zestaw do połowu dużych ryb drapieżnych.",
              en: "A setup for catching large predatory fish.",
            },

            sort_order: 1,

            items: [
              {
                id: 10007,
                name: {
                  pl: "Mocna wędka spinningowa",
                  en: "Heavy spinning rod",
                },
                quantity: "1 szt.",
                sort_order: 1,
              },
              {
                id: 10008,
                name: {
                  pl: "Mocny kołowrotek",
                  en: "Heavy-duty reel",
                },
                quantity: "1 szt.",
                sort_order: 2,
              },
            ],
          },
        ],
      },
    ],

    setups: [],
  },

  // METODA 2 - FEEDER (5 PODMETOD)

  {
    id: 2,

    name: {
      pl: "Feeder",
      en: "Feeder fishing",
    },

    description: {
      pl: "Metoda feeder polega na podawaniu zanęty w pobliżu przynęty za pomocą koszyczka zanętowego.",
      en: "Feeder fishing involves delivering groundbait near the hook bait using a feeder.",
    },

    image_url: null,
    sort_order: 2,

    submethods: [
      {
        id: 201,
        method_id: 2,
        name: {
          pl: "Klasyczny feeder",
          en: "Classic feeder",
        },
        description: {
          pl: "Klasyczna metoda gruntowa z koszyczkiem zanętowym.",
          en: "A classic bottom fishing method using a groundbait feeder.",
        },
        sort_order: 1,
        setups: [],
      },
      {
        id: 202,
        method_id: 2,
        name: {
          pl: "Method feeder",
          en: "Method feeder",
        },
        description: {
          pl: "Metoda wykorzystująca specjalny podajnik do formowania zanęty wokół przynęty.",
          en: "A method using a specialised feeder to mould groundbait around the hook bait.",
        },
        sort_order: 2,
        setups: [],
      },
      {
        id: 203,
        method_id: 2,
        name: {
          pl: "Picker",
          en: "Picker",
        },
        description: {
          pl: "Lekka odmiana połowu gruntowego.",
          en: "A light variation of bottom fishing.",
        },
        sort_order: 3,
        setups: [],
      },
      {
        id: 204,
        method_id: 2,
        name: {
          pl: "Feeder rzeczny",
          en: "River feeder",
        },
        description: {
          pl: "Zestaw przeznaczony do łowienia w rzekach.",
          en: "A setup designed for river fishing.",
        },
        sort_order: 4,
        setups: [],
      },
      {
        id: 205,
        method_id: 2,
        name: {
          pl: "Feeder dalekiego zasięgu",
          en: "Long-distance feeder",
        },
        description: {
          pl: "Metoda przeznaczona do wykonywania dalekich rzutów.",
          en: "A method designed for long-distance casting.",
        },
        sort_order: 5,
        setups: [],
      },
    ],

    setups: [],
  },

  // METODA 3 - SPŁAWIK (BEZ PODMETOD)

  {
    id: 3,

    name: {
      pl: "Metoda spławikowa",
      en: "Float fishing",
    },

    description: {
      pl: "Metoda połowu wykorzystująca spławik do sygnalizowania brań.",
      en: "A fishing method that uses a float to indicate bites.",
    },

    image_url: null,
    sort_order: 3,

    submethods: [],

    setups: [
      {
        id: 3001,
        method_id: 3,
        submethod_id: null,

        name: {
          pl: "Zestaw na bata",
          en: "Pole fishing setup",
        },

        description: {
          pl: "Prosty zestaw do łowienia bez użycia kołowrotka.",
          en: "A simple setup for fishing without a reel.",
        },

        sort_order: 1,

        items: [
          {
            id: 30001,
            name: {
              pl: "Bat",
              en: "Pole rod",
            },
            quantity: "1 szt.",
            sort_order: 1,
          },
          {
            id: 30002,
            name: {
              pl: "Spławik",
              en: "Float",
            },
            quantity: "1 szt.",
            sort_order: 2,
          },
          {
            id: 30003,
            name: {
              pl: "Żyłka",
              en: "Fishing line",
            },
            quantity: "1 szt.",
            sort_order: 3,
          },
        ],
      },

      {
        id: 3002,
        method_id: 3,
        submethod_id: null,

        name: {
          pl: "Zestaw odległościowy",
          en: "Waggler setup",
        },

        description: {
          pl: "Zestaw do łowienia na większych odległościach.",
          en: "A setup for fishing at greater distances.",
        },

        sort_order: 2,

        items: [
          {
            id: 30004,
            name: {
              pl: "Wędka odległościowa",
              en: "Match rod",
            },
            quantity: "1 szt.",
            sort_order: 1,
          },
          {
            id: 30005,
            name: {
              pl: "Kołowrotek",
              en: "Fishing reel",
            },
            quantity: "1 szt.",
            sort_order: 2,
          },
          {
            id: 30006,
            name: {
              pl: "Spławik",
              en: "Float",
            },
            quantity: "1 szt.",
            sort_order: 3,
          },
        ],
      },
    ],
  },
];

const translate = (
  value: LocalizedText,
  language: LanguageCode
): string => {
  return language === "pl" ? value.pl : value.en;
};

const mapSetup = (
  setup: MockSetup,
  language: LanguageCode
): FishingSetup => ({
  id: setup.id,
  method_id: setup.method_id,
  submethod_id: setup.submethod_id,
  name: translate(setup.name, language),
  description: setup.description
    ? translate(setup.description, language)
    : null,
  sort_order: setup.sort_order,

  items: setup.items.map((item) => ({
    id: item.id,
    setup_id: setup.id,
    name: translate(item.name, language),
    description: item.description
      ? translate(item.description, language)
      : null,
    quantity: item.quantity ?? null,
    sort_order: item.sort_order,
  })),
});

const mapSubmethod = (
  submethod: MockSubmethod,
  language: LanguageCode
): FishingSubmethod => ({
  id: submethod.id,
  method_id: submethod.method_id,
  name: translate(submethod.name, language),
  description: translate(submethod.description, language),
  sort_order: submethod.sort_order,

  setups: submethod.setups.map((setup) =>
    mapSetup(setup, language)
  ),
});

export const getMockFishingMethodDetails = (
  id: number,
  language: LanguageCode
): FishingMethodDetails | undefined => {
  const method = mockFishingMethods.find(
    (item) => item.id === id
  );

  if (!method) {
    return undefined;
  }

  return {
    id: method.id,
    name: translate(method.name, language),
    description: translate(method.description, language),
    image_url: method.image_url,
    sort_order: method.sort_order,

    submethods: method.submethods.map((submethod) =>
      mapSubmethod(submethod, language)
    ),

    setups: method.setups.map((setup) =>
      mapSetup(setup, language)
    ),
  };
};

export const getMockFishingMethods = (
  language: LanguageCode
): FishingMethodSummary[] => {
  return mockFishingMethods
    .map((method) => ({
      id: method.id,
      name: translate(method.name, language),
      description: translate(method.description, language),
      image_url: method.image_url,
      sort_order: method.sort_order,
    }))
    .sort((a, b) => a.sort_order - b.sort_order);
};