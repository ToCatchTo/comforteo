# Comforteo web

Frontend webu [comforteo.cz](https://comforteo.cz). Design: [Adobe XD](https://xd.adobe.com/view/613b82a7-c554-499a-b50d-57436dc9d7d9-3468/)
(okomentované animace a další detaily).

Odvozeno z FE skeletonu [webfix/fe-skeleton](https://gitlab.com/webfix/fe-skeleton) (`main@e520ccb`): build
a nasazení z GitLabu na hosting a návod k API. Samotný frontend (framework, komponenty, styly) si volí FE vývojář.
Podmínka je jediná: `npm run build` vyrobí statický web s `index.html` pro každou stránku (kvůli SEO prerender
nebo statický export, viz [API.md](./API.md#seo)).

Backend (admin + API): `webfix/comforteo-admin`, obsah (kolekce, reference) a kontaktní formulář.

| Soubor | Co to je |
|---|---|
| [`.gitlab-ci.yml`](./.gitlab-ci.yml) | build na MR a `main`, build + nasazení na `production` |
| [`deploy/ftp-mirror.sh`](./deploy/ftp-mirror.sh) | nasazení přes FTPS (`lftp mirror`): jen změny, HTML naposled, úklid starých souborů |
| [`deploy/README.md`](./deploy/README.md) | nastavení GitLabu, první nasazení, rollback, cache na hostingu |
| [`deploy/htaccess`](./deploy/htaccess) | rewrite pro Apache, patří do `public/.htaccess` |
| [`API.md`](./API.md) | napojení na admin API: token, CORS, endpointy, formulář s reCAPTCHA, SEO, Umami |

## Co ještě chybí

- Frontend sám (`package.json`, `npm run build`), pak v `.gitlab-ci.yml` upravit `BUILD_DIR` a dořešit `TODO`
  (hosting, webroot, `www`) a `deploy/htaccess` zkopírovat do `public/.htaccess`.
- Od klienta: text zásad ochrany osobních údajů, finální fotky a texty. PDF kolekcí přijdou z adminu (zatím testovací).
- GitLab projekt a nastavení CI podle [deploy/README.md](./deploy/README.md).
