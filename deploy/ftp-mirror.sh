#!/bin/sh
# Nasazení statického buildu (SPA nebo static export) na FTP hosting bez SSH (Váš Hosting) přes lftp.
#
# Stejný skript pro všechny Matfix frontendy (zdroj: repo webfix/fe-skeleton, změny dělat tam
# a do projektů kopírovat). Spouští ho GitLab CI (job deploy_production), v nouzi i lokálně.
# Postup, CI proměnné a rollback: deploy/README.md
#
# Proměnné:
#   FTP_HOST         FTP server, např. vhs09.vas-hosting.cz                       (povinné)
#   FTP_USER         FTP uživatel, v GitLabu jako protected + masked proměnná    (povinné)
#   FTP_PASSWORD     FTP heslo, v GitLabu jako protected + masked proměnná        (povinné)
#   FTP_REMOTE_DIR   cílová složka na FTP, výchozí /www
#   LOCAL_DIR        lokální build, výchozí dist
#   FTP_KEEP         soubory/složky v kořeni cíle, které na serveru zůstanou, když nejsou v buildu
#                    (nesmažou se ani nepřepíšou), výchozí ".htaccess .user.ini .well-known"
#   DRY_RUN=1        jen vypíše, co by se nahrálo a smazalo; na serveru nic nezmění
#   FTP_TLS=0        vypne FTPS (jen pro lokální test proti testovacímu FTP serveru)
#   FTP_ALLOW_ROOT=1 dovolí FTP_REMOTE_DIR=/ (účet omezený jen na webroot)
#
# Postup nasazení (aby web nebyl ani chvíli rozbitý):
#   0. ověří přihlášení a že cílová složka existuje (jinak skončí chybou, i v DRY_RUN)
#   1. nahraje nové a změněné soubory kromě HTML (staré assets/index-*.js zatím zůstanou)
#   2. nahraje index.html (a další HTML), tím se web přepne na nové assety
#   3. smaže ze serveru soubory, které už v buildu nejsou (kromě FTP_KEEP)
# Každý soubor se nahrává pod dočasným jménem a pak přejmenuje, takže se nikdy nečte napůl nahraný.
# Změny se poznají podle velikosti (čas změny je v CI vždy nový); HTML se nahrává vždy.
# Omezení: obrázek z public/ nahrazený souborem přesně stejné velikosti se nenahraje (pak ho přejmenuj).
set -eu

fail() { echo "CHYBA: $*" >&2; exit 1; }

FTP_HOST="${FTP_HOST:-}"
FTP_USER="${FTP_USER:-}"
FTP_PASSWORD="${FTP_PASSWORD:-}"
FTP_REMOTE_DIR="${FTP_REMOTE_DIR:-/www}"
LOCAL_DIR="${LOCAL_DIR:-dist}"
FTP_KEEP="${FTP_KEEP:-.htaccess .user.ini .well-known}"
DRY_RUN="${DRY_RUN:-0}"
FTP_TLS="${FTP_TLS:-1}"
FTP_ALLOW_ROOT="${FTP_ALLOW_ROOT:-0}"
FTP_PARALLEL="${FTP_PARALLEL:-4}"

[ -n "$FTP_HOST" ] || fail "chybí FTP_HOST"
[ -n "$FTP_USER" ] && [ -n "$FTP_PASSWORD" ] || fail "chybí FTP_USER nebo FTP_PASSWORD. \
V GitLabu jsou jako protected proměnné, takže je dostane jen pipeline na chráněné větvi (production)."
command -v lftp >/dev/null 2>&1 || fail "chybí lftp (CI: apk add lftp, macOS: brew install lftp)"

