#!/usr/bin/env bash
# Creates the GitHub release for the current version, with its notes from
# CHANGELOG.md. A release that is already there is left alone.
# Usage: create-release.sh (DRY_RUN=1 only shows it)
set -euo pipefail

version=$(node -p "require('./lerna.json').version")
tag="v$version"

# A missing release is the only error to continue on
if error=$(gh release view "$tag" --json url --jq .url 2>&1); then
  echo "$tag already has a release: $error"
  exit 0
elif [[ "$error" != *"release not found"* ]]; then
  echo "::error::Checking the release for $tag failed: $error"
  exit 1
fi

# The section of this version, without its heading
notes=$(awk -v version="$version" '
  /^##? \[?[0-9]+\.[0-9]+\.[0-9]+/ {
    if (found) exit
    heading = $2
    gsub(/^\[|\].*$/, "", heading)
    if (heading == version) { found = 1; next }
  }
  found
' CHANGELOG.md)

if [[ -z "${notes//[[:space:]]/}" ]]; then
  echo "::error::CHANGELOG.md has no notes for $version"
  exit 1
fi

if [[ -n "${DRY_RUN:-}" ]]; then
  printf '%s\n%s\n' "$tag" "$notes"
  exit 0
fi

# A prerelease, such as 2.0.0-beta.1, never becomes the latest release
flags=()
[[ "$version" == *-* ]] && flags+=(--prerelease)

gh release create "$tag" --verify-tag --title "NENT $version" \
  --notes "$notes" ${flags[@]+"${flags[@]}"}
