"use client";

import { useActionState } from "react";

export default function Login() {
  return (
    <>
      <form action="">
        <input type="text" placeholder="enter email" required />
        <input type="text" placeholder="enter password" required />
        <input type="submit" value={"Sign In"} />
      </form>
    </>
  );
}
