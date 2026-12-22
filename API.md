# Napojení webu na admin API

Backend (admin) je Symfony aplikace ze skeletonu [webfix/skeleton](https://gitlab.com/webfix/skeleton)
(repo adminu `webfix/comforteo-admin`, lokálně https://comforteo.localhost)
a běží na **https://admin.comforteo.cz**. Obsah plní klient v administraci (`/admin`), web ho čte přes REST API.

- Swagger (živá dokumentace, jde zkoušet): https://admin.comforteo.cz/api/doc
- Všechny endpointy jsou pod `/api/…` a vracejí JSON.

## Autentizace

Každý požadavek nese hlavičku `X-AUTH-TOKEN`. Token založí Matfix v adminu (Nastavení → API tokeny)
a pošle ho mimo git.

- Bez tokenu, s neznámým nebo vypnutým tokenem vrací API `401 {"message": "…"}`.
- Token je po buildu vidět v JS bundlu, takže **není tajemství**: API přes něj vrací jen veřejný obsah
  (případně přijímá formulář chráněný limitem na IP a honeypotem). Do gitu ho ale nedávej.
  Když se zneužije, v adminu se vypne a založí nový.
- Ověření tokenu a CORS: `GET /api/ping` → `200 {"status": "ok"}`, jinak `401`.

## Proměnné prostředí

Adresa API a token se do JS vkládají **při buildu** (Vite: `import.meta.env.VITE_*`, Next: `process.env.NEXT_PUBLIC_*`).

| Proměnná | Hodnota | Kam |
|---|---|---|
| `VITE_API_URL` | `https://admin.comforteo.cz` (bez `/api` a bez lomítka na konci) | `.env` (commitnutý, není tajná) |
| `VITE_RECAPTCHA_SITE_KEY` | veřejný klíč reCAPTCHA v3 (pošle Matfix) | `.env` (commitnutý, není tajný) |
| `VITE_API_TOKEN` | token z adminu | lokálně `.env.local`; pro build v GitLab CI proměnná v Settings → CI/CD → Variables (Visible, bez Protect, aby ji dostal build na `main` i `production`) |

Build v CI (`.gitlab-ci.yml`, job `build`) vidí commitnutý `.env` i CI proměnné.
Na náhledech (Vercel apod.) se nastavují v nastavení projektu.

```ts
// src/api.ts
const API_URL = import.meta.env.VITE_API_URL ?? ''
const API_TOKEN = import.meta.env.VITE_API_TOKEN

export async function apiGet<T>(path: string): Promise<T> {
  const res = await fetch(`${API_URL}/api${path}`, {
    headers: { 'X-AUTH-TOKEN': API_TOKEN, Accept: 'application/json' },
  })
  if (!res.ok) throw new Error(`API ${path}: ${res.status}`)
  return res.json() as Promise<T>
}
```

## CORS a lokální vývoj

Admin pouští originy z `CORS_ALLOW_ORIGIN` (`.env.prod` v repu adminu): `https://comforteo.cz`, `https://www.comforteo.cz`
a pro vývoj `http://localhost:<port>` / `http://127.0.0.1:<port>` (libovolný port). Z lokálního vývoje se tak dá volat
přímo produkční API, s `VITE_API_URL=https://admin.comforteo.cz` v `.env.local`.
Jiný origin od prohlížeče odpověď nedostane: v konzoli je pak chyba CORS, ne 401. Náhled na jiné doméně (Vercel apod.) přidá Matfix.

## Konvence API

- **Obrázky a soubory** mají absolutní URL (`https://admin.comforteo.cz/uploads/...`), web je používá tak, jak jsou.
- **Texty z editoru** (pole typu `text`, `content`) jsou HTML. Vykreslit jako HTML (`dangerouslySetInnerHTML`),
  obsah je z adminu.
- **Data** jsou `YYYY-MM-DD`, časy ISO 8601. Formátování pro zobrazení dělá web.
- **Chyby** (kromě `401`) mají tvar `{"title": "…", "status": <kód>, "detail": "…"}`.
- **Neexistující věc** (např. stránka podle slugu) vrací `404`. Web zobrazí svou stránku 404.
- **Chyba ve formuláři** (`POST`) vrací `422` a v `violations` ke každému poli seznam českých hlášek
  k zobrazení u pole (klíč je název pole, u souborů např. `photos[1]`):
  ```json
  {
    "title": "Validation failed",
    "status": 422,
    "detail": "Validation failed.",
    "violations": { "email": ["Zadejte platný e-mail."] }
  }
  ```
- **Limit odesílání** (formuláře, pokud ho projekt má) vrací `429`, hláška v `detail`, hlavička `Retry-After` (sekundy).
- **`5xx`**: zobraz obecnou chybu a kontakt (telefon, e-mail), formulář nech vyplněný.

## Formuláře (POST)

- S nahráváním souborů `multipart/form-data` (`FormData`). **`Content-Type` nenastavovat**, doplní ho prohlížeč
  i s boundary. Bez souborů jde i `application/json`.
- **Honeypot**: skryté pole (typicky `website`), které člověk nevyplní. Není to `type="hidden"`, roboti ho vyplní:
  ```tsx
  <input name="website" tabIndex={-1} autoComplete="off" aria-hidden
         style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, opacity: 0 }} />
  ```
  Vyplněný honeypot server tiše zahodí (vrátí úspěch, nic neuloží).
- **Neviditelná reCAPTCHA v3**: skript `https://www.google.com/recaptcha/api.js?render=<VITE_RECAPTCHA_SITE_KEY>`
  a před odesláním `grecaptcha.execute(...)`, viz [`POST /api/inquiries`](#post-apiinquiries). Ověřuje ho backend.
- Během odesílání zablokuj tlačítko, ať nevznikají dvojitá odeslání.

## Endpointy

Aktuální popis včetně ukázek je ve Swaggeru (https://admin.comforteo.cz/api/doc).

### `GET /api/ping`

Ověření tokenu a CORS.

```json
{ "status": "ok" }
```

### `GET /api/collections`

Kolekce (stránka Kolekce) v pořadí z adminu, jen zveřejněné. `text` je HTML z editoru (odstavce, tučné nadpisy,
odrážky). `pdf` je soubor pro tlačítko „Prohlédnout kolekci“ a `image` fotka produktu. Obojí může být `null`,
když ho klient zatím nenahrál.

```json
[
  {
    "id": 1,
    "title": "Hotelové postele, které hosté zmíní v recenzi",
    "text": "<p>Kontinentální postele…</p><p><strong>Benefity</strong></p><ul><li>…</li></ul>",
    "pdf": "https://admin.comforteo.cz/uploads/collection_pdfs/postele-6763a1.pdf",
    "image": "https://admin.comforteo.cz/uploads/collection_images/postel-6763a1.jpg"
  }
]
```

### `GET /api/references`

Reference (stránka Reference) v pořadí z adminu, jen zveřejněné. Když je `url` `null`, název reference není odkaz.

```json
[
  {
    "id": 1,
    "name": "Grand Hotel Vltava Prague",
    "url": "https://www.example.com",
    "photo": "https://admin.comforteo.cz/uploads/reference_photos/vltava-6763a1.jpg"
  }
]
```

### `GET /api/consents`

Souhlasy pod formulářem, v pořadí z adminu. Texty spravuje klient v adminu, web je jen zobrazí (nic nepsat natvrdo).

```json
[
  {
    "code": "gdpr",
    "label": "Souhlasím se zpracováním osobních údajů.",
    "required": true,
    "documentTitle": "Zásady ochrany osobních údajů",
    "documentHtml": "<p>…</p>",
    "documentUrl": null,
    "version": 1
  },
  { "code": "marketing", "label": "Souhlasím se zasíláním nabídek a akcí Comforteo e-mailem.", "required": false,
    "documentTitle": null, "documentHtml": null, "documentUrl": null, "version": 1 }
]
```

- Každý souhlas = jedno zaškrtávátko s `label`. `required: true` musí být zaškrtnuté, jinak formulář neodešli.
- Dokument (např. zásady ochrany osobních údajů) je buď text `documentHtml` (zobraz třeba v modalu nebo na vlastní stránce),
  nebo soubor `documentUrl` (odkaz na PDF), případně žádný. Název odkazu je `documentTitle`.

### `POST /api/inquiries`

Kontaktní formulář („Začněme váš projekt“). Admin poptávku uloží, pošle ji na `info@comforteo.cz`
a zákazníkovi potvrzení. JSON nebo form-data, odpověď `201 {"status": "ok"}`.

| Pole | Povinné | Ve formuláři |
|---|---|---|
| `name` | ano | Jméno a příjmení |
| `project` | ne | Název hotelu / projektu |
| `email` | ano | E-mail |
| `phone` | ano | Telefon (číslice, mezery, `+`, aspoň 9 znaků) |
| `message` | ano | Popište nám svůj projekt (max. 5000 znaků) |
| `consents` | ano | kódy zaškrtnutých souhlasů z `GET /api/consents`, např. `["gdpr", "marketing"]` (form-data: `consents[]`) |
| `recaptchaToken` | ano | token z reCAPTCHA v3, viz níž |
| `website` | prázdné | honeypot |

```ts
const recaptchaToken = await grecaptcha.execute(import.meta.env.VITE_RECAPTCHA_SITE_KEY, { action: 'inquiry' })
await fetch(`${API_URL}/api/inquiries`, {
  method: 'POST',
  headers: { 'X-AUTH-TOKEN': API_TOKEN, 'Content-Type': 'application/json', Accept: 'application/json' },
  body: JSON.stringify({ name, project, email, phone, message, consents, recaptchaToken, website }),
})
```

- Akce musí být `inquiry`. **Token platí na jedno odeslání**, nový získej při každém kliknutí na Odeslat
  (i po chybě `422`).
- Neprošlá reCAPTCHA vrací `422` s chybou u pole `recaptchaToken`. Zobraz ji u tlačítka, pole formuláře nech vyplněná.
- Chybějící povinný souhlas nebo neznámý kód vrací `422` s chybou u pole `consents`.
- Přechodně se ještě přijímá starší `consent: true` (= jen povinné souhlasy). Marketingový souhlas jde poslat jen přes `consents`.
- Kdo zaškrtne marketingový souhlas, dostane v potvrzovacím e-mailu odkaz na odhlášení (stránka v adminu, web nic neřeší).
- Po úspěchu přesměruj na stránku Odesláno (v XD `Desktop_odeslano`).
- Lokálně proti adminu na `comforteo.localhost` se reCAPTCHA neověřuje.

## Statistiky (Umami)

Do `<head>` v `index.html` (stejně jako ostatní weby Matfix, `async`, aby výpadek Umami neblokoval web):

```html
<script async src="https://analytics.matfix.cz/script.js" data-website-id="f1a5c224-cee1-48d6-a283-2933f2e36688"></script>
```

Web `comforteo.cz` má v Umami ID výše (zakládá Matfix). Statistiky pak klient vidí v adminu (dashboard a Statistiky).
Události (např. odeslaný formulář): `window.umami?.track('formular-odeslan')`.

## Nasazení

Web se staví a nasazuje z GitLabu na Váš Hosting, viz [deploy/README.md](./deploy/README.md).
Na Apache potřebuje SPA `.htaccess` (vzor [deploy/htaccess](./deploy/htaccess)) a soubory z `public/`
se při změně obsahu musí přejmenovat nebo verzovat (`?v=2`), hosting je cachuje 7 dní.
