#!/usr/bin/env bash
set -euo pipefail
# Run in a disposable clean review worktree, not in the active production checkout.
root="$(git rev-parse --show-toplevel)"
cd "$root"
if [[ -n "$(git status --porcelain)" ]]; then
  echo "Use a clean worktree; do not discard existing work." >&2
  exit 1
fi
dest="$(mktemp -d "${TMPDIR:-/tmp}/miuraya-ab.XXXXXX")"
echo "Preview/export evidence: $dest"
npm ci
npx tsc --noEmit
npm run lint
for design in original A B; do
  # Only generated Next output in the disposable worktree is removed.
  rm -rf -- .next out
  MIURAYA_DESIGN="$design" npm run build 2>&1 | tee "$dest/$design.build.log"
  test -f out/index.html && test -f out/en/index.html
  cp -R out "$dest/$design"
done
python3 scripts/verify-design-parity.py "$dest/original" "$dest/A" "$dest/B" --public public
printf '\nPreview A: python3 -m http.server 3011 --bind 127.0.0.1 --directory "%s/A"\n' "$dest"
printf 'Preview B: python3 -m http.server 3012 --bind 127.0.0.1 --directory "%s/B"\n' "$dest"
printf 'Original:  python3 -m http.server 3010 --bind 127.0.0.1 --directory "%s/original"\n' "$dest"
