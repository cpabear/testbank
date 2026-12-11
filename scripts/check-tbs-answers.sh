#!/usr/bin/env bash
# Records the hashes of one file's simulations in their Ask AI answers, then
# checks the answers. Run it once the answers fit the tasks as they stand:
#
#   npm run check-tbs-answers -- app/data/tbs/far/far-01.ts
set -euo pipefail
cd "$(dirname "$0")/.."
file="${1:?Give the path of a simulation file, such as app/data/tbs/far/far-01.ts}"
node scripts/record-tbs-hashes.mjs "$file"
TBS_FILE="$file" npx vitest run app/data/tbs/answers.test.ts
