#!/usr/bin/env bash
# Publishes one package, unless npm already has its version.
# Usage: publish-package.sh <package directory>
set -euo pipefail

# Trusted publishing needs npm 11.5.1 or later, Node 22 comes with npm 10
npm_cli=(npx --yes npm@11.21.3)

cd "$1"
name=$(node -p "require('./package.json').name")
version=$(node -p "require('./package.json').version")
spec="$name@$version"

status=$(curl -sS --retry 3 -o /dev/null -w '%{http_code}' \
  "https://registry.npmjs.org/${name/\//%2f}/$version")
case "$status" in
  200)
    echo "$spec is already on npm, there is nothing to publish."
    exit 0
    ;;
  404) ;;
  *)
    echo "::error::Checking npm for $spec failed with HTTP $status"
    exit 1
    ;;
esac

"${npm_cli[@]}" publish ${DRY_RUN:+--dry-run}
echo "published=$spec" >> "${GITHUB_OUTPUT:-/dev/stdout}"
