// Statické texty webu podle návrhu v XD (\n = zalomení řádku jen na desktopu)

const paths = {
  home: '/',
  collections: '/kolekce',
  about: '/o-nas',
  references: '/reference',
  contact: '/kontakt',
  sent: '/odeslano',
  privacy: '/zasady-ochrany-osobnich-udaju',
  marketingConsent: '/souhlas-obchodni-sdeleni',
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
// Textové stránky (zásady, souhlas): odstavec, odrážky nebo tabulka
// V textu: [popisek](/cesta | mailto:… | https://…) jako odkaz, **text** tučně
export type LegalBlock =
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  // Bez záhlaví (head) je první sloupec záhlavím řádku
  | { type: 'table'; caption: string; head?: string[]; rows: string[][] }

export interface LegalPageContent {
  title: string
  intro: LegalBlock[]
  sections: { heading: string; blocks: LegalBlock[] }[]
}

const EMAIL_LINK = '[info@comforteo.cz](mailto:info@comforteo.cz)'
const UOOU_LINK = '[www.uoou.gov.cz](https://www.uoou.gov.cz)'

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
    // Texty souhlasů jsou z adminu (GET /api/consents). Tady je jen doplnění podle návrhu:
    // věta před souhlasem a slova v popisku, která jsou odkazem na dokument (jinak se odkaz připojí za popisek)
    consentDetails: {
      gdpr: { intro: 'Vaše údaje použijeme jen pro přípravu nabídky.\n', linkText: 'zpracováním osobních údajů', path: paths.privacy },
      marketing: { intro: '', linkText: 'zasíláním nabídek a akcí', path: paths.marketingConsent },
    } as Record<string, { intro: string; linkText: string; path: string } | undefined>,
    // Povinný souhlas, když se souhlasy z API nepodaří načíst
    consentFallbackLabel: 'Souhlasím se zpracováním osobních údajů.',
    consentDocument: 'Podmínky souhlasu',
    // Stránka dokumentu dalšího souhlasu založeného v adminu, za cestou je jeho kód
    consentDocumentPath: '/souhlas',
    newTab: ' (otevře se v novém panelu)',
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
      consentRequiredOther: 'Bez tohoto souhlasu nejde formulář odeslat.',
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

  // Zásady ochrany osobních údajů (text od klienta 22. 12. 2026)
  // Odkazy v textu: [text](cesta | mailto: | https://), tučně: **text**
  privacy: {
    title: 'Zásady ochrany osobních údajů',
    intro: [
      {
        type: 'p',
        text: 'Tyto zásady popisují, jak zpracováváme osobní údaje, které nám poskytnete prostřednictvím kontaktního formuláře na webu comforteo.cz, a jaká máte práva. Řídíme se nařízením Evropského parlamentu a Rady (EU) 2016/679 (GDPR), zákonem č. 110/2019 Sb., o zpracování osobních údajů, a zákonem č. 480/2004 Sb., o některých službách informační společnosti.',
      },
    ],
    sections: [
      {
        heading: '1. Správce osobních údajů',
        blocks: [
          { type: 'p', text: 'Správcem vašich osobních údajů je:' },
          {
            type: 'table',
            caption: 'Údaje o správci',
            rows: [
              ['Správce', 'Břetislav Jirotka, fyzická osoba podnikající podle živnostenského zákona'],
              ['IČO', '44393253'],
              ['Místo podnikání', 'Veselí 145, 535 01 Veselí'],
              ['E-mail', EMAIL_LINK],
            ],
          },
          {
            type: 'p',
            text: `Správce je oficiálním zastoupením značky Comforteo pro Českou republiku (dále jen „my“ nebo „správce“). Pověřence pro ochranu osobních údajů jsme nejmenovali, protože nám tato povinnost podle čl. 37 GDPR nevzniká. Se všemi dotazy k ochraně osobních údajů se můžete obrátit na e-mail ${EMAIL_LINK}.`,
          },
        ],
      },
      {
        heading: '2. Jaké osobní údaje zpracováváme',
        blocks: [
          { type: 'p', text: 'Zpracováváme údaje, které nám sami poskytnete v kontaktním formuláři nebo v navazující komunikaci:' },
          {
            type: 'ul',
            items: [
              'jméno a příjmení,',
              'název hotelu nebo projektu,',
              'telefonní číslo,',
              'e-mailovou adresu,',
              'obsah vaší zprávy (textové sdělení),',
              'údaje z navazující komunikace (např. e-maily, telefonáty, zaslané podklady k projektu),',
              'technické údaje: IP adresu, datum a čas odeslání formuláře a údaje nezbytné k ochraně formuláře před zneužitím (spamem).',
            ],
          },
          {
            type: 'p',
            text: 'Do textového sdělení prosím neuvádějte citlivé údaje (např. o zdraví) ani údaje třetích osob, které k vyřízení poptávky nepotřebujeme.',
          },
        ],
      },
      {
        heading: '3. Účely a právní základy zpracování',
        blocks: [
          {
            type: 'table',
            caption: 'Účely a právní základy zpracování',
            head: ['Účel', 'Právní základ', 'Zpracovávané údaje'],
            rows: [
              [
                'Vyřízení vaší poptávky, příprava nabídky, zaslání vzorků a další komunikace před uzavřením smlouvy',
                'Provedení opatření před uzavřením smlouvy na vaši žádost (čl. 6 odst. 1 písm. b) GDPR); pokud jednáte za firmu nebo hotel, náš oprávněný zájem vyřídit poptávku a vést související komunikaci (čl. 6 odst. 1 písm. f) GDPR)',
                'údaje z formuláře a z navazující komunikace',
              ],
              [
                'Zasílání obchodních sdělení s nabídkami a akcemi e-mailem',
                'Váš souhlas (čl. 6 odst. 1 písm. a) GDPR a § 7 odst. 2 zákona č. 480/2004 Sb.)',
                'jméno a příjmení, název hotelu/projektu, e-mail',
              ],
              [
                'Zasílání obchodních sdělení stávajícím zákazníkům',
                'Oprávněný zájem (čl. 6 odst. 1 písm. f) GDPR a § 7 odst. 3 zákona č. 480/2004 Sb.)',
                'jméno a příjmení, e-mail',
              ],
              [
                'Zabezpečení formuláře a webu, ochrana před spamem a zneužitím',
                'Oprávněný zájem (čl. 6 odst. 1 písm. f) GDPR)',
                'IP adresa, datum a čas odeslání, technické údaje',
              ],
              [
                'Ochrana našich práv a obrana proti právním nárokům',
                'Oprávněný zájem (čl. 6 odst. 1 písm. f) GDPR)',
                'údaje nezbytné k prokázání komunikace',
              ],
            ],
          },
          {
            type: 'p',
            text: 'Poskytnutí údajů je dobrovolné. Bez jména a kontaktu (e-mailu nebo telefonu) však vaši poptávku nemůžeme vyřídit. Neprovádíme automatizované rozhodování ani profilování, které by pro vás mělo právní účinky.',
          },
        ],
      },
      {
        heading: '4. Obchodní sdělení a souhlas',
        blocks: [
          {
            type: 'p',
            text: `Obchodní sdělení (nabídky, novinky a akce) vám e-mailem zasíláme jen tehdy, když nám k tomu ve formuláři dáte souhlas zaškrtnutím samostatného políčka. Souhlas není podmínkou vyřízení poptávky. Podrobné podmínky najdete v dokumentu „[Souhlas se zasíláním obchodních sdělení](${paths.marketingConsent})“.`,
          },
          { type: 'p', text: 'Souhlas můžete kdykoli odvolat, a to:' },
          {
            type: 'ul',
            items: ['kliknutím na odkaz pro odhlášení v každém e-mailu,', `e-mailem na adresu ${EMAIL_LINK}.`],
          },
          { type: 'p', text: 'Odvolání souhlasu nemá vliv na zákonnost zpracování před jeho odvoláním.' },
          {
            type: 'p',
            text: 'Pokud se stanete naším zákazníkem a e-mail jste nám poskytli v souvislosti s nákupem, můžeme vám podle § 7 odst. 3 zákona č. 480/2004 Sb. zasílat e-mailem obchodní sdělení o obdobných produktech i bez souhlasu. Máte právo to při poskytnutí e-mailu odmítnout a v každém takovém sdělení najdete jednoduchý způsob, jak další zasílání bezplatně odmítnout.',
          },
        ],
      },
      {
        heading: '5. Doba uchování údajů',
        blocks: [
          {
            type: 'table',
            caption: 'Doba uchování údajů',
            head: ['Účel', 'Jak dlouho údaje uchováváme'],
            rows: [
              ['Poptávka, která nevedla k uzavření smlouvy', 'po dobu vyřizování a poté 12 měsíců od ukončení komunikace'],
              [
                'Poptávka, ze které vznikla smlouva',
                'po dobu trvání smlouvy a poté po dobu, kterou ukládají právní předpisy (např. 10 let u daňových dokladů podle zákona o DPH)',
              ],
              [
                'Obchodní sdělení na základě souhlasu',
                'do odvolání souhlasu, nejdéle 3 roky od jeho udělení; záznam o udělení a odvolání souhlasu uchováme ještě 3 roky jako důkaz',
              ],
              ['Technické údaje (IP adresa, čas odeslání)', '6 měsíců'],
              [
                'Ochrana právních nároků',
                'po dobu promlčecí lhůty, zpravidla 3 roky, případně do skončení soudního či jiného řízení',
              ],
            ],
          },
          { type: 'p', text: 'Po uplynutí těchto lhůt údaje vymažeme nebo anonymizujeme.' },
        ],
      },
      {
        heading: '6. Příjemci a předávání údajů',
        blocks: [
          { type: 'p', text: 'Vaše údaje neprodáváme. Zpřístupnit je můžeme jen v nezbytném rozsahu těmto příjemcům:' },
          {
            type: 'ul',
            items: [
              'výrobci Comforteo se sídlem v Polsku (COMFORTEO Węgłowski a Stryjakiewicz Sp. k., ul. Bolesławiecka 14a, 63-645 Łęka Opatowska, Opatów, DIČ: 6191995183), pokud je to nutné k přípravě nabídky, vzorků nebo dodávky; výrobce přitom vystupuje jako samostatný správce,',
              'dodavatelům služeb jako zpracovatelům: vývoj a správa webu, hosting webu a databáze formuláře, e-mailové a IT služby, rozesílání obchodních sdělení, ochrana formuláře před spamem (Google reCAPTCHA),',
              'právním, daňovým a účetním poradcům, kteří jsou vázáni mlčenlivostí,',
              'orgánům veřejné moci, pokud nám to ukládá zákon.',
            ],
          },
          {
            type: 'p',
            text: 'Zpracovatelé zpracovávají údaje jen na základě našich pokynů a smlouvy o zpracování osobních údajů podle čl. 28 GDPR. Údaje zpracováváme především v Evropské unii. Někteří poskytovatelé e-mailových, cloudových či zabezpečovacích služeb mohou údaje předávat do USA nebo jiné třetí země. Děje se tak jen se zárukami podle kapitoly V GDPR, typicky na základě rozhodnutí Evropské komise o odpovídající úrovni ochrany (EU-US Data Privacy Framework) nebo standardních smluvních doložek.',
          },
        ],
      },
      {
        heading: '7. Vaše práva',
        blocks: [
          { type: 'p', text: 'V souvislosti se zpracováním osobních údajů máte právo:' },
          {
            type: 'ul',
            items: [
              'na přístup ke svým údajům a na informace o jejich zpracování,',
              'na opravu nepřesných nebo neúplných údajů,',
              'na výmaz údajů, pokud už je nepotřebujeme nebo je zpracováváme neoprávněně,',
              'na omezení zpracování,',
              'na přenositelnost údajů, které zpracováváme na základě souhlasu nebo smlouvy,',
              'vznést námitku proti zpracování na základě oprávněného zájmu; pro zasílání obchodních sdělení můžete námitku vznést kdykoli a my jim vyhovíme,',
              'kdykoli odvolat souhlas.',
            ],
          },
          {
            type: 'p',
            text: `Svoje práva můžete uplatnit e-mailem na ${EMAIL_LINK} nebo písemně na adrese místa podnikání. Odpovíme bez zbytečného odkladu, nejpozději do jednoho měsíce. Abychom vaše údaje neposkytli nepovolané osobě, můžeme vás požádat o ověření totožnosti.`,
          },
        ],
      },
      {
        heading: '8. Zabezpečení, stížnost a účinnost',
        blocks: [
          {
            type: 'p',
            text: '**Zabezpečení.** Údaje chráníme vhodnými technickými a organizačními opatřeními: šifrovaným přenosem (HTTPS), řízeným přístupem jen pro pověřené osoby a pravidelnými aktualizacemi systémů.',
          },
          {
            type: 'p',
            text: `**Stížnost.** Pokud se domníváte, že s vašimi údaji nezacházíme v souladu s právními předpisy, můžete se obrátit na nás nebo podat stížnost u dozorového úřadu: Úřad pro ochranu osobních údajů, Pplk. Sochora 27, 170 00 Praha 7, ${UOOU_LINK}.`,
          },
          {
            type: 'p',
            text: '**Účinnost.** Tyto zásady jsou účinné od 1. 1. 2027. Můžeme je aktualizovat; aktuální znění je vždy zveřejněno na této stránce.',
          },
        ],
      },
    ],
  } satisfies LegalPageContent,

  // Souhlas se zasíláním obchodních sdělení (text od klienta 22. 12. 2026)
  marketingConsent: {
    title: 'Souhlas se zasíláním obchodních sdělení',
    intro: [
      {
        type: 'p',
        text: 'Zaškrtnutím políčka „Souhlasím se zasíláním nabídek a akcí Comforteo e-mailem“ v kontaktním formuláři na webu comforteo.cz udělujete souhlas se zpracováním osobních údajů za účelem zasílání obchodních sdělení, a to za těchto podmínek.',
      },
      {
        type: 'p',
        text: `**Správce.** Břetislav Jirotka, fyzická osoba podnikající podle živnostenského zákona, IČO 44393253, místo podnikání Veselí 145, 535 01 Veselí, e-mail ${EMAIL_LINK} (dále jen „správce“).`,
      },
      { type: 'p', text: '**Jaké údaje.** Jméno a příjmení, název hotelu nebo projektu, telefon a e-mailová adresa.' },
      {
        type: 'p',
        text: '**Účel.** Zasílání novinek, nabídek a akcí týkajících se produktů Comforteo (postele, matrace, postelová čela, sedačky a další hotelové vybavení) e-mailem.',
      },
      {
        type: 'p',
        text: '**Právní základ.** Váš souhlas podle čl. 6 odst. 1 písm. a) GDPR a § 7 odst. 2 zákona č. 480/2004 Sb., o některých službách informační společnosti.',
      },
      {
        type: 'p',
        text: '**Doba trvání.** Souhlas platí do jeho odvolání, nejdéle však 3 roky od jeho udělení. Záznam o udělení a odvolání souhlasu uchováme další 3 roky jako důkaz, že jsme souhlas měli.',
      },
      {
        type: 'p',
        text: '**Dobrovolnost.** Udělení souhlasu je dobrovolné a není podmínkou odeslání poptávky ani jejího vyřízení.',
      },
      {
        type: 'p',
        text: `**Odvolání souhlasu.** Souhlas můžete kdykoli bezplatně odvolat kliknutím na odkaz pro odhlášení v každém e-mailu nebo e-mailem na adresu ${EMAIL_LINK}. Odvolání nemá vliv na zákonnost zpracování před ním.`,
      },
      {
        type: 'p',
        text: '**Příjemci.** Údaje mohou zpracovávat dodavatelé služeb pro rozesílání e-mailů na základě smlouvy o zpracování osobních údajů. Údaje neprodáváme ani nepředáváme dalším subjektům pro jejich vlastní marketing.',
      },
      {
        type: 'p',
        text: `**Vaše práva.** Máte právo na přístup ke svým údajům, jejich opravu, výmaz, omezení zpracování a přenositelnost a právo podat stížnost u Úřadu pro ochranu osobních údajů (${UOOU_LINK}). Podrobnosti najdete v „[Zásadách ochrany osobních údajů](${paths.privacy})“.`,
      },
    ],
    sections: [],
  } satisfies LegalPageContent,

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
