"use client";

import { Suspense } from "react";
import RegisterForm from "./RegisterForm"; // this will import the form we move out
// import dynamic from "next/dynamic";

// const RegisterForm = dynamic(() => import("./RegisterForm"), { ssr: false });
export default function RegisterPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <RegisterForm />
    </Suspense>
  );
}
