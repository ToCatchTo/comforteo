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

Admin pouští jen originy z `CORS_ALLOW_ORIGIN` (`.env.prod` v repu adminu). Na produkci to bývá doména webu
(`https://comforteo.cz`, `https://www.comforteo.cz`), náhledy (např. `https://comforteo*.vercel.app`) a pro vývoj
`http://localhost:<port>` / `http://127.0.0.1:<port>`. Jiný origin od prohlížeče odpověď nedostane:
v konzoli je pak chyba CORS, ne 401. Novou doménu nebo náhled přidá Matfix v adminu.

Pro vývoj jde CORS obejít proxy ve Vite (pak `VITE_API_URL` v `.env.local` nech prázdné):

```ts
// vite.config.ts
server: {
  proxy: {
    '/api': { target: 'https://admin.comforteo.cz', changeOrigin: true },
  },
},
```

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
- Během odesílání zablokuj tlačítko, ať nevznikají dvojitá odeslání.

## Endpointy

> **Plánované, zatím neexistují.** Tvar odpovědí se doladí při implementaci adminu, platí pak Swagger.

### `GET /api/ping`

Ověření tokenu a CORS.

```json
{ "status": "ok" }
```

### `GET /api/collections` (plán)

Kolekce v pořadí z adminu. `text` je HTML z editoru, `pdf` absolutní URL souboru pro tlačítko „Prohlédnout kolekci“.

```json
[{ "id": 1, "title": "…", "text": "<p>…</p>", "pdf": "https://admin.comforteo.cz/uploads/collections/….pdf" }]
```

### `GET /api/references` (plán)

Reference v pořadí z adminu. `url` je volitelný odkaz na názvu reference (`null`, když není).

```json
[{ "id": 1, "name": "…", "url": "https://…", "photo": "https://admin.comforteo.cz/uploads/references/….jpg" }]
```

### `POST /api/inquiries` (plán)

Kontaktní formulář. Admin pošle e-mail na `info@comforteo.cz` a potvrzení zákazníkovi.
Ochrana: **neviditelná reCAPTCHA v3** (web pošle token v poli `recaptchaToken`, ověřuje ho backend),
honeypot `website` a limit na IP (`429`). Pole formuláře se upřesní podle XD.

## SEO

Web musí být čitelný pro vyhledávače bez spouštění JS: **každá stránka jako hotové HTML** při buildu
(statický export / prerender, ne čistá SPA), data z API se načtou při buildu. Po změně obsahu v adminu
je pak potřeba web znovu sestavit (spuštění pipeline z adminu dořešíme). Dál: vlastní `<title>`
a `meta description` na každé stránce, Open Graph obrázek, `sitemap.xml`, `robots.txt`, kanonické URL.

## Statistiky (Umami)

Do `<head>` v `index.html` (stejně jako ostatní weby Matfix, `async`, aby výpadek Umami neblokoval web):

```html
<script async src="https://analytics.matfix.cz/script.js" data-website-id="<ID webu z Umami>"></script>
```

Web v Umami založí Matfix, ID pošle spolu s tokenem. Statistiky pak klient vidí v adminu (Statistiky).
Události (např. odeslaný formulář): `window.umami?.track('formular-odeslan')`.

## Nasazení

Web se staví a nasazuje z GitLabu na Váš Hosting, viz [deploy/README.md](./deploy/README.md).
Na Apache potřebuje SPA `.htaccess` (vzor [deploy/htaccess](./deploy/htaccess)) a soubory z `public/`
se při změně obsahu musí přejmenovat nebo verzovat (`?v=2`), hosting je cachuje 7 dní.
