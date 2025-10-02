"use client";

import { Suspense } from "react";
import VerifyContent from "./VerifyPage";

export default function VerifyPage() {
  return (
    <Suspense fallback={<div>Loading verification...</div>}>
      <VerifyContent />
    </Suspense>
  );
}