# Pojistky proti smazání webu nebo cizích dat.
[ -f "$LOCAL_DIR/index.html" ] || fail "$LOCAL_DIR/index.html neexistuje, build neproběhl. Nic nenahrávám."
if [ -d "$LOCAL_DIR/icons" ]; then
  fail "build obsahuje složku icons/. Na Vašem Hostingu je /icons/ globální alias Apache, \
soubory by nebyly vidět. Přesuň je jinam (např. public/images/icons/)."
fi
case "$FTP_REMOTE_DIR" in
  /*) ;;
  *) fail "FTP_REMOTE_DIR musí být absolutní cesta (např. /www), je '$FTP_REMOTE_DIR'" ;;
esac
REMOTE="${FTP_REMOTE_DIR%/}"
if [ -z "$REMOTE" ] && [ "$FTP_ALLOW_ROOT" != "1" ]; then
  fail "FTP_REMOTE_DIR=/ by mazal v celém FTP účtu (např. i admin/). Pokud je účet omezený jen na webroot, nastav FTP_ALLOW_ROOT=1."
fi
[ -n "$REMOTE" ] || REMOTE="/"

# Co je jen na serveru (např. .htaccess se SPA rewrite), zůstane: lftp vyloučené soubory nemaže ani nenahrává.
# Když je soubor v buildu, nahraje se normálně.
KEEP_OPTS=""
for item in $FTP_KEEP; do
  if [ ! -e "$LOCAL_DIR/$item" ]; then
    KEEP_OPTS="$KEEP_OPTS --exclude-glob $item --exclude-glob $item/"
  fi
done

if [ "$FTP_TLS" = "1" ]; then
  # FTPS je povinné: heslo i data jdou z GitLab runneru přes internet.
  TLS_SETTINGS="set ftp:ssl-force true; set ftp:ssl-protect-data true; set ssl:verify-certificate true;"
else
  TLS_SETTINGS="set ftp:ssl-allow false;"
fi

SETTINGS="set cmd:fail-exit true; set net:timeout 20; set net:max-retries 3; set net:reconnect-interval-base 5; \
set ftp:passive-mode true; set xfer:use-temp-file true; set xfer:temp-file-name .in.*; $TLS_SETTINGS"
MIRROR="mirror --reverse --ignore-time --no-perms --parallel=$FTP_PARALLEL --verbose $KEEP_OPTS"

# Heslo jde přes proměnnou prostředí, ne v příkazové řádce (není vidět v ps ani v logu).
export LFTP_PASSWORD="$FTP_PASSWORD"
OPEN="open --env-password -u \"$FTP_USER\" \"ftp://$FTP_HOST\";"

echo "Nasazuji $LOCAL_DIR/ -> ftp://$FTP_HOST$REMOTE (ponechat na serveru: $FTP_KEEP)"

# 0. Přihlášení a cílová složka. Bez téhle kontroly lftp mirror špatný login nebo neexistující složku
# nehlásí jako chybu, jen „vše nahrát do nové složky“ (DRY_RUN pak projde zeleně a nic neověří).
if ! REMOTE_LIST=$(lftp -c "$SETTINGS set net:max-retries 1; $OPEN cd \"$REMOTE\" && cls -1a" 2>&1); then
  echo "$REMOTE_LIST" | sed 's/^/  lftp: /' >&2
  fail "nepodařilo se přihlásit nebo složka $REMOTE na FTP neexistuje. Zkontroluj FTP_USER a FTP_PASSWORD \
(skutečné hodnoty, ne zástupný text) a FTP_REMOTE_DIR (webroot z pohledu tohoto FTP účtu)."
fi
if ! printf '%s\n' "$REMOTE_LIST" | grep -qx 'index.html'; then
  echo "POZOR: v $REMOTE není index.html. Pokud web už běží, je FTP_REMOTE_DIR nejspíš špatně (první nasazení do prázdného webrootu je v pořádku)."
fi

if [ "$DRY_RUN" = "1" ]; then
  echo "DRY_RUN=1: jen výpis změn, na serveru se nic nezmění."
  echo "Obsah $REMOTE na serveru:"
  printf '%s\n' "$REMOTE_LIST" | sed 's/^/  /'
  lftp -c "$SETTINGS $OPEN $MIRROR --delete --dry-run \"$LOCAL_DIR/\" \"$REMOTE\""
  exit 0
fi

# HTML se nahrává vždy: odkazuje na hashované assety se stejně dlouhým jménem, takže by se změna
# podle velikosti nepoznala. Vnořené HTML (prerender) nejdřív, kořenový index.html úplně poslední.
HTML_PUTS=""
for f in $(cd "$LOCAL_DIR" && find . -type f -name '*.html' ! -path ./index.html | sed 's#^\./##' | sort) index.html; do
  case "$f" in *[!A-Za-z0-9._/-]*) fail "nepodporovaný název HTML souboru: '$f'" ;; esac
  dir=$(dirname "$f")
  if [ "$dir" = "." ]; then target="$REMOTE"; else target="${REMOTE%/}/$dir"; fi
  HTML_PUTS="$HTML_PUTS echo 'HTML: $f'; put -O \"$target\" \"$LOCAL_DIR/$f\";"
done

lftp -c "$SETTINGS $OPEN \
  echo '== 1/3 nové a změněné soubory (bez HTML)'; \
  $MIRROR --exclude-glob '*.html' \"$LOCAL_DIR/\" \"$REMOTE\"; \
  echo '== 2/3 HTML (přepnutí na novou verzi)'; \
  $HTML_PUTS \
  echo '== 3/3 mazání souborů, které už v buildu nejsou'; \
  $MIRROR --delete \"$LOCAL_DIR/\" \"$REMOTE\""

echo "Hotovo."
