// Statické texty webu podle návrhu v XD (\n = zalomení řádku jen na desktopu)

const paths = {
  home: '/',
  collections: '/kolekce',
  about: '/o-nas',
  references: '/reference',
  contact: '/kontakt',
  sent: '/odeslano',
  privacy: '/zasady-ochrany-osobnich-udaju',
} as const

// Zájem z tlačítek výzvy, předvyplní se jako věta do zprávy formuláře
const interests = {
  nabidka: 'Mám zájem o nezávaznou nabídku na míru.',
  vzorky: 'Mám zájem o vzorky látek.',
  schuzka: 'Mám zájem o osobní schůzku.',
} as const

export type Interest = keyof typeof interests

// Odkaz na kontakt s předvyplněným zájmem
const contactWith = (interest: Interest) => `${paths.contact}?zajem=${interest}`

const contact = {
  phone: '+420 774 844 936',
  phoneHref: 'tel:+420774844936',
  email: 'info@comforteo.cz',
  emailHref: 'mailto:info@comforteo.cz',
  phoneLabel: 'Telefon',
  emailLabel: 'E-mail',
}

const representative = {
  name: 'Břetislav Jirotka',
  role: 'zástupce pro ČR',
  portraitAlt: 'Břetislav Jirotka, zástupce Comforteo pro Českou republiku',
}

// Text tlačítka: první část tučně, zbytek běžně
export interface ButtonLabel {
  strong: string
  rest?: string
}

