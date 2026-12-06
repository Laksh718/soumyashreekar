#!/usr/bin/env bash
# Builds the site and publishes ONLY the static output to the public repo
# Laksh718/soumyashreekar (served at https://laksh718.github.io/soumyashreekar/).
# The source stays in the private repo Laksh718/soumyashreekar-src.
set -euo pipefail
cd "$(dirname "$0")/.."
SITE_REPO="https://github.com/Laksh718/soumyashreekar.git"
# commit to the site repo with the same (verified, signed) identity as this repo
NAME="$(git config user.name)"; EMAIL="$(git config user.email)"

PAGES_BASE_PATH=/soumyashreekar npm run build
touch out/.nojekyll

TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
cp -R out/. "$TMP"/
cd "$TMP"
git init -q -b main
git config user.name "$NAME"
git config user.email "$EMAIL"
git add -A
git commit -q -m "Deploy $(git -C "$OLDPWD" rev-parse --short HEAD 2>/dev/null || date +%F)"
git push -q -f "$SITE_REPO" main
echo "Published to https://laksh718.github.io/soumyashreekar/"
