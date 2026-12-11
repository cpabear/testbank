import { Suspense, lazy, useEffect, useState } from "react";

import type { Route } from "./+types/preview";
import "~/exam/exam.css";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Spreadsheet skins: prototypes" }];
}

// The spreadsheet runs only in the browser, as it does on the exam page.
const SkinPreview = lazy(() => import("~/exam/spreadsheet/ui/skins/SkinPreview"));

export default function Preview() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return ready ? (
    <Suspense fallback={null}>
      <SkinPreview />
    </Suspense>
  ) : null;
}
