/**
 * Dati del menu del bar, divisi per categoria.
 * Prezzi in euro, in stile italiano (virgola decimale).
 */

export const menuCategories = [
  {
    id: 'caffetteria',
    label: 'Caffetteria',
    description:
      'Miscele torrefatte in piccolo lotto e servite al bancone: il rituale del mattino come la pausa delle quattro.',
    items: [
      {
        name: 'Espresso',
        description: 'Miscela Aurea, tazzina da 25 ml',
        price: '1,80 €',
      },
      {
        name: 'Cappuccino',
        description: 'Latte intero, cannella o cacao a scelta',
        price: '2,80 €',
      },
      {
        name: 'Corretto',
        description: 'Espresso e una nota di grappa o distillato',
        price: '2,50 €',
      },
      {
        name: 'Cioccolata calda',
        description: 'Fondente al 70%, panna a parte',
        price: '4,50 €',
      },
      {
        name: 'Tè in foglia',
        description: 'Selezione da 300 ml, erbe e frutti',
        price: '3,50 €',
      },
    ],
  },
  {
    id: 'cocktail',
    label: 'Cocktail',
    description:
      'Classici eseguiti con precisione e creazioni della casa, con erbette del lago e distillati rari.',
    items: [
      {
        name: 'Americano',
        description: 'Campari, vermouth, soda e scorza di limone',
        price: '8,00 €',
      },
      {
        name: 'Spritz Milano',
        description: 'Prosecco, Aperol, soda e olive',
        price: '7,50 €',
      },
      {
        name: 'Negroni classico',
        description: 'Gin, Campari e vermouth rosso',
        price: '9,00 €',
      },
      {
        name: 'Old Fashioned',
        description: 'Bourbon, zucchero di canna, angostura',
        price: '10,00 €',
      },
      {
        name: 'Aurea',
        description: 'Gin, sambuco, zafferano e prosecco — la nostra firma',
        price: '12,00 €',
      },
    ],
  },
  {
    id: 'aperitivi',
    label: 'Aperitivi',
    description:
      "Il momento d'oro della giornata: bollicine, calici e stuzzichini da condividere al bancone o in salotto.",
    items: [
      {
        name: 'Bollicine al calice',
        description: 'Franciacorta DOCG, servito a 8 °C',
        price: '6,00 €',
      },
      {
        name: 'Vin brulé',
        description: 'Vino rosso caldo, spezie e agrumi',
        price: '7,00 €',
      },
      {
        name: 'Crostini e stuzzichini',
        description: 'Crostate del giorno e olive taggiasche',
        price: '6,00 €',
      },
      {
        name: 'Tagliere della casa',
        description: 'Salumi e formaggi selezionati',
        price: '14,00 €',
      },
    ],
  },
  {
    id: 'dolci',
    label: 'Dolci',
    description:
      'Dolci della tradizione, sfornati poco prima del servizio e presentati come si deve.',
    items: [
      {
        name: 'Cannolo siciliano',
        description: 'Ricotta e gocce di cioccolato',
        price: '4,00 €',
      },
      {
        name: 'Panna cotta ai frutti di bosco',
        description: 'Con coulis di lamponi',
        price: '5,00 €',
      },
      {
        name: 'Tiramisù della casa',
        description: 'Mascarpone, caffè e cacao amaro',
        price: '6,00 €',
      },
      {
        name: 'Torta al cioccolato fondente',
        description: 'Cuore fuso e sciroppo all’arancia',
        price: '6,50 €',
      },
    ],
  },
];