const content = {
  paths,
  interests,
  contact,
  representative,

  brand: {
    name: 'Comforteo',
    legalName: 'Břetislav Jirotka',
    logoAlt: 'Comforteo – HOTEL collection',
    homeLinkLabel: 'Comforteo – úvodní stránka',
  },

  skipLink: 'Přeskočit na obsah',

  // Hlavní navigace (pořadí podle menu v návrhu)
  nav: {
    label: 'Hlavní navigace',
    items: [
      { label: 'Úvod', to: paths.home },
      { label: 'Kolekce', to: paths.collections },
      { label: 'O nás', to: paths.about },
      { label: 'Reference', to: paths.references },
      { label: 'Kontakt', to: paths.contact },
    ],
    openMenu: 'Otevřít menu',
    closeMenu: 'Zavřít menu',
    mobileMenuLabel: 'Menu',
    mobileCta: { label: { strong: 'Získat nabídku', rest: ' na míru' }, to: contactWith('nabidka') },
  },

  // Výzva „Plánujete obnovu pokojů…“ (Úvod, Kolekce, Reference)
  cta: {
    // Slovo s animovaným podtržením je první slovo nadpisu
    titleHighlight: 'Plánujete',
    titleRest: ' obnovu pokojů\nnebo nový hotel?',
    text: 'Napište nám pár řádků o projektu.\nPřipravíme vám nezávaznou individuální nabídku na míru\nvčetně vzorků látek k vyzkoušení.',
    buttons: [
      { label: { strong: 'Získat nabídku', rest: ' na míru' }, to: contactWith('nabidka') },
      { label: { strong: 'Objednat vzorky', rest: ' látek' }, to: contactWith('vzorky') },
    ],
    note: 'Ozveme se do 24 hodin v pracovní dny.',
    photoAlt: 'Žena odpočívá na čalouněné pohovce Comforteo',
  },

  home: {
    title: 'Pohodlí pro hosty.\nJistota pro provoz.',
    perex:
      'Comforteo nabízí kompletní řešení pro hotely, apartmány a penziony. Letité zkušenosti s výrobou postelí, matrací a čalouněného nábytku spojujeme s individuálním přístupem ke každému projektu. Naše výrobky pomáhají tvořit sladěný a funkční interiér a tím poskytují hostům pohodlí na nejvyšší úrovni.',
    heroAlt: 'Hotelový pokoj s postelí Comforteo',
    collectionsHeading: 'Naše kolekce',
    benefitsHeading: 'Proč Comforteo',
    benefitsPhotoAlt: 'Žena sedí na čalouněné posteli Comforteo',
    benefits: [
      { title: 'Prémiový spací komfort', text: 'Vícevrstvá konstrukce odpružení dává tělu\ndokonalou oporu.' },
      { title: 'Odolnost pro provoz', text: 'Navrženo na vysokou zátěž a dlouhou životnost. Záruka 5 let.' },
      { title: 'Certifikovaná kvalita', text: 'Nehořlavost a otěruvzdornost tkanin podle norem platných v EU.' },
      { title: 'Flexibilní specifikace', text: 'Varianty tuhosti a rozměrů pro různé typy pokojů.' },
      {
        title: 'Podpora pro renovace',
        text: 'Vzorky, technická specifikace a poradenství přímo u vás. Ke každému klientovi individuálně.',
      },
    ],
  },

  collections: {
    breadcrumb: 'Kolekce',
    title: 'Hosté si pamatují,\njak se u vás cítili.',
    perex: 'Evropský výrobce. Český partner. Pokoje, kam se hosté vracejí.',
    heroAlt: 'Čalouněná postel Comforteo v modré látce',
    anchorsLabel: 'Přejít na kolekci',
    viewCollection: { strong: 'Prohlédnout', rest: ' kolekci' },
    // Doplnění pro čtečky: odkaz vede na PDF v novém okně
    pdfHint: '(PDF, otevře se v novém okně)',
    more: 'Více',
    less: 'Méně',
    imagePlaceholder: 'Fotka kolekce bude doplněna',
    loading: 'Načítáme kolekce…',
    error: 'Kolekce se nepodařilo načíst. Zkuste to prosím později, nebo nám zavolejte.',
    empty: 'Kolekce právě připravujeme.',
  },

  about: {
    breadcrumb: 'O nás',
    title: 'Comforteo v České\nrepublice. Osobně.',
    perex:
      'Jsme oficiální zastoupení evropského výrobce Comforteo pro Českou republiku.\nSpojujeme kapacitu jednoho z velkých výrobců čalouněného nábytku v Evropě\ns péčí, kterou čekáte od partnera, ne od dodavatele.',
    text: [
      'Comforteo je výrobce čalouněného nábytku s vlastní velkoobjemovou výrobou a samostatnou hotelovou divizí. Naše postele, matrace a sedačky dnes vybavují hotely, aparthotely a resorty po celé Evropě, od městských hotelů po horská střediska.',
      'My jsme ti, kdo tuto kvalitu přináší do Čech. [Jméno] se hotelovému vybavení věnuje [X let] a pomáhal vybavit [X] pokojů. Zná provoz hotelu z pohledu majitele, architekta i hospitalářky. Proto ví, že nejdůležitější není katalog, ale řešení, které funguje každý den.',
    ],
    quote:
      '„Každý hotel je jiný. Proto za vámi rád přijedu, projdu pokoje a navrhnu řešení, které dává smysl pro vaše hosty i rozpočet.“',
    points: ['Známe hotelový provoz', 'Jeden kontakt od začátku do konce', 'Kapacita velké výroby'],
    meetingButton: { label: { strong: 'Domluvit', rest: ' osobní schůzku' }, to: contactWith('schuzka') },
    story: {
      title: 'Filozofie a příběh Comforteo',
      text: [
        'Úspěch začíná u porozumění. Proto se pokaždé snažíme důkladně pochopit, co konkrétní zákazník potřebuje. Chceme, aby mu produkt Comforteo zvýšil kvalitu života. Vyrábíme stylový a funkční čalouněný nábytek do obývacího pokoje, čalouněné a kontinentální postele i matrace. Naším cílem je dopřát vysoký komfort každému zákazníkovi.',
        'Comforteo, dříve Meble Marzenie, má dlouholeté zkušenosti s výrobou čalouněného nábytku, postelí a matrací. Na trhu působí řadu let a uspělo doma i v zahraničí. Dokládají to četná ocenění, mimo jiné Gazele Biznesu a Diamanty Forbesu. Dnes patří k nejdynamičtěji se rozvíjejícím firmám v oboru.',
      ],
      photoAlt: 'Čalouník při ruční práci na rámu sedačky',
    },
    production: {
      title: 'Výroba',
      text: [
        'Comforteo je polský výrobce čalouněného nábytku, postelí a matrací. Začínal v roce 2006 pod názvem Meble Marzenie, v roce 2022 prošel rebrandingem a přejmenoval se na Comforteo. Firma je ve 100% polském vlastnictví a dnes zaměstnává téměř 500 lidí.',
        'Vyrábíme ve vlastní továrně v Opatówě ve Velkopolském vojvodství a ve dvou pobočkách nedaleko ní. Díky rozsáhlému strojovému parku a automatizované výrobě dodáváme kvalitní produkty efektivně a v termínu.',
      ],
      photoAlt: 'Pracovník kontroluje matraci ve výrobě Comforteo',
    },
  },

  references: {
    breadcrumb: 'Reference',
    title: 'Kde už se na\nComforteo spí a sedí',
    perex:
      'Jsme oficiální zastoupení evropského výrobce Comforteo pro Českou republiku.\nSpojujeme kapacitu jednoho z velkých výrobců čalouněného nábytku v Evropě\ns péčí, kterou čekáte od partnera, ne od dodavatele. Prohlédněte si výběr z našich referencí.',
    listHeading: 'Vybrané reference',
    newWindow: '(otevře se v novém okně)',
    loading: 'Načítáme reference…',
    error: 'Reference se nepodařilo načíst. Zkuste to prosím později.',
    empty: 'Reference právě doplňujeme.',
  },

  contactPage: {
    breadcrumb: 'Kontakt',
    title: 'Začněme\nváš projekt',
    perex: 'Napište nám nezávazně pár řádků. Do 24 hodin v pracovní dny\nse ozveme, upřesníme detaily a domluvíme vzorky.',
    formTitle: 'Nezávazná nabídka',
    representativeHeading: 'Váš kontakt',
    footerPhotoAlt: 'Žena odpočívá na čalouněné pohovce Comforteo',
    legal: 'Zastoupení pro ČR\nBřetislav Jirotka, Veselí 145, 535 01 Veselí, IČ: 44393253\nFyzická osoba podnikající dle živnostenského zákona',
  },

  form: {
    fields: {
      name: { label: 'Jméno příjmení', placeholder: 'Jméno příjmení' },
      project: { label: 'Název hotelu / projektu', placeholder: 'Název hotelu / projektu' },
      email: { label: 'E-mail', placeholder: 'E-mail' },
      phone: { label: 'Telefon', placeholder: 'Telefon' },
      message: {
        label: 'Popište nám svůj projekt',
        // Odsazení dvěma mezerami jako v návrhu
        placeholder: '\u00A0\u00A0Např. „5 pokojů, postele a matrace,\n\u00A0\u00A0otevíráme v květnu.“',
      },
    },
    required: '*',
    consentBefore: 'Vaše údaje použijeme jen pro přípravu nabídky.\nSouhlasím se zpracováním ',
    consentLink: 'osobních údajů',
    consentAfter: '.',
    submit: 'Odeslat',
    sending: 'Odesíláme…',
    errors: {
      summary: 'Formulář obsahuje chyby. Opravte prosím zvýrazněná pole.',
      nameRequired: 'Vyplňte jméno a příjmení.',
      emailRequired: 'Vyplňte e-mail.',
      emailInvalid: 'Zadejte platný e-mail.',
      phoneRequired: 'Vyplňte telefon.',
      phoneInvalid: 'Zadejte telefon (číslice, mezery, +, aspoň 9 znaků).',
      messageRequired: 'Popište nám prosím svůj projekt.',
      messageTooLong: 'Zpráva může mít nejvýše 5000 znaků.',
      consentRequired: 'Pro odeslání je potřeba souhlas se zpracováním osobních údajů.',
      recaptcha: 'Ověření proti robotům se nepovedlo. Zkuste formulář odeslat znovu.',
      tooManyRequests: 'Formulář jste odeslali příliš často. Zkuste to prosím za chvíli.',
      server: 'Formulář se nepodařilo odeslat. Zkuste to prosím znovu, nebo nám zavolejte či napište:',
    },
  },

  sent: {
    titleStrong: 'Děkujeme, vaše zadání\nje u nás.',
    titleRest: ' Brzy se vám\nozveme.',
  },

  notFound: {
    titleStrong: 'Tuhle stránku\njsme nenašli.',
    titleRest: ' Možná byla\npřesunuta.',
    backHome: { strong: 'Zpět', rest: ' na úvod' },
  },

  privacy: {
    title: 'Zásady ochrany osobních údajů',
    // Zástupný text do doby, než klient dodá finální znění
    placeholderNote: 'Text zásad připravujeme. Finální znění doplníme před spuštěním webu.',
    sections: [
      {
        heading: 'Správce osobních údajů',
        paragraphs: [
          'Správcem osobních údajů je Břetislav Jirotka, Veselí 145, 535 01 Veselí, IČ: 44393253, zastoupení Comforteo pro Českou republiku.',
        ],
      },
      {
        heading: 'Jaké údaje zpracováváme a proč',
        paragraphs: [
          'Údaje z kontaktního formuláře (jméno a příjmení, název hotelu nebo projektu, e-mail, telefon a text zprávy) použijeme jen pro přípravu nabídky a další komunikaci o vašem projektu.',
        ],
      },
      {
        heading: 'Ochrana formuláře (Google reCAPTCHA)',
        paragraphs: [
          'Kontaktní formulář chrání služba Google reCAPTCHA v3, která na stránce Kontakt vyhodnocuje, zda formulář vyplňuje člověk. Služba při tom zpracovává technické údaje o zařízení a prohlížeči a může ukládat soubory cookie. Platí zásady ochrany soukromí a smluvní podmínky společnosti Google.',
        ],
      },
      {
        heading: 'Statistiky návštěvnosti',
        paragraphs: ['Návštěvnost webu měříme anonymně nástrojem Umami bez souborů cookie.'],
      },
      {
        heading: 'Vaše práva',
        paragraphs: [
          'Máte právo na přístup ke svým údajům, jejich opravu nebo výmaz, omezení zpracování a právo vznést námitku. S dotazy se obracejte na info@comforteo.cz.',
        ],
      },
    ],
  },

  footer: {
    heading: 'Comforteo v České republice. Osobně.',
    text: 'Jsme oficiální zastoupení evropského výrobce Comforteo pro Českou republiku. Spojujeme kapacitu jednoho z velkých výrobců čalouněného nábytku v Evropě s péčí, kterou čekáte od partnera, ne od dodavatele.',
    navLabel: 'Odkazy v patičce',
    // Pořadí odkazů podle patičky v návrhu
    links: [
      { label: 'Úvod', to: paths.home },
      { label: 'O nás', to: paths.about },
      { label: 'Kolekce', to: paths.collections },
      { label: 'Reference', to: paths.references },
      { label: 'Kontakt', to: paths.contact },
    ],
  },

  // Výřez fotek s object-fit: cover (CSS object-position, např. 'center top' nebo '30% 70%') a přiblížení zoom (1 = bez přiblížení).
  // Pásma: position / zoom od 900 px, positionTablet / zoomTablet 600–899 px, positionMobile / zoomMobile do 599 px;
  // chybějící pásmo převezme hodnotu širšího, výchozí 'center' a 1.
  // focus (jen desktop): bod fotky (zlomky 0–1) držený ve středu rámečku, který na desktopu mění poměr stran se šířkou okna.
  photos: {
    homeHero: { position: 'center', positionMobile: 'center' },
    benefits: { position: 'center' },
    collectionsHero: { position: 'center', positionMobile: 'center' },
    aboutStory: { position: 'center' },
    aboutProduction: { position: 'center' },
    // Desktop: výřez „94% 52% · 1.2×“ nastavený v rámečku 1035 × 745 px, přepočtený na bod ve středu rámečku
    cta: {
      position: '94% 52%',
      zoom: 1.2,
      focus: { x: 0.7, y: 0.5, zoom: 1.2 },
      positionTablet: '60% 52%',
      zoomTablet: 1,
      positionMobile: '78% 50%',
      zoomMobile: 1,
    },
    contactFooter: { position: 'center', positionMobile: 'center' },
  } as Record<
    string,
    {
      position: string
      zoom?: number
      focus?: { x: number; y: number; zoom: number }
      positionTablet?: string
      zoomTablet?: number
      positionMobile?: string
      zoomMobile?: number
    }
  >,

  matfix: {
    // Rok se doplní dynamicky
    madeBy: 'tvoříme weby s radostí',
    madeByMobile: (year: number) => `copyright ${year}, vytvoříme web i vám`,
    url: 'https://www.matfix.cz',
    linkLabel: 'Matfix – tvorba webových stránek (otevře se v novém okně)',
  },
}

export default content
