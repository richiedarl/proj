"use client";

import { Suspense } from "react";
import AdminPage from "./AdminPage";

export default function Admin() {
  return (
    <Suspense fallback={<div>Loading verification...</div>}>
      <AdminPage />
    </Suspense>
  );
}
