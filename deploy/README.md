# Nasazení na Váš Hosting (GitLab CI → FTPS)

Web je statický build (Vite SPA, Next.js static export…), na hostingu leží ve webrootu domény
(typicky `/www`, FTP server `vhs09.vas-hosting.cz`). Nasazuje GitLab CI, ne lokální počítač:
**co je ve větvi `production`, to je na webu.**

```
merge request / main ──push──▶ build (kontrola)
production ──push──▶ build ──▶ deploy_production: deploy/ftp-mirror.sh → FTP_REMOTE_DIR
```

`deploy/ftp-mirror.sh`:

0. ověří přihlášení a že cílová složka existuje, jinak job skončí chybou (i nanečisto),
1. přes `lftp mirror` nahraje nové a změněné soubory kromě HTML,
2. nahraje `index.html` (a další HTML), tím se web přepne na nové assety,
3. smaže soubory, které už v buildu nejsou (staré `assets/index-*.js`).

Soubory, které jsou jen na serveru, nechá být: `FTP_KEEP` (výchozí `.htaccess`, `.user.ini`, `.well-known/`).
Spojení je vždy šifrované (FTPS s ověřeným certifikátem `*.vas-hosting.cz`).

## Jednorázové nastavení v GitLabu

Přístupy jsou v password manageru (FTP účet domény na Vašem Hostingu). Do GitLabu jde jen jejich kopie,
nikdy do repa ani do `.env`.

### 1. Chráněná větev `production`

Settings → Repository → Protected branches → **Add protected branch**:

| Pole | Hodnota |
|---|---|
| Branch | `production` (napsat, i když větev ještě neexistuje) |
| Allowed to merge | Maintainers |
| Allowed to push and merge | Maintainers |
| Allowed to force push | vypnuto |

Musí to být **před** založením větve: protected proměnné (krok 3) dostane jen pipeline na chráněné větvi.

### 2. Webroot z pohledu FTP účtu

V portálu Vašeho Hostingu (doména → FTP účty) zjisti, jaký domovský adresář FTP účet má, a podle toho
nastav `FTP_REMOTE_DIR` v `.gitlab-ci.yml`:

| Domovský adresář účtu | `FTP_REMOTE_DIR` |
|---|---|
| kořen domény (vedle sebe `www/`, `admin/`…) | `/www` (výchozí) |
| přímo webroot `www/` | `/` a navíc `FTP_ALLOW_ROOT: "1"` (mazání pak smí do celého účtu, takže jen když účet nevidí nic jiného) |

Když je cesta špatně, job skončí chybou `složka … na FTP neexistuje`.

### 3. CI proměnné

Settings → CI/CD → Variables → **Add variable**, pro každou zvlášť:

| Key | Value | Environments | Protect variable | Visibility | Expand variable reference |
|---|---|---|---|---|---|
| `FTP_USER` | FTP login z password manageru | `production` | ✔ | Visible | ✘ |
| `FTP_PASSWORD` | FTP heslo z password manageru | `production` | ✔ | Masked and hidden | ✘ |
| `DRY_RUN` | `1` (jen na první běh, pak smazat) | `production` | ✔ | Visible | ✘ |

- Do hodnot patří **skutečný login a heslo**, ne zástupný text z návodu. Login je vidět v logu jobu
  (`ftp://<login>@…`), takže se dá zkontrolovat.
- **Expand variable reference vypnout**, jinak GitLab rozbalí `$` v hesle a přihlášení selže.
- Masked vyžaduje aspoň 8 znaků bez mezer. Když GitLab heslo odmítne zamaskovat, změň heslo FTP účtu
  v portálu na delší alfanumerické a ulož ho do password manageru.
- Staré proměnné jiných deploy skriptů (`PRODUCTION_FTP_*`, `STAGING_FTP_*`) tenhle skript nečte. Smaž je,
  bývají nechráněné a nemaskované, takže je dostane každá pipeline včetně merge requestů.
- `FTP_HOST`, `FTP_REMOTE_DIR` a `FTP_KEEP` nejsou tajné, jsou přímo v `.gitlab-ci.yml`.

### 4. Runnery

Settings → CI/CD → Runners: **Enable instance runners for this project** musí být zapnuté.
(GitLab.com je dovolí použít až po ověření identity účtu. Pokud pipeline visí ve stavu *pending*, je to tohle.)

Settings → CI/CD → General pipelines → **CI/CD configuration file** nechat prázdné (výchozí `.gitlab-ci.yml`).
Starší projekty tam mají `.gitlab-ci.yaml`, pak se tenhle soubor vůbec nenačte.

### 5. První nasazení (nanečisto, pak naostro)

Větev `production` ještě neexistuje, proto plný název cíle:

```bash
git fetch origin
git push origin origin/main:refs/heads/production
```

1. Pipeline na `production` proběhne s `DRY_RUN=1`. Job `deploy_production` v logu vypíše
   **obsah webrootu na serveru** (kontrola, že `FTP_REMOTE_DIR` míří na běžící web: má tam být `index.html`,
   `.htaccess`, `assets/`) a pak seznam, co by se nahrálo (`Transferring file`) a **smazalo** (`Removing old file`).
   Log jde stáhnout i bez prohlížeče: `glab ci trace deploy_production -b production`.
