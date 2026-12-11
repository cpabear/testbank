#!/usr/bin/env bash
# Type-checks and tests one file of simulations, without the rest of the
# bank, so that files being written at the same time do not get in the way:
#
#   npm run check-tbs -- app/data/tbs/far/far-01.ts
set -euo pipefail
cd "$(dirname "$0")/.."
file="${1:?Give the path of a simulation file, such as app/data/tbs/far/far-01.ts}"
config=".tsconfig.check-$$.json"
trap 'rm -f "$config"' EXIT
cat > "$config" <<JSON
{
  "extends": "./tsconfig.cloudflare.json",
  "include": ["$file"],
  "compilerOptions": { "composite": false, "incremental": false, "noEmit": true }
}
JSON
npx tsc -p "$config"
TBS_FILE="$file" npx vitest run app/data/tbs/tbs.test.ts
