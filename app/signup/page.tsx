"use client";

import { signUp } from "@/app/lib/action";

export default function SignUp() {
  return (
    <>
      <form action={signUp}>
        <input type="text" placeholder="email" name="email" required />
        <input type="text" placeholder="password" name="password" required />
        <input type="submit" value={"Sign Up"} />
      </form>
    </>
  );
}