2. Projdi mazání. Kromě starých `assets/index-*.js|css` a souborů, které už v `public/` nejsou, tam nesmí být nic,
   co na webu má zůstat (ručně nahraná PDF, ověřovací soubory Googlu, `admin/` při `FTP_REMOTE_DIR=/`).
   Takové soubory nebo složky z kořene webrootu přidej do `FTP_KEEP` v `.gitlab-ci.yml` (oddělené mezerou).
3. Smaž proměnnou `DRY_RUN` a v pipeline dej u `deploy_production` **Retry**.
4. Kontrola: web se načte, přímý odkaz na podstránku nevrací 404 (to by znamenalo, že chybí `.htaccess`),
   v DevTools se načítá nový `assets/index-*.js`. `index.html` má na hostingu cache hodinu,
   ověřuj s `?x=<cokoli>` na konci adresy.

## Běžné nasazení

Změny jdou normálně do `main` (build tam ověří, že projde). Nasazení:

```bash
git fetch origin
git push origin origin/main:production
```

Když push odmítne (non-fast-forward), někdo commitnul přímo do `production`: zmerguj ji do `main` a opakuj.
Stav a historie nasazení: Operate → Environments → production.

## Cache na hostingu: soubory z `public/`

Váš Hosting posílá obrázky, SVG, fonty i JS/CSS s `Cache-Control: max-age=604800` (**7 dní**).
Hashované soubory z buildu (`assets/index-*.js`) to neřeší, mají při každé změně nové jméno.
**Soubory z `public/` se stejným jménem ale ne**: kdo byl na webu v posledním týdnu, uvidí starou verzi.

Když se mění obsah souboru z `public/` (přebarvená ikona, nové logo, nové PDF), změň i jeho URL:
přejmenuj soubor, nebo v odkazu přidej verzi (`/assets/logo.svg?v=2`). Ještě lepší je obrázky,
které se mění, importovat přes bundler (`import logo from './logo.svg'`), ten jim dá hash sám.

## SPA a `.htaccess`

U SPA (react-router) musí Apache vracet `index.html` pro neexistující cesty, jinak přímý odkaz na podstránku
vrátí 404. Vzor je v [`htaccess`](./htaccess): zkopíruj ho do `public/.htaccess` (bundler ho přenese do buildu
a deploy ho nahraje). Pokud `.htaccess` už leží jen na serveru, chrání ho `FTP_KEEP` a deploy na něj nesáhne.

Na Vašem Hostingu je `/icons/` globální alias Apache: soubory v `public/icons/` by nebyly vidět.
Skript build se složkou `icons/` v kořeni odmítne, ikony patří např. do `public/images/icons/`.

## Rollback

- **Rychle:** Operate → Environments → production → u předchozího nasazení **Rollback**.
  Znovu nahraje build té pipeline (artefakty se drží 90 dní).
- **Trvale:** `git revert` problémového commitu v `main` a znovu `git push origin origin/main:production`.

## Ruční nasazení z počítače (jen v nouzi, když neběží CI)

```bash
brew install lftp
npm ci && npm run build
read -r FTP_USER; read -rs FTP_PASSWORD; export FTP_USER FTP_PASSWORD   # z password manageru, ne do souboru
FTP_HOST=vhs09.vas-hosting.cz DRY_RUN=1 sh deploy/ftp-mirror.sh          # co se změní
FTP_HOST=vhs09.vas-hosting.cz sh deploy/ftp-mirror.sh                    # naostro
```

Potom stejný commit pushni do `production`, ať větev odpovídá webu.

## Co skript hlídá a co ne

- Skončí chybou, když se nepřihlásí nebo `FTP_REMOTE_DIR` neexistuje (dřív by DRY_RUN prošel zeleně
  a ostrý běh by nahrál celý web do nové prázdné složky mimo webroot).
- Upozorní, když v cílové složce není `index.html` (běžící web tam ho mít má).
- Odmítne nasadit, když chybí `<build>/index.html` (prázdný build by s mazáním smazal web).
- Odmítne `FTP_REMOTE_DIR=/` bez `FTP_ALLOW_ROOT=1` a build se složkou `icons/`.
- Změny pozná podle velikosti souboru. Obrázek v `public/` nahrazený jiným **přesně stejně velkým**
  souborem se nenahraje. V praxi vzácné, řešení je soubor přejmenovat. HTML se nahrává vždy.
- `VITE_*` (a obdobné) proměnné se do JS vkládají **při buildu**. V CI se berou z commitnutého `.env`
  (nebo z CI proměnných), viz [API.md](../API.md).

## Test skriptu bez hostingu

Proti lokálnímu FTP v Dockeru (bez TLS):

```bash
docker network create ftptest
docker run -d --name ftpsrv --network ftptest -v "$PWD/tmp-ftp:/srv" python:3.12-alpine \
  sh -c 'pip install -q pyftpdlib && mkdir -p /srv/www && python -m pyftpdlib -p 21 -d /srv -u test -P test123 -w'
docker run --rm --network ftptest -v "$PWD:/w" -w /w alpine:3.20 sh -c \
  'apk add -q lftp && FTP_HOST=ftpsrv FTP_USER=test FTP_PASSWORD=test123 FTP_TLS=0 DRY_RUN=1 sh deploy/ftp-mirror.sh'
docker rm -f ftpsrv && docker network rm ftptest
```